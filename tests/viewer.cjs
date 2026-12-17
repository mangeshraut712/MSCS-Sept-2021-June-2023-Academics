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
    await p.fill("#viewer .folder-search", "no-such-file-123");
    assert.equal(await p.locator("#viewer .file-row:visible").count(), 0);
    await p.fill("#viewer .folder-search", "build");
    assert((await p.locator("#viewer .file-row:visible").count()) > 0);
    await p.click("#close-file");
    await p.locator(".shortcuts .tile").filter({ hasText: "Midterm" }).click();
    const midtermPaths = await p
      .locator("#viewer .open-file")
      .evaluateAll((links) => links.map((link) => link.dataset.preview));
    const zipEvent = p.waitForEvent("download");
    await p.click("#get-file");
    const zip = await zipEvent;
    assert.equal(
      zip.suggestedFilename(),
      "cs543-operating-systems-midterm.zip",
    );
    const entries = require("../docs/vendor/fflate.js").unzipSync(
      readFileSync(await zip.path()),
    );
    assert.deepEqual(Object.keys(entries).sort(), midtermPaths.sort());
    for (const path of midtermPaths)
      assert(readFileSync(path).equals(entries[path]), path);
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
    await p.goto(base + "#downloads");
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
