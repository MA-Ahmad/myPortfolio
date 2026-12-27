/**
 * Moves a real mouse over a site and presses things on it, first on the flat page and then on the sheet, and says
 * where the two differ: what lights up, opens or moves under the mouse on the one and not on the other, presses
 * that reach something else or nothing, links within the page that don't go anywhere, and boxes that stand up
 * though the flat page shows none.
 *
 *   node bench/touch.mjs <site or set> [...] [--jobs=2] [--kit=<dir>]
 */
import { launch, pick, wire } from './shared.mjs';

const args = process.argv.slice(2);
const option = (name, by) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? by;
if (option('kit')) process.env.KIT = option('kit');
const sites = await pick(args.filter((a) => !a.startsWith('--')));

/** Runs in the page: what to touch, and how it and what is round it look just now. */
function tools() {
  const shown = (e) => {
    const { width, height } = e.getBoundingClientRect();
    return width > 6 && height > 6 && getComputedStyle(e).visibility === 'visible';
  };
  const ours = 'curved-3d,curved-3d *';
  const what = (e) => `${e.tagName.toLowerCase()} "${(e.getAttribute('aria-label') || e.textContent.trim() || (e.getAttribute('class') ?? '')).replace(/\s+/g, ' ').slice(0, 32)}"`;
  const look = (e) => {
    const s = getComputedStyle(e);
    const { width, height } = e.getBoundingClientRect();
    // A colour that nothing is drawn with is no change.
    const inked = e instanceof SVGElement || [...e.childNodes].some((one) => one.nodeType === 3 && one.data.trim());
    return [s.opacity, s.transform, s.translate, s.scale, inked && s.color, s.backgroundColor, parseFloat(s.borderTopWidth) > 0 && s.borderTopColor, s.boxShadow, s.visibility, s.filter, s.textDecorationLine !== 'none' && s.textDecorationColor, s.clipPath, Math.round(width), Math.round(height)];
  };
  const names = ['opacity', 'transform', 'translate', 'scale', 'colour', 'ground', 'border', 'shadow', 'visibility', 'filter', 'underline', 'cut', 'width', 'height'];
  window.touch = {
    what,
    targets: [],
    choose() {
      const rules = [...document.styleSheets].flatMap((sheet) => {
        try {
          const go = (list) => [...list].flatMap((r) => (r.selectorText ? [r.selectorText] : r.cssRules ? go(r.cssRules) : []));
          return go(sheet.cssRules);
        } catch {
          return [];
        }
      }).filter((s) => s.includes(':hover')).slice(0, 1500);
      const at = new Set();
      for (const rule of rules) for (const one of rule.split(/,(?![^(]*\))/)) {
        const by = one.slice(0, one.indexOf(':hover')).trim();
        if (!by || !one.includes(':hover')) continue;
        try {
          for (const e of [...document.querySelectorAll(by)].slice(0, 6)) at.add(e);
        } catch {}
      }
      const pointer = [...document.querySelectorAll('body *')].filter((e) => !e.matches(ours) && getComputedStyle(e).cursor === 'pointer' && getComputedStyle(e.parentElement).cursor !== 'pointer');
      const all = [...new Set([...pointer, ...at])].filter((e) => {
        const b = e.getBoundingClientRect();
        return shown(e) && b.top + scrollY < innerHeight * 2.4 && b.left >= 0 && b.right <= innerWidth && b.height < innerHeight * 0.7 && b.width < innerWidth * 0.8;
      });
      // One of every kind, large ones first: that is where the scenes are.
      const kinds = new Map();
      for (const e of all) {
        const kind = `${e.tagName} ${e.getAttribute('class')}`;
        if (!kinds.has(kind)) kinds.set(kind, e);
      }
      const size = (e) => e.getBoundingClientRect().width * e.getBoundingClientRect().height;
      const list = [...kinds.values()].sort((a, b) => size(b) - size(a));
      const picked = list.length > 6 ? [...list.slice(0, 4), ...list.slice(4).filter((_, i, l) => i % Math.ceil(l.length / 2) === 0).slice(0, 2)] : list;
      this.targets = picked;
      return picked.map((e) => what(e));
    },
    place(i) {
      const e = this.targets[i];
      if (!e?.isConnected) return null;
      e.scrollIntoView({ block: 'center', behavior: 'instant' });
      const b = e.getBoundingClientRect();
      return shown(e) ? [b.x + b.width / 2, b.y + b.height / 2] : null;
    },
    state(i) {
      const e = this.targets[i];
      if (!e?.isConnected) return {};
      const round = [e, ...[...e.querySelectorAll('*')].slice(0, 120)];
      const out = {};
      round.forEach((one, n) => look(one).forEach((v, k) => (out[`${n} ${names[k]}`] = v)));
      out.more = [...document.body.querySelectorAll('*')].filter((one) => !one.matches(ours) && shown(one) && parseFloat(getComputedStyle(one).opacity) > 0.05).length;
      return out;
    },
    boxes() {
      return __curved3d.stage.scan.solids.filter((s) => {
        let light = 1;
        for (let at = s.element; at; at = at.parentElement) light *= parseFloat(getComputedStyle(at).opacity);
        const own = getComputedStyle(s.element);
        if (/^(IMG|VIDEO|CANVAS|IFRAME|SVG|INPUT|TEXTAREA|SELECT)$/i.test(s.element.tagName)) return own.visibility !== 'visible';
        const bare = /rgba\(0, 0, 0, 0\)/.test(own.backgroundColor) && own.backgroundImage === 'none' && parseFloat(own.borderTopWidth) === 0 && parseFloat(own.borderBottomWidth) === 0 && own.boxShadow === 'none' && ['::before', '::after'].every((p) => getComputedStyle(s.element, p).content === 'none');
        return light < 0.05 || own.visibility !== 'visible' || (bare && !(s.element instanceof SVGElement));
      }).map((s) => what(s.element)).slice(0, 4);
    },
    /** Where an element's own middle lies on the screen now that the page is bent. */
    onSheet(e) {
      const { stage } = __curved3d;
      const { scan } = stage;
      const all = scan.ops.flatMap((op) => (op.mover ? [op, ...op.mover.ops] : [op]));
      const link = scan.links.find((l) => l.element === e);
      const own = link ?? all.find((op) => op.element === e && op.w > 6) ?? all.find((op) => op.element && e.contains(op.element) && op.alpha > 0.05 && op.w > 6);
      return own && own.w && own.x > -4 && own.x + own.w < scan.width + 4 ? [own.x + own.w / 2, own.y + own.h / 2] : null;
    },
    go: (y) => __curved3d.track.scrollTo({ top: Math.max(0, y - innerHeight / 2), behavior: 'instant' }),
    screen([x, y]) {
      const { stage } = __curved3d;
      let best = [1e9, 0, 0];
      for (let sy = 8; sy < innerHeight - 8; sy += 4) for (let sx = 170; sx < innerWidth - 20; sx += 6) {
        const q = stage.path.unproject(sx, sy, 0);
        const d = Math.hypot(q.x + stage.scan.width / 2 - x, q.s + stage.middle - y);
        if (d < best[0]) best = [d, sx, sy];
      }
      return best[0] < 24 ? best.slice(1) : null;
    },
    painted(e) {
      const { scan, strips } = __curved3d.stage;
      const all = [...scan.ops.flatMap((op) => (op.mover ? op.mover.ops : [op])), ...strips.all.flatMap((strip) => (strip.mover?.again ? strip.ops : []))];
      // A part that is painted by itself counts by how often it was.
      const own = strips.all.filter(({ mover }) => mover?.again && (e.contains(mover.element) || mover.element.contains(e))).map((strip) => strip.chunks[0].map?.version);
      return own.join() + JSON.stringify(all.filter((op) => op.element && (e.contains(op.element) || op.element.contains(e))).map((op) => [op.kind, op.alpha, op.paint, op.color, op.filter, op.turn, Math.round(op.x * 2), Math.round(op.y * 2), Math.round(op.w), Math.round(op.h)])) + all.length;
    }
  };
}

