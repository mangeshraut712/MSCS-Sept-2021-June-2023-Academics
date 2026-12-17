const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const [, , app, port] = process.argv;
const origin = 'http://127.0.0.1:' + port;
(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    for (const width of [320, 390, 768, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 800 } });
      page.setDefaultTimeout(4000);
      const errors = [];
      page.on('pageerror', e => errors.push(e.message));
      const watch = target => target.on('response', r => {
        if (!r.ok() && !(r.status() === 409 && r.url() === origin + '/api/update_bikes')) errors.push(r.url());
      });
      watch(page);
      await page.route('**/*', r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
      await page.goto(origin);
      if (app === 'a0') {
        assert.equal(await page.locator('h1').innerText(), 'Hello World!');
        assert.equal(await page.locator('#test-menu-item').innerText(), 'Test');
      } else {
        await page.locator('main a[href="/about"]').click();
        if (width < 768) await page.locator('.navbar-toggler').click();
        const path = app === 'a1' ? '/bikes' : '/rent';
        await page.locator('nav a[href="' + path + '"]').click();
        await page.locator('tbody tr').nth(9).waitFor();
        assert.equal(await page.locator('tbody tr').count(), 10);
      }
      if (app === 'a1') {
        const counts = page.locator('tbody td:last-child');
        assert.deepEqual(await counts.evaluateAll(cells => cells.map(c => Number(c.lastChild.textContent))),
          [2,0,7,3,1,0,8,0,2,5]);
        assert.equal(await counts.first().locator('span').isVisible(), width < 768);
      }
      if (app === 'a2') {
        const last = page.locator('tbody tr').last();
        const rent = last.getByRole('button', {name:/^Rent /});
        await rent.focus();
        const cycle = [[2,'Rent'], [1,'Rent'], [0,'Return'], [1,'Return'], [2,'Return'], [3,'Rent']];
        for (const [n, action] of cycle) {
          await page.keyboard.press('Enter');
          await last.locator('td').nth(2).getByText(String(n), {exact:true}).waitFor();
          assert.equal(await last.locator('button:focus:enabled').innerText(), action);
        }
        const row = page.locator('tbody tr').first();
        const count = n => row.locator('td').nth(2).getByText(String(n), {exact:true}).waitFor();
        await count(3);
        assert(await row.locator('button').last().isDisabled());
        for (const n of [2,1]) {
          await row.locator('button').first().click();
          await count(n);
        }
        const other = await browser.newPage({viewport:{width, height:800}});
        other.setDefaultTimeout(4000);
        watch(other);
        other.on('pageerror', e => errors.push(e.message));
        await other.route('**/*', r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
        await other.goto(origin + '/rent');
        await other.locator('tbody tr').first().locator('td').nth(2).getByText('1',{exact:true}).waitFor();
        const race = async target => {
          const [response] = await Promise.all([
            target.waitForResponse(r => r.url() === origin + '/api/update_bikes'),
            target.locator('tbody tr').first().locator('button').first().click()
          ]);
          const message = response.status() === 409 ? 'Availability changed.' : 'Bike rented.';
          await target.getByRole('status').filter({hasText:message}).waitFor();
          await target.getByText('Unavailable', {exact:true}).waitFor();
          return response.status();
        };
        assert.deepEqual((await Promise.all([race(page), race(other)])).sort(), [200,409]);
        await other.close();
        await page.reload();
        await count(0);
        assert(await row.locator('button').first().isDisabled());
        await row.locator('button').last().click();
        await count(1);
        const reset = page.getByRole('button', {name:'Reset all demo bikes'});
        page.once('dialog', dialog => dialog.dismiss());
        await reset.click();
        await count(1);
        page.once('dialog', dialog => dialog.accept());
        await reset.click();
        await page.getByRole('status').filter({hasText:'All demo bikes restored'}).waitFor();
        await count(3);
        assert.deepEqual(await page.locator('tbody td:nth-child(3)').allTextContents(), Array(10).fill('3'));
      }
      await page.evaluate(() => Promise.all([...document.images].map(i => i.decode())));
      const actual = await page.evaluate(() => document.documentElement.scrollWidth);
      console.log(app,width,actual,errors);
      assert.deepEqual(errors, []);
      assert(actual <= width);
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e => {console.error(e); process.exitCode=1;});
