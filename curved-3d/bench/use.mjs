/** Uses the view as a visitor would: opens it with its motion, scrolls, points, clicks, resizes, goes back. */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = dirname(fileURLToPath(import.meta.url));
const names = process.argv.slice(2);
const sites = JSON.parse(readFileSync(join(here, 'sites.json'), 'utf8')).filter((s) => !names.length || names.includes(s.name));
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const kit = (file) => readFileSync(join(here, '..', 'dist', file), 'utf8');
async function use(site) {
  const page = await browser.newPage({ viewport: { width: 1100, height: 760 } });
  const said = {};
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 160)));
  await page.route('**/__curved/*', (route) => route.fulfill({ contentType: 'text/javascript', body: kit(route.request().url().split('/').pop()) }));
  await page.goto(site.url, { waitUntil: 'load' });
  await page.waitForTimeout(1500);
  await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d(${JSON.stringify(site.settings)});` });
  await page.waitForFunction(() => window.view);
  errors.length = 0;
  await page.evaluate(() => {
    window.styles = document.documentElement.getAttribute('style') + document.body.getAttribute('style') + document.documentElement.className;
    window.presses = [];
    document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href]'); if (a) { window.presses.push(a.href); e.preventDefault(); e.stopPropagation(); } }, true);
    return window.view.open();
  });
  await page.waitForTimeout(4000);
  const track = () => page.evaluate(() => document.querySelector('curved-3d').shadowRoot.querySelector('.track').scrollTop);
  await page.mouse.move(500, 420);
  await page.mouse.wheel(0, 500);
  await page.waitForTimeout(900);
  said.wheel = await track();
  said.follows = await page.evaluate(() => scrollY);
  await page.keyboard.press('PageDown');
  await page.waitForTimeout(2500);
  said.keys = await track();
  // Points across the sheet until something answers, then clicks it.
  for (let y = 200; y < 700 && !said.hot; y += 22) for (let x = 330; x < 800 && !said.hot; x += 60) {
    await page.mouse.move(x, y);
    await page.waitForTimeout(45);
    if (await page.evaluate(() => document.querySelector('curved-3d').shadowRoot.querySelector('.root').hasAttribute('data-hot'))) said.hot = [x, y];
  }
  if (said.hot) {
    await page.mouse.click(...said.hot);
    await page.waitForTimeout(300);
    said.pressed = await page.evaluate(() => window.presses);
  }
  const list = await page.evaluate(() => { const b = [...document.querySelector('curved-3d').shadowRoot.querySelectorAll('nav button')].at(-1); b.click(); return b.textContent; });
  await page.waitForTimeout(1500);
  said.list = [list, await track()];
  await page.setViewportSize({ width: 820, height: 760 });
  await page.waitForTimeout(1200);
  said.resized = (await page.evaluate(() => window.view.report()))?.sheet;
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => !document.querySelector('curved-3d'), null, { timeout: 15000 }).catch(() => (said.stuck = true));
  said.same = await page.evaluate(() => window.styles === document.documentElement.getAttribute('style') + document.body.getAttribute('style') + document.documentElement.className);
  // And once more, to see nothing is left over.
  said.again = await page.evaluate(() => window.view.open());
  await page.close();
  console.log(site.name, JSON.stringify({ ...said, errors }));
}
await Promise.all(sites.map((site) => use(site).catch((e) => console.log(site.name, 'FAILED', e.message.slice(0, 300)))));
await browser.close();