const differs = (a, b, noise) => [...new Set(Object.keys(b).filter((k) => a[k] !== undefined && a[k] !== b[k] && !noise.has(k)).map((k) => k.replace(/^\d+ /, '')))];
const moves = (a, b) => new Set(Object.keys(b).filter((k) => a[k] !== b[k]));

async function check(site) {
  const browser = await launch();
  const out = [];
  const say = (line) => out.push(`  ${line}`);
  try {
    const page = await browser.newPage({ viewport: { width: 1360, height: 760 }, bypassCSP: true, colorScheme: 'dark' });
    await wire(page);
    // Pages with scenes of their own would take the machine whole: a few frames a second are enough, and none of what they draw.
    await page.addInitScript(() => {
      if (window !== top) return;
      const next = window.requestAnimationFrame.bind(window);
      let due = [];
      window.requestAnimationFrame = (call) => {
        const id = -1 - ++count;
        if (!due.length) setTimeout(() => next((now) => {
          const all = due;
          due = [];
          for (const [, one] of all) one(now);
        }), 90);
        due.push([id, call]);
        return id;
      };
      let count = 0;
      for (const { prototype } of [WebGLRenderingContext, WebGL2RenderingContext]) for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
        const draw = prototype[name];
        if (draw) prototype[name] = function (...a) {
          const { canvas } = this;
          if (canvas instanceof HTMLCanvasElement && canvas.getRootNode() instanceof ShadowRoot) draw.apply(this, a);
        };
      }
      const drop = window.cancelAnimationFrame.bind(window);
      window.cancelAnimationFrame = (id) => (id < 0 ? (due = due.filter(([one]) => one !== id)) : drop(id));
    });
    const errors = new Set();
    page.on('pageerror', (e) => /curved-3d/.test(e.stack ?? '') && errors.add((e.stack ?? e.message).slice(0, 220)));
    page.on('dialog', (d) => d.dismiss().catch(() => {}));
    await page.goto(site.url, { waitUntil: 'load', timeout: 30_000 }).catch(() => {});
    await page.waitForTimeout(3000);
    await page.evaluate(tools);
    const names = await page.evaluate(() => touch.choose());
    const flat = [];
    for (const i of names.keys()) {
      await page.mouse.move(4, 450);
      const at = await page.evaluate((i) => touch.place(i), i);
      if (!at) {
        flat.push(null);
        continue;
      }
      await page.waitForTimeout(350);
      const [one, two] = [await page.evaluate((i) => touch.state(i), i), (await page.waitForTimeout(350), await page.evaluate((i) => touch.state(i), i))];
      const again = await page.evaluate((i) => touch.place(i), i);
      await page.mouse.move(...(again ?? at), { steps: 2 });
      await page.waitForTimeout(650);
      flat.push({ noise: moves(one, two), does: differs(two, await page.evaluate((i) => touch.state(i), i), moves(one, two)) });
    }
    await page.mouse.move(4, 450);
    await page.evaluate(() => scrollTo(0, 0));
    await page.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d({ debug: true }); view.open().then((ok) => (window.opened = [ok]));` });
    await page.waitForFunction(() => window.opened, null, { timeout: 60_000 });
    // Without a graphics card a frame takes long to draw, and none of this asks for more than one or two a second.
    await page.evaluate(() => {
      const { renderer } = __curved3d.stage;
      const draw = renderer.render.bind(renderer);
      let last = 0;
      renderer.render = (...a) => {
        if (renderer.getRenderTarget() || performance.now() - last > 700) {
          draw(...a);
          if (!renderer.getRenderTarget()) last = performance.now();
        }
      };
      window.readings = 0;
      const { stage } = __curved3d;
      const refresh = stage.refresh.bind(stage);
      stage.refresh = async (...a) => {
        const changed = await refresh(...a);
        if (changed) readings++;
        return changed;
      };
      window.pressed = [];
      window.addEventListener('click', (event) => {
        if (event.target.closest('curved-3d')) return;
        pressed.push(event.target);
        if (window.stops) (event.preventDefault(), event.stopImmediatePropagation());
      }, true);
    });
    await page.waitForTimeout(4500);
    const boxes = await page.evaluate(() => touch.boxes());
    if (boxes.length) say(`stands up though the page shows no box: ${boxes.join(', ')}`);
    const point = async (find) => {
      const at = await page.evaluate(find.by, find.with);
      if (!at) return null;
      await page.evaluate((y) => touch.go(y), at[1]);
      // It is there once it has been in one place for a while.
      let [last, rests] = [-1, 0];
      for (let i = 0; i < 40 && rests < 5; i++) {
        await page.waitForTimeout(130);
        const now = await page.evaluate(() => __curved3d.stage.middle);
        rests = Math.abs(now - last) < 0.4 ? rests + 1 : 0;
        last = now;
      }
      // The page may have been read again meanwhile, and the sheet leans towards the mouse as it comes.
      let now = null;
      for (let i = 0; i < 12; i++) {
        const is = await page.evaluate(find.by, find.with);
        const next = is && (await page.evaluate((at) => touch.screen(at), is));
        if (!next || (now && Math.hypot(next[0] - now[0], next[1] - now[1]) < (find.near ? 1 : 5))) return now;
        now = next;
        if (find.near) await page.mouse.move(now[0], now[1]);
        await page.waitForTimeout(260);
      }
      return now;
    };
    let [same, asked] = [0, 0];
    for (const [i, was] of flat.entries()) {
      if (!was?.does.length) continue;
      await page.mouse.move(4, 450);
      const at = await point({ by: (i) => touch.onSheet(touch.targets[i]), with: i, near: 0 });
      if (!at) {
        say(`not found on the sheet: ${names[i]}`);
        continue;
      }
      asked++;
      const before = await page.evaluate((i) => [touch.state(i), touch.painted(touch.targets[i]), readings], i);
      await page.mouse.move(...at, { steps: 2 });
      let after;
      for (let n = 0; n < 6; n++) {
        await page.waitForTimeout(600);
        // The sheet has leaned towards the mouse.
        const now = n < 3 && (await page.evaluate((i) => {
          const to = touch.onSheet(touch.targets[i]);
          return to && touch.screen(to);
        }, i));
        if (now && Math.hypot(now[0] - at[0], now[1] - at[1]) > 5) await page.mouse.move(...now);
        after = await page.evaluate((i) => [touch.state(i), touch.painted(touch.targets[i]), readings], i);
        if (after[1] !== before[1]) break;
      }
      const does = differs(before[0], after[0], was.noise);
      if (!does.length) say(`does nothing under the mouse: ${names[i]} (on the page: ${was.does.join(', ')})`);
      else if (before[1] === after[1] && before[2] === after[2] && !does.every((d) => /underline|cut|filter/.test(d))) say(`changes under the mouse, but not on the sheet: ${names[i]} (${does.join(', ')})`);
      else same++;
    }
    await page.mouse.move(4, 450);
    await page.evaluate(() => (window.stops = true));
    let [hit, tried] = [0, 0];
    const count = await page.evaluate(() => {
      const { links } = __curved3d.stage.scan;
      const inside = links.filter((l) => l.w > 14 && l.h > 8 && l.x >= 0 && !l.field && l.y < innerHeight * 3);
      window.few = inside.filter((_, i) => i % Math.max(1, Math.floor(inside.length / 4)) === 0).slice(0, 4).map((l) => l.element);
      return few.length;
    });
    for (let i = 0; i < count; i++) {
      const at = await point({ by: (i) => (few[i].isConnected ? touch.onSheet(few[i]) : null), with: i, near: 1 });
      if (!at) continue;
      tried++;
      await page.evaluate(() => (pressed.length = 0));
      await page.mouse.move(...at);
      await page.waitForTimeout(250);
      await page.mouse.down();
      await page.waitForTimeout(50);
      await page.mouse.up();
      await page.waitForTimeout(350);
      const went = await page.evaluate((i) => (pressed.some((e) => few[i].contains(e) || e.contains(few[i])) ? '' : pressed.length ? touch.what(pressed[0]) : 'nothing'), i);
      if (went) say(`a press on ${await page.evaluate((i) => touch.what(few[i]), i)} reaches ${went}`);
      else hit++;
    }
    // A link to another place on the page brings the sheet there.
    await page.evaluate(() => (window.stops = false));
    const jump = await page.evaluate(() => {
      const { scroller, stage } = __curved3d;
      window.leads = stage.scan.links.map((l) => l.element).find((e) => {
        const id = e.matches('a') && e.hash.length > 1 && e.pathname === location.pathname ? decodeURIComponent(e.hash.slice(1)) : '';
        const to = id && document.getElementById(id);
        return to && to.getBoundingClientRect().top + scroller.top > innerHeight * 0.8 && scroller.most > innerHeight;
      });
      return window.leads ? touch.what(window.leads) : null;
    });
    if (jump) {
      const at = await point({ by: () => touch.onSheet(window.leads), with: 0, near: 1 });
      if (at) {
        const from = await page.evaluate(() => __curved3d.track.scrollTop);
        await page.mouse.move(...at);
        await page.mouse.down();
        await page.waitForTimeout(50);
        await page.mouse.up();
        await page.waitForTimeout(2600);
        const by = await page.evaluate((from) => Math.abs(__curved3d.track.scrollTop - from), from);
        if (by < 100) say(`stays where it is after a press on ${jump}`);
      }
    }
    for (const error of errors) say(`error: ${error}`);
    console.log(`${out.length ? 'LOOK' : 'ok  '} ${site.name}: ${same} of ${asked} alike under the mouse, ${hit} of ${tried} presses right${jump ? ', a jump' : ''}${out.length ? `\n${out.join('\n')}` : ''}`);
  } catch (error) {
    console.log(`FAIL ${site.name}: ${String(error.message).split('\n')[0].slice(0, 160)}${out.length ? `\n${out.join('\n')}` : ''}`);
  }
  await browser.close();
}

const jobs = +option('jobs', 2);
const queue = [...sites];
await Promise.all(Array.from({ length: jobs }, async () => {
  while (queue.length) {
    const site = queue.shift();
    let timer;
    await Promise.race([check(site), new Promise((done) => (timer = setTimeout(() => (console.log(`FAIL ${site.name}: over three minutes`), done()), 180_000)))]);
    clearTimeout(timer);
  }
}));
process.exit();
