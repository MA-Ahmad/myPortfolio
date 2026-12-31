/**
 * Small pages, each built in a way that once came out wrong on the sheet, and what has to be there. What moves or
 * loads is in `cases.mjs`; here it is how a page is put together, and what it lays over itself.
 *   node bench/built.mjs [name…]
 */
import { launch, wire } from './shared.mjs';

const only = process.argv.slice(2);
const css = '*{box-sizing:border-box}body{margin:0;font:16px/1.5 sans-serif;background:#fff;color:#111}main{width:800px;margin:0 auto;padding:40px 0}h1{font-size:44px}h2{font-size:28px;margin:60px 0 16px}.card{border:1px solid #ccc;border-radius:12px;padding:20px}.row{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}';
const words = 'Some words that say what this is about, long enough to fill a line or two of the page. '.repeat(3);
const page = (body, more = '') => `<!DOCTYPE html><meta charset="utf-8"><title>Built</title><style>${css}${more}</style>${body}`;
const filler = `<h2>More</h2><p>${words}</p><h2>Rest</h2><p>${words}</p><p>${words}</p>`;
const card = (title) => `<article class="card"><h3>${title}</h3><p>${words.slice(0, 80)}</p></article>`;

// A small site of two pages whose parts a script moves, as animation libraries do. `go` is how it leaves a page.
const site = (go) => `<script>
const app=document.getElementById('app'),soft=(t)=>1-(1-t)**3;
const move=(el,o,at,wait,ms)=>{const put=(e)=>{el.style.opacity=o+(1-o)*e;el.style.transform=e<1?at(1-e):'none'};put(0);const from=performance.now()+wait;const step=(now)=>{const k=Math.min(1,Math.max(0,(now-from)/ms));put(soft(k));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
const show=()=>{const name=location.pathname==='/blog'?'Blog':'Start';const el=document.createElement('div');el.innerHTML='<header style="padding:20px 200px"><a href="/">Home</a> <a href="/blog">Letters</a></header><main><h1>'+name+'</h1>'+[1,2,3,4,5,6].map((n)=>'<article class="card" style="margin:0 0 20px"><h3>'+name+' '+n+'</h3><p>Some words about it.</p></article>').join('')+'</main>';app.append(el);move(el,1,(k)=>'translateX('+k*100+'%)',0,400);el.querySelectorAll('h1,article').forEach((part,i)=>move(part,0,(k)=>'translateY('+k*60+'px)',200+i*80,500));scrollTo(0,0)};
addEventListener('click',(e)=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();history.pushState(0,'',a.href);${go}});show()</script>`;
/** Presses a link of the page and notes what the sheet shows in every frame of what that sets off. */
const film = (to) => (tab) => tab.evaluate(async (to) => {
  const { stage, acts } = __curved3d;
  const seen = [];
  document.querySelector(`a[href="${to}"]`).click();
  for (const from = performance.now(); performance.now() - from < (acts.playing.length ? 6000 : 2200); await new Promise(requestAnimationFrame)) {
    const data = acts.uniforms.uActs.value.image;
    const row = (n, i) => data.data.slice((n * data.width + i) * 4, (n * data.width + i) * 4 + 4);
    const first = acts.playing.length ? [row(1, 0), row(3, 0)] : null;
    seen.push({ width: stage.scan.width, parts: acts.playing.length, off: first ? Math.hypot(first[0][0], first[0][1]) : 0, there: first ? first[1][0] : 1, leaving: acts.playing.some((a) => a.leaving), ys: stage.scan.ops.filter((o) => o.kind === 'text' && /Blog/.test(o.text)).map((o) => Math.round(o.y)).join() });
  }
  // It has come to rest by itself.
  return acts.playing.length ? [] : seen;
}, to);
/** It was seen on its way, came to rest by itself, and neither the sheet nor what is printed on it jumped. */
const moved = (seen) => new Set(seen.map((f) => f.width)).size === 1 && seen.some((f) => f.off > 5) && new Set(seen.map((f) => f.ys).filter(Boolean)).size === 1;

const scan = () => {
  const { scan } = __curved3d.stage;
  return {
    width: scan.width,
    height: scan.height,
    words: scan.ops.flatMap((o) => (o.mover ? o.mover.ops : [o])).filter((o) => o.kind === 'text').map((o) => o.text).join(' '),
    raised: scan.cuts.filter((c) => c.op.kind === 'text').map((c) => c.op.text).join(' '),
    pictures: scan.ops.filter((o) => o.kind === 'image').map((o) => decodeURIComponent(o.src.slice(0, 4000))).join(' '),
    solids: scan.solids.length,
    links: scan.links.filter((l) => l.w > 0).map((l) => l.element.textContent.trim()),
    sections: scan.sections.map((s) => [s.name, s.targets.length])
  };
};
const scan2 = (tab) => tab.evaluate(scan);
const press = (selector) => (tab) => tab.evaluate((selector) => {
  const view = __curved3d;
  view.press(view.stage.scan.links.findIndex((l) => l.element.matches(selector)), new MouseEvent('click'));
}, selector);
const rest = (ms) => (tab) => tab.waitForTimeout(ms);

/** Where a part of the page is on the screen now that it is bent, once the sheet rests. */
const find = (selector) => {
  const { stage } = __curved3d;
  const e = document.querySelector(selector);
  const op = stage.scan.links.find((l) => l.element === e) ?? stage.scan.ops.flatMap((o) => (o.mover ? [o, ...o.mover.ops] : [o])).find((o) => o.element && e.contains(o.element));
  if (!op) return null;
  const [x, y] = [op.x + op.w / 2, op.y + op.h / 2];
  let best = [1e9];
  for (let sy = 8; sy < innerHeight - 8; sy += 5) for (let sx = 150; sx < innerWidth - 20; sx += 6) {
    const q = stage.path.unproject(sx, sy, 0);
    const d = Math.hypot(q.x + stage.scan.width / 2 - x, q.s + stage.middle - y);
    if (d < best[0]) best = [d, sx, sy];
  }
  return best[0] < 24 ? best.slice(1) : null;
};
/** A real mouse, brought to a part of the page and, if asked to, pressed there quickly as a hand does. */
const mouse = (selector, down = false) => async (tab) => {
  let at;
  for (let i = 0; i < 4; i++) {
    at = await tab.evaluate(find, selector);
    if (!at) throw new Error(`${selector} is not in view`);
    await tab.mouse.move(...at, { steps: 2 });
    await tab.waitForTimeout(400);
  }
  if (!down) return;
  await tab.mouse.down();
  await tab.waitForTimeout(40);
  await tab.mouse.up();
};

/** Moves the mouse over each element in turn, and off again, and keeps how many pieces stand up in all that time. */
const over = (selector) => async (tab) => {
  await tab.evaluate(() => {
    window.counts = new Set();
    window.counting = setInterval(() => counts.add(__curved3d.stage.scan.solids.map((s) => s.kind + Math.round(s.w)).sort().join() + ' ' + __curved3d.stage.scan.cuts.length), 30);
  });
  const many = await tab.evaluate((selector) => document.querySelectorAll(selector).length, selector);
  for (let i = 0; i < many; i++) {
    const at = await tab.evaluate(([selector, i]) => {
      const { stage } = __curved3d;
      const { left, top, width, height } = document.querySelectorAll(selector)[i].getBoundingClientRect();
      const [x, y] = [left + width / 2 - stage.scan.left, top + document.scrollingElement.scrollTop + height / 2];
      let best = [1e9];
      for (let sy = 40; sy < innerHeight; sy += 6) for (let sx = 100; sx < innerWidth; sx += 8) {
        const { x: px, s } = stage.path.unproject(sx, sy, 0);
        const off = Math.hypot(px + stage.scan.width / 2 - x, s + stage.middle - y);
        if (off < best[0]) best = [off, sx, sy];
      }
      return best.slice(1);
    }, [selector, i]);
    await tab.mouse.move(...at, { steps: 6 });
    await tab.waitForTimeout(700);
  }
  await tab.mouse.move(20, 300);
  await tab.waitForTimeout(3200);
  return tab.evaluate(() => (clearInterval(counting), { ways: [...counts] }));
};
/** A picture painted on the spot: a disc on a ground of one colour, or a scene that has none. */
const painted = `<script>for(const img of document.querySelectorAll('img[data-ground]')){const c=document.createElement('canvas');c.width=250;c.height=150;const g=c.getContext('2d');g.fillStyle=img.dataset.ground;g.fillRect(0,0,250,150);if(img.dataset.sky){g.fillStyle=img.dataset.sky;g.fillRect(0,0,250,70)}g.fillStyle='#d55';g.beginPath();g.arc(125,75,40,0,7);g.fill();img.src=c.toDataURL()}</script>`;

