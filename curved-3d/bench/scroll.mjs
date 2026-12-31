/**
 * Scrolls through the view as a hand on a trackpad does, in flicks with short rests, and tells how even it was:
 *   node bench/scroll.mjs <name...> [--kit=dir]
 * `held` is the time frames were kept waiting beyond a sixtieth of a second each, `stalls` the waits over 50 ms,
 * `pulled` how often something other than the hand moved the sheet.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { here, launch, pick, wire } from './shared.mjs';
const args = process.argv.slice(2);
const kit = args.find((a) => a.startsWith('--kit='))?.slice(6) ?? join(here, '..', 'dist');
for (const site of await pick(args.filter((a) => !a.startsWith('--')))) {
  const browser = await launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 600 }, bypassCSP: true, colorScheme: 'dark' });
  await wire(page);
  await page.route('**/__curved/*', (route) => route.fulfill({ contentType: 'text/javascript', body: readFileSync(join(kit, route.request().url().split('/').pop()), 'utf8') }));
  // Drawing is what a graphics card does; without one it would hide everything else that takes time.
  await page.addInitScript(() => { for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'generateMipmap']) WebGL2RenderingContext.prototype[name] = () => {}; });
  await page.goto(site.url, { waitUntil: 'load' });
  await page.waitForTimeout(1200);
  await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d(${JSON.stringify(site.settings ?? {})}); window.opened = window.view.open();` });
  await page.waitForFunction(() => window.opened);
  await page.evaluate(() => window.opened);
  await page.waitForTimeout(1200);
  await page.mouse.move(500, 400);
  await page.evaluate(() => {
    const track = document.querySelector('curved-3d').shadowRoot.querySelector('.track');
    const seen = (window.seen = { gaps: [], tasks: [], calls: 0, wheel: 0 });
    const to = track.scrollTo;
    track.scrollTo = function (...a) { seen.calls++; return to.apply(this, a); };
    new PerformanceObserver((l) => seen.tasks.push(...l.getEntries().map((e) => Math.round(e.duration)))).observe({ type: 'longtask' });
    let last = performance.now();
    const tick = (now) => { seen.gaps.push(now - last); last = now; requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  });
  const client = await page.context().newCDPSession(page);
  const from = Date.now();
  for (let flick = 0; flick < 9; flick++) {
    for (let i = 0; i < 40; i++) {
      // Not waited for: a hand doesn't wait for the page either.
      client.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 500, y: 400, deltaX: 0, deltaY: 34 * Math.exp(-i / 16) }).catch(() => {});
      await new Promise((done) => setTimeout(done, 16));
    }
    await new Promise((done) => setTimeout(done, 350));
  }
  const took = Date.now() - from;
  console.log(site.name.padEnd(12), JSON.stringify(await page.evaluate((took) => {
    const { gaps, tasks, calls } = window.seen;
    const sorted = [...gaps].sort((a, b) => a - b);
    return { took, frames: gaps.length, middle: Math.round(sorted[gaps.length >> 1]), p95: Math.round(sorted[Math.floor(gaps.length * 0.95)]), worst: Math.round(sorted.at(-1)), stalls: gaps.filter((g) => g > 50).length, held: Math.round(gaps.reduce((s, g) => s + Math.max(0, g - 17), 0)), tasks: tasks.length, busy: tasks.reduce((s, t) => s + t, 0), pulled: calls, at: Math.round(document.querySelector('curved-3d').shadowRoot.querySelector('.track').scrollTop) };
  }, took)));
  await browser.close();
}
process.exit();
