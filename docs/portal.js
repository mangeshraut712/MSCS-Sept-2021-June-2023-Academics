const { courses, downloads, repo } = catalog;
const main = document.querySelector("main");
const icons = {
  courses: "M3 5Q8 3 12 6Q16 3 21 5V20Q16 18 12 21Q8 18 3 20ZM12 6V21",
  saved: "M6 3H18V21L12 17L6 21Z",
  downloads: "M12 3V15M7 10L12 15L17 10M3 15V21H21V15",
  search: "M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21",
  grid: "M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
  list: "M3 5H5M9 5H21M3 12H5M9 12H21M3 19H5M9 19H21",
  arrow: "M4 12H20M14 6L20 12L14 18",
  calendar: "M3 5H21V21H3ZM3 10H21M7 3V7M17 3V7",
};
function icon(key, size = 19) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[key]}"/></svg>`;
}
function esc(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem("mscs-" + key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function store(key, value) {
  try {
    localStorage.setItem("mscs-" + key, JSON.stringify(value));
  } catch {
    document.querySelector("#storage-notice").hidden = false;
  }
}
let saved = new Set(read("saved", [])),
  view = read("view", "grid");
const finished = new Set(read("finished", []));
function completion(c) {
  return c.weeks.filter((_, i) => finished.has(c.id + "/" + i)).length;
}
function matchesWeek(w) {
  return (
    query.trim() &&
    (w.title + " " + w.question)
      .toLowerCase()
      .includes(query.trim().toLowerCase())
  );
}
let page = "courses",
  term = "All quarters",
  query = "";
const colors = [
  "123864 1365a7",
  "095356 12857c",
  "412e77 7756ae",
  "863e24 c36537",
  "184576 3478a7",
  "175550 138276",
  "5d305e a34d80",
  "2e405d 5e799c",
];
const path = (d) => `<path d="${d}"/>`;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
const node = (x, y, r = 5) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="var(--base)" stroke-width="1.6"/>`;
function diagram(id) {
  const tree =
    path("M65 18L33 53 14 93M33 53L51 93M65 18L99 53 81 93M99 53L118 93") +
    [
      [65, 18],
      [33, 53],
      [99, 53],
      [14, 93],
      [51, 93],
      [81, 93],
      [118, 93],
    ]
      .map(([x, y]) => node(x, y, 9))
      .join("");
  const network = [
    [14, 31],
    [14, 80],
    [66, 12],
    [66, 42],
    [66, 72],
    [66, 102],
    [119, 30],
    [119, 82],
  ];
  const art = [
    network
      .slice(2, 6)
      .map(([x, y]) => path(`M14 31L66 ${y}L119 30M14 80L66 ${y}L119 82`))
      .join("") + network.map(([x, y]) => node(x, y, 6)).join(""),
    path(
      "M16 36H116V96H16ZM49 36V24Q49 19 54 19H78Q83 19 83 24V36M16 37V57L57 66M116 37V57L75 66M57 60H75V73H57ZM23 90H109M23 43H109",
    ),
    tree,
    repeat(3, (i) => path(`M66 ${10 + i * 24}l52 23-52 23-52-23z`)),
    path("M28 34H103V80H28ZM47 26V88M66 26V88M85 26V88M19 49H112M19 65H112") +
      node(28, 34) +
      node(103, 80),
    path(
      "M40 12H92V39H40ZM66 39V58M27 69V58H105V69M4 69H50V97H4ZM82 69H128V97H82ZM40 23H92M4 80H50M82 80H128",
    ),
    path("M20 12V97H122M20 91C58 91 67 11 119 11M20 17L116 89M66 92V51H20") +
      node(66, 51),
    path(
      "M14 19H119V85H14ZM14 35H119M26 48H52V72H26ZM65 47H104M65 56H93M76 66L84 106L94 94L111 92Z",
    ),
    path("M44 29L12 56L44 84M89 29L121 56L89 84M78 15L54 99"),
    path("M32 22H101V91H32ZM44 34H89V79H44Z") +
      repeat(6, (i) =>
        path(`M${40 + 10 * i} 11v11m0 69v11M20 ${32 + i * 10}h12m69 0h12`),
      ),
    path("M8 61H38L49 38L64 87L81 20L94 61H125M16 97H117M16 14H55"),
    tree,
    repeat(5, (i) =>
      path(`M${16 + 21 * i} 96v-${[30, 50, 38, 65, 78][i]}h12V96Z`),
    ) + path("M8 96H126"),
    '<ellipse cx="66" cy="25" rx="45" ry="15"/>' +
      path(
        "M21 25V86C21 106 111 106 111 86V25M21 45C21 65 111 65 111 45M21 65C21 85 111 85 111 65",
      ),
    path(
      "M12 16H120V94H12ZM12 32H120M42 32V94M52 45H108V66H52ZM52 76H92M52 84H80",
    ) +
      node(21, 24, 2) +
      node(30, 24, 2),
    path("M14 19H119V94H14ZM14 35H119M29 49L45 62L29 75M53 76H76"),
    path(
      "M9 42V16H35M96 16H122V42M122 71V97H96M35 97H9V71M12 56Q65 -6 119 56Q65 118 12 56Z",
    ) +
      node(65, 56, 19) +
      node(65, 56, 7),
  ];
  return art[id];
}
function banner(c) {
  const i = courses.indexOf(c),
    [base, glow] = colors[i % colors.length].split(" ");
  return `<div class="banner" style="--base:#${base};--glow:#${glow}">
 <svg aria-hidden="true" class="art" viewBox="0 0 360 126" preserveAspectRatio="xMaxYMid meet">
 <defs><pattern id="dots${i}" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".9" fill="white" opacity=".26"/></pattern></defs>
 <rect x="150" width="230" height="126" fill="url(#dots${i})"/>
 <g fill="none" stroke="white" opacity=".14" stroke-width=".7">${repeat(12, (j) => path(`M${80 + 8 * j} 136Q${220 + j * 4} ${63 - j * 4} 370 ${108 - j * 3}`))}</g>
 <g transform="translate(194 9) scale(.96)" stroke="white" opacity=".89" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${diagram(i)}</g></svg>
 <b>${c.code}</b><span>${c.term}</span></div>`;
}
function card(c) {
  const marked = saved.has(c.id),
    count = completion(c);
  return `<article class="card"><a href="#course/${c.id}">${banner(c)}<div class="cardbody"><h2>${esc(c.title)}</h2>
 <div class="meta"><span class="tag">${icon("calendar", 16)} ${count ? count + " of " + c.weeks.length + " done" : "Weeks 0–10"}</span><span class="open">Open course ${icon("arrow", 16)}</span></div></div></a>
 <button class="save" data-save="${c.id}" aria-label="Save ${c.code}, ${c.term}" aria-pressed="${marked}">${icon("saved", 21)}</button></article>`;
}
function results() {
  const normalize = (s) => s.toLowerCase().replace(/\s/g, "");
  const items = courses.filter(
    (c) =>
      (page !== "saved" || saved.has(c.id)) &&
      (term === "All quarters" || term === c.term) &&
      (normalize(c.code + c.title + c.term).includes(normalize(query)) ||
        c.weeks.some(matchesWeek)),
  );
  const grid = document.querySelector("#cards");
  grid.className = view;
  grid.innerHTML =
    items.map(card).join("") ||
    `<div class="panel"><h2>${page === "saved" && !saved.size ? "No saved courses yet" : "No matching courses"}</h2><p class="sub">${page === "saved" && !saved.size ? "Use the bookmark on a course to save it here." : "Try a different course name or quarter."}</p><div class="links"><a href="#courses" id="reset">Show all courses</a></div></div>`;
  document
    .querySelectorAll("[data-term]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.term === term));
  document
    .querySelectorAll("[data-view]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
}
function listing() {
  main.innerHTML = `<div class="row"><div><h1>${page === "saved" ? "Saved courses" : "Course catalog"}</h1>
 <p class="sub">${page === "saved" ? "Bookmarks are stored in this browser." : "Drexel University · MS in Computer Science · 2021&NoBreak;–&NoBreak;2023"}</p></div>
 <div class="toolbar"><label class="search">${icon("search", 20)}<input type="search" placeholder="Search courses or topics" aria-label="Search courses or topics" value="${esc(query)}"></label>
 <div class="switch">${["grid", "list"].map((v) => `<button data-view="${v}" aria-label="${v} view">${icon(v)}</button>`).join("")}</div></div></div>
 <div class="filters">${["All quarters", ...new Set(courses.map((c) => c.term))].map((t) => `<button data-term="${t}">${t}</button>`).join("")}</div>
 <div id="cards" aria-live="polite"></div>`;
  main.querySelector("input").oninput = (e) => {
    query = e.target.value;
    results();
  };
  results();
}
function updateProgress(c) {
  const n = completion(c);
  document.querySelector("#progress").value = n;
  document.querySelector("#completed").textContent =
    n + " of " + c.weeks.length + " weeks complete";
  const next = c.weeks.findIndex((_, i) => !finished.has(c.id + "/" + i));
  const resume = document.querySelector("#resume");
  resume.hidden = next < 0;
  resume.textContent = "Continue to Week " + next + " →";
  resume.onclick = () => {
    const week = document.querySelectorAll("section>details")[next];
    week.open = true;
    week.querySelector("summary").focus();
    week.scrollIntoView({ block: "start" });
  };
}
function localPath(url) {
  return decodeURIComponent(
    url.slice(repo.length).replace(/^\/(tree|blob)\/main\/?/, ""),
  );
}
function previewLink(target, label, style = "") {
  const path = localPath(target);
  return `<a class="${style}" data-preview="${esc(path)}" href="#preview">${label}</a>`;
}
function assetURL(path) {
  return "assets/" + catalog.assets[path].key + ".bin";
}
function fileRow(root, path, source) {
  const full = [localPath(root), path].filter(Boolean).join("/");
  const parts = path.split("/");
  const name = parts.pop();
  return `<li class="file-row" data-path="${esc(path)}" data-source="${source}">
 <a class="open-file" href="#preview" data-preview="${esc(full)}"><small>${source}${parts.length ? " · " + esc(parts.join(" / ")) : ""}</small>${esc(name)}</a>
 <div class="actions"><button class="preview" data-preview="${esc(full)}" aria-label="Preview ${esc(name)}">Preview</button>
 <a class="raw" href="${assetURL(full)}" download="${esc(name)}" aria-label="Download ${esc(name)}">${icon("downloads", 16)} Download</a></div></li>`;
}
function bundleRow(d, style = "package") {
  return `<div class="bundle"><a class="${style}" href="#preview" data-bundle="${esc(d.name)}"><small>${esc(d.name)} · ${d.count} ${d.count === "1" ? "file" : "files"}</small>${esc(d.title)}</a><div class="actions"><button class="preview" data-bundle="${esc(d.name)}">Preview</button><a class="raw" href="${d.url}" download="${d.name}">${icon("downloads", 16)} Download ZIP</a></div></div>`;
}
function packageLinks(names) {
  return names
    .map((name) => bundleRow(downloads.find((d) => d.name === name)))
    .join("");
}
function related(c, entry) {
  const target = entry.resource || entry.url;
  const folder = target.startsWith(c.guide + "/")
    ? decodeURIComponent(target.slice(c.guide.length + 1))
    : null;
  const study = folder
    ? c.study.filter((path) => path.startsWith(folder + "/"))
    : [];
  return `<details class="related"><summary>Related files (${study.length + entry.related.length})</summary>
 <ul class="file-list">${entry.related.map((index) => fileRow(c.archive, c.originals[index], "Archive")).join("")}
 ${study.map((path) => fileRow(c.guide, path, "Study")).join("")}</ul>
 </details>${packageLinks(entry.packages)}`;
}
function library(c) {
  return `<div class="panel library" id="library" tabindex="-1"><h2>Course files</h2>
 <p class="sub">Browse archived materials and the study edition, including assignments, practice, source code and tests. Choose Preview to read a file here or Download to keep the original.</p>
 <div class="tools"><label class="search">${icon("search", 18)}<input type="search" placeholder="Find a file or folder" aria-label="Find a file or folder"></label>
 <select aria-label="File collection"><option value="">All files</option><option value="Archive">Archive</option><option value="Study">Study edition</option></select>
 <output aria-live="polite"></output></div>
 <ul class="file-list">${c.originals.map((path) => fileRow(c.archive, path, "Archive")).join("")}${c.study.map((path) => fileRow(c.guide, path, "Study")).join("")}</ul>
 ${c.packages.length ? "<h3>Companion downloads</h3>" + packageLinks(c.packages) : ""}</div>`;
}
function setupLibrary() {
  const panel = main.querySelector("#library");
  const search = panel.querySelector("input");
  const select = panel.querySelector("select");
  const rows = [...panel.querySelectorAll("li")];
  function filter() {
    let count = 0;
    const terms = search.value.trim().toLowerCase().split(/\s+/);
    for (const row of rows) {
      const name = row.dataset.path.toLowerCase();
      row.hidden = Boolean(
        (select.value && row.dataset.source !== select.value) ||
        !terms.every((t) => name.includes(t)),
      );
      if (!row.hidden) count++;
    }
    panel.querySelector("output").textContent = count
      ? count + " of " + rows.length + " files"
      : "No matching files";
    panel.querySelector("ul").scrollTop = 0;
  }
  search.oninput = select.onchange = filter;
  filter();
  main.querySelectorAll("[data-jump]").forEach((button) => {
    button.onclick = () => {
      const target = document.getElementById(button.dataset.jump);
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    };
  });
}

function detail(c) {
  main.innerHTML = `<a class="back" href="#${page}">← Back to ${page === "saved" ? "saved courses" : "catalog"}</a>
 <p class="tag">${c.code} · ${c.term}</p><h1>${esc(c.title)}</h1>
 <div class="links"><button data-jump="library">Browse all files (${c.study.length + c.originals.length}) ↓</button>
 <button data-jump="assessments">Assessments &amp; projects ↓</button>
 ${previewLink(c.files, "Assignments")}${previewLink(c.archive, "Original folder")}${previewLink(c.guide + "/README.md", "Setup and lab")}<a href="#downloads">Downloads</a></div>
 <div class="detail"><section class="panel"><h2>Weekly study guide</h2><p class="sub">Try each question before opening the worked answer. The order is suggested. Related archive files can include later practice and revisions.</p><br>
 ${c.weeks
   .map(
     (
       w,
       i,
     ) => `<details ${matchesWeek(w) ? "open" : ""}><summary><span>Week ${i}</span>${esc(w.title)}</summary><p>${esc(w.question)}</p>
 <details><summary>Worked answer</summary><p>${esc(w.answer)}</p></details><div class="links">${previewLink(w.resource, "Course material")}${previewLink(w.page, "Week notes")}</div>
 ${related(c, w)}<label class="complete"><input type="checkbox" data-week="${i}" ${finished.has(c.id + "/" + i) ? "checked" : ""}> Mark Week ${i} complete</label></details>`,
   )
   .join("")}</section>
 <aside class="panel"><h2>My progress</h2>
 <p id="completed" aria-live="polite"></p><progress id="progress" aria-labelledby="completed" max="${c.weeks.length}"></progress>
 <button id="resume"></button><p class="hint">Saved in this browser only.</p><h2 id="assessments" tabindex="-1">Assessments &amp; projects</h2>${c.tests.map((t) => `${previewLink(t.url, `<small>${t.label}</small>${esc(t.title)}`, "item")}${related(c, t)}`).join("")}</aside></div>${library(c)}`;
  setupLibrary();
  updateProgress(c);
  main.querySelectorAll("[data-week]").forEach((box) => {
    box.onchange = () => {
      const key = c.id + "/" + box.dataset.week;
      if (box.checked) finished.add(key);
      else finished.delete(key);
      store("finished", [...finished]);
      updateProgress(c);
    };
  });
}
function render() {
  const [route, id] = location.hash.slice(1).split("/");
  const c = route === "course" && courses.find((c) => c.id === id);
  const next = ["downloads", "saved"].includes(route) ? route : "courses";
  if (!c && next !== page) {
    query = "";
    term = "All quarters";
  }
  if (!c) page = next;
  document.querySelector("nav").innerHTML = ["courses", "saved", "downloads"]
    .map(
      (k) =>
        `<a href="#${k}" ${page === k ? 'aria-current="page"' : ""}>${icon(k)}${k[0].toUpperCase() + k.slice(1)}</a>`,
    )
    .join("");
  if (c) detail(c);
  else if (page === "downloads") {
    main.innerHTML = `<h1>Downloads</h1><p class="sub">Extract the ZIPs inside the repository’s archive folder to restore the course inputs.</p>
 <div class="links">${previewLink(repo + "/blob/main/archive/DOWNLOADS.md", "Setup instructions")}${previewLink(repo + "/blob/main/archive/SHA256SUMS", "SHA-256 checksums")}</div>
 <div class="panel">${downloads.map((d) => bundleRow(d, "item")).join("")}</div>
 <div class="panel"><h2>Quarter guides and shared tools</h2><ul class="file-list">${catalog.shared.map((path) => fileRow(repo + "/tree/main", path, "Archive")).join("")}</ul></div>`;
  } else listing();
  document.title = main.querySelector("h1").textContent + " · MSCS Learn";
  window.scrollTo(0, 0);
}
main.onclick = (e) => {
  const b = e.target.closest("[data-view], [data-term], [data-save]");
  if (e.target.closest("#reset")) {
    term = "All quarters";
    query = "";
    listing();
    return;
  }
  if (!b) return;
  const { save, view: v, term: t } = b.dataset;
  if (save) {
    if (saved.has(save)) saved.delete(save);
    else saved.add(save);
    store("saved", [...saved]);
    if (page !== "saved") {
      b.setAttribute("aria-pressed", saved.has(save));
      return;
    }
  }
  if (v) {
    view = v;
    store("view", v);
  }
  if (t) term = t;
  results();
};
window.onhashchange = () => {
  render();
  main.focus();
};
render();