const PAGES = {
  window: {
    html: page(`<main><h1>A window</h1><button id="open">Open it</button>${filler}</main><script>open=document.getElementById('open');open.onclick=()=>{const w=document.createElement('div');w.id='w';w.style.cssText='position:fixed;inset:0;background:#0008';w.innerHTML='<div role=dialog style="position:absolute;left:30%;top:20%;width:40%;background:#fff;padding:20px">Hello <button id=shut>Shut</button></div>';w.querySelector('button').onclick=()=>w.remove();document.body.append(w)}</script>`),
    run: [press('#open'), rest(600), (tab) => tab.evaluate(() => {
      const w = document.getElementById('w');
      const box = w.getBoundingClientRect();
      return { up: w.matches(':popover-open'), whole: box.width === innerWidth && box.height === innerHeight, bare: getComputedStyle(w).borderTopWidth === '0px' };
    }), (tab) => tab.click('#shut'), rest(500)],
    good: (now, [seen]) => seen.up && seen.whole && seen.bare && /Rest/.test(now.words)
  },
  bar: {
    html: page(`<div id="bar" style="position:fixed;top:0;left:0;width:100%;height:60px;background:#eee"><button id="open">Menu</button><nav id="n" style="display:none;position:fixed;inset:0;background:#000c;color:#fff"><a href="#x">Works</a><button id="shut" style="position:absolute;top:300px">Shut</button></nav></div><main><h1>A bar with a menu in it</h1>${filler}</main><script>const n=document.getElementById('n');open=document.getElementById('open');open.onclick=()=>n.style.display='block';document.getElementById('shut').onclick=()=>n.style.display='none'</script>`),
    run: [press('#open'), rest(600), (tab) => tab.evaluate(() => document.getElementById('bar').matches(':popover-open')), (tab) => tab.click('#shut'), rest(600), (tab) => tab.evaluate(() => document.getElementById('bar').hasAttribute('popover') || !!document.getElementById('bar').style.border)],
    good: (now, [up, left]) => up && !left && /Menu/.test(now.words)
  },
  hover: {
    html: page(`<header style="padding:20px"><ul style="display:flex;gap:30px;list-style:none"><li><a href="/a">Home</a></li><li class="has" style="position:relative"><button>Writing</button><ul class="drop"><li><a href="/b">Letters</a></li><li><a href="/c">Notes</a></li></ul></li></ul></header><main><h1>A menu under the mouse</h1>${filler}</main>`, '.drop{position:absolute;top:100%;left:0;background:#fff;border:1px solid #ccc;padding:10px;opacity:0;visibility:hidden;transition:all .2s}.has:hover .drop{opacity:1;visibility:visible}'),
    run: [mouse('.has button'), rest(900), scan2, (tab) => tab.mouse.move(20, 700), rest(2500)],
    good: (now, [open]) => /Letters/.test(open.words) && !/Letters/.test(now.words)
  },
  turns: {
    html: page(`<main><h1>Two panels</h1><button id="two">Second</button><div style="position:relative;height:100px;overflow:hidden"><div class="p on"><p>Alpha ${words}</p></div><div class="p"><p>Bravo ${words}</p></div></div>${filler}</main><script>document.getElementById('two').onclick=()=>document.querySelectorAll('.p').forEach((p,i)=>p.classList.toggle('on',i===1))</script>`, '.p{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .9s,visibility .9s}.p.on{opacity:1;visibility:visible}'),
    run: [press('#two'), rest(450), (tab) => tab.evaluate(scan), rest(1600)],
    good: (now, [half]) => !(/Alpha/.test(half.words) && /Bravo/.test(half.words)) && /Bravo/.test(now.words) && !/Alpha/.test(now.words)
  },
  over: {
    html: page(`<header style="position:relative;z-index:5;height:60px"><button id="open">Menu</button><div id="n" style="display:none;position:absolute;top:60px;left:0;width:100%;height:260px;background:#fff"><a href="#a">Works</a></div></header><main><h1>Covered title</h1><p>${words}</p>${filler}</main><script>open=document.getElementById('open');open.onclick=()=>document.getElementById('n').style.display='block'</script>`),
    run: [(tab) => tab.evaluate(scan), press('#open'), rest(1500)],
    good: (now, [was]) => /Covered/.test(was.raised) && !/Covered/.test(now.raised) && /More/.test(now.raised)
  },
  sideways: {
    html: page(`<div style="height:4000px"><div style="position:sticky;top:0;height:100vh;overflow:hidden"><div style="display:flex;gap:40px;padding:60px 40px">${['One', 'Two', 'Three', 'Four'].map((n) => `<section style="flex:none;width:900px;height:500px;background:#def"><h2>${n}</h2></section>`).join('')}</div></div></div>`),
    good: (now) => now.sections.length >= 4 && ['One', 'Two', 'Three', 'Four'].every((n) => now.words.includes(n)) && now.height > 2000
  },
  across: {
    html: page(`<div style="display:flex;gap:40px;padding:60px 40px;width:4000px">${['One', 'Two', 'Three', 'Four'].map((n) => `<section style="flex:none;width:900px;height:460px;background:#def"><h2>${n}</h2></section>`).join('')}</div>`),
    good: (now) => ['One', 'Two', 'Three', 'Four'].every((n) => now.words.includes(n)) && now.height > 1800
  },
  cards: {
    html: page(`<main><h1>Titles on cards</h1><p>${words}</p><h2>Projects</h2><div class="row">${card('Apple')}${card('Pear')}${card('Plum')}</div><h2>About</h2><p>${words}</p></main><footer style="padding:40px"><p>Made by hand</p></footer>`),
    good: (now) => !now.sections.some(([name]) => /Apple|Pear|Plum/.test(name)) && now.sections.some(([name]) => name === 'Projects')
  },
  corner: {
    html: page(`<a href="/" style="position:fixed;top:20px;left:220px;width:40px;height:40px"><svg width="40" height="40"><circle cx="20" cy="20" r="18" fill="#e22"/></svg></a><main style="padding-top:100px"><h1>A mark in the corner</h1>${filler}</main>`),
    good: (now) => /circle/.test(now.pictures)
  },
  drawing: {
    html: page(`<main><h1>Hidden parts</h1><svg width="300" height="200"><rect id="shown" width="100" height="100" fill="#2a2"/><g style="display:none"><rect width="300" height="200" fill="#abcdef"/></g></svg>${filler}</main>`),
    good: (now) => { const at = now.pictures.indexOf('abcdef'); return at < 0 || /display[:=]"?\s*none/.test(now.pictures); }
  },
  // Part of the page at its top, held to the window further down, put away on the way down and brought back on the way up.
  headroom: {
    html: page(`<div style="height:80px"><header id="bar" style="position:relative;top:0;left:0;right:0;height:80px;z-index:1;background:#eee;transition:all .2s ease-in-out"><a href="#a">Start</a> <a href="#b">Works</a></header></div><main><h1>A bar that hides</h1>${filler.repeat(6)}</main><script>let last=0;addEventListener('scroll',()=>{const y=scrollY,b=document.getElementById('bar');b.style.position=y>0?'fixed':'relative';b.style.transform=y>0&&y>last?'translateY(-100%)':'none';last=y})</script>`),
    run: [900, 1800, 1200, 600, 0].flatMap((y) => [(tab) => tab.evaluate((y) => scrollTo(0, y), y), rest(1300), (tab) => tab.evaluate(() => {
      const { ops } = __curved3d.stage.scan;
      return ops.flatMap((o) => (o.mover?.ops ? o.mover.ops : [o])).filter((o) => o.kind === 'text' && /Start|Works/.test(o.text)).map((o) => Math.round(o.y));
    })]),
    good: (now, all) => all.filter(Array.isArray).length === 5 && all.filter(Array.isArray).every((ys) => ys.length && ys.every((y) => y >= 0 && y < 80))
  },
  // Another page of the site comes in from the side, and its parts one after the other.
  enter: {
    html: page('<div id="app"></div>' + site('app.innerHTML="";show()')),
    run: [film('/blog'), rest(1200)],
    good: (now, [seen]) => moved(seen) && seen.some((f) => f.parts > 5) && /Blog/.test(now.words) && !/Start/.test(now.words)
  },
  // The page goes up and away before the next one comes in.
  leave: {
    html: page('<div id="app"></div>' + site('const old=app.firstElementChild;old.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-100px)"}],{duration:300,fill:"forwards"}).finished.then(()=>{old.remove();show()})')),
    run: [film('/blog'), rest(1200)],
    good: (now, [seen]) => moved(seen) && seen.some((f) => f.leaving && f.there < 0.7) && /Blog/.test(now.words) && !/Start/.test(now.words)
  },
  // Put in faint and beside its place, and meant to be so.
  stays: {
    html: page(`<main><h1>Put in later</h1><button id="more">More</button><div id="to"></div>${filler}</main><script>more.onclick=()=>{to.innerHTML='<p style="opacity:.5;transform:translateX(120px)">A faint line</p>'}</script>`),
    run: [press('#more'), rest(2600), (tab) => tab.evaluate(() => [__curved3d.acts.all.length, ...__curved3d.stage.scan.ops.filter((o) => /faint/.test(o.text ?? '')).map((o) => Math.round(o.x + __curved3d.stage.scan.left))])],
    good: (now, [[acts, at]]) => acts === 0 && Math.abs(at - 334) < 4
  },
  // Parts that come up only once they are in the window: on the sheet they are in sight, so they come at once.
  below: {
    html: page(`<header style="padding:20px 200px"><a id="on" href="/next">Next</a></header><main id="app"><h1>First</h1>${filler}</main><script>
      const come=(part)=>{part.style.transition='opacity .5s';part.style.opacity=1};
      on.onclick=(e)=>{e.preventDefault();history.pushState(0,'','/next');app.innerHTML='<h1>Second</h1>'+[1,2,3,4,5,6].map((n)=>'<article class="card" style="opacity:0;margin:0 0 200px;height:220px"><h3>Part '+n+'</h3></article>').join('');
      const parts=[...app.querySelectorAll('article')];const seen=new IntersectionObserver((all)=>all.forEach((one)=>one.isIntersecting&&come(one.target)));parts.slice(0,3).forEach((p)=>seen.observe(p));
      const look=()=>parts.slice(3).forEach((p)=>p.getBoundingClientRect().top<innerHeight&&come(p));addEventListener('scroll',look);look()}</script>`),
    run: [press('#on'), (tab) => tab.evaluate(async () => {
      const { acts, stage, track } = __curved3d;
      const until = async (done) => { for (const from = performance.now(); !done() && performance.now() - from < 8000; ) await new Promise(requestAnimationFrame); };
      await until(() => acts.playing.length);
      await until(() => !acts.playing.length);
      // Once the first of them have come to rest, so have the others.
      return [[...document.querySelectorAll('article')].filter((part) => getComputedStyle(part).opacity === '1').length, stage.scan.ops.filter((o) => /^Part/.test(o.text ?? '') && o.alpha > 0.9).length, track.scrollTop];
    })],
    good: (now, [[there, shown, top]]) => there === 6 && shown === 6 && top === 0
  },
  // Little higher than the window, and scrolled in a box: the sheet goes on all the same, and is dotted up to the edges.
  short: {
    html: page(`<div id="box" style="height:100vh;overflow:auto"><main style="height:calc(100vh + 120px)"><h1>Short</h1><p>${words}</p></main></div>`, 'html,body{height:100%;overflow:hidden}'),
    run: [0, 1e6].map((top) => async (tab) => {
      await tab.evaluate((top) => (__curved3d.track.scrollTop = top), top);
      await tab.waitForTimeout(1500);
      return tab.evaluate(() => {
        const { middle, path, above, below, most } = __curved3d.stage;
        return { middle, most, up: above.value - middle - path.top, down: below.value - middle - path.bottom };
      });
    }),
    good: (now, [start, end]) => start.most === 120 && end.middle > start.middle + 30 && Math.abs(start.up) < 2 && Math.abs(end.down) < 2
  },
  // A page of one screen, laid out to its corners by bars fixed to the window.
  corners: {
    html: page('<main style="width:400px"><h1>One screen</h1></main><nav style="position:fixed;left:16px;bottom:16px"><a href="#">Bluesky</a></nav><div style="position:fixed;right:16px;bottom:16px">Berlin</div><div role="dialog" aria-label="Cookies" style="position:fixed;right:16px;top:16px">Cookies are used</div>'),
    good: (now) => now.width === 1200 && /Bluesky/.test(now.words) && /Berlin/.test(now.words) && !/Cookies/.test(now.words)
  },
  // A scene that holds still over a long stretch and plays as it goes by: it is where the window is.
  pinned: {
    html: page(`<main style="width:auto"><h1>Start</h1>${filler}<section id="far" style="height:4000px"><div style="position:sticky;top:0;height:100vh;background:#cde"><h2 id="say">Scene</h2></div></section>${filler}</main><script>addEventListener('scroll',()=>say.style.color=scrollY>1500?'#c00':'#111')</script>`),
    run: [async (tab) => {
      await tab.evaluate(() => void (__curved3d.track.scrollTop = document.getElementById('far').offsetTop + 1500));
      await tab.waitForTimeout(2500);
      return tab.evaluate(() => {
        const { scan } = __curved3d.stage;
        const all = [...scan.ops, ...scan.cuts.map((c) => c.op)];
        return { off: all.filter((o) => o.text === 'Scene').map((o) => o.y - __curved3d.stage.position()), at: scan.sections.map((one) => one.name) };
      });
    }],
    good: (now, [{ off, at }]) => off.length > 0 && off.every((y) => y > 0 && y < 200) && at.includes('Scene')
  },
  // All of the page in one layer fixed to the window, over a long stretch with nothing on it.
  staged: {
    html: page(`<div style="height:6000px"></div><div style="position:fixed;inset:0;background:#123;color:#fff;padding:60px"><h1>All of it</h1><p id="far">Near</p></div><script>addEventListener('scroll',()=>far.textContent=scrollY>2000?'Further':'Near')</script>`),
    run: [async (tab) => {
      await tab.evaluate(() => (__curved3d.track.scrollTop = 3000));
      await tab.waitForTimeout(2500);
      return tab.evaluate(() => __curved3d.stage.scan.ops.filter((o) => /Further/.test(o.text ?? '')).map((o) => o.y));
    }],
    good: (now, [ys]) => /All of it/.test(now.words + now.raised) && ys.length === 1 && ys[0] > 3000 && ys[0] < 3400
  },
  // The page scrolls in a box, and the next one in another: it is that one the sheet goes by. And a page that keeps Esc to itself is left all the same.
  boxes: {
    html: page(`<div id="app"><div class="box"><main><h1>First</h1><a id="on" href="/next">Next</a>${filler}${filler}</main></div></div><script>document.addEventListener('keydown',(e)=>{e.preventDefault();e.stopPropagation()});on.onclick=(e)=>{e.preventDefault();history.pushState(0,'','/next');app.innerHTML='<div class="box"><main><h1>Second</h1>'+'<p>Other words.</p>'.repeat(60)+'</main></div>'}</script>`, 'html,body{height:100%;overflow:hidden}.box{height:100vh;overflow:auto}'),
    run: [press('#on'), rest(2500), scan2, async (tab) => {
      await tab.evaluate(() => __curved3d.host.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true, composed: true })));
      await tab.waitForTimeout(3000);
      return tab.evaluate(() => !!document.querySelector('curved-3d'));
    }],
    good: (now, [next, there]) => /Other words/.test(next.words) && !/Some words/.test(next.words) && next.height > 2000 && !there
  },
  // Sections without headings start with a few words by themselves; letters that roll say a name three times; dashes are ornament.
  spoken: {
    html: page(`<main><h1><span style="display:inline-block">Roll.</span><span style="display:inline-block">Roll.</span><span style="display:inline-block">Roll.</span></h1><p>${words}</p>${['- Work -', 'Art', 'Contact'].map((name) => `<section style="margin-top:60px"><div style="font-size:13px">${name}</div><ul>${'<li>One item of it</li>'.repeat(4)}</ul><p>${words}</p></section>`).join('')}</main>`),
    good: (now) => now.sections.map(([name]) => name).join() === 'Roll.,Work,Art,Contact'
  },
  // The name of the site drawn right across the foot is fitted to the sheet, not cut by its edges.
  foot: {
    html: page(`<main style="width:600px"><h1>Narrow</h1>${filler}</main><canvas id="c" width="1200" height="200" style="display:block;width:100vw;height:200px"></canvas><script>const g=c.getContext('2d');g.font='200px sans-serif';g.fillText('narrow',0,180,1200)</script>`),
    run: [(tab) => tab.evaluate(() => { const { scan } = __curved3d.stage; const op = scan.ops.find((o) => o.live?.id === 'c'); return op && [op.x, scan.width - op.x - op.w]; })],
    good: (now, [edges]) => now.width < 1100 && edges?.every((by) => by > 0 && by < 40)
  },
  // A menu that fades out on the way down the page is still at its top on the sheet; so is an opening taken apart by a number on the page itself.
  fades: {
    html: page(`<header id="h" style="position:fixed;top:0;left:0;width:100%;height:60px;transition:all .3s;z-index:3"><a href="/a">Menu word</a></header><div style="position:fixed;top:0;left:0;width:100%;height:560px"><h1 style="padding-top:120px;opacity:calc(1 - var(--gone,0))">Opening words</h1></div><main style="position:relative;margin-top:600px;background:#fff">${filler}${filler}${filler}</main><script>addEventListener('scroll',()=>{const d=scrollY>200;h.style.opacity=d?0:1;h.style.visibility=d?'hidden':'visible';document.documentElement.style.setProperty('--gone',d?1:0)})</script>`),
    run: [rest(2500), async (tab) => {
      await tab.evaluate(() => (__curved3d.track.scrollTop = 1200));
      await tab.waitForTimeout(1500);
      await tab.evaluate(() => (document.querySelector('main p').textContent = 'Something new'));
      await tab.waitForTimeout(2500);
    }],
    good: (now) => /Something new/.test(now.words) && /Menu word/.test(now.words + now.raised) && /Opening words/.test(now.words + now.raised)
  },
  // On a page of one screen, what is read out as it changes or holds a closed window belongs to the page all the same.
  aloud: {
    html: page(`<div style="position:fixed;inset:0;background:#123"></div><nav style="position:fixed;left:0;top:0;width:90px;height:100%;color:#fff"><a href="/a">Sidebar</a><dialog>Closed</dialog></nav><div aria-live="polite" style="position:fixed;right:20px;top:80px;color:#fff">Caption</div><h1 style="position:relative;margin-left:200px;color:#fff">One</h1>`),
    good: (now) => /Sidebar/.test(now.words + now.raised) && /Caption/.test(now.words + now.raised) && !/Closed/.test(now.words)
  },
  // A canvas without see-through parts reads as black once its frame is on the screen. The ground after the foot takes its colour too.
  opaque: {
    html: page(`<main style="width:auto"><h1>Scene at the foot</h1>${filler}</main><canvas id="c" width="600" height="400" style="display:block;width:100vw;height:400px"></canvas><script>const g=c.getContext('webgl',{alpha:false});let n=0;const draw=()=>{g.clearColor(0.2,0.8+0.1*Math.sin(n++/9),0.3,1);g.clear(16384);requestAnimationFrame(draw)};setTimeout(draw,2500)</script>`),
    run: [rest(5000), (tab) => tab.evaluate(() => { const { stage } = __curved3d; return [stage.scan.height, ...stage.root.children.flatMap((m) => { const u = m.material?.uniforms; return u?.uGround && u.uMapped?.value === 0 && !u.uMap?.value ? [u.uGround.value.g] : []; })]; })],
    good: (now, [[, ...ends]]) => ends.some((g) => g > 0.7 && g < 0.95)
  },
  room: {
    html: page(`<main style="width:auto"><h1>Room for a scroll bar</h1>${filler}${filler}</main>`, 'html{scrollbar-gutter:stable}'),
    run: [(tab) => tab.evaluate(() => document.documentElement.clientWidth === innerWidth)],
    good: (now, [full]) => full
  },
  // A menu at the side of the window goes beside the start of the page; one at its foot goes to the foot of the page.
  side: {
    html: page(`<nav style="position:fixed;left:16px;top:200px;padding:12px"><a href="/a" style="display:block">Sideways</a><a href="/b" style="display:block">Downwards</a></nav><main style="width:600px"><h1>Two menus</h1>${filler}${filler}</main><nav style="position:fixed;left:480px;bottom:16px;width:240px;padding:12px;background:#eee;border-radius:20px"><a href="/c">Bottommost</a> <a href="/d">Rightmost</a></nav>`),
    run: [(tab) => tab.evaluate(() => { const { scan } = __curved3d.stage; const at = (word) => scan.ops.find((o) => o.text?.includes(word))?.y; return [at('Sideways'), at('Bottommost'), scan.height]; })],
    good: (now, [[side, foot, height]]) => side < 400 && foot > height - 200 && (now.words.match(/Sideways/g) ?? []).length === 1
  },
  // What only shows under the pointer lies unseen over a card; the back of a card that turns is behind it.
  unseen: {
    html: page(`<main><h1>Cards with two sides</h1><div class="card" style="position:relative"><p>Seen words</p><div style="position:absolute;inset:0;background:#000;color:#fff;opacity:0">Pointed at</div></div><div style="perspective:600px;margin-top:40px"><div class="card" style="position:relative;transform-style:preserve-3d;height:160px"><div style="position:absolute;inset:0;backface-visibility:hidden">Front side</div><div style="position:absolute;inset:0;backface-visibility:hidden;transform:rotateY(180deg)">Back side</div></div></div>${filler}</main>`),
    run: [rest(1500)],
    good: (now) => /Seen words/.test(now.words) && /Front side/.test(now.words) && !/Pointed at|Back side/.test(now.words)
  },
  // A page that puts a new body in place of the old one keeps its sheet, and the sheet shows the new page.
  body: {
    html: page(`<main><h1>Old body</h1>${filler}</main>`),
    run: [(tab) => tab.evaluate(() => {
      const body = document.createElement('body');
      body.innerHTML = '<main><h1>New body</h1><h2>Rest</h2><p>What the new page says.</p></main>';
      document.body.replaceWith(body);
    }), rest(4000), (tab) => tab.evaluate(() => [document.body.contains(document.querySelector('curved-3d'))])],
    good: (now, [[there]]) => there && /New body/.test(now.words) && !/Old body/.test(now.words)
  },
  // A foot that lies still behind the page and is uncovered at the end belongs to the end of the sheet.
  behind: {
    html: page(`<main style="width:auto;background:#fff;position:relative;z-index:2;margin-bottom:300px;padding:40px 200px"><h1>Over the foot</h1>${filler}${filler}</main><footer style="position:fixed;left:0;right:0;bottom:0;height:300px;background:#124;color:#fff;padding:40px 200px">Uncovered at last</footer>`),
    run: [(tab) => tab.evaluate(() => { const { scan } = __curved3d.stage; return [scan.ops.find((o) => /Uncovered/.test(o.text ?? ''))?.y, scan.height]; })],
    good: (now, [[at, height]]) => at > height - 320
  },
  // A meadow across the whole foot of a narrow page keeps its height and loses its ends.
  meadow: {
    html: page(`<main style="width:560px"><h1>Narrow</h1>${filler}</main><img alt="" style="display:block;width:100vw;height:340px;object-fit:cover" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==">`),
    run: [(tab) => tab.evaluate(() => { const { scan } = __curved3d.stage; const op = scan.ops.find((o) => o.kind === 'image'); return op && [op.h, op.x, op.x + op.w - scan.width]; })],
    good: (now, [at]) => now.width < 1100 && at && at[0] > 330 && at[1] <= 1 && at[2] >= -1
  },
  // Numbers that the page's own rules count.
  counted: {
    html: page(`<main><h1>Counted</h1><section class="n">First part</section><section class="n">Second part</section>${filler}</main>`, '.n{counter-increment:part;margin:20px 0}.n::before{content:counter(part,decimal-leading-zero) " ";}'),
    good: (now) => /01/.test(now.words) && /02/.test(now.words)
  },
  // Something that changes while the sheet is being built is on it all the same.
  early: {
    html: page(`<main><h1>Early</h1><p id="p">Before</p>${filler}</main><script>new MutationObserver((_,o)=>{if(document.querySelector('curved-3d')){o.disconnect();setTimeout(()=>p.textContent='Meanwhile changed',60)}}).observe(document.documentElement,{childList:true,subtree:true})</script>`),
    run: [rest(1500)],
    good: (now) => /Meanwhile changed/.test(now.words) && !/Before/.test(now.words)
  },
  // What a page does as the mouse comes to a part of it, by a script or by a rule, on something that is no link.
  scene: {
    html: page(`<main><h1>Scene</h1><div class="card" id="s">Rests here</div><div class="card" id="c"><span>Only when near</span></div>${filler}</main><script>s.addEventListener('pointerenter',()=>s.textContent='Woke up');s.addEventListener('pointerleave',()=>s.textContent='Rests here')</script>`, '#c span{color:#f00}#c:hover span{color:#00f}'),
    run: [mouse('#s'), rest(1200), scan2, mouse('#c'), rest(1500), (tab) => tab.evaluate(() => [__curved3d.stage.scan.ops.find((o) => /Only when/.test(o.text ?? ''))?.color])],
    good: (now, [there, [color]]) => /Woke up/.test(there.words) && /Rests here/.test(now.words) && !/255, 0, 0/.test(color)
  },
  // A quick press on something that only listens for it, and on a link to a place further down of a page that jumps at once.
  pressed: {
    html: page(`<main><h1>Pressed</h1><div class="card" id="d">Press me</div><p><a id="a" href="#rest">Go down</a></p>${filler}${filler}<h2 id="rest">The place</h2>${filler}${filler}</main><script>d.addEventListener('click',()=>d.textContent='It was pressed')</script>`),
    run: [mouse('#d', true), rest(1200), scan2, mouse('#a', true), rest(3000), (tab) => tab.evaluate(() => [__curved3d.track.scrollTop])],
    good: (now, [there, [down]]) => /It was pressed/.test(there.words) && down > 300
  },
  // A page that glides to its places, pressed while it is still being gone past underneath: it gets there all the same.
  gliding: {
    html: page(`<main><p><a id="a" href="#rest">Go down</a></p><h1>Gliding</h1>${filler}${filler}${filler}<h2 id="rest">The place</h2>${filler}${filler}</main>`, 'html{scroll-behavior:smooth}'),
    run: [mouse('#a'), (tab) => tab.evaluate(() => { __curved3d.sweeps = 1; void __curved3d.sweep(); }), mouse('#a', true), rest(4500), (tab) => tab.evaluate(() => [__curved3d.track.scrollTop])],
    good: (now, [[down]]) => down > 600
  },
  // Icons with a label above each that only shows under the mouse: every one answers for itself, not for its neighbour.
  icons: {
    html: page(`<main><h1>Icons</h1><div style="display:flex;padding-top:40px">${['One', 'Two', 'Three'].map((n) => `<a href="#${n}" id="${n}" aria-label="${n}" style="position:relative;width:40px;height:40px;background:#eef;border-radius:8px"><span style="position:absolute;left:-40px;bottom:46px;width:120px;height:40px;opacity:0">${n} it is</span></a>`).join('')}</div>${filler}</main><script>addEventListener('click',(e)=>{const a=e.target.closest('a');if(a)window.went=a.id})</script>`),
    run: [mouse('#Two', true), rest(400), (tab) => tab.evaluate(() => [window.went])],
    good: (now, [[went]]) => went === 'Two'
  },
  // The page scrolls in its body, not in the window.
  inbody: {
    html: page(`<main><h1>In the body</h1>${filler}${filler}${filler}<h2>At the very end</h2></main>`, 'html,body{height:100%;overflow:hidden}body{overflow-y:auto}'),
    good: (now) => /At the very end/.test(now.words) && now.height > 1100
  },
  // A drawer that is shut is not printed, though it lies in the page.
  drawer: {
    html: page(`<main><h1>Drawer</h1>${filler}</main><aside style="position:fixed;top:0;right:0;bottom:0;width:320px;background:#eee;transform:translateX(100%)"><a href="#x">Inside the drawer</a></aside>`),
    good: (now) => !/Inside the drawer/.test(now.words) && now.width < 1210
  },
  // Words that only show under the mouse are left off, and a button that is dim because it can't be used stays dim.
  dim: {
    html: page(`<main><h1>Dim</h1><a class="h" href="#a">Link <span>only under the mouse</span></a><p><button disabled style="opacity:.4">Not yet</button></p>${filler}</main>`, '.h span{opacity:0}.h:hover span{opacity:1}'),
    run: [(tab) => tab.evaluate(() => [__curved3d.stage.scan.ops.find((o) => o.kind === 'text' && o.element.tagName === 'BUTTON')?.alpha])],
    good: (now, [[alpha]]) => !/only under/.test(now.words) && alpha < 0.6
  },
  // A wall that stays behind the page while it scrolls is behind all of the sheet.
  wall: {
    html: page(`<div style="position:fixed;inset:0;z-index:-1;background:linear-gradient(#fde,#def)"></div><main><h1>Wall</h1>${filler}${filler}${filler}</main>`, 'body{background:none}'),
    run: [(tab) => tab.evaluate(() => { const { scan } = __curved3d.stage; return [Math.max(0, ...scan.ops.filter((o) => o.kind === 'fill' && o.w >= scan.width - 2 && o.element?.style?.zIndex === '-1').map((o) => o.h)), scan.height]; })],
    good: (now, [[h, height]]) => h > height - 4
  },
  // A row of cards that begins left of the column its page keeps to is on the sheet whole.
  wide: {
    html: page(`<main style="width:560px"><h1>Wide row</h1><div style="width:1080px;margin-left:-260px;overflow:hidden"><div style="display:flex;gap:20px">${[1, 2, 3, 4, 5].map((n) => `<div class="card" style="flex:0 0 250px;height:200px">Card ${n}</div>`).join('')}</div></div>${filler}</main>`),
    good: (now) => now.width >= 1078
  },
  // Stickers hung beside the column, over snow that falls behind the page, don't make the sheet wide.
  stickers: {
    html: page(`<canvas id="c" width="1200" height="760" style="position:fixed;inset:0;z-index:-1;width:100vw;height:100vh"></canvas><main style="width:480px"><h1>Stickers</h1>${filler.repeat(9)}</main>${[0, 1, 2, 3].map((n) => `<a href="#s${n}" aria-label="Sticker ${n}" style="position:absolute;right:20px;top:${120 + n * 150}px"><img width="90" height="100" src="data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="90" height="100"><rect width="90" height="100" fill="tomato"/></svg>')}"></a>`).join('')}<script>const x=c.getContext('2d');setInterval(()=>{x.clearRect(0,0,1200,760);x.fillStyle='#89a';for(let i=0;i<60;i++)x.fillRect(Math.random()*1200,Math.random()*760,3,3)},200)</script>`),
    good: (now) => now.width < 700
  },
  // A small window that a page opens over its desk stands above the sheet.
  desk: {
    html: page(`<div style="position:relative;height:100vh;overflow:hidden"><h1>Desk</h1><button id="b">Open notes</button></div><script>b.onclick=()=>{const w=document.createElement('div');w.id='n';w.style.cssText='position:absolute;left:420px;top:180px;width:360px;height:260px;z-index:20;background:#fff;border:1px solid #999';w.textContent='Notes';b.parentElement.append(w)}</script>`),
    run: [mouse('#b', true), rest(1500), (tab) => tab.evaluate(() => [document.getElementById('n')?.matches(':popover-open'), /Notes/.test(__curved3d.stage.scan.ops.map((o) => o.text ?? '').join(' ').replace('Open notes', ''))])],
    good: (now, [[up, printed]]) => up || printed
  },
  // Each entry of a list has its line, and the titles of its entries are no sections of the page.
  listed: {
    html: page(`<main><h1>Listed</h1><h2>Work</h2><ul>${['Red', 'Green', 'Blue', 'White'].map((n) => `<li style="padding:14px 0"><h3>${n} house</h3><p>${words.slice(0, 80)}</p></li>`).join('')}</ul>${filler}</main>`),
    good: (now) => now.sections.some(([name, lines]) => name === 'Work' && lines === 4) && !now.sections.some(([name]) => /house/.test(name))
  },
  // A page far too long to be read in one go is read around the window, and further on as it is scrolled.
  endless: {
    html: page(`<main id="m"><h1>Endless</h1></main><script>m.insertAdjacentHTML('beforeend',Array.from({length:260},(_,n)=>'<h2>Entry '+n+'</h2><p style="height:200px">Words of entry '+n+'</p>').join(''))</script>`),
    run: [scan2, async (tab) => { await tab.evaluate(() => { const { track, stage } = __curved3d; track.scrollTop = (track.scrollHeight - track.clientHeight) * 0.95; }); await tab.waitForTimeout(5000); }],
    good: (now, [first]) => /entry 3\b/.test(first.words) && !/entry 250\b/.test(first.words) && /entry 245\b/.test(now.words)
  },
  // A part that holds still while the page goes on, with what it shows going by how far that is: no empty run on the sheet, and it plays.
  steps: {
    html: page(`<main><h1>Steps</h1><p>${words}</p></main><section id="far" style="height:4000px"><div style="position:sticky;top:0;height:100vh;padding:80px 200px"><h2>One report</h2><p id="now">Step 1 of it</p></div></section><main>${filler}</main><script>addEventListener('scroll',()=>{now.textContent='Step '+(1+Math.max(0,Math.min(3,Math.floor((scrollY-far.offsetTop)/800))))+' of it'})</script>`),
    run: [scan2, (tab) => tab.evaluate(() => void (document.querySelector('curved-3d').shadowRoot.querySelector('.track').scrollTop = document.getElementById('far').offsetTop + 1700)), rest(2500)],
    good: (now, [first]) => first.height < 2600 && /Step 1/.test(first.words) && /Step 3/.test(now.words) && now.sections.some(([name]) => /More/.test(name))
  },
  // A drawing fixed behind a long run of nothing, with a menu in the opposite of its colours, a button that is only an outline, and a link that glides down it.
  stage: {
    html: page(`<canvas id="c" width="1200" height="760" style="position:fixed;inset:0;width:100%;height:100vh;z-index:0"></canvas><header style="position:fixed;inset:0 0 auto;padding:20px;color:#fff;mix-blend-mode:difference;z-index:3"><a href="#deep">Depths</a></header><main style="width:auto;padding:0"><div style="position:sticky;top:0;height:100vh;padding:300px 100px;z-index:1"><a id="ghost" href="#deep" style="display:inline-block;padding:14px 30px;border:1px solid #333;border-radius:30px;color:#111">Go deep</a></div><div style="position:relative;height:9000px"><i id="deep" style="position:absolute;top:1500px"></i></div></main><footer style="position:relative;z-index:2;background:#222;color:#fff;padding:80px">The foot of it</footer><script>const g=c.getContext('2d');setInterval(()=>{g.fillStyle='#eee';g.fillRect(0,0,1200,760);g.fillStyle='#999';g.fillRect(performance.now()/9%1200,100,60,60)},40)</script>`, 'html{scroll-behavior:smooth}'),
    run: [scan2, (tab) => tab.evaluate(() => ({ boxes: __curved3d.stage.scan.solids.filter((s) => s.element.id === 'ghost').length })), press('#ghost'), rest(3500), (tab) => tab.evaluate(() => ({ at: scrollY }))],
    good: (now, [first, { boxes }, { at }]) => now.width > 1150 && first.height < 2600 && /The foot/.test(first.words) && !/Depths/.test(first.raised) && !boxes && at > 1000
  },
  // Large words that are small and unseen until the window comes to them: there at their full size, wherever the visitor is.
  grows: {
    html: page(`<main><h1>Grows</h1><p>${words}</p><div style="height:1500px"></div><h2 id="big" style="font-size:120px;margin:0;transform:translateX(-100px) scale(.15);opacity:0">Explore</h2><div style="height:900px"></div></main><script>addEventListener('scroll',()=>{const on=big.getBoundingClientRect().top<innerHeight*.8;big.style.transform=on?'none':'translateX(-100px) scale(.15)';big.style.opacity=on?1:0})</script>`),
    run: [(tab) => tab.evaluate(() => ({ w: __curved3d.stage.scan.ops.find((o) => o.text === 'Explore')?.w ?? 0 }))],
    good: (now, [{ w }]) => w > 350
  },
  // Cards in a fan and two icons in one place are small and unseen too, but because it isn't their turn: they stay so.
  fan: {
    html: page(`<main><h1>Fan</h1><p>${words}</p><div style="height:900px"></div><div style="position:relative;height:300px">${[0, 1, 2].map((n) => `<div style="position:absolute;left:300px;width:200px;height:240px;background:#cde;opacity: ${n ? 0 : 1};z-index:${9 - n};transform:translateX(${n * 150}%) scale(${1 - n * 0.25}) rotate(${n * 9}deg)">Card ${n}</div>`).join('')}</div><button style="position:relative;padding:20px 60px"><i style="display:inline-block;height:60px;opacity: 0;transform:scale(0.25)">Copied</i>Copy</button></main>`),
    run: [(tab) => tab.evaluate(() => __curved3d.stage.scan.ops.filter((o) => (o.text === '1' || o.text === '2' || o.text === 'Copied') && o.alpha > 0.1 && o.h > 14 && !o.turn).length)],
    good: (now, [n]) => n === 0 && /Card 0/.test(now.words)
  },
  // A menu item whose coloured face is laid behind its words by an element of its own: the words are on it, not under it.
  faced: {
    html: page(`<nav style="padding:20px 200px"><a href="#a" style="display:inline-grid;padding:0"><i style="grid-area:1/1;background:#cde;border-radius:4px"></i><span style="grid-area:1/1;position:relative;padding:4px 12px">Faced</span></a> <a href="#b">Bare</a></nav><main><h1>Face</h1>${filler}</main>`),
    good: (now) => now.solids > 0 && /Faced/.test(now.words) && !/Faced/.test(now.raised) && /Bare/.test(now.raised)
  },
  // Words at both edges of the window, on a page whose middle is a column: all of it is there.
  edges: {
    html: page(`<header style="display:flex;justify-content:space-between;padding:20px"><b>Leftmost</b><b>Rightmost</b></header><main style="margin-left:80px"><h1>Edges</h1>${filler}</main>`),
    good: (now) => now.width > 1150 && /Leftmost/.test(now.words) && /Rightmost/.test(now.words)
  },
  // The page scrolls in a box, and its side menu begins only below the bar at the top.
  below2: {
    html: page(`<div style="display:flex;flex-direction:column;height:100vh;overflow:hidden"><header style="height:64px;padding:16px">Brand</header><div style="display:flex;flex:1;min-height:0"><div style="width:220px;background:#eee"><nav style="height:100%;overflow-y:auto"><a href="#a">Games</a><br><a href="#b">Support</a></nav></div><div style="flex:1;overflow-y:auto"><main style="width:auto;padding:20px"><h1>Wins</h1>${filler}${filler}${filler}</main></div></div></div>`),
    good: (now) => /Games/.test(now.words) && /Support/.test(now.words) && now.links.includes('Games')
  },
  // Large words that wait drawn tiny and grow as they are scrolled to are full size on the sheet from the start, and stay so on the way down.
  grows: {
    html: page(`<main><h1>Grow</h1>${filler}${filler}${filler}<div style="height:140px"><div id="g" style="font:700 90px/140px sans-serif;width:500px;transform:translateX(120px) scale(0.15)">Growing</div></div>${filler}${filler}<div style="height:500px"></div></main><script>let k=.15;const put=()=>{const b=g.parentElement.getBoundingClientRect(),to=Math.min(1,Math.max(.15,1.15-(b.top-innerHeight*.35)/(innerHeight*.6)));requestAnimationFrame(put);if(Math.abs(to-k)<.002){if(k===to)return;k=to}else k+=(to-k)*.05;g.style.transform='translateX('+(1-k)*140+'px) scale('+k+')'};put()</script>`),
    run: [
      (tab) => tab.evaluate(async () => {
        const track = document.querySelector('curved-3d').shadowRoot.querySelector('.track');
        const widths = [];
        for (let i = 0; i <= 260; i++) {
          track.scrollTop = ((track.scrollHeight - track.clientHeight) * i) / 260;
          await new Promise((done) => setTimeout(done, 45));
          const { ops } = __curved3d.stage.scan;
          const op = ops.flatMap((o) => (o.mover ? o.mover.ops : [o])).find((o) => o.text === 'Growing');
          // Drawn by the browser, it is as large as the page has it.
          const live = __curved3d.stage.strips.all.some((s) => s.live && s.mover.element.contains(document.getElementById('g')));
          widths.push(live ? -Math.round(parseFloat(/scale\(([\d.]+)/.exec(document.getElementById('g').style.transform)[1]) * 100) : op ? Math.round((op.w / 500) * 100) : 0);
        }
        return { widths, end: document.getElementById('g').style.transform };
      })
    ],
    good: (now, [{ widths, end }]) => /scale\(1\)/.test(end) && widths.every((w) => w === widths[0] || w === -100)
  },
  // Rows whose names slide in from beside while they are scrolled to, hidden from what is read aloud, and are gone again after: all there from the start.
  rows: {
    html: page(`<main style="width:1160px"><h1>Rows</h1><p>${words}</p>${['Alpha', 'Bravo', 'Delta'].map((name) => `<div class="row" style="display:flex;justify-content:space-between;align-items:center;height:260px"><h2 style="font-size:44px;margin:0"><span style="position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden">${name}</span><span class="in" aria-hidden="true" data-x="-80" style="display:inline-block">${name}</span></h2><div style="width:300px;height:200px;background:#223"></div><h2 class="in" aria-hidden="true" data-x="80" style="font-size:44px;margin:0">Open${name}</h2></div>`).join('')}${filler}${filler}</main><script>const put=()=>document.querySelectorAll('.in').forEach((e)=>{const b=e.closest('.row').getBoundingClientRect(),on=scrollY>60&&b.top>80&&b.top<300;e.style.opacity=on?1:0;e.style.transform=on?'translate(0px, 0px) scale(1)':'translate('+e.dataset.x+'px, 0px) scale(0)'});addEventListener('scroll',put);put()</script>`),
    good: (now) => now.width > 1150 && ['Alpha', 'Bravo', 'Delta'].every((name) => now.words.split(name).length === 3)
  },
  // A small drawing that moves on by itself beside a mark that stands up: the mark goes on standing.
  beside: {
    html: page(`<main><div style="display:grid;height:260px;position:relative"><svg id="mark" width="300" height="160"><path d="M10 150V10l70 90 70-90v140" fill="#fff" stroke="#111" stroke-width="3"/></svg><h2>Standing</h2><div style="position:absolute;right:0;top:0"><svg width="60" height="60"><path id="leg" stroke="#c00"/></svg></div></div>${filler}</main><script>const f=()=>{leg.setAttribute('d','M5 5L50 '+(30+Math.sin(performance.now()/200)*20));requestAnimationFrame(f)};f()</script>`),
    good: (now) => /Standing/.test(now.raised) && /More/.test(now.raised)
  },
  // Parts that never rest: they are on the sheet, and once it is closed the page lies as it did, with no trace of us.
  back: {
    html: page(`<main><h1>Alive</h1><div class="card" id="part"><h3 id="turn">Turning</h3><p>${words}</p></div>${filler}</main><script>const f=()=>{turn.style.transform='translateX('+Math.sin(performance.now()/300)*40+'px)';requestAnimationFrame(f)};f()</script>`),
    run: [
      (tab) => tab.evaluate(async () => {
        const lies = () => ['part', 'turn'].map((id) => document.getElementById(id)).map((el) => [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight].join());
        const during = lies();
        const live = __curved3d.stage.strips.all.filter((s) => s.live && !s.live.dead).length;
        const scan = __curved3d.stage.scan.ops.length;
        view.close();
        await new Promise((done) => setTimeout(done, 3500));
        const after = lies();
        await view.open();
        await new Promise((done) => setTimeout(done, 3000));
        return { live, same: during.join() === after.join(), scan, after, during };
      })
    ],
    good: (now, [seen]) => seen.same && /Turning/.test(now.words)
  },
  // Cards that change under the mouse: a ground of their own, a picture that grows in its frame and gets its colours.
  // They stand as they stood, no piece comes or goes, and all pictures of the list stand alike, whatever their ground.
  under: {
    html: page(`<main><h1>Cards</h1><ul>${['#101014', '#3a1', '#101014', '#07c', '#101014', '#a3c'].map((c, i) => `<li><div class="frame"><img data-ground="${c}" ${i % 2 ? 'data-sky="#eee"' : ''} width="250" height="150"></div><h3>Card ${i}</h3><p>Some words on it.</p><a href="#${i}"></a></li>`).join('')}</ul>${filler}</main>${painted}`, 'body{background:#0f0f13;color:#eee}ul{display:grid;grid-template-columns:repeat(3,1fr);gap:0;padding:0;list-style:none}li{position:relative;padding:8px;transition:background-color .15s}li:hover{background:#24242c}.frame{width:250px;height:150px;overflow:hidden;border-radius:12px}img{display:block;filter:grayscale(1);transition:transform .4s,filter .4s}li:hover img{transform:scale(1.08);filter:none}li a{position:absolute;inset:0}'),
    run: [over('li')],
    good: (now, [{ ways }]) => ways.length === 1 && ways[0].split('image250').length === 7
  },
  // Pictures of one list: two on the very colour of the page, one see-through in a frame, and three that have an edge
  // of their own. All of them stand. The same see-through picture by itself, without a frame, doesn't.
  alike: {
    html: page(`<main><h1>Alike</h1><ul>${['#fff', '#07c', '', '#a3c', '#fff', '#3a1'].map((c, i) => `<li><div style="position:relative;width:250px;height:150px"><img data-ground="${c || 'transparent'}" ${i % 2 ? 'data-sky="#eed"' : ''} width="250" height="150">${c ? '' : '<div style="position:absolute;inset:0;border-radius:12px;box-shadow:inset 0 0 0 1px #0003"></div>'}</div><h3>Card ${i}</h3></li>`).join('')}</ul><img id="lone" data-ground="transparent" width="250" height="150">${filler}</main>${painted}`, 'ul{display:grid;grid-template-columns:repeat(3,1fr);padding:0;list-style:none}img{display:block}'),
    good: (now) => now.solids === 6
  },
  // A scene that draws itself smaller when the computer is busy, on a canvas stretched to make up for it: it keeps its
  // size on the sheet, and what of the canvas can't be seen lays nothing down.
  stretch: {
    html: page(`<main><h1>Scene</h1><div id="box" style="position:relative;width:500px;height:260px;overflow:hidden"><canvas id="c" width="500" height="260" style="position:absolute;left:0;top:0;width:500px;height:260px"></canvas></div><p>${words.slice(0, 80)}</p><img data-ground="#3a1" data-sky="#eee" width="240" height="140">${filler}</main>${painted}<script>const g=c.getContext('2d');let k=1;setTimeout(()=>{k=.4;c.style.width=500/k+'px';c.style.height=260/k+'px'},6500);const f=()=>{g.clearRect(0,0,500,260);g.fillStyle='rgb(200,'+Math.round(40+Math.sin(performance.now()/200)*30)+',0)';g.fillRect(0,0,500*k,260*k);requestAnimationFrame(f)};f()</script>`),
    run: [
      (tab) => tab.evaluate(async () => {
        await new Promise((done) => setTimeout(done, 5000));
        const far = () => {
          const strip = __curved3d.stage.strips.all.find((s) => s.film);
          const canvas = strip?.chunks[0].map?.image;
          return canvas ? [...canvas.getContext('2d').getImageData(canvas.width * 0.9, canvas.height * 0.9, 1, 1).data] : [];
        };
        const seen = far();
        __curved3d.view?.again?.(false, true);
        dispatchEvent(new Event('resize'));
        await new Promise((done) => setTimeout(done, 3000));
        return { stretched: c.offsetWidth, seen, stands: __curved3d.stage.scan.solids.some((s) => s.element.tagName === 'IMG') };
      })
    ],
    good: (now, [seen]) => seen.stretched > 1000 && seen.seen[0] > 150 && seen.seen[3] > 200 && seen.stands
  },
  // Nothing of the view is left on the page once it is closed, and the page's own scrollbar never lies over the sheet.
  left: {
    html: '<!doctype html><html lang="en"><body><h1>Nothing left</h1>' + '<p style="height:300px">A line of the page.</p>'.repeat(6) + '</body></html>',
    run: [
      (tab) => tab.evaluate(() => ({ bar: document.documentElement.style.scrollbarWidth, frames: document.querySelectorAll('[data-curved3d-pages]').length })),
      (tab) => tab.keyboard.press('Escape'),
      rest(2500),
      (tab) => tab.evaluate(() => ({ html: document.documentElement.cloneNode().outerHTML, last: document.body.lastElementChild.tagName }))
    ],
    good: (now, [open, closed]) => open.bar === 'none' && !open.frames && closed.html === '<html lang="en"></html>' && closed.last === 'P'
  },
  // "Back to flat" goes back when it is pressed: by a mouse, a finger, and Enter on the keyboard.
  back: {
    html: page(`<main><h1>There and back</h1>${filler}</main>`),
    run: ['mouse', 'finger', 'Enter'].map((by) => async (tab) => {
      await tab.evaluate(() => document.querySelector('curved-3d') || view.open());
      await tab.waitForFunction(() => document.querySelector('curved-3d')?.shadowRoot.querySelector('.root').dataset.phase === 'open');
      await tab.waitForTimeout(1500);
      const { x, y } = await tab.evaluate(() => {
        const { left, top, width, height } = document.querySelector('curved-3d').shadowRoot.querySelector('.back').getBoundingClientRect();
        return { x: left + width / 2, y: top + height / 2 };
      });
      if (by === 'mouse') await tab.mouse.click(x, y);
      else if (by === 'finger') {
        const cdp = await tab.context().newCDPSession(tab);
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
        await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      } else {
        await tab.evaluate(() => document.querySelector('curved-3d').shadowRoot.querySelector('.back').focus());
        await tab.keyboard.press('Enter');
      }
      return tab.waitForFunction(() => !document.querySelector('curved-3d'), null, { timeout: 8000 }).then(() => ({ by, closed: true }), () => ({ by, closed: false }));
    }),
    good: (now, ways) => ways.length === 3 && ways.every(({ closed }) => closed)
  },
  // A black card with a picture of another domain on it keeps the picture once the browser draws it live.
  black: {
    html: page('<style>.shell{width:300px;}.lid{width:300px;height:300px;background:#000 url(https://pictures.test/red.png);color:#fff;padding:30px}</style>' + `<main><h1>Black card</h1><div class="shell"><b>Turns</b><div class="lid"><p>Words on the picture.</p></div></div>${filler}</main><script>let n=0;setInterval(()=>{document.querySelector('.shell b').style.width=60+n++%9*9+'px';document.querySelector('.shell').style.opacity=n%2?.9:1},250)</script>`),
    routes: { 'https://pictures.test/**': (route) => route.fulfill({ contentType: 'image/png', headers: { 'access-control-allow-origin': '*' }, body: Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8DwHwAFBQIAX8jx0gAAAABJRU5ErkJggg==', 'base64') }) },
    run: [rest(4000), (tab) => tab.evaluate(() => {
      const { stage } = __curved3d;
      return stage.strips.all.map(({ mover, chunks: [chunk] }) => {
        const image = chunk?.map?.image;
        if (!mover?.element.querySelector('.lid') || !image?.getContext) return null;
        return [...image.getContext('2d').getImageData(image.width * 0.7 | 0, image.height * 0.8 | 0, 1, 1).data].slice(0, 3).join();
      }).filter(Boolean);
    })],
    good: (now, [seen]) => seen.length > 0 && seen.every((one) => parseInt(one) > 200)
  },
  // A colour that fades away over the foot of a card, for the words on it, is no piece of its own; one that doesn't is.
  veil: {
    html: page(`<main><h1>Veil</h1><div class="card" style="position:relative;height:300px;background:#fc0"><div class="veil" style="position:relative;margin-top:120px;height:140px;padding:20px;background:linear-gradient(rgba(255,0,0,0),#f00)">Over the picture</div></div><div class="card" style="height:220px;background:#fc0"><div class="face" style="height:140px;padding:20px;background:linear-gradient(#00f,#f00)">A face</div></div>${filler}</main>`),
    run: [(tab) => tab.evaluate(() => ['.veil', '.face'].map((one) => __curved3d.stage.scan.solids.some((s) => s.element.matches(one))))],
    good: (now, [stands]) => !stands[0] && stands[1]
  },
  // Items that step back while one is on, beside an index that goes along at the side: a line to each. A date is no part of the page.
  dimmed: {
    html: page(`<main><h1>Dimmed</h1><p style="font-size:12px">Updated 26 December 2026</p><p>${words}</p><h2>Work</h2><div style="position:relative;width:800px"><nav style="position:sticky;top:20px;width:100px;height:100px;margin-bottom:-100px">${['One', 'Two', 'Three', 'Four'].map((name) => `<button style="display:block;border:0;background:none;padding:0">${name}</button>`).join('')}</nav><div style="margin-left:340px">${['One', 'Two', 'Three', 'Four', 'Five'].map((name, i) => `<div class="item${i ? '' : ' on'}" style="margin-bottom:60px;${i ? 'opacity:.15' : ''}">${name} and what it is<br>A line more about it<br>And one more</div>`).join('')}</div></div></main>`),
    good: ({ sections }) => sections.some(([name, lines]) => name === 'Work' && lines === 5) && !sections.some(([name]) => /updated/i.test(name))
  },
  // Names drawn as small pictures in a row all lie alike, their print alone.
  names: {
    html: page(`<main><h1>Names</h1><div style="display:flex;gap:30px">${[24, 28, 33].map((h) => `<img alt="" width="${h * 4.5}" height="${h}" src="https://pictures.test/${h}.svg">`).join('')}</div>${filler}</main>`),
    routes: { 'https://pictures.test/**': (route) => {
      const h = parseInt(route.request().url().split('/').pop());
      return route.fulfill({ contentType: 'image/svg+xml', headers: { 'access-control-allow-origin': '*' }, body: `<svg xmlns="http://www.w3.org/2000/svg" width="${h * 4.5}" height="${h}"><circle cx="14" cy="${h / 2}" r="9"/><rect x="30" y="8" width="${h * 3}" height="${h - 16}"/></svg>` });
    } },
    run: [(tab) => tab.evaluate(() => __curved3d.stage.scan.cuts.filter((c) => c.op.kind === 'image').map((c) => c.low))],
    good: (now, [low]) => low.length > 0 && low.every(Boolean)
  }
};

const browser = await launch();
let bad = 0;
const check = async (name) => {
  const { html, run = [], routes = {}, good } = PAGES[name];
  const tab = await browser.newPage({ viewport: { width: 1200, height: 760 }, bypassCSP: true });
  await wire(tab);
  await tab.route('https://built.test/**', (route) => (new URL(route.request().url()).pathname.startsWith('/__curved') ? route.fallback() : route.fulfill({ contentType: 'text/html', body: html })));
  for (const [where, answer] of Object.entries(routes)) await tab.route(where, answer);
  await tab.goto('https://built.test/', { waitUntil: 'load' });
  await tab.addScriptTag({ type: 'module', content: `import { curved3d } from '/__curved/curved-3d.js'; window.view = curved3d({ stars: false, shapes: [], debug: true }); window.opened = view.open();` });
  await tab.waitForFunction(() => window.opened);
  await tab.evaluate(() => window.opened);
  await tab.waitForTimeout(3500);
  const seen = [];
  for (const step of run) {
    const out = await step(tab);
    if (out !== undefined && out !== null && typeof out !== 'string') seen.push(out);
  }
  const now = await tab.evaluate(scan);
  const ok = good(now, seen);
  if (!ok) bad++;
  console.log(`${ok ? 'ok   ' : 'WRONG'} ${name.padEnd(9)}${ok ? '' : JSON.stringify([seen, now]).replace(/Some words that say[^"]*?page\. ?/g, "").slice(0, 1500)}`);
  await tab.close();
  return ok;
};
const names = Object.keys(PAGES).filter((name) => !only.length || only.includes(name));
const failed = [];
const attempt = (name) => check(name).catch((error) => (bad++, console.log(`WRONG ${name} ${error.message.slice(0, 300)}`), false)).then((ok) => ok || failed.push(name));
while (names.length) await Promise.all(names.splice(0, 4).map(attempt));
// Some go by the clock, which four pages at once on a slow computer upset: those that failed are tried once more by themselves.
for (const name of failed.splice(0)) {
  bad--;
  await attempt(name);
}
await browser.close();
console.log(bad ? `${bad} wrong` : 'all right');
process.exit(bad ? 1 : 0);
