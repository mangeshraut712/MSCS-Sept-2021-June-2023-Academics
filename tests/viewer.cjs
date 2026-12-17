// Serve docs over HTTP before running this test. Pass --all only for a local server.
const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { createHash } = require("node:crypto");
const base = process.argv[2] || "http://127.0.0.1:8000/";
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  try {
    const p = await b.newPage({ viewport: { width: 1280, height: 820 } });
    const errors = [];
    p.setDefaultTimeout(20000);
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("console", (e) => {
      if (e.text().startsWith("Preview error")) errors.push(e.text());
    });
    await p.goto(base + "#course/cs543-operating-systems");
    await p.locator(".shortcuts .tile").first().click();
    const unzip = require("../docs/vendor/fflate.js").unzipSync;
    async function checkZip(paths, base = "", filename) {
      // Pace bulk local downloads so Chrome can process each save.
      if (process.argv.includes("--all")) await p.waitForTimeout(130);
      const event = p.waitForEvent("download");
      await p.click("#get-file");
      const download = await event;
      if (filename) assert.equal(download.suggestedFilename(), filename);
      const files = unzip(readFileSync(await download.path()));
      assert.deepEqual(Object.keys(files).sort(), paths.slice().sort());
      for (const path of paths)
        assert(readFileSync(base + path).equals(files[path]), path);
    }
    const back = p.getByRole("button", { name: "← Back" });
    const assignment = p.locator('#viewer .tile[title="Assignment 1"]');
    await assignment.hover();
    await p.waitForSelector("#viewer .tile.lift");
    await assignment.press("Space");
    await p.waitForSelector("#viewer .file-row");
    const files = await p
      .locator("#viewer .open-file")
      .evaluateAll((links) => links.map((a) => a.dataset.preview));
    assert(files.includes("archive/Winter 2023/CS543/A1/dis.c"));
    assert(
      files.includes(
        "05-winter-2023/cs543-operating-systems/coursework/A1/dis.c.patch",
      ),
    );
    await checkZip(files);
    await back.click();
    await p.fill("#viewer .folder-search", "no-such-file-123");
    assert.equal(await p.locator("#viewer .file-row:visible").count(), 0);
    await p.fill("#viewer .folder-search", "build");
    assert((await p.locator("#viewer .file-row:visible").count()) > 0);
    await p.locator("#viewer .open-file").first().click();
    await back.click();
    assert.equal(await p.inputValue(".folder-search"), "build");
    await p.click("#close-file");
    await p.locator(".shortcuts .tile").filter({ hasText: "Midterm" }).click();
    const paper = "archive/Winter 2023/CS543/Written work/Midterm OS.docx";
    const study =
      "05-winter-2023/cs543-operating-systems/coursework/written.md";
    await checkZip([paper, study], "", "cs543-operating-systems-midterm.zip");
    const archived = p.locator('#viewer .material-folders [title="Archive"]');
    await archived.hover();
    await p.waitForSelector("#viewer .material-folders .lift");
    await archived.press("Space");
    await checkZip(
      ["Midterm OS.docx"],
      paper.slice(0, paper.lastIndexOf("/") + 1),
      "cs543-operating-systems-midterm-archive.zip",
    );
    await p
      .locator('#viewer .file-row[data-source="Archive"] .preview')
      .first()
      .click();
    await p.waitForSelector("#viewer canvas");
    await p.getByRole("button", { name: "Next", exact: true }).click();
    await p.waitForSelector('canvas[aria-label="Page 2"]');
    const download = p.waitForEvent("download");
    await p.click("#get-file");
    const file = await download;
    assert.equal(file.suggestedFilename(), "Midterm OS.docx");
    assert(
      readFileSync(await file.path()).equals(
        readFileSync("archive/Winter 2023/CS543/Written work/Midterm OS.docx"),
      ),
    );
    await p.getByRole("button", { name: "← Back" }).click();
    await p.waitForSelector("#viewer .file-row");
    await back.click();
    await p
      .locator('#viewer .material-folders [title="Study edition"]')
      .click();
    await p.locator("#viewer .open-file").click();
    await p.waitForSelector("#viewer .reading");
    await p.keyboard.press("Escape");
    await p.click("section>details:first-of-type>summary");
    await p.getByText("Week notes", { exact: true }).first().click();
    await p.waitForSelector("#viewer .reading");
    await p.click("#close-file");
    await p.getByText("Course material", { exact: true }).first().click();
    await p.waitForSelector("#viewer .file-row");
    const folder = p.waitForEvent("download");
    await p.click("#get-file");
    assert.equal(
      readFileSync(await (await folder).path()).readUInt16LE(),
      0x4b50,
    );
    await p.locator("#viewer .open-file").first().click();
    await p.click("#viewer-tools button");
    await p.waitForSelector("#viewer .file-row");
    await p.click("#close-file");
    await p.goto(base + "#course/cs510-artificial-intelligence");
    await p.locator(".week-grid a").last().click();
    await p.locator('#viewer .tile[title="AI Rubix Cube"]').click();
    await p.locator('#viewer .tile[title="Part 1"]').click();
    const cube = "archive/Fall 2021/AI/AI Rubix Cube/Part 1/";
    await checkZip(["RubiksCube.py", "run.sh"], cube);
    await p
      .locator("#viewer .open-file")
      .filter({ hasText: "RubiksCube.py" })
      .click();
    await p.waitForSelector("#viewer pre");
    const raw = p.waitForEvent("download");
    await p.click("#get-file");
    assert(
      readFileSync(await (await raw).path()).equals(
        readFileSync(cube + "RubiksCube.py"),
      ),
    );
    for (const label of ["Part 1", "AI Rubix Cube", "Archive"]) {
      await back.click();
      assert.equal(await p.innerText("#file-name"), label);
    }
    await p.click("#close-file");
    // A previous close must not cancel a newly opened async preview.
    await p.evaluate(async () => {
      const path = Object.keys(catalog.assets).find((n) =>
        n.endsWith(".ipynb"),
      );
      const loading = openPreview(path);
      viewer.dispatchEvent(new Event("close"));
      await loading;
      if (!getFile.download || !content.querySelector("pre"))
        throw Error("Reopened preview was cleared");
      viewer.close();
    });
    const all = process.argv.includes("--all");
    if (all)
      assert(["localhost", "127.0.0.1"].includes(new URL(base).hostname));
    const paths = await p.evaluate((full) => {
      const files = Object.keys(catalog.assets);
      if (full) return files;
      const choices = [
        ".ipynb",
        ".svg",
        ".jpg",
        ".png",
        ".gif",
        ".pdf",
        ".mat",
        ".db",
        ".p",
        ".jar",
        ".xlsx",
        ".pptx",
        ".rtf",
        ".py",
        ".csv",
        ".html",
        ".java",
        ".c",
        ".sql",
        ".m",
        ".md",
      ];
      return choices.map((ext) => files.find((n) => n.endsWith(ext)));
    }, all);
    await p.setViewportSize({ width: 390, height: 844 });
    for (let i = 0; i < paths.length; i += 35) {
      const batch = paths.slice(i, i + 35);
      const hashes = await p.evaluate(async (paths) => {
        const result = [];
        for (const path of paths) {
          await openPreview(path);
          const image = content.querySelector("img");
          if (image) await image.decode();
          if (
            !content.childElementCount ||
            content.textContent.startsWith("Preview unavailable") ||
            getFile.download !== path.split("/").at(-1)
          )
            throw Error(path);
          if (viewer.scrollWidth > viewer.clientWidth + 1)
            throw Error("overflow " + path);
          result.push(getFile.href.split("/").at(-1));
        }
        return result;
      }, batch);
      for (const [j, path] of batch.entries())
        assert.equal(
          hashes[j],
          createHash("sha256").update(readFileSync(path)).digest("hex") +
            ".bin",
        );
    }
    await p.click("#close-file");
    if (all) {
      const courseList = await p.evaluate(() =>
        catalog.courses.map((c) => ({
          id: c.id,
          term: c.term,
          originals: c.originals,
          archive: localPath(c.archive),
        })),
      );
      let zipCount = 0,
        sectionCount = 0;
      for (const c of courseList) {
        await p.goto(base + "#course/" + c.id);
        await p.waitForFunction(
          (id) =>
            document.querySelector(".shortcuts a")?.dataset.preview ===
            "@" + id + "/assignments",
          c.id,
        );
        await p.locator(".week-grid a").last().click();
        await checkZip(c.originals, c.archive + "/");
        await p.click("#close-file");
        await p.locator(".shortcuts a").first().click();
        const groups = await p
          .locator("#viewer .directory .tile")
          .evaluateAll((links) =>
            links.map((link) => collections.get(link.dataset.preview).names),
          );
        assert(groups.length > 1);
        for (const [i, names] of groups.entries()) {
          await p.locator("#viewer .directory .tile").nth(i).click();
          await checkZip(names);
          await back.click();
        }
        await p.click("#close-file");
        // Drive each week and assessment through its actual on-site ZIP control.
        const sections = await p
          .locator(".course-folders [data-preview]")
          .evaluateAll((links) =>
            links
              .map((l) => l.dataset.preview)
              .filter(
                (id) => id.startsWith("@") && !id.endsWith("/assignments"),
              ),
          );
        for (const id of sections) {
          const branches = await p.evaluate((id) => {
            document.querySelector('[data-preview="' + id + '"]').click();
            return [
              ...document.querySelectorAll("#viewer .material-folders .tile"),
            ].map((a) => {
              const g = collections.get(a.dataset.preview);
              return {
                base: g.base + "/",
                files: g.names.map((n) => n.slice(g.base.length + 1)),
              };
            });
          }, id);
          assert.equal(branches.length, id.includes("/week-") ? 3 : 2, id);
          for (const [index, branch] of branches.entries()) {
            await p.evaluate(
              (i) =>
                document
                  .querySelectorAll("#viewer .material-folders .tile")
                  [i].click(),
              index,
            );
            await checkZip(branch.files, branch.base);
            await p.evaluate(() =>
              document.querySelector("#viewer-tools button").click(),
            );
            sectionCount++;
          }
          await p.evaluate(() => document.querySelector("#close-file").click());
        }
        zipCount += groups.length + 1;
        console.log(c.term, c.id, groups.length + 1, "ZIPs verified");
      }
      console.log(
        sectionCount,
        "weekly and assessment subfolder ZIPs verified",
      );
      console.log(
        zipCount,
        "assignment, supporting and archive ZIPs matched local files",
      );
    }
    await p.goto(base + "#downloads");
    await p.getByRole("heading", { name: "Downloads", exact: true }).waitFor();
    const packs = p.locator(".bundle .preview");
    await packs.first().waitFor();
    assert.equal(await packs.count(), 8);
    for (const pack of await packs.all()) {
      await pack.click();
      await p.waitForSelector(".package-files li");
      assert((await p.getAttribute("#get-file", "href")).endsWith(".zip"));
      await p.click("#close-file");
    }
    assert.equal(p.url(), base + "#downloads");
    assert.deepEqual(errors, []);
    console.log(
      "PASS",
      paths.length,
      "file previews, eight package previews, original and folder downloads.",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
