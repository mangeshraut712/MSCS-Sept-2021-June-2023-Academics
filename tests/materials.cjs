// Compare the rendered links with Git, independent of the generated file counts.
const { chromium } = require("playwright-core");
const { execFileSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const assert = require("node:assert/strict");
const files = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
  .split("\0")
  .filter(Boolean);
const relevant = new Set(
  files.filter((f) => /^(archive|0[1-6]-[^/]+\/[^/]+)\//.test(f)),
);
const browserBase =
  "https://github.com/mangeshraut712/MSCS-Sept-2021-June-2023-Academics/";
const expected = new Set(
  files.filter((f) => /^archive\/|^0[1-6]-[^/]+\/[^/]+\//.test(f)),
);
const found = new Set(),
  packages = new Set(),
  seen = new Set();
function checkLink(href, kind) {
  assert(href.startsWith(browserBase + kind + "/"), href);
  const path = decodeURIComponent(
    href.slice((browserBase + kind + "/").length),
  );
  assert(expected.has(path), path);
  return path;
}
function checkRows(rows) {
  for (const [href, raw] of rows) {
    const path = checkLink(href, "blob/main");
    assert.equal(checkLink(raw, "raw/refs/heads/main"), path);
    found.add(path);
  }
}
async function fileLinks(locator) {
  return locator.evaluateAll((els) =>
    els.map((e) => [
      e.querySelector(".open-file").href,
      e.querySelector(".raw").href,
    ]),
  );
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
    let weeks = 0,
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
          for (const group of document.querySelectorAll(".related")) {
            group.querySelector("summary").click();
            if (
              !group.open ||
              !group
                .querySelector(".file-row[data-source=Archive] a")
                .getClientRects().length
            )
              throw Error("Missing related material");
            summary.push(group.querySelectorAll("li").length);
          }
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
        const related = await fileLinks(p.locator(".related li"));
        await p.click('[data-jump="library"]');
        const links = await fileLinks(p.locator("#library li"));
        assert(links.length);
        checkRows(links);
        const visiblePaths = new Set(links.map((pair) => pair[0]));
        for (const [href, raw] of related) {
          assert(visiblePaths.has(href), href);
          assert.equal(
            checkLink(href, "blob/main"),
            checkLink(raw, "raw/refs/heads/main"),
          );
        }
        for (const name of await p
          .locator("#library .package")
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
      .locator(".item")
      .evaluateAll((els) => els.map((a) => a.href));
    assert.equal(links.length, 8);
    assert.deepEqual(packages, new Set(links));
    assert.equal(seen.size, 17);
    assert.equal(weeks, 187);
    assert.deepEqual(found, expected);
    assert.deepEqual(errors, []);
    console.log({ weeks, tests, files: found.size, downloads: packages.size });
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
