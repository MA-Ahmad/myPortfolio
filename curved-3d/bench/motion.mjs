/**
 * How the animations of a page go on the sheet. For each part of `motion.html` marked `data-m` it counts how many
 * different pictures the page itself showed in a while and how many of them the sheet got.
 *   KIT=<dir> node bench/motion.mjs [picture.jpg]
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { here, launch, wire } from './shared.mjs';

const browser = await launch();
const tab = await browser.newPage({ viewport: { width: 1100, height: 640 } });
await wire(tab);
await tab.route('https://motion.test/**', (route) => (new URL(route.request().url()).pathname.startsWith('/__curved') ? route.fallback() : route.fulfill({ contentType: 'text/html', body: readFileSync(join(here, 'motion.html')) })));
if (process.env.WHY) tab.on('console', (m) => /^DIFF/.test(m.text()) && console.log(m.text().slice(0, 2600)));
tab.on('pageerror', (e) => console.log('error', e.message));
await tab.goto('https://motion.test/');
await tab.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d({ stars: false, shapes: [], debug: true }); window.opened = view.open();` });
await tab.waitForFunction(() => window.opened);
await tab.evaluate(() => window.opened);
// Drawn small: there is no graphics card here, and it is the page's side of it that is looked at.
await tab.evaluate(() => { const r = __curved3d.stage['renderer']; r.setPixelRatio(0.35); r.setPixelRatio = () => {}; r.setSize(innerWidth, innerHeight, false); });
await tab.waitForTimeout(4000);
let bad = 0;
const wanted = process.env.ONLY?.split(',') ?? ['wins', 'css', 'word', 'morph', 'tilt', 'scene', 'numbers'];
for (const name of wanted) {
  const got = await tab.evaluate(async (name) => {
    const part = document.querySelector(`[data-m=${name}]`);
    const { stage } = __curved3d;
    const track = document.querySelector('curved-3d').shadowRoot.querySelector('.track');
    track.scrollTo({ top: part.getBoundingClientRect().top + scrollY - innerHeight * 0.4, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 2500));
    const box = part.getBoundingClientRect();
    const [x, y] = [box.x - stage.scan.left, box.y + scrollY];
    const mine = () => stage.strips.all.filter((s) => s.box.x < x + box.width && s.box.x + s.box.w > x && s.box.y < y + box.height && s.box.y + s.box.h > y);
    let frames = 0; let fresh = 0; let last = ''; let was = '';
    const look = () => [...part.querySelectorAll('*')].map((e) => { const r = e.getBoundingClientRect(); return `${r.x.toFixed(1)} ${r.y.toFixed(1)} ${r.width.toFixed(1)} ${getComputedStyle(e).opacity} ${e.getAttribute('d') ?? ''} ${e.tagName === 'CANVAS' ? performance.now() : ''} ${getComputedStyle(e).clipPath}`; }).join() + part.textContent;
    const gaps = []; let at = performance.now();
    const from = performance.now();
    while (performance.now() - from < 3000) {
      await new Promise(requestAnimationFrame);
      const is = look();
      if (is !== was) frames++;
      was = is;
      // Its pictures, and where the shaders have them.
      const now = mine().flatMap((s) => s.chunks.map((c) => `${c.map?.version} ${c.mesh.material.uniforms.uPlace.value.toArray().map((v) => v.toFixed(1))}`)).join('|') + stage.tiles.map((t) => t.map?.id).join();
      if (now !== last) { fresh++; last = now; gaps.push(performance.now() - at); at = performance.now(); }
    }
    gaps.push(performance.now() - at);
    return { frames, fresh, longest: Math.round(Math.max(...gaps)), strips: mine().length, live: mine().filter((s) => s.live).length };
  }, name);
  const part = got.fresh / got.frames;
  if (part < 0.8) bad++;
  console.log(`${part < 0.8 ? 'WRONG' : 'ok   '} ${name.padEnd(8)} ${got.fresh} of ${got.frames} changes, longest standstill ${got.longest} ms${got.live ? ', live' : ''}`);
  if (process.env.WHY) console.log(JSON.stringify(await tab.evaluate(() => __curved3d.stage.strips.all.filter((s) => s.mover?.again).map((s) => [s.mover.element.tagName + '.' + (s.mover.element.dataset.m ?? s.mover.element.className), s.live ? s.live.version : s.live, window.__refused?.(s.mover.element)]))));
  if (process.argv[2]) await tab.screenshot({ path: process.argv[2].replace('.jpg', `-${name}.jpg`), type: 'jpeg' });
}
await browser.close();
process.exit(bad ? 1 : 0);
