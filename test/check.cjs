/*
 * End-to-end check: makes the bookmark on index.html the way a person would,
 * then runs it on test/mock-banner.html like a click on the bookmarks bar.
 *
 *   npm install          (once, gets Playwright)
 *   npm test
 */
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const root = path.join(__dirname, '..');
const pageUrl = pathToFileURL(path.join(root, 'index.html')).href;
const mockUrl = pathToFileURL(path.join(__dirname, 'mock-banner.html')).href;

let failed = 0;
function expect(name, ok, detail) {
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : '  -> ' + JSON.stringify(detail)));
  if (!ok) failed += 1;
}

async function makeBookmark(browser, crns, submit, lang) {
  const page = await browser.newPage();
  await page.goto(pageUrl);
  if (lang === 'ar' && (await page.locator('html').getAttribute('lang')) !== 'ar') await page.click('#lang');
  if (lang === 'en' && (await page.locator('html').getAttribute('lang')) !== 'en') await page.click('#lang');
  await page.fill('#crns', crns);
  if (!submit) await page.uncheck('#submit');
  const href = await page.getAttribute('#bm', 'href');
  const name = await page.textContent('#bm');
  const chips = await page.locator('.chip').allTextContents();
  await page.reload();
  const tickedAfterReload = await page.isChecked('#submit');
  await page.close();
  return { href, name, chips, tickedAfterReload };
}

async function runOnMock(browser, href) {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  await page.goto(mockUrl);
  await page.evaluate(h => { window.location.href = h; }, href);
  await page.waitForFunction(() => {
    const box = document.getElementById('crn-quick-add-status');
    return box && window.__crnQuickAddBusy === false;
  }, null, { timeout: 30000 });
  const result = await page.evaluate(() => ({
    log: window.log,
    rows: Array.from(document.querySelectorAll('#rows tr')).map(tr => tr.children[0].textContent + ':' + tr.children[1].textContent),
    status: document.getElementById('crn-quick-add-status').innerText
  }));
  await page.close();
  result.errors = errors;
  return result;
}

(async () => {
  const browser = await chromium.launch();
  try {
    const a = await makeBookmark(browser, '20145, 20388\n21507 22019 20145 99', true, 'en');
    expect('page reads 4 unique CRNs and drops the 2-digit one', a.chips.join(' ') === '20145 20388 21507 22019', a.chips);
    expect('bookmark is a javascript: link', /^javascript:void\(/.test(a.href || ''), (a.href || '').slice(0, 40));

    const r1 = await runOnMock(browser, a.href);
    expect('all 4 CRNs land in the summary', r1.rows.length === 4, r1.rows);
    expect('Submit pressed once, after all 4', r1.log.filter(l => l.startsWith('submit')).join() === 'submit:4', r1.log);
    expect('rows registered', r1.rows.every(r => r.endsWith(':Registered')), r1.rows);
    expect('never presses Sign out, Remove or Add Another', !r1.log.some(l => /signOut|remove|addAnother/.test(l)), r1.log);
    expect('no page errors', r1.errors.length === 0, r1.errors);

    const b = await makeBookmark(browser, '20145 11111 21507', false, 'ar');
    expect('practice bookmark has its own name', b.name === '\u26a1 تجربة' && a.name === '\u26a1 Add my CRNs', [a.name, b.name]);
    expect('Submit box is ticked again on the next visit', b.tickedAfterReload === true, b.tickedAfterReload);
    const r2 = await runOnMock(browser, b.href);
    expect('practice run: no Submit', !r2.log.some(l => l.startsWith('submit')), r2.log);
    expect('closed CRN reported, others still added', r2.rows.length === 2 && /11111/.test(r2.status), { rows: r2.rows, status: r2.status });
    expect('status box speaks Arabic', /أُضيف/.test(r2.status), r2.status);
    expect('never presses Sign out', !r2.log.includes('signOut'), r2.log);

    const c = await makeBookmark(browser, '11111', true, 'en');
    const r3 = await runOnMock(browser, c.href);
    expect('nothing added: Submit not pressed', !r3.log.some(l => l.startsWith('submit')) && /Nothing was added/.test(r3.status), { log: r3.log, status: r3.status });
  } finally {
    await browser.close();
  }
  console.log(failed ? failed + ' failed' : 'all passed');
  process.exit(failed ? 1 : 0);
})();
