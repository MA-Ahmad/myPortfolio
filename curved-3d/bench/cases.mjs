/**
 * Opens a page that holds one of every moving, changing or late thing met so far (`cases.html`) and checks each on
 * the sheet: carousels move without the rest of it stirring and end where the page has them, tabs and pages leave
 * nothing old behind, menus stay open, and what loads late or only in view is there. Every new kind goes in here.
 *   node bench/cases.mjs [case…]
 */
import { readFileSync } from 'node:fs';
import { launch, wire } from './shared.mjs';

const only = process.argv.slice(2);
const html = readFileSync(new URL('./cases.html', import.meta.url), 'utf8');
const picture = (color) => `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="180"><rect width="300" height="180" fill="${color}"/></svg>`;
const ROWS = ['snap', 'embla', 'frames', 'whole', 'flow', 'fade', 'down', 'aside'];
const REST = ['tabs', 'menu', 'late', 'seen', 'page'];
let bad = 0;
const say = (name, ok, more = '') => {
  if (!ok) bad++;
  console.log(`${ok ? 'ok   ' : 'WRONG'} ${name.padEnd(8)} ${more}`);
};

const browser = await launch();
async function openPage() {
  const page = await browser.newPage({ viewport: { width: 1100, height: 640 }, bypassCSP: true });
  await wire(page);
  let failed = 0;
  await page.route('https://cases.test/**', (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname.startsWith('/__curved')) return route.fallback();
    if (pathname === '/late.svg') return setTimeout(() => route.fulfill({ contentType: 'image/svg+xml', body: picture('#1971c2') }), 1500);
    if (pathname === '/failed-once.svg') return failed++ ? route.fulfill({ contentType: 'image/svg+xml', body: picture('#2f9e44') }) : route.fulfill({ status: 503, body: '' });
    return route.fulfill({ contentType: 'text/html', body: html });
  });
  page.on('pageerror', (error) => say('page', false, error.message.slice(0, 160)));
  await page.goto('https://cases.test/', { waitUntil: 'load' });
  await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d({ stars: false, shapes: [], debug: true }); window.opened = view.open();` });
  await page.waitForFunction(() => window.opened);
  await page.evaluate(() => window.opened);
  await page.waitForTimeout(4500);
  return page;
}

/** Brings a case into view and gives the sheet time to settle. */
const goTo = (page, id, wait = 1800) => page.evaluate(async ([id, wait]) => {
  const { stage, track } = __curved3d;
  const { top } = document.getElementById(id).getBoundingClientRect();
  track.scrollTop = Math.max(0, top + scrollY - 160);
  await new Promise((done) => setTimeout(done, wait));
  void stage;
}, [id, wait]);

async function row(id) {
  const page = await openPage();
  // The row that never stops would count as something stirring beside it.
  await page.addStyleTag({ content: '.belt { animation-play-state: paused }' });
  await goTo(page, id);
  // Followed at least once first: some kinds are only known once they have moved.
  await page.evaluate((id) => document.querySelector(`[data-next="${id}"]`).click(), id);
  await page.waitForTimeout(3000);
  const found = await page.evaluate(async (id) => {
    const { stage } = __curved3d;
    const gl = stage.renderer.getContext();
    const [w, h] = [gl.drawingBufferWidth, gl.drawingBufferHeight];
    const window_ = document.getElementById(`w-${id}`).closest('.win').getBoundingClientRect();
    // Where the carousel is on the screen: all else has to stay as it is.
    const down = stage.scroller.top + stage.scan.parts[0].shift;
    const at = (y) => stage.path.project(0, y + down - stage.middle, 0).y;
    const [from, to] = [Math.floor(at(window_.top) - 26), Math.ceil(at(window_.bottom) + 26)];
    const shots = [];
    const old = stage.onFrame;
    let builds = 0;
    const build = stage.build.bind(stage);
    stage.build = (scan) => { builds++; build(scan); };
    let took = [];
    const pixels = () => {
      const all = new Uint8Array(w * h * 4);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, all);
      return all;
    };
    const { mover } = stage.scan.ops.find((op) => op.mover?.slides && document.getElementById(`w-${id}`).contains(op.mover.element)) ?? {};
    stage.onFrame = (frame) => { old(frame); const all = pixels(); shots.push({ all, t: performance.now() }); };
    await new Promise((done) => setTimeout(done, 300));
    document.querySelector(`[data-next="${id}"]`).click();
    const since = performance.now();
    await new Promise((done) => setTimeout(done, 1100));
    const during = builds;
    await new Promise((done) => setTimeout(done, 1500));
    stage.onFrame = old;
    // The share of pixels that differ outside the carousel, at worst, and the largest step inside between two frames.
    let [out, moved, blank] = [0, 0, 0];
    const spots = [];
    const lit = (all) => { let sum = 0; for (let y = Math.max(0, h - to); y < Math.min(h, h - from); y += 4) for (let x = 0; x < w; x += 8) sum += all[(y * w + x) * 4]; return sum; };
    const [first, last] = [lit(shots[0].all), lit(shots.at(-1).all)];
    for (let i = 1; i < shots.length; i++) {
      let [o, m] = [0, 0];
      const [a, b] = [shots[i - 1].all, shots[i].all];
      for (let y = 0; y < h; y += 3) {
        const inside = h - y > from && h - y < to;
        for (let x = 0; x < w; x += 5) {
          const k = (y * w + x) * 4;
          if (Math.abs(a[k] - b[k]) > 14) inside ? m++ : (o++, spots.push([x, h - y]));
        }
      }
      out = Math.max(out, o);
      if (m > 20) moved++;
      const now = lit(b);
      blank = Math.max(blank, Math.min(first, last) / now, now / Math.max(first, last));
    }
    void since;
    return { found: !!mover, rides: !!mover?.ride, during, after: builds - during, out, moved, blank: +blank.toFixed(3), frames: shots.length, ...(out > 11 && { at: [Math.min(...spots.map((s) => s[0])), Math.min(...spots.map((s) => s[1])), Math.max(...spots.map((s) => s[0])), Math.max(...spots.map((s) => s[1]))], band: [from, to] }) };
  }, id);
  await page.screenshot({ path: `${process.env.OUT ?? '/tmp'}/case-${id}.png` });
  await page.close();
  say(id, found.found && !found.during && found.out < 12 && found.moved > 0 && found.blank < 1.15, JSON.stringify(found));
}

const words = (page) => page.evaluate(() => {
  const { scan } = __curved3d.stage;
  return [...scan.ops.flatMap((op) => (op.mover ? op.mover.ops : [op]))].filter((op) => op.kind === 'text').map((op) => op.text).join(' ');
});

async function others() {
  const wanted = REST.filter((id) => !only.length || only.includes(id));
  if (!wanted.length) return;
  const page = await openPage();
  if (wanted.includes('tabs')) {
    await goTo(page, 'tabs', 900);
    for (const n of [1, 2, 0]) {
      await page.evaluate((n) => __curved3d.press(__curved3d.stage.scan.links.findIndex((l) => l.element.dataset?.tab === String(n)), new MouseEvent('click')), n);
      await page.waitForTimeout(1900);
      const said = await words(page);
      const left = [1, 2, 3].filter((one) => said.includes(`Only on tab ${one}`));
      say('tabs', left.join() === String(n + 1), `tab ${n + 1}: shows what is on ${left}`);
    }
  }
  if (wanted.includes('menu')) {
    await goTo(page, 'menu', 900);
    await page.evaluate(() => __curved3d.press(__curved3d.stage.scan.links.findIndex((l) => l.element.id === 'open-menu'), new MouseEvent('click')));
    await page.waitForTimeout(2200);
    say('menu', (await words(page)).includes('Second entry'), 'open two seconds later');
  }
  if (wanted.includes('late') || wanted.includes('seen')) {
    await goTo(page, 'late', 1500);
    const got = await page.evaluate(() => ['late.svg', 'failed-once.svg'].map((name) => !!__curved3d.stage.pictures.get([...document.images].find((i) => i.src.includes(name))?.currentSrc)));
    say('late', got.every(Boolean), `late ${got[0]}, failed once ${got[1]}`);
    // The page underneath is gone past once the visitor rests.
    await page.waitForFunction(() => document.getElementById('lazy-list').firstChild, null, { timeout: 9000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const said = await words(page);
    const drawn = await page.evaluate(() => __curved3d.stage.scan.ops.some((op) => op.kind === 'image' && op.live === document.getElementById('lazy')) || __curved3d.stage.scan.ops.some((op) => op.kind === 'image' && op.src?.startsWith?.('data:image') && Math.abs(op.w - 600) < 4));
    say('seen', said.includes('Came with the scrolling') && drawn, `words ${said.includes('Came with the scrolling')}, canvas ${drawn}`);
  }
  if (wanted.includes('page')) {
    await goTo(page, 'page', 600);
    await page.evaluate(() => __curved3d.press(__curved3d.stage.scan.links.findIndex((l) => l.element.id === 'go'), new MouseEvent('click')));
    await page.waitForTimeout(5500);
    const said = await words(page);
    say('page', said.includes('Second page') && said.includes('It was seen') && !said.includes('Slide'), `new ${said.includes('Second page')}, far down ${said.includes('It was seen')}, old gone ${!said.includes('Slide')}`);
  }
  await page.close();
}

const rows = ROWS.filter((id) => !only.length || only.includes(id));
const queue = [others, ...rows.map((id) => () => row(id))];
await Promise.all([0, 1, 2].map(async () => { while (queue.length) await queue.shift()(); }));
await browser.close();
console.log(bad ? `${bad} wrong` : 'all right');
process.exit(bad ? 1 : 0);
