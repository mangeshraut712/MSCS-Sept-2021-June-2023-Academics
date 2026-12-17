const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
(async () => {
  const b = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await b.newPage({ viewport: { width: 1366, height: 870 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(
      process.argv[2] || "file://" + process.cwd() + "/docs/index.html",
    );
    await p.waitForSelector(".card", { timeout: 10000 });
    const cards = p.locator(".card");
    const base = p.url().split("#")[0];
    p.setDefaultTimeout(8000);
    for (const width of [1366, 390, 320, 768, 1024]) {
      await p.setViewportSize({ width, height: 870 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    assert.equal(await cards.count(), 17);
    for (const [i, n] of [17, 4, 4, 3, 2, 3, 1].entries()) {
      await p.locator("[data-term]").nth(i).click();
      assert.equal(await cards.count(), n);
    }
    await p.locator("[data-term]").first().click();
    await p.fill("input", "cs543");
    assert.equal(await cards.count(), 1);
    await p.click(".save");
    await p.click('a[href="#saved"]');
    await p.reload();
    assert.equal(await cards.count(), 1);
    await p.click("[data-view=list]");
    await p.click(".card a");
    await p.waitForSelector("aside");
    assert.equal(await p.locator("section>details").count(), 11);
    await p.locator("summary").first().click();
    await p.locator("details details summary").first().click();
    assert(await p.locator("details details p").first().isVisible());
    await p.click(".back");
    await p.click(".save");
    assert.equal(await cards.count(), 0);
    await p.click('a[href="#downloads"]');
    await p.waitForSelector(".item");
    assert.equal(await p.locator(".item").count(), 8);
    await p.click('nav a[href="#courses"]');
    await p.click("[data-view=grid]");
    const links = await p
      .locator(".card>a")
      .evaluateAll((a) => a.map((el) => el.href));
    assert.equal(links.length, 17);
    for (const url of links) {
      await p.goto(url);
      await p.waitForFunction(
        () =>
          document.querySelector("aside") &&
          location.hash.endsWith(
            catalog.courses.find(
              (c) =>
                c.title === document.querySelector("h1").textContent &&
                location.hash.endsWith(c.id),
            )?.id,
          ),
      );
      assert.equal(await p.locator("section>details").count(), 11);
      assert((await p.locator("aside a").count()) >= 3);
    }
    await p.goto(base + "#courses");
    await p.fill("input[type=search]", "Hough");
    assert.equal(await cards.count(), 1);
    await p.click(".card a");
    await p.waitForSelector('details[open] [data-week="5"]');
    assert(
      await p
        .locator("h1")
        .innerText()
        .then((t) => t.includes("Computer Vision")),
    );
    await p.setViewportSize({ width: 390, height: 844 });
    for (const id of ["cs521-recursion", "cs521-algorithms"]) {
      await p.goto(base + "#course/" + id);
      await p.waitForSelector("#resume");
      await p.click("#resume");
      const first = p.locator('[data-week="0"]');
      assert.equal(await first.isChecked(), false);
      await first.focus();
      await p.keyboard.press("Space");
      await p.reload();
      assert(await first.isChecked());
      assert.equal(await p.locator("#progress").getAttribute("value"), "1");
      await p.click("#resume");
      assert(await p.locator('[data-week="1"]').isVisible());
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    await p.goto(base + "#course/cs521-recursion");
    await p.locator("section>details>summary").first().click();
    await p.locator('[data-week="0"]').uncheck();
    assert.equal(await p.locator("#progress").getAttribute("value"), "0");
    assert.deepEqual(errors, []);
    console.log("PASS", base);
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
