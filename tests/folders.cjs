const { chromium, webkit } = require("playwright-core");
const assert = require("node:assert/strict");
const base = process.argv[2] || "http://127.0.0.1:8000/";
(async () => {
  const b = process.argv.includes("--webkit")
    ? await webkit.launch()
    : await chromium.launch({ channel: "chrome" });
  try {
    const errors = [];
    const open = async (opts) => {
      const p = await b.newPage(opts);
      p.setDefaultTimeout(10000);
      p.on("pageerror", (err) => errors.push(err.message));
      await p.goto(base);
      await p.waitForSelector(".quarter");
      await p.waitForFunction(
        () => !document.getAnimations().some((a) => a.playState === "running"),
      );
      return p;
    };
    const p = await open({ viewport: { width: 1390, height: 920 } });
    const first = p.locator(".quarter").first();
    const boxes = () =>
      first
        .locator(".print")
        .evaluateAll((prints) =>
          prints.map((el) => el.getBoundingClientRect().toJSON()),
        );
    const before = await boxes();
    await first.hover();
    await p.waitForSelector(".quarter.lift");
    await p.waitForTimeout(700);
    const after = await boxes();
    assert(
      after[0].x < before[0].x &&
        after[1].y < before[1].y - 40 &&
        after[2].right > before[2].right,
    );
    assert(
      await first.locator("strong").evaluate((el) => {
        const r = el.getBoundingClientRect();
        return (
          document.elementFromPoint(r.x + 5, r.y + 5).closest(".pocket") !==
          null
        );
      }),
    );
    await p.mouse.move(1, 1);
    assert.equal(await p.locator(".lift").count(), 0);
    await first.focus();
    await p.keyboard.press("ArrowRight");
    assert.equal(
      await p.locator(".quarter:focus").getAttribute("href"),
      "#quarter/winter-2022",
    );
    await p.keyboard.press("Space");
    await p.waitForSelector("#peek[open]");
    assert.equal(await p.locator("#peek-list a").count(), 4);
    await p.keyboard.press("Escape");
    await first.click();
    await p.waitForURL("**/#quarter/fall-2021");
    await p.waitForSelector(".course-tile");
    const course = p.locator(".course-tile>a").first();
    await course.dragTo(p.locator('nav a[href="#saved"]'));
    await p.waitForSelector('.save[aria-pressed="true"]');
    await course.press("Space");
    await p.locator("#peek-list a").first().click();
    await p.waitForSelector("#viewer[open]");
    await p.keyboard.press("Escape");
    await course.click();
    await p.waitForSelector(".shortcuts");
    const url = p.url();
    for (const folder of await p.locator(".shortcuts a").all()) {
      await folder.click();
      await p.waitForSelector("#viewer[open]");
      await p.click("#close-file");
      assert.equal(p.url(), url);
    }
    assert.equal(
      await p.locator(".shortcuts a").count(),
      1 + (await p.locator("aside a.item").count()),
    );
    const week = p.locator(".week-grid a").first();
    await week.hover();
    await p.waitForSelector(".week-grid .lift");
    await week.press("Space");
    await p.waitForSelector("#viewer[open]");
    await p.getByRole("button", { name: "Open study guide" }).click();
    assert(
      await p.locator("#study-guide>details[open] [data-week='0']").isVisible(),
    );
    await p.click('[data-go="-1"]');
    await p.waitForSelector(".course-tile");
    await p.click('[data-go="1"]');
    await p.waitForSelector(".shortcuts");
    await p.click("#minimize");
    await p.click("#restore");
    assert.equal(p.url(), url);
    await p.click("#maximize");
    await p.waitForSelector("#window.expanded");
    await p.click("#maximize");
    await p.click("#close");
    await p.click("#restore");
    await p.selectOption(".sort select", "recent");
    assert.equal(await first.getAttribute("href"), "#quarter/spring-2023");
    await p.keyboard.press("Control+k");
    await p.keyboard.type("cs543");
    assert.equal(await p.locator(".card").count(), 1);
    for (const width of [320, 390, 768]) {
      const touch = await open({
        viewport: { width, height: 844 },
        isMobile: true,
        hasTouch: true,
        reducedMotion: width === 320 ? "reduce" : "no-preference",
      });
      const check = async () =>
        assert(
          await touch.evaluate(() =>
            ["#scroll", "#bar", "#window"].every((s) => {
              const el = document.querySelector(s);
              return el.scrollWidth <= el.clientWidth + 1;
            }),
          ),
          String(width),
        );
      await check();
      await touch.locator(".quarter").first().tap();
      await touch.waitForSelector(".course-tile");
      await check();
      await touch.locator(".course-tile>a").first().tap();
      await touch.waitForSelector(".shortcuts");
      await check();
      await touch.locator(".shortcuts a").first().tap();
      await touch.waitForSelector("#viewer[open]");
      await touch.locator('#viewer .tile[title="Cube"]').tap();
      await touch.waitForSelector('#viewer .tile[title="Archive · Part 1"]');
      assert.equal(
        await touch.locator('#viewer .tile[title="Study · Part 1"]').count(),
        1,
      );
      await touch.locator('#viewer .tile[title="Archive · Part 1"]').tap();
      await touch.waitForSelector("#viewer .file-row");
      assert(
        await touch
          .locator("#file-content")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      );
      await touch.tap("#close-file");
      await touch.locator(".week-grid .tile").nth(10).tap();
      await touch.locator('#viewer .tile[title="Week notes"]').tap();
      await touch.locator("#viewer .open-file").tap();
      await touch.waitForSelector("#viewer .reading");
      await touch.tap("#close-file");
      await touch.locator(".shortcuts .tile").last().tap();
      await touch.locator('#viewer .tile[title="Archive"]').tap();
      await touch.waitForSelector("#viewer .directory");
      assert(
        await touch
          .locator("#file-content")
          .evaluate((el) => el.scrollWidth <= el.clientWidth + 1),
      );
      await touch.close();
    }
    assert.deepEqual(errors, []);
    console.log(
      "PASS folder motion, keyboard, Quick Look, drag to save, window controls, history, sorting, search and touch.",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
