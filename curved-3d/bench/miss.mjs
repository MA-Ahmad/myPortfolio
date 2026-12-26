/**
 * Finds what the curved view leaves out. Every word, picture, icon, film and frame of the flat page is looked for
 * where it should be on the page as the reader painted it; what isn't there is listed and laid side by side.
 *
 *   node bench/miss.mjs [name...] [--sizes=desktop,phone] [--out=dir] [--jobs=3]
 */
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { here, launch, pick, wire } from './shared.mjs';

const args = process.argv.slice(2);
const flag = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const out = flag('out', join(here, 'out', 'miss'));
const SIZES = { big: { width: 2000, height: 1100 }, desktop: { width: 1440, height: 900 }, phone: { width: 390, height: 844 } };
const sites = await pick(args.filter((a) => !a.startsWith('--')));
mkdirSync(out, { recursive: true });
const browser = await launch();

/** Everything to be seen on the page, by its smallest parts, with where it is. */
function parts() {
  const found = [];
  const add = (kind, r, said) => {
    if (r.width < 6 || r.height < 6 || r.width * r.height > 2_500_000) return;
    found.push({ kind, x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, said: said.replace(/\s+/g, ' ').trim().slice(0, 60) });
  };
  const visit = (root) => {
    for (const e of root.querySelectorAll('*')) {
      if (e.shadowRoot) visit(e.shadowRoot);
      if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|HEAD|TITLE)$/.test(e.tagName) || (e.closest('svg') && e.tagName !== 'svg')) continue;
      if (!e.checkVisibility?.({ opacityProperty: true, visibilityProperty: true })) continue;
      const style = getComputedStyle(e);
      const mark = `${e.tagName.toLowerCase()}.${String(e.getAttribute('class') ?? '').slice(0, 30)}`;
      const r = e.getBoundingClientRect();
      if (/^(IMG|svg|VIDEO|CANVAS|IFRAME|INPUT|TEXTAREA|SELECT)$/.test(e.tagName)) add(e.tagName.toLowerCase(), r, mark);
      else if (style.maskImage !== 'none' && r.width < 200) add('mask', r, mark);
      else if (style.backgroundImage.includes('url(')) add('background', r, mark);
      for (const side of ['::before', '::after']) {
        const own = getComputedStyle(e, side);
        if (own.content !== 'none' && own.content !== 'normal' && own.display !== 'none' && r.width < 60 && r.height < 60) add('pseudo', r, `${mark}${side}`);
      }
      for (const n of e.childNodes) {
        if (n.nodeType !== 3 || !n.data.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(n);
        const [first] = range.getClientRects();
        if (first) add('text', first, n.data);
      }
    }
  };
  visit(document.body);
  return found;
}

async function run(site, size) {
  const id = `${site.name}-${size}`;
  const context = await browser.newContext({ viewport: SIZES[size], colorScheme: flag('scheme', site.scheme ?? 'light'), hasTouch: size === 'phone', isMobile: size === 'phone', bypassCSP: true, reducedMotion: 'reduce' });
  const page = await context.newPage();
  await wire(page);
  await page.goto(site.url, { waitUntil: 'load', timeout: 30000 });
  await page.waitForTimeout(site.wait ?? 1500);
  // A site that is set to open dark is compared dark.
  await page.evaluate((dark) => {
    if (dark?.remove) document.documentElement.classList.remove(...dark.remove.split(' '));
    if (dark?.add) document.documentElement.classList.add(...dark.add.split(' '));
  }, site.settings?.dark ?? null);
  // Down the page and back, so that what loads or shows late is there.
  await page.evaluate(async () => {
    for (let y = 0, n = 0; y < document.documentElement.scrollHeight && n < 40; y += innerHeight * 0.7, n++) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 90));
    }
    scrollTo({ top: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 700));
  });
  const seen = await page.evaluate(parts);
  await page.screenshot({ path: join(out, `${id}-flat.png`), fullPage: true });
  await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d(${JSON.stringify(site.settings ?? {})}); window.opened = window.view.open();` });
  await page.waitForFunction(() => window.opened, null, { timeout: 10000 });
  if (!(await page.evaluate(() => window.opened))) return void console.log(id, 'does not open');
  await page.waitForTimeout(Number(flag('wait', 9000)));
  const [report, proof] = await page.evaluate(async () => [window.view.report(), await window.view.proof()]);
  writeFileSync(join(out, `${id}-read.png`), Buffer.from(proof.split(',')[1], 'base64'));
  writeFileSync(join(out, `${id}.json`), JSON.stringify({ left: report.sheet.left ?? 0, notes: report.notes, seen }));
  await context.close();
  console.log(execFileSync('python3', [join(here, 'miss.py'), out, id], { encoding: 'utf8' }).trim());
}

const jobs = sites.flatMap((site) => flag('sizes', 'desktop').split(',').map((size) => [site, size]));
await Promise.all(
  Array.from({ length: Number(flag('jobs', 3)) }, async () => {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const late = new Promise((_, no) => setTimeout(() => no(new Error('took over 55 s')), 55000).unref());
      await Promise.race([run(...job), late]).catch((e) => console.log(`${job[0].name}-${job[1]}`, 'FAILED', e.message.slice(0, 200)));
    }
  })
);
await browser.close();
process.exit();
