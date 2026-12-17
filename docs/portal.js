const { courses, downloads, repo } = catalog;
const main = document.querySelector("main");
const icons = {
  sort: "M4 5H20M4 12H15M4 19H10",
  down: "M6 9L12 15L18 9",
  left: "M15 5L8 12L15 19",
  right: "M9 5L16 12L9 19",
  sidebar: "M3 4H21V20H3ZM10 4V20M6 8H7M6 12H7",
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
const terms = [...new Set(courses.map((c) => c.term))];
const byTerm = (t) => courses.filter((c) => c.term === t);
const covers = [0, 3, 2, 1, 4, 5, 7, 6, 9, 8, 10, 11, 7, 12, 13, 14, 15];
const palettes = [
  "39 149 255",
  "156 104 246",
  "253 148 43",
  "23 184 148",
  "249 96 137",
  "69 112 245",
];
const album = [
  [0, 2, 1],
  [4, 7, 5],
  [11, 10, 9],
  [2, 11, 7],
  [12, 14, 13],
  [15, 1, 4],
];
const scroller = document.querySelector("#scroll");
const workspace = document.querySelector("#window");
const restore = document.querySelector("#restore");
let order = "chronological";
const termId = (t) => t.toLowerCase().replace(" ", "-");
const color = (i) => "--tone:" + palettes[i % 6];
const art = (i) =>
  `--x:${((i % 4) * 100) / 3}%;--y:${(Math.floor(i / 4) * 100) / 3}%`;
const total = (c) => c.study.length + c.originals.length;
const countGroup = (n, unit) =>
  n.toLocaleString("en-US") + " " + unit + (n === 1 ? "" : "s");
function folder(title, caption, images, i) {
  return `<span class="folio" style="${color(i)}">
 <span class="case" aria-hidden="true">
 <span class="sleeve"></span>
 ${images.map((id, index) => `<span class="print cover p${index}" style="${art(id)}"></span>`).join("")}
 </span>
 <span class="pocket"><strong>${esc(title)}</strong><span class="caption">${esc(caption)}</span><span aria-hidden="true" class="reveal">Open folder ${icon("arrow", 14)}</span></span></span>`;
}
function quarter(t) {
  const group = byTerm(t),
    i = terms.indexOf(t);
  return `<a class="tile quarter" href="#quarter/${termId(t)}" aria-label="Open ${t}, ${countGroup(group.length, "course")}">${folder(
    t,
    countGroup(group.length, "course") +
      " · " +
      countGroup(
        group.reduce((sum, c) => sum + total(c), 0),
        "file",
      ),
    album[i],
    i,
  )}</a>`;
}
function courseRow(c, tiles) {
  const i = courses.indexOf(c),
    count = completion(c),
    cover = covers[i];
  const button = `<button class="save" data-save="${c.id}" title="${saved.has(c.id) ? "Remove bookmark" : "Save course"}" aria-label="Save ${c.code}, ${c.term}" aria-pressed="${saved.has(c.id)}">${icon("saved", 17)}</button>`;
  const progress = count ? count + " / 11 weeks" : countGroup(total(c), "file");
  const peers = album[terms.indexOf(c.term)].filter((x) => x !== cover);
  if (tiles)
    return `<article class="card course-tile"><a class="tile" href="#course/${c.id}">${folder(c.code, progress, [cover, ...peers.slice(0, 2)], i)}
 <span class="course-name">${esc(c.title)}<small>${c.term}</small></span></a>${button}</article>`;
  return `<article class="card course-row"><a href="#course/${c.id}"><span class="cover thumb" style="${art(cover)}"></span><span class="row-name">${esc(c.title)}<small>${c.code}</small></span><span class="term-label" style="${color(terms.indexOf(c.term))}">${c.term}</span><span class="qty">${progress}</span></a>${button}</article>`;
}
function switcher() {
  return `<div class="switch">${["grid", "list"].map((v) => `<button data-view="${v}" aria-label="${v} view" title="${v === "grid" ? "Folder" : "List"} view">${icon(v, 17)}</button>`).join("")}</div>`;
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
  if (order === "recent") items.reverse();
  if (order === "name") items.sort((a, b) => a.title.localeCompare(b.title));
  if (order === "size") items.sort((a, b) => total(b) - total(a));
  const overview =
    page === "courses" &&
    term === "All quarters" &&
    !query.trim() &&
    view === "grid";
  const grid = document.querySelector("#cards");
  const tiles = !overview && view === "grid";
  let groups = terms.slice();
  if (order === "recent") groups.reverse();
  if (order === "name") groups.sort();
  if (order === "size")
    groups.sort(
      (a, b) =>
        byTerm(b).reduce((s, c) => s + total(c), 0) -
        byTerm(a).reduce((s, c) => s + total(c), 0),
    );
  document.querySelector("#albums").innerHTML = overview
    ? `<div class="folders">${groups.map(quarter).join("")}</div><div class="head2"><h2>All courses</h2><span class="badge">${items.length}</span></div>`
    : "";
  const title =
    page === "saved"
      ? "Saved courses"
      : query.trim()
        ? "Search results"
        : term === "All quarters"
          ? overview
            ? "All quarters"
            : "All courses"
          : term;
  document.querySelector("h1").innerHTML =
    esc(title) +
    `<span class="badge">${overview ? terms.length : items.length}</span>`;
  document.querySelector("#context").textContent =
    page === "saved"
      ? "Bookmarks saved on this device"
      : overview
        ? "17 courses  ·  MS in Computer Science  ·  2021–2023"
        : query.trim()
          ? term
          : term === "All quarters"
            ? "Drexel University · 2021–2023"
            : countGroup(
                items.reduce((s, c) => s + total(c), 0),
                "file",
              ) + " · Weeks 0–10";
  grid.className = tiles ? "folders" : "rows";
  grid.innerHTML = items.length
    ? (tiles
        ? ""
        : '<div class="column-head"><span>Course name</span><span>Quarter</span><span>Contents</span></div>') +
      items.map((c) => courseRow(c, tiles)).join("")
    : `<div class="empty">${icon(page === "saved" ? "saved" : "search", 32)}<h2>${page === "saved" && !saved.size ? "No saved courses yet" : "No matching courses"}</h2><p>${page === "saved" && !saved.size ? "Select the bookmark beside a course to save it here." : "Try a different course name or quarter."}</p><a href="#courses" id="reset">Show all courses</a></div>`;
  document
    .querySelectorAll("[data-view]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  document.title = title + " · MSCS Learn";
}
function listing() {
  main.innerHTML = `<div class="heading"><div><h1></h1><p id="context" class="sub"></p></div>
 <label class="sort">${icon("sort", 16)}<select aria-label="Sort folders and courses"><option value="chronological">Oldest first</option><option value="recent">Newest first</option><option value="name">Name</option><option value="size">Most files</option></select>${icon("down", 14)}</label></div>
 <div id="albums"></div><div id="cards" aria-live="polite"></div>`;
  const sort = main.querySelector("select");
  sort.value = order;
  sort.onchange = () => {
    order = sort.value;
    results();
  };
  results();
}
function termLink(t, selected) {
  const index = terms.indexOf(t);
  return `<button data-term="${t}" aria-label="${t}" aria-pressed="${selected}" data-count="${byTerm(t).length}"><span class="mini" style="${color(index)}"></span>${t}</button>`;
}
const visits = [location.hash || "#courses"];
history.replaceState({ index: 0 }, "");
let cursor = 0;
function chromeUI(c) {
  const active = c?.term || term;
  document.querySelector("nav").innerHTML =
    `<div class="side-label">Library</div>
 <div class="nav-links"><a data-term="All quarters" href="#courses" ${!c && page === "courses" && term === "All quarters" ? 'aria-current="page"' : ""}>${icon("grid", 18)}All quarters</a>
 <a href="#saved" ${page === "saved" && !c ? 'aria-current="page"' : ""}>${icon("saved", 18)}Saved</a>
 <a href="#downloads" ${page === "downloads" ? 'aria-current="page"' : ""}>${icon("downloads", 18)}Downloads</a></div>
 <div class="side-label">Quarters</div><div class="terms">${terms.map((t) => termLink(t, active === t)).join("")}</div>`;
  const scope = c
    ? c.term
    : page === "downloads"
      ? "Downloads"
      : page === "saved"
        ? "Saved"
        : term;
  document.querySelector("#bar").innerHTML = `<div class="history">
 <button id="side-toggle" title="Toggle sidebar" aria-label="Toggle sidebar" aria-expanded="${!workspace.classList.contains("no-side")}">${icon("sidebar", 19)}</button>
 <button data-go="-1" aria-label="Back" ${cursor === 0 ? "disabled" : ""}>${icon("left", 18)}</button>
 <button data-go="1" aria-label="Forward" ${cursor === visits.length - 1 ? "disabled" : ""}>${icon("right", 18)}</button></div>
 <div class="crumb"><a href="#courses">Library</a>${icon("right", 13)}<a href="${c ? "#quarter/" + termId(c.term) : location.hash === "#saved" ? "#saved" : page === "downloads" ? "#downloads" : term === "All quarters" ? "#courses" : "#quarter/" + termId(term)}">${scope}</a>${c ? icon("right", 13) + esc(c.code) : ""}</div>
 <div class="toolbar">${!c && page !== "downloads" ? switcher() : ""}<label class="search global">${icon("search", 17)}<input type="search" placeholder="Search courses" aria-label="Search courses or topics" value="${esc(query)}"><kbd>⌘ K</kbd></label></div>`;
  const search = document.querySelector("#bar input");
  search.oninput = () => {
    query = search.value;
    if (c || page === "downloads") {
      term = "All quarters";
      page = "courses";
      history.replaceState({ index: cursor }, "", "#courses");
      visits[cursor] = "#courses";
      render();
      document.querySelector("#bar input").focus();
    } else results();
    scroller.scrollTop = 0;
  };
  document.querySelector("#side-toggle").onclick = (e) => {
    const collapsed = workspace.classList.toggle("no-side");
    e.currentTarget.setAttribute("aria-expanded", !collapsed);
  };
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

// These folders are views of existing files. Keep the original paths for
// downloads and deduplicate resources shared across several weeks.
const collections = new Map();
function courseFolders(c) {
  const root = localPath(c.guide),
    archive = localPath(c.archive);
  function collect(key, label, topic, entries, targets, packages) {
    const id = "@" + c.id + "/" + key;
    const names = new Set(
      entries.flatMap((entry) =>
        entry.related.map((i) => archive + "/" + c.originals[i]),
      ),
    );
    for (const url of targets) {
      const path = localPath(url);
      if (catalog.assets[path]) names.add(path);
      else
        for (const name of c.study) {
          const full = root + "/" + name;
          if (full.startsWith(path + "/")) names.add(full);
        }
    }
    const item = {
      id,
      label,
      topic,
      course: c,
      names: [...names],
      packages: [...new Set(packages)],
    };
    collections.set(id, item);
    return item;
  }
  const work = [
    collect(
      "assignments",
      "Assignments",
      "Coursework and related weekly files",
      c.weeks,
      [c.files],
      c.weeks.flatMap((w) => w.packages),
    ),
    ...c.tests.map((t) =>
      collect(termId(t.label), t.label, t.title, [t], [t.url], t.packages),
    ),
  ];
  const weeks = c.weeks.map((w, i) =>
    collect(
      "week-" + i,
      "Week " + i,
      w.title,
      [w],
      [w.page, w.resource],
      w.packages,
    ),
  );
  return { work, weeks };
}
// Match the archive and study edition by their course-specific naming conventions.
// Unmatched files stay available under supporting materials.
function assignmentLabel(course, name) {
  const path = name.startsWith("archive/")
    ? name.slice(localPath(course.archive).length + 1)
    : name.slice(localPath(course.files).length + 1);
  const numbered = (pattern, label) => {
    const match = path.match(pattern);
    return match && label + " " + Number(match[1]);
  };
  const named = (rules) => rules.find(([pattern]) => pattern.test(path))?.[1];
  switch (course.id.split("-")[0]) {
    case "cs510":
      return named([
        [/^(Assignment 1\/|watson)/i, "Assignment 1"],
        [/^(AI Rubix Cube|cube)\//, "Cube"],
        [/^othello\//i, "Othello"],
        [/^(reviews|SentimentAnalysis)\//, "Sentiment"],
      ]);
    case "coop500":
      return named([
        [/resume/i, "Résumé"],
        [/^application/, "Application"],
        [/^profile/, "Profile"],
        [/^interview/, "Interview"],
        [/^introduction/, "Introduction"],
      ]);
    case "cs521":
      if (course.id === "cs521-recursion")
        return named([
          [/pptx$|^notes/, "Induction"],
          [/^practice/i, "Practice"],
        ]);
      return numbered(/(?:^|_)hw(\d+)/i, "Homework");
    case "cs502":
      return (
        numbered(
          /^(?:student_homework|(?:originals|improved)\/hw)(\d+)\//i,
          "Homework",
        ) || named([[/^practice/i, "Practice"]])
      );
    case "cs504":
      return numbered(
        /^(?:(?:baseline\/)?A|UML\/)(\d+)(?:-|\/)/i,
        "Assignment",
      );
    case "dsci501":
      return numbered(
        /^(?:Homework |(?:corrected\/|original\/)?hw)(\d+)/i,
        "Homework",
      );
    case "info608":
      return (
        numbered(/^Individual work\/doet-(\d+)/i, "DOET") ||
        named([
          [/^Individual work|^individual/, "Personas"],
          [/Survey/i, "Survey"],
          [/Interview/i, "Interview"],
          [/Heuristic/i, "Heuristics"],
          [/Competitive/i, "Comparison"],
          [/^Group study|^study/, "Group study"],
          [/^design-notes/, "Design notes"],
        ])
      );
    case "cs501":
    case "cs503":
      return (
        numbered(/^Week(\d+)\//, "Week") || named([[/^practice\//, "Practice"]])
      );
    case "info648":
      return named([
        [/Briefing/, "Briefing paper"],
        [/CPT/, "Standards"],
        [/Reflect/i, "Reflection"],
        [/^Data review|^DATASET|allocations|weekly.csv/, "Data review"],
        [/DB#?3/i, "Discussion 3"],
        [/DB4/i, "Discussion 4"],
        [/db-5/i, "Discussion 5"],
        [/discuss/i, "Discussions"],
        [/^Team work|^project/, "Team project"],
        [/bibliography/i, "Bibliography"],
      ]);
    case "dsci521":
      return numbered(/^(?:Assignment ?|a)(\d+)/i, "Assignment");
    case "cs500":
      return (
        numbered(/^(?:Assignments\/)?(?:set_)?a(\d+)/i, "Assignment") ||
        named([[/university|^model/, "University"]])
      );
    case "cs583":
      return numbered(/^(?:build\/)?hw(\d+)/i, "Homework");
    case "cs543":
      return (
        numbered(/^Written work\/(?:Problem Set |p)(\d+)/i, "Problem set") ||
        numbered(/^A(\d+)\//, "Assignment") ||
        named([[/^integration\//, "Integration"]])
      );
    case "cs530":
    case "se575":
      return numbered(/^A(\d+)[\/-]/i, "Assignment");
  }
}
function assignmentGroups(group) {
  const buckets = new Map();
  for (const name of group.names) {
    const label = assignmentLabel(group.course, name) || "Supporting files";
    if (!buckets.has(label)) buckets.set(label, []);
    buckets.get(label).push(name);
  }
  const items = [];
  for (const [label, names] of buckets) {
    const id = group.id + "/" + termId(label);
    const child = {
      id,
      label,
      names,
      course: group.course,
      packages: [],
      assignment: true,
    };
    collections.set(id, child);
    items.push(child);
  }
  return items.sort(
    (a, b) =>
      Number(a.label === "Supporting files") -
        Number(b.label === "Supporting files") ||
      a.label.localeCompare(b.label, "en", { numeric: true }),
  );
}

function collectionLink(item, html, cls = "") {
  return `<a class="${cls}" href="#preview" aria-haspopup="dialog" data-preview="${item.id}">${html}</a>`;
}
function inside(c) {
  const { work, weeks } = courseFolders(c);
  const cover = covers[courses.indexOf(c)];
  function tile(item, i, weekly = false) {
    const seed = (cover + i * 5 + (weekly ? 3 : 0)) % 16;
    const face = folder(
      item.label,
      countGroup(item.names.length, "file"),
      [seed, (seed + 7) % 16, (seed + 11) % 16],
      weekly ? Math.floor(i / 2) + 1 : [0, 2, 1, 3, 4][i],
    );
    return collectionLink(
      item,
      face + (weekly ? `<span class="topic">${esc(item.topic)}</span>` : ""),
      "tile",
    );
  }
  return `<div class="course-folders">
 <div class="folders shortcuts" aria-label="Assignments and assessments" style="--cols:${work.length}">${work.map((item, i) => tile(item, i)).join("")}</div>
 <div class="week-head"><h2>Weekly folders</h2><button data-jump="study-guide">Study guide ↓</button></div>
 <div class="folders week-grid" aria-label="Weekly materials">
 ${weeks.map((item, i) => tile(item, i, true)).join("")}
 ${previewLink(c.archive, folder("Archive", countGroup(c.originals.length, "file"), [3, cover, 1], 0) + '<span class="topic">All original files</span>', "tile")}
 </div></div>`;
}
function detail(c) {
  main.innerHTML = `<a class="back" href="${term !== "All quarters" ? "#quarter/" + termId(term) : "#" + page}">← Back to ${page === "saved" ? "saved courses" : term !== "All quarters" ? term : "catalog"}</a>
 <p class="tag">${c.code} · ${c.term}</p><h1>${esc(c.title)}</h1>
 <div class="links"><button data-jump="library">Browse all files (${c.study.length + c.originals.length}) ↓</button>
 <button data-jump="assessments">Assessments &amp; projects ↓</button>
 ${previewLink(c.guide + "/README.md", "Setup and lab")}<a href="#downloads">Downloads</a></div>
 ${inside(c)}<div class="detail"><section class="panel" id="study-guide" tabindex="-1"><h2>Weekly study guide</h2><p class="sub">Try each question before opening the worked answer. The order is suggested. Related archive files can include later practice and revisions.</p><br>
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
  settle();
  const [route, id] = location.hash.slice(1).split("/");
  const c = route === "course" && courses.find((c) => c.id === id);
  if (!c) {
    const next = ["downloads", "saved"].includes(route) ? route : "courses";
    const newTerm =
      route === "quarter"
        ? terms.find((t) => termId(t) === id) || "All quarters"
        : "All quarters";
    if (page !== next || newTerm !== term) query = "";
    term = newTerm;
    page = next;
  }
  chromeUI(c);
  if (c) detail(c);
  else if (page === "downloads") {
    main.innerHTML = `<h1>Downloads</h1><p class="sub">Extract the ZIPs inside the repository’s archive folder to restore the course inputs.</p>
 <div class="links">${previewLink(repo + "/blob/main/archive/DOWNLOADS.md", "Setup instructions")}${previewLink(repo + "/blob/main/archive/SHA256SUMS", "SHA-256 checksums")}</div>
 <div class="panel">${downloads.map((d) => bundleRow(d, "item")).join("")}</div>
 <div class="panel"><h2>Quarter guides and shared tools</h2><ul class="file-list">${catalog.shared.map((path) => fileRow(repo + "/tree/main", path, "Archive")).join("")}</ul></div>`;
  } else listing();
  document.title =
    main.querySelector("h1").firstChild.textContent + " · MSCS Learn";
  scroller.scrollTo(0, 0);
}
workspace.addEventListener("click", (e) => {
  const b = e.target.closest("button,a");
  if (!b) return;
  const { go, view: v, save, term: t } = b.dataset;
  if (go) {
    history.go(Number(go));
    return;
  }
  if (v) {
    view = v;
    store("view", v);
    results();
    scroller.scrollTop = 0;
  }
  if (
    b.matches("[data-preview],[data-bundle]") ||
    e.defaultPrevented ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey
  )
    return;
  if (t || b.getAttribute("href")?.startsWith("#")) {
    e.preventDefault();
    const target = t && t !== "All quarters" ? "#quarter/" + termId(t) : b.hash;
    if (target === "#courses" && !b.classList.contains("back")) query = "";
    navigate(target);
    return;
  }
  if (save) {
    if (saved.has(save)) saved.delete(save);
    else saved.add(save);
    store("saved", [...saved]);
    if (page === "saved") results();
    else {
      b.setAttribute("aria-pressed", saved.has(save));
      b.title = saved.has(save) ? "Remove bookmark" : "Save course";
    }
  }
});
function navigate(target) {
  if (target !== (location.hash || "#courses")) {
    visits.splice(cursor + 1, Infinity, target);
    history.pushState({ index: ++cursor }, "", target);
  }
  render();
  main.focus({ preventScroll: true });
}
window.onhashchange = () => {
  const target = location.hash || "#courses";
  const index = history.state?.index;
  if (visits[index] === target) cursor = index;
  else {
    visits.splice(cursor + 1, Infinity, target);
    history.replaceState({ index: ++cursor }, "");
  }
  render();
  main.focus({ preventScroll: true });
};
const showWorkspace = () => {
  workspace.hidden = false;
  restore.hidden = true;
  main.focus({ preventScroll: true });
};
document.querySelector("#maximize").onclick = (e) => {
  const full = workspace.classList.toggle("expanded");
  e.currentTarget.setAttribute(
    "aria-label",
    full ? "Restore window size" : "Maximize library",
  );
  e.currentTarget.title = full ? "Restore window size" : "Maximize";
};
for (const mode of ["close", "minimize"])
  document.getElementById(mode).onclick = () => {
    if (mode === "close") {
      query = "";
      navigate("#courses");
    }
    restore.hidden = false;
    restore.classList.toggle("dock", mode === "minimize");
    workspace.hidden = true;
    restore.focus();
  };
restore.onclick = showWorkspace;
window.addEventListener("keydown", (e) => {
  if (document.querySelector("dialog[open]")) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    showWorkspace();
    document.querySelector("#bar input").select();
  }
});
let hovered;
function settle() {
  if (!hovered) return;
  hovered.classList.remove("lift");
  hovered.style.removeProperty("--mx");
  hovered.style.removeProperty("--my");
  hovered = null;
}
document.addEventListener("pointermove", (e) => {
  if (e.pointerType === "touch") return;
  const tile = e.target.closest(".tile");
  if (tile !== hovered) settle();
  if (!tile) return;
  hovered = tile;
  const rect = tile.getBoundingClientRect();
  tile.style.setProperty(
    "--mx",
    ((e.clientX - rect.left) / rect.width - 0.5).toFixed(2),
  );
  tile.style.setProperty(
    "--my",
    ((e.clientY - rect.top) / rect.height - 0.5).toFixed(2),
  );
  tile.classList.add("lift");
});
main.addEventListener("pointerleave", settle);
document
  .querySelector("#file-content")
  .addEventListener("pointerleave", settle);
scroller.addEventListener("scroll", settle, { passive: true });
main.addEventListener("click", (e) => {
  const tile = e.target.closest("a.tile");
  if (
    !tile ||
    e.metaKey ||
    e.ctrlKey ||
    e.shiftKey ||
    e.altKey ||
    e.defaultPrevented ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  if (tile.dataset.preview) {
    settle();
    return;
  }
  e.preventDefault();
  const url = tile.hash;
  tile.classList.add("opening");
  setTimeout(
    () => {
      if (tile.isConnected) navigate(url);
    },
    matchMedia("(hover: none)").matches ? 320 : 190,
  );
});
render();

// Quick Look keeps the current folder and scroll position intact.
const peek = document.querySelector("#peek");
peek.querySelector("button").onclick = () => peek.close();
peek.addEventListener("click", (e) => {
  if (e.target.closest("a")) peek.close();
});
window.addEventListener("hashchange", () => peek.close());
function quickLook(link) {
  const [type, id] = link.hash.slice(1).split("/");
  const course = courses.find((c) => c.id === id);
  const quarter = terms.find((t) => termId(t) === id);
  if (!course && !quarter) return;
  peek.querySelector("h2").textContent = course
    ? course.code + " · " + course.title
    : quarter;
  const contents = peek.querySelector("#peek-list");
  if (type === "quarter") {
    contents.innerHTML = byTerm(quarter)
      .map(
        (c) =>
          `<a href="#course/${c.id}"><span class="cover thumb" style="${art(covers[courses.indexOf(c)])}"></span><span>${esc(c.title)}<small>${c.code} · ${total(c)} files</small></span>${icon("right", 16)}</a>`,
      )
      .join("");
  } else {
    contents.innerHTML =
      courseFolders(course)
        .work.map((item) =>
          collectionLink(item, esc(item.label + " · " + item.topic)),
        )
        .join("") +
      previewLink(course.archive, "Archive") +
      `<a href="${link.hash}">Open course →</a>`;
  }
  peek.showModal();
}
document.addEventListener("keydown", (e) => {
  if (peek.open) {
    if (e.key === " " && !e.repeat) {
      e.preventDefault();
      peek.close();
    }
    return;
  }
  if (
    e.metaKey ||
    e.altKey ||
    e.ctrlKey ||
    (document.querySelector("#viewer").open &&
      !e.target.closest("#viewer .tile"))
  )
    return;
  const link = e.target.closest(".tile,.course-row>a,a[data-preview]");
  if (!link || (link.matches("button") && e.key === " ")) return;
  if (e.key === " ") {
    e.preventDefault();
    if (!e.repeat)
      link.hasAttribute("data-preview") ? link.click() : quickLook(link);
    return;
  }
  const grid = link.closest(".folders");
  if (!grid) return;
  const cols = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
  const step = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowDown: cols,
    ArrowUp: -cols,
  }[e.key];
  if (!step) return;
  e.preventDefault();
  const tiles = [...grid.querySelectorAll(".tile")];
  tiles[tiles.indexOf(link) + step]?.focus();
});

// Only accept courses being dragged from this library.
let dragged;
const nav = document.querySelector("nav");
function clearDrag() {
  dragged = null;
  nav.querySelector('[href="#saved"]').classList.remove("drop-target");
}
main.addEventListener("dragstart", (e) => {
  const link = e.target.closest(".card>a");
  if (!link) return;
  dragged = link.parentElement.querySelector("[data-save]");
  e.dataTransfer.effectAllowed = "copy";
  nav.querySelector('[href="#saved"]').classList.add("drop-target");
});
document.addEventListener("dragend", clearDrag);
nav.addEventListener("dragover", (e) => {
  if (!dragged || !e.target.closest('[href="#saved"]')) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = "copy";
});
nav.addEventListener("drop", (e) => {
  if (!dragged || !e.target.closest('[href="#saved"]')) return;
  e.preventDefault();
  if (!saved.has(dragged.dataset.save)) dragged.click();
  clearDrag();
});
document.querySelector("#bar").ondblclick = (e) => {
  if (
    !e.target.closest("a,button,label") &&
    matchMedia("(min-width:761px)").matches
  )
    document.querySelector("#maximize").click();
};
