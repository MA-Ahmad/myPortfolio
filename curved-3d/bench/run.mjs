/**
 * Opens each site in bench/sites.json (or, for `open`, bench/open-sites.json) in the curved view and keeps, for each screen size, pictures of
 * it on the way down, the page as the reader painted it beside the real one, and a report.
 *
 *   node bench/run.mjs [name...] [--sizes=desktop,phone] [--out=dir]
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { here, launch, pick, wire } from './shared.mjs';

const args = process.argv.slice(2);
const flag = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const only = args.filter((a) => !a.startsWith('--'));
const out = flag('out', join(here, 'out'));
const SIZES = { big: { width: 2000, height: 1100 }, desktop: { width: 1440, height: 900 }, laptop: { width: 1024, height: 768 }, phone: { width: 390, height: 844 } };
const sizes = flag('sizes', 'desktop').split(',');
const sites = await pick(only);
mkdirSync(out, { recursive: true });

const browser = await launch();

async function run(site, size) {
  const id = `${site.name}-${size}`;
  const view = SIZES[size];
  const context = await browser.newContext({ viewport: view, colorScheme: flag('scheme', site.scheme ?? 'light'), hasTouch: size === 'phone', isMobile: size === 'phone', bypassCSP: true, reducedMotion: args.includes('--motion') ? 'no-preference' : 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message.slice(0, 300)));
  page.on('console', (m) => m.text().includes('curved-3d') && errors.push(m.text().slice(0, 600)));
  await wire(page);
  await page.goto(site.url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(site.wait ?? 1500);
  const before = await page.evaluate(() => ({ html: document.documentElement.className, h: document.documentElement.scrollHeight }));
  const flat = join(out, `${id}-flat.png`);
  await page.screenshot({ path: flat, fullPage: true });
  await page.waitForTimeout(200);
  await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d(${JSON.stringify(site.settings ?? {})}); window.t0 = performance.now(); window.opened = window.view.open().then((ok) => ({ ok, ms: Math.round(performance.now() - window.t0) }));` });
  const opened = await page.evaluate(async () => { for (let i = 0; !window.opened && i < 300; i++) await new Promise((r) => setTimeout(r, 30)); return window.opened ?? { ok: false }; });
  if (!opened.ok) {
    await context.close();
    return { id, failed: true, errors };
  }
  await page.waitForTimeout(args.includes('--motion') ? 3200 : (args.includes('--wait') ? 13000 : 2200));
  const total = await page.evaluate(() => { const t = document.querySelector('curved-3d').shadowRoot.querySelector('.track'); return t.scrollHeight - t.clientHeight; });
  const stops = site.stops ?? (size === 'phone' ? [0, 0.4, 1] : [0, 0.2, 0.45, 0.7, 1]);
  for (const [i, at] of stops.entries()) {
    await page.evaluate((top) => { document.querySelector('curved-3d').shadowRoot.querySelector('.track').scrollTop = top; }, total * at);
    await page.waitForTimeout(at === 1 ? 1200 : 900);
    await page.screenshot({ path: join(out, `${id}-${i}.png`) });
  }
  const report = await page.evaluate(() => window.view.report());
  const proof = await page.evaluate(() => window.view.proof?.() ?? null).catch(() => null);
  if (proof) writeFileSync(join(out, `${id}-read.png`), Buffer.from(proof.split(',')[1], 'base64'));
  // As most people do it: by a press on "Back to flat".
  const back = await page.locator('curved-3d .back').boundingBox();
  await page[size === 'phone' ? 'touchscreen' : 'mouse'][size === 'phone' ? 'tap' : 'click'](back.x + back.width / 2, back.y + back.height / 2);
  await page.waitForFunction(() => !document.querySelector('curved-3d'), null, { timeout: 12000 }).catch(() => {});
  const after = await page.evaluate(() => ({ html: document.documentElement.className, h: document.documentElement.scrollHeight, left: document.querySelectorAll('curved-3d, [data-curved3d-page]').length }));
  const clean = after.html === before.html && after.left === 0 && Math.abs(after.h - before.h) < 4;
  await context.close();
  return { id, opened: opened.ms, clean, ...report, before, after, errors };
}

const results = [];
const jobs = sites.flatMap((site) => sizes.map((size) => [site, size]));
await Promise.all(
  Array.from({ length: Number(flag('jobs', 3)) }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const late = new Promise((_, no) => setTimeout(() => no(new Error('took over 55 s')), 55000).unref());
      const result = await Promise.race([run(...job), late]).catch((e) => ({ id: `${job[0].name}-${job[1]}`, failed: true, errors: [e.message.slice(0, 500)] }));
      results.push(result);
      const { sheet, sections, raised, notes, pictures, frame, opened, clean, errors, failed } = result; console.log(result.id, failed ? 'FAILED' : `${opened}ms clean=${clean} ${sheet.width}x${sheet.height}`, JSON.stringify({ sections: sections?.map((s) => s.name), raised, notes, blocked: pictures?.blocked.map((b) => b.slice(0, 80)), frame, errors }));
    }
  })
);
writeFileSync(join(out, 'report.json'), JSON.stringify(results, null, 2));
await browser.close();
