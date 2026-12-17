// Compare the rendered links with Git, independent of the generated file counts.
const { chromium } = require("playwright-core");
const { execFileSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean);
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const hashes = new Map();
function checkFile(path, href) {
  assert(expected.has(path), path);
  if (!hashes.has(path))
    hashes.set(
      path,
      createHash("sha256").update(readFileSync(path)).digest("hex"),
    );
  assert.equal(href, "assets/" + hashes.get(path) + ".bin");
}
const expected = new Set(
  files.filter((f) => /^archive\/|^0[1-6]-[^/]+\/[^/]+\//.test(f)),
);
const found = new Set(),
  packages = new Set(),
  seen = new Set();
function checkRows(rows) {
  for (const [path, href] of rows) {
    checkFile(path, href);
    found.add(path);
  }
}
async function fileLinks(locator) {
  return locator.evaluateAll((els) =>
    els.map((e) => [
      e.querySelector(".open-file").dataset.preview,
      e.querySelector(".raw").getAttribute("href"),
    ]),
  );
}
async function checkCourseFolders(p) {
  return p.evaluate(() => {
    const c = catalog.courses.find((c) => location.hash === "#course/" + c.id);
    const work = [...document.querySelectorAll(".shortcuts .tile")];
    const weeks = [...document.querySelectorAll(".week-grid .tile")];
    const archive = weeks.pop();
    const source = (link) =>
      decodeURIComponent(new URL(link).pathname.split("/main/")[1]);
    const root = source(c.archive) + "/";
    const original = c.originals.map((n) => root + n);
    const study = c.study.map((n) => source(c.guide) + "/" + n);
    let nested = 0,
      assignments = 0,
      archives = 0;
    function check(tile, label, entries, resources) {
      const error = (msg) => {
        throw Error(c.id + " " + label + " " + msg);
      };
      if (tile?.querySelector("strong").textContent !== label)
        error("wrong folder");
      const expected = new Set(
        entries.flatMap((e) => e.related.map((i) => original[i])),
      );
      for (const url of resources) {
        const prefix = source(url);
        const files = [...study, ...original].filter(
          (n) => n === prefix || n.startsWith(prefix + "/"),
        );
        if (!files.length) error("unmapped " + prefix);
        files.forEach((n) => expected.add(n));
      }
      tile.click();
      const viewer = document.querySelector("#viewer[open]");
      if (
        !viewer ||
        viewer.querySelector("#get-file").textContent !== "Download ZIP"
      )
        error("no ZIP");
      function walk(directory, depth = 0) {
        if (depth > 30) error("directory loop");
        const rows = [...viewer.querySelectorAll(".file-row")];
        const children = () => [...viewer.querySelectorAll(".directory .tile")];
        const ids = children().map((a) => a.dataset.preview);
        if (!rows.length && !ids.length) error("empty folder " + directory);
        if (!depth && label !== "Archive" && label !== "Assignments") {
          const titles = children().map((el) => el.title);
          const wanted = ["Archive", "Study edition"];
          if (label.startsWith("Week ")) wanted.push("Week notes");
          if (rows.length || titles.join("|") !== wanted.join("|"))
            error("incorrect material folders");
        }
        if (label === "Assignments" && !depth) {
          if (rows.length || ids.length < 2)
            error("missing assignment folders");
          assignments += ids.length;
        }
        if (label === "Archive") {
          const dirs = new Set(
            original
              .filter((n) => n.startsWith(directory + "/"))
              .map((n) => n.slice(directory.length + 1).split("/"))
              .filter((parts) => parts.length > 1)
              .map((parts) => directory + "/" + parts[0]),
          );
          if (ids.length !== dirs.size || ids.some((id) => !dirs.has(id)))
            error("wrong child directories " + directory);
          archives += ids.length;
        }
        for (const row of rows) {
          const path = row.querySelector(".open-file").dataset.preview;
          const download = row.querySelector("a.raw");
          if (depth && label !== "Archive" && label !== "Assignments") {
            const branch = directory
              .slice(tile.dataset.preview.length + 1)
              .split("/")[0];
            const expectedBranch = path.startsWith(root)
              ? "archive"
              : entries[0].page && path === source(entries[0].page)
                ? "notes"
                : "study";
            if (branch !== expectedBranch) error("wrong source " + path);
          }
          if (
            label === "Archive" &&
            path.slice(0, path.lastIndexOf("/")) !== directory
          )
            error("misplaced " + path);
          if (
            !expected.delete(path) ||
            row.querySelector(".preview").dataset.preview !== path ||
            download.download !== path.split("/").pop() ||
            download.getAttribute("href") !==
              "assets/" + catalog.assets[path].key + ".bin"
          )
            error(path);
        }
        for (const id of ids) {
          nested++;
          const link = children().find((a) => a.dataset.preview === id);
          const count = parseInt(
            link.querySelector(".caption").textContent.replaceAll(",", ""),
          );
          const before = expected.size;
          link.click();
          if (viewer.querySelector("#get-file").getAttribute("href") !== "#zip")
            error("missing ZIP " + id);
          walk(id, depth + 1);
          if (before - expected.size !== count) error("wrong file count " + id);
          viewer.querySelector("#viewer-tools button").click();
        }
      }
      walk(tile.dataset.preview);
      if (expected.size) error("unreachable " + [...expected][0]);
      for (const name of entries.flatMap((e) => e.packages)) {
        if (
          ![...viewer.querySelectorAll("[data-bundle]")].some(
            (b) => b.dataset.bundle === name,
          )
        )
          error(name);
      }
      viewer.querySelector("#close-file").click();
    }
    check(work.shift(), "Assignments", c.weeks, [c.files]);
    c.tests.forEach((t, i) => check(work[i], t.label, [t], [t.url]));
    c.weeks.forEach((w, i) =>
      check(weeks[i], "Week " + i, [w], [w.resource, w.page]),
    );
    check(archive, "Archive", [], [c.archive]);
    return {
      roots: weeks.length + work.length + 2,
      nested,
      assignments,
      archives,
    };
  });
}

(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
    p.setDefaultTimeout(10000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    const base =
      process.argv[2] || pathToFileURL(process.cwd() + "/docs/index.html").href;
    await p.goto(base);
    await p.waitForSelector("[data-term]");
    const terms = await p.locator("[data-term]").allTextContents();
    assert.equal(terms.length, 7);
    let folders = 0,
      nested = 0,
      assignments = 0,
      archives = 0,
      weeks = 0,
      tests = 0;
    for (const term of terms.slice(1)) {
      await p.getByRole("button", { name: term, exact: true }).click();
      const ids = await p
        .locator(".card>a")
        .evaluateAll((links) => links.map((a) => a.hash));
      assert(ids.length > 0);
      for (const id of ids) {
        assert(!seen.has(id));
        seen.add(id);
        await p.goto(base + id);
        await p.waitForSelector("#library");
        assert((await p.locator("main>p.tag").innerText()).includes(term));
        const counts = await checkCourseFolders(p);
        folders += counts.roots;
        nested += counts.nested;
        archives += counts.archives;
        assignments += counts.assignments;
        const details = await p.evaluate(() => {
          const summary = [];
          for (const [i, week] of [
            ...document.querySelectorAll("section>details"),
          ].entries()) {
            week.querySelector("summary").click();
            if (
              !week.open ||
              week.querySelector("summary span").textContent !== "Week " + i
            )
              throw Error("Week " + i);
            const answer = week.querySelector("details:not(.related)");
            answer.querySelector("summary").click();
            if (!answer.open || !answer.querySelector("p").innerText.trim())
              throw Error("Worked answer " + i);
          }
          const expectedLinks = [
            ...document.querySelectorAll(
              ".week-grid .tile:not(:last-child),.shortcuts .tile:not(:first-child)",
            ),
          ].map((a) => a.dataset.preview);
          for (const link of document.querySelectorAll(".related")) {
            if (
              !link.getClientRects().length ||
              !expectedLinks.includes(link.dataset.preview)
            )
              throw Error("Missing related material");
            link.click();
            const sources = document.querySelectorAll(
              "#viewer[open] .material-folders .tile",
            );
            if (
              sources[0]?.title !== "Archive" ||
              sources[1]?.title !== "Study edition"
            )
              throw Error("Missing material source");
            summary.push(link.dataset.preview);
            document.querySelector("#close-file").click();
          }
          if (new Set(summary).size !== expectedLinks.length)
            throw Error("Mismatched section links");
          if (document.documentElement.scrollWidth > innerWidth)
            throw Error("Horizontal overflow");
          return {
            weeks: document.querySelectorAll("section>details").length,
            labels: [...document.querySelectorAll("aside a.item small")].map(
              (e) => e.textContent,
            ),
            summary,
          };
        });
        assert.equal(details.weeks, 11);
        assert.deepEqual(details.labels.slice(0, 2), ["Midterm", "Final"]);
        assert(details.labels.some((l) => l.startsWith("Project")));
        assert.equal(details.summary.length, 11 + details.labels.length);
        weeks += 11;
        tests += details.labels.length;
        const related = await p
          .locator(".related")
          .evaluateAll((links) =>
            links.flatMap((a) =>
              collections
                .get(a.dataset.preview)
                .names.map((n) => [n, assetURL(n)]),
            ),
          );
        await p.click('[data-jump="library"]');
        const links = await fileLinks(p.locator("#library li"));
        assert(links.length);
        checkRows(links);
        const visiblePaths = new Set(links.map((pair) => pair[0]));
        for (const [href, raw] of related) {
          assert(visiblePaths.has(href), href);
          checkFile(href, raw);
        }
        for (const name of await p
          .locator("#library .bundle .raw")
          .evaluateAll((els) => els.map((a) => a.href)))
          packages.add(name);
        await p.selectOption("#library select", "Archive");
        await p.fill("#library input", "COURSEWORK.md");
        assert((await p.locator("#library li:visible").count()) > 0);
        assert.equal(
          await p.locator("#library li[data-source=Study]:visible").count(),
          0,
        );
        await p.click('[data-jump="assessments"]');
        assert(await p.locator("#assessments").isVisible());
        await p.click(".back");
        await p.waitForSelector(".card");
      }
      console.log(term, ids.length, "courses checked");
    }
    await p.goto(base + "#downloads");
    await p.waitForSelector(".file-list");
    checkRows(await fileLinks(p.locator(".file-list li")));
    const links = await p
      .locator(".bundle .raw")
      .evaluateAll((els) => els.map((a) => a.href));
    assert.equal(links.length, 8);
    assert.deepEqual(packages, new Set(links));
    assert.equal(seen.size, 17);
    assert.equal(weeks, 187);
    assert.deepEqual(found, expected);
    assert.deepEqual(errors, []);
    assert.equal(folders, 273);
    console.log({
      folders,
      nested,
      assignments,
      archives,
      weeks,
      tests,
      files: found.size,
      downloads: packages.size,
    });
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
