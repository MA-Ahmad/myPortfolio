/** Opens pages as they are, without the kit: a picture of each, and the hosts it could not load from. */
import { mkdirSync } from 'node:fs';
import { launch } from './shared.mjs';
const [out, ...urls] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await launch();
await Promise.all(urls.map(async (url) => {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const lost = {};
  page.on('requestfailed', (r) => { const h = r.url().startsWith('http') ? new URL(r.url()).host : ''; if (h) (lost[h] ??= new Set()).add(r.resourceType()); });
  const got = await page.goto(url, { waitUntil: 'load', timeout: 40000 }).then((r) => r.status(), (e) => e.message.slice(0, 80));
  await page.waitForTimeout(3000);
  const seen = await page.evaluate(() => ({ title: document.title.slice(0, 50), h: document.documentElement.scrollHeight, text: document.body.innerText.length })).catch(() => null);
  await page.screenshot({ path: `${out}/${new URL(url).host}.png` }).catch(() => {});
  console.log(url, got, JSON.stringify(seen), JSON.stringify(Object.fromEntries(Object.entries(lost).map(([h, t]) => [h, [...t]]))));
  await page.close();
}));
await browser.close();
