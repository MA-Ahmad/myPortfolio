/**
 * A first look at a site in the curved view: the flat page, the sheet at four heights, then the first links to other
 * pages of the site pressed on the sheet, with what the view says about itself.
 *
 *   node bench/check.mjs [name...] [--at=0,0.33,0.66,1] [--pages=2] [--size=1900x1000] [--jobs=1] [--run=file.js]
 *
 * Pictures go to bench/out/check. --run evaluates a file in the page once the sheet is open and prints what it returns.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { here, launch, pick, wire } from './shared.mjs';

const args = process.argv.slice(2);
const flag = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? fallback;
const [width, height] = flag('size', '1900x1000').split('x').map(Number);
const heights = flag('at', '0,0.33,0.66,1').split(',').map(Number);
const out = join(here, 'out', 'check');
mkdirSync(out, { recursive: true });
const sites = await pick(args.filter((a) => !a.startsWith('--')));

async function check(site) {
  const browser = await launch();
  try {
    const page = await browser.newPage({ viewport: { width, height }, bypassCSP: true, colorScheme: 'dark' });
    await wire(page);
    const errors = new Set();
    page.on('pageerror', (e) => errors.add(e.message.slice(0, 160)));
    page.on('console', (m) => /curved/.test(m.text()) && errors.add(m.text().slice(0, 300)));
    await page.goto(site.url, { waitUntil: 'load', timeout: 30000 }).catch(() => {});
    await page.waitForTimeout(4500);
    // Frames as the browser shows them: a screenshot of a WebGL page comes out blank now and then.
    const cdp = await page.context().newCDPSession(page);
    let last;
    cdp.on('Page.screencastFrame', (f) => {
      last = f.data;
      cdp.send('Page.screencastFrameAck', { sessionId: f.sessionId }).catch(() => {});
    });
    await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 80 });
    await page.waitForTimeout(500);
    const save = (what) => last && writeFileSync(join(out, `${site.name}-${what}.jpg`), Buffer.from(last, 'base64'));
    save('flat');
    await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d({ debug: true }); const t = performance.now(); window.view.open().then((ok) => (window.t0 = { ok, ms: Math.round(performance.now() - t) }));` });
    await page.waitForFunction(() => window.t0, null, { timeout: 32000 });
    await page.waitForTimeout(7000);
    if (flag('run')) console.log(site.name, JSON.stringify(await page.evaluate(readFileSync(flag('run'), 'utf8')), null, 1));
    const said = await page.evaluate(() => {
      const stage = window.__curved3d?.stage;
      const report = window.view.report?.();
      return { ...window.t0, sheet: [stage?.scan.width, stage?.scan.height], page: document.documentElement.scrollHeight, sections: report?.sections?.map((s) => `${s.name}:${s.lines.length}`).join(' | '), raised: report?.raised, notes: report?.notes, blocked: report?.pictures?.blocked.slice(0, 3) };
    });
    for (const [i, at] of heights.entries()) {
      await page.evaluate((at) => { const t = window.__curved3d.track; t.scrollTop = (t.scrollHeight - t.clientHeight) * at; }, at);
      await page.waitForTimeout(2300);
      save(i);
    }
    console.log(site.name, JSON.stringify({ ...said, errors: [...errors].slice(0, 4) }));
    const done = [];
    for (let i = 0; i < Number(flag('pages', '0')); i++) {
      const to = await page.evaluate((done) => {
        const view = window.__curved3d;
        if (!view) return 'the view is gone';
        const { links } = view.stage.scan;
        const own = (l) => {
          const a = l.element.closest('a');
          return l.w > 0 && a && a.origin === location.origin && a.target !== '_blank' && a.pathname !== location.pathname && !/\.\w{2,4}$/.test(a.pathname) && !done.includes(a.pathname);
        };
        const at = links.findIndex(own);
        if (at < 0) return 'no link to another page';
        const want = links[at].element.closest('a').pathname;
        const before = view.stage.scan;
        const pressed = performance.now();
        view.track.scrollTop = Math.max(0, links[at].y - 500);
        window.shown = 0;
        view.press(at, new MouseEvent('click', { bubbles: true, cancelable: true }));
        (function look() {
          if (location.pathname === want && view.stage.scan !== before) window.shown = Math.round(performance.now() - pressed);
          else if (performance.now() - pressed < 9000) requestAnimationFrame(look);
        })();
        return want;
      }, done);
      if (!to.startsWith('/')) { console.log(site.name, to); break; }
      done.push(to);
      await page.waitForTimeout(6000);
      const there = await page.evaluate(() => window.__curved3d && { at: location.pathname, shownAfterMs: window.shown, top: Math.round(window.__curved3d.track.scrollTop), sheet: window.__curved3d.stage.scan.height, page: document.documentElement.scrollHeight, sections: window.__curved3d.stage.scan.sections.map((s) => s.name).join(' | ').slice(0, 200) }).catch(() => null);
      save(`page${i}`);
      if (!there) { console.log(site.name, to, 'loaded in full, so the flat page is back'); break; }
      console.log(site.name, JSON.stringify(there));
    }
  } catch (error) {
    console.log(site.name, 'FAILED', error.message.slice(0, 200));
  }
  await browser.close().catch(() => {});
}

await Promise.all(Array.from({ length: Number(flag('jobs', '1')) }, async () => { while (sites.length) await check(sites.shift()); }));
process.exit();
