// Course files are treated as data. No notebook cells, scripts or archived pages execute.
const viewer = document.querySelector("#viewer");
const content = viewer.querySelector("#file-content");
const tools = viewer.querySelector("#viewer-tools");
const getFile = viewer.querySelector("#get-file");
let historyStack = [],
  active;
const assetNames = Object.keys(catalog.assets);
const bytesLabel = (n) =>
  n >= 1048576
    ? (n / 1048576).toFixed(1) + " MB"
    : n >= 1024
      ? Math.ceil(n / 1024) + " KB"
      : n + " B";
const basename = (path) => path.split("/").pop();
function element(tag, text, cls) {
  const el = document.createElement(tag);
  if (text !== undefined) el.textContent = text;
  if (cls) el.className = cls;
  return el;
}
function button(text, action) {
  const b = element("button", text);
  b.type = "button";
  b.onclick = action;
  return b;
}
function setDownload(href, name) {
  getFile.href = href;
  getFile.download = name;
  getFile.textContent = "Download";
}
function reset() {
  active?.abort();
  active = new AbortController();

  content.replaceChildren();
  tools.replaceChildren();
  content.scrollTop = 0;
  getFile.ariaBusy = "false";
  getFile.onclick = null;
  getFile.removeAttribute("href");
  getFile.removeAttribute("download");
}
viewer.addEventListener("close", () => {
  // A queued close event may arrive after the next preview has started.
  if (viewer.open) return;
  reset();
  historyStack = [];
});
viewer.querySelector("#close-file").onclick = () => viewer.close();
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-preview],[data-bundle]");
  if (!b) return;
  e.preventDefault();
  const path = b.dataset.preview || b.dataset.bundle;
  const show = () => {
    if (!viewer.open) historyStack = [];
    const parent = historyStack.at(-1);
    if (parent) {
      parent.scroll = content.scrollTop;
      parent.query = tools.querySelector(".folder-search")?.value;
      parent.child = path;
    }
    settle();
    historyStack.push({ path });
    openPreview(path);
  };
  if (
    b.matches(".tile") &&
    e.detail &&
    matchMedia("(hover: none) and (prefers-reduced-motion: no-preference)")
      .matches
  ) {
    b.classList.add("opening");
    setTimeout(() => {
      b.classList.remove("opening");
      if (b.isConnected && (viewer.contains(b) || !viewer.open)) show();
    }, 320);
  } else show();
});
window.addEventListener("hashchange", () => viewer.close());
async function load(url, signal) {
  const r = await fetch(url, { signal });
  if (!r.ok) throw Error("HTTP " + r.status);
  return new Uint8Array(await r.arrayBuffer());
}
async function openPreview(path) {
  reset();
  const signal = active.signal;
  if (!viewer.open) viewer.showModal();
  viewer.querySelector("#close-file").focus();
  const file = catalog.assets[path];
  const bundle = downloads.find((d) => d.name === path);
  const group = collections.get(path);
  viewer.querySelector("#file-name").textContent = group
    ? group.label
    : basename(path);
  viewer.querySelector("#file-path").textContent = group
    ? group.course.term + " / " + group.course.code
    : bundle
      ? "Companion package"
      : path.split("/").slice(0, -1).join(" / ");
  const archiveCourse = courses.find((c) => localPath(c.archive) === path);
  if (archiveCourse) {
    viewer.querySelector("#file-name").textContent = "Archive";
    viewer.querySelector("#file-path").textContent =
      archiveCourse.term + " / " + archiveCourse.code;
  }
  if (group?.trail)
    viewer.querySelector("#file-path").textContent +=
      " / " + group.trail.join(" / ");
  else if (group?.assignment)
    viewer.querySelector("#file-path").textContent +=
      " / Assignments" +
      (group.owner
        ? " / " +
          collections.get(group.owner).label +
          " / " +
          sourceLabel(group.base)
        : "");
  if (historyStack.length > 1)
    tools.append(
      button("← Back", () => {
        historyStack.pop();
        const parent = historyStack.at(-1);
        openPreview(parent.path);
        const search = tools.querySelector(".folder-search");
        if (search && parent.query) {
          search.value = parent.query;
          search.oninput();
        }
        const child = [...content.querySelectorAll("[data-preview]")].find(
          (el) => el.dataset.preview === parent.child,
        );
        child?.focus({ preventScroll: true });
        content.scrollTop = parent.scroll;
      }),
    );
  content.textContent = "Preparing preview…";
  try {
    if (bundle) {
      setDownload(bundle.url, path);
      getFile.textContent = "Download ZIP";
      return await showBundle(bundle, signal);
    }
    if (!file) return showFolder(path, signal);
    setDownload(assetURL(path), basename(path));
    tools.append(element("span", bytesLabel(file.size)));
    const ext = basename(path).split(".").pop().toLowerCase();
    const url = assetURL(path);
    if (file.pdf || ext === "pdf") {
      if (file.pdf)
        tools.append(
          element(
            "span",
            "PDF preview · original " + ext.toUpperCase() + " download",
          ),
        );
      return await showPDF(
        file.pdf ? "reading/" + file.key + ".pdf" : url,
        signal,
      );
    }
    if (["png", "jpg", "jpeg", "gif", "svg"].includes(ext)) {
      const img = element("img", undefined, "picture");
      img.alt = basename(path);
      if (ext === "svg") {
        const bytes = await load(url, signal);
        if (signal.aborted) return;
        img.src = URL.createObjectURL(
          new Blob([bytes], { type: "image/svg+xml" }),
        );
        signal.addEventListener("abort", () => URL.revokeObjectURL(img.src), {
          once: true,
        });
      } else img.src = url;
      content.replaceChildren(img);
      img.onerror = () => {
        if (!signal.aborted)
          content.textContent = "Image unavailable. Try the original download.";
      };
      img.onclick = () => img.classList.toggle("zoomed");
      return;
    }
    if (file.entries) {
      content.replaceChildren(
        element("h3", "Java archive · " + file.entries.length + " entries"),
        element("pre", file.entries.join("\n")),
      );
      return;
    }
    const data = await load(url, signal);
    if (signal.aborted) return;
    content.replaceChildren();
    if (file.summary) {
      content.append(
        element("h3", file.summary.title),
        element("pre", file.summary.text),
      );
      return;
    }
    if (["p", "mat", "db"].includes(ext) || data.slice(0, 200).includes(0)) {
      content.append(
        element("h3", "Binary file · " + bytesLabel(data.length)),
        element(
          "p",
          "First 256 bytes in hexadecimal. Download the original to open it in its native application.",
        ),
        element(
          "pre",
          Array.from(data.slice(0, 256), (b) => b.toString(16).padStart(2, "0"))
            .join(" ")
            .replace(/(.{48})/g, "$1\n"),
        ),
      );
      return;
    }
    const text = new TextDecoder().decode(data);
    if (ext === "md" || ext === "html") {
      const article = reading(text, path, ext === "md");
      content.append(article);
      const toggle = button("Source", () => {
        if (article.isConnected) {
          content.replaceChildren(element("pre", text));
          toggle.textContent = "Formatted";
        } else {
          content.replaceChildren(article);
          toggle.textContent = "Source";
        }
      });
      tools.append(toggle);
    } else if (ext === "ipynb") {
      const notebook = JSON.parse(text);
      tools.append(
        element("span", notebook.cells.length + " notebook cells · read only"),
      );
      for (const cell of notebook.cells) {
        const source = [cell.source].flat().join("");
        content.append(
          cell.cell_type === "markdown"
            ? reading(source, path, true)
            : element("pre", source),
        );
      }
    } else if (ext === "csv") tablePreview(text);
    else content.append(element("pre", text));
  } catch (error) {
    if (signal.aborted) return;
    content.replaceChildren(
      element(
        "p",
        location.protocol === "file:"
          ? "Use the hosted portal or serve docs over HTTP to load the viewer."
          : "Preview unavailable. You can still download the original.",
      ),
      button("Try again", () => openPreview(path)),
    );
    console.warn("Preview error", path, error.message);
  }
}
function reading(text, path, markdown) {
  const article = element("article", undefined, "reading");
  article.append(
    DOMPurify.sanitize(markdown ? marked.parse(text) : text, {
      RETURN_DOM_FRAGMENT: true,
      ALLOWED_TAGS:
        "a p br h1 h2 h3 h4 h5 h6 code pre em strong b i ul ol li blockquote hr table thead tbody tr td th details summary sub sup del".split(
          " ",
        ),
      ALLOWED_ATTR: ["href", "colspan", "rowspan"],
    }),
  );
  for (const link of article.querySelectorAll("a[href]")) {
    const url = new URL(
      link.getAttribute("href"),
      "https://study.invalid/" +
        path.split("/").map(encodeURIComponent).join("/"),
    );
    const related = downloads.find((d) => d.url === url.href);
    if (related) {
      link.dataset.bundle = related.name;
      link.href = "#preview";
      continue;
    }
    if (
      url.origin === "https://study.invalid" ||
      url.href.startsWith(repo + "/")
    ) {
      const name = decodeURIComponent(url.pathname.slice(1))
        .replace(/^.*?\/(blob|tree)\/main\//, "")
        .replace(/\/$/, "");
      if (assetNames.some((n) => n === name || n.startsWith(name + "/"))) {
        link.dataset.preview = name;
        link.href = "#preview";
      } else link.removeAttribute("href");
    } else if (url.protocol === "https:" || url.protocol === "http:") {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else link.removeAttribute("href");
  }
  return article;
}
function tablePreview(text) {
  const delimiter = text.split("\n", 1)[0].includes("\t") ? "\t" : ",";
  const table = element("table");
  let row = table.insertRow(),
    value = "",
    quoted = false;
  for (let i = 0; i <= text.length; i++) {
    const ch = text[i] ?? "\n";
    if (ch === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (ch === delimiter || ch === "\n")) {
      row.insertCell().textContent = value;
      value = "";
      if (ch === "\n") {
        if (table.rows.length >= 200) break;
        row = table.insertRow();
      }
    } else if (ch !== "\r") value += ch;
  }
  tools.append(element("span", "Table preview · first 200 rows"));
  content.append(table);
}
async function showPDF(url, signal) {
  const pdf = await import("./vendor/pdf.min.mjs");
  if (signal.aborted) return;
  pdf.GlobalWorkerOptions.workerSrc = new URL(
    "vendor/pdf.worker.min.mjs",
    document.baseURI,
  ).href;
  const task = pdf.getDocument({
    url: new URL(url, document.baseURI).href,
    isEvalSupported: false,
    standardFontDataUrl: new URL("vendor/standard_fonts/", document.baseURI)
      .href,
  });
  signal.addEventListener("abort", () => task.destroy(), { once: true });
  const doc = await task.promise;
  if (signal.aborted) return;

  let pageNo = 1,
    zoom = 1,
    sequence = 0;
  const prev = button("Previous", () => draw(pageNo - 1)),
    next = button("Next", () => draw(pageNo + 1));
  const label = element("span");
  const zoomButton = button("Zoom in", () => {
    zoom = zoom === 1 ? 1.7 : 1;
    zoomButton.textContent = zoom === 1 ? "Zoom in" : "Fit width";
    draw(pageNo);
  });
  tools.append(prev, label, next, zoomButton);
  async function draw(n) {
    const seq = ++sequence;
    pageNo = n;
    prev.disabled = n === 1;
    next.disabled = n === doc.numPages;
    label.textContent = n + " / " + doc.numPages;
    const page = await doc.getPage(n);
    if (signal.aborted || seq !== sequence) return;
    const width = Math.max(230, content.clientWidth - 42) * zoom;
    const scale = width / page.getViewport({ scale: 1 }).width;
    const viewport = page.getViewport({
      scale: scale * Math.min(devicePixelRatio || 1, 2),
    });
    const canvas = element("canvas");
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.style.width = width + "px";
    canvas.setAttribute("aria-label", "Page " + n);
    await page.render({ canvasContext: canvas.getContext("2d"), viewport })
      .promise;
    if (signal.aborted || seq !== sequence) return;
    content.replaceChildren(canvas);
    content.scrollTo(0, 0);
  }
  await draw(1);
}
function sourceLabel(path) {
  return path.startsWith("archive/") ? "Archive" : "Study";
}
// Each branch keeps only the files selected for this week or assessment.
// A physical directory can also contain files for other weeks.
function materialFolders(group) {
  const { course, names, weekIndex } = group;
  const note =
    weekIndex === undefined ? null : localPath(course.weeks[weekIndex].page);
  const branches = [
    [
      "archive",
      "Archive",
      names.filter((n) => sourceLabel(n) === "Archive"),
      "Related archive files",
    ],
    [
      "study",
      "Study edition",
      names.filter((n) => sourceLabel(n) === "Study" && n !== note),
      "Coursework and study resources",
    ],
    [
      "notes",
      "Week notes",
      names.filter((n) => n === note),
      "Questions and worked answers",
    ],
  ];
  return branches
    .filter(([, , files]) => files.length)
    .map(([key, label, files, description]) => {
      // Enter at the common parent so one-file branches open straight to the file.
      let base = files[0].slice(0, files[0].lastIndexOf("/"));
      while (base && !files.every((n) => n.startsWith(base + "/")))
        base = base.split("/").slice(0, -1).join("/");
      const id = group.id + "/" + key;
      const child = {
        id,
        label,
        description,
        course,
        names: files,
        base,
        trail: [group.label],
        packages: [],
      };
      collections.set(id, child);
      return child;
    });
}

function folderGrid(items) {
  if (!items.length) return;
  const grid = element("div", undefined, "folders directory");
  if (items[0].description) grid.classList.add("material-folders");
  grid.innerHTML = items
    .map(({ id, label, names, owner, base, description }, i) => {
      const accessible = owner ? sourceLabel(base) + " · " + label : label;
      const seed =
        Array.from(description ? id : label).reduce(
          (sum, c) => sum + c.codePointAt(0),
          i,
        ) % 16;
      const long = label.length > 15;
      const numbered = label.match(/^A(\d+)-student/i);
      const title = numbered
        ? "Assignment " + numbered[1]
        : label === "Supporting files"
          ? "Resources"
          : long
            ? label.slice(0, 11).trim() + "…"
            : label;
      const face = folder(
        title,
        countGroup(names.length, "file"),
        [seed, (seed + 5) % 16, (seed + 11) % 16],
        i,
      );
      return `<a class="tile" data-preview="${esc(id)}" href="#preview" aria-label="${esc(accessible)}, ${countGroup(names.length, "file")}" title="${esc(accessible)}">${face}${long || description ? '<span class="directory-name">' + esc(description || label) + "</span>" : ""}</a>`;
    })
    .join("");
  content.append(grid);
}
function showFolder(path, signal) {
  const group = collections.get(path);
  const prefix = group?.base ? group.base + "/" : group ? "" : path + "/";
  const names = group?.names ?? assetNames.filter((n) => n.startsWith(prefix));
  if (!names.length) throw Error("Unknown folder");
  tools.append(element("span", countGroup(names.length, "file")));
  const isAssignments = group?.id.endsWith("/assignments");
  const material = group && !group.base && !group.assignment && !isAssignments;
  const course = group?.course;
  const baseFor = (n) =>
    group
      ? localPath(n.startsWith("archive/") ? course.archive : course.guide)
      : path;
  function listFiles(files, base) {
    if (!files.length) return;
    const list = element("ul", undefined, "file-list");
    list.innerHTML = files
      .map((n) =>
        fileRow(
          repo + "/tree/main/" + encodeURIComponent(base),
          n.slice(base.length + 1),
          sourceLabel(n),
        ),
      )
      .join("");
    content.append(list);
  }
  // A real directory uses its actual path. A subset of a directory keeps its
  // assignment context so browsing and ZIPs never pick up unrelated siblings.
  function directory(files, base) {
    const children = new Map(),
      loose = [];
    for (const n of files) {
      const rest = n.slice(base.length + 1);
      const slash = rest.indexOf("/");
      if (slash < 0) {
        loose.push(n);
        continue;
      }
      const label = rest.slice(0, slash);
      if (!children.has(label)) {
        const dir = base + "/" + label;
        const id = group
          ? (group.owner || group.id) + "/" + encodeURIComponent(dir)
          : dir;
        const item = {
          id,
          label,
          names: [],
          course,
          base: dir,
          owner: group?.owner || group?.id,
          assignment: group?.assignment,
          trail: group?.trail ? [...group.trail, group.label] : undefined,
          packages: [],
        };
        children.set(label, item);
        if (group) collections.set(id, item);
      }
      children.get(label).names.push(n);
    }
    folderGrid(
      [...children.values()].sort((a, b) =>
        a.label.localeCompare(b.label, "en", { numeric: true }),
      ),
    );
    listFiles(loose, base);
  }
  function renderDirectory() {
    content.replaceChildren();
    if (group?.topic) content.append(element("h3", group.topic));
    if (isAssignments) folderGrid(assignmentGroups(group));
    else if (!group || group.base) directory(names, group?.base || path);
    else if (material) folderGrid(materialFolders(group));
    else
      for (const source of ["Archive", "Study"]) {
        const files = names.filter((n) => sourceLabel(n) === source);
        if (!files.length) continue;
        let base = baseFor(files[0]);
        content.append(
          element(
            "h4",
            (source === "Archive" ? "Related archive files" : "Study edition") +
              " · " +
              files.length,
          ),
        );

        if (source === "Study") base = localPath(course.files);
        // Skip a repeated outer label such as Assignment 1 / A1.
        const outer = files[0].slice(base.length + 1).split("/")[0];
        if (
          group.label !== "Supporting files" &&
          files.every((n) => n.startsWith(base + "/" + outer + "/"))
        )
          base += "/" + outer;
        directory(files, base);
      }
    if (group?.packages.length) {
      content.append(
        element("h4", "Companion downloads · separate from folder ZIP"),
      );
      content.insertAdjacentHTML("beforeend", packageLinks(group.packages));
    }
  }
  renderDirectory();
  if (group?.weekIndex !== undefined) {
    const index = group.weekIndex;
    tools.append(
      button("Open study guide", () => {
        viewer.close();
        const week = document.querySelectorAll("#study-guide>details")[index];
        week.open = true;
        week.querySelector("summary").focus();
        week.scrollIntoView({ block: "start" });
      }),
    );
  }
  if (names.length > 10 || !material) {
    const input = element("input", undefined, "folder-search");
    input.type = "search";
    input.placeholder = "Find in folder";
    input.setAttribute("aria-label", input.placeholder);
    const result = element("output");
    input.oninput = () => {
      const query = input.value.trim().toLowerCase();
      content.scrollTop = 0;
      if (!query) {
        result.textContent = "";
        renderDirectory();
        return;
      }
      const words = query.split(/\s+/);
      const matches = names.filter((n) =>
        words.every((word) =>
          n
            .slice(baseFor(n).length + 1)
            .toLowerCase()
            .includes(word),
        ),
      );
      result.textContent = matches.length + " matches";
      content.replaceChildren();
      for (const source of ["Archive", "Study"]) {
        const files = matches.filter((n) => sourceLabel(n) === source);
        if (files.length) listFiles(files, baseFor(files[0]));
      }
    };
    tools.append(input, result);
  }
  getFile.textContent = "Download ZIP";
  getFile.href = "#zip";
  getFile.onclick = async (e) => {
    e.preventDefault();
    if (getFile.ariaBusy === "true") return;
    getFile.ariaBusy = "true";
    try {
      const files = Object.create(null);
      for (let i = 0; i < names.length; i += 6) {
        getFile.textContent = "Packing " + i + "/" + names.length;
        await Promise.all(
          names.slice(i, i + 6).map(async (n) => {
            files[n.slice(prefix.length)] = await load(assetURL(n), signal);
          }),
        );
      }
      if (signal.aborted) return;
      const a = element("a");
      a.download =
        (group?.trail
          ? group.id.split("/").slice(0, 3).join("-").slice(1) +
            (group.owner ? "-" + group.label : "")
          : group?.base
            ? sourceLabel(group.base) + "-" + group.label
            : group
              ? path.slice(1).replaceAll("/", "-")
              : basename(path)) + ".zip";
      a.href = URL.createObjectURL(
        new Blob([fflate.zipSync(files, { level: 0 })], {
          type: "application/zip",
        }),
      );
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    } catch {
      if (!signal.aborted)
        tools.append(
          element("span", "ZIP failed. Retry or download files separately."),
        );
    } finally {
      if (!signal.aborted) {
        getFile.textContent = "Download ZIP";
        getFile.ariaBusy = "false";
      }
    }
  };
}
async function showBundle(d, signal) {
  const compressed = await load("packages/" + d.name + ".gz", signal);
  if (signal.aborted) return;
  const info = JSON.parse(
    new TextDecoder().decode(
      compressed[0] === 31 ? fflate.gunzipSync(compressed) : compressed,
    ),
  );
  tools.append(
    element("span", bytesLabel(info.size) + " · " + d.count + " files"),
  );
  const search = element("input");
  search.type = "search";
  search.placeholder = "Find a file in this ZIP";
  search.setAttribute("aria-label", search.placeholder);
  const list = element("ul", undefined, "package-files");
  const status = element("p");
  const more = button("Show more", () => renderList(false));
  let cursor = 0;
  function renderList(reset) {
    if (reset) {
      list.replaceChildren();
      cursor = 0;
    }
    const term = search.value.trim().toLowerCase();
    let shown = 0;
    while (cursor < info.files.length && shown < 40) {
      const [name, size] = info.files[cursor++];
      if (!name.toLowerCase().includes(term)) continue;
      list.append(element("li", name + " · " + bytesLabel(size)));
      shown++;
    }
    more.hidden = cursor === info.files.length;
    status.textContent =
      list.children.length + " shown. Download the ZIP for the complete files.";
  }
  search.oninput = () => renderList(true);
  content.replaceChildren(search, status, list, more);
  renderList(true);
  for (const sample of info.samples) {
    content.append(element("h3", basename(info.files[sample.index][0])));
    if (sample.video) {
      const video = element("video");
      video.controls = true;
      video.playsInline = true;
      video.src = "packages/" + sample.video;
      content.append(
        element("p", "Silent preview · first 18 seconds or less"),
        video,
      );
    } else if (sample.image) {
      const img = element("img");
      img.src = "packages/" + sample.image;
      img.alt = "Car image sample";
      content.append(img);
    } else content.append(element("pre", sample.text));
  }
}
