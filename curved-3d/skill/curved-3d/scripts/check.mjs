#!/usr/bin/env node
/**
 * Opens a page in Chrome, presses its 3D button as a visitor would, scrolls down the sheet, closes it and says what
 * is wrong. Needs Node 22 or later and Chrome (or Chromium, Edge, Brave); nothing to install.
 *
 *   node check.mjs http://localhost:3000 [more addresses]
 *     --press=<selector>   the site's own button, when it isn't the kit's
 *     --sizes=desktop,phone,wide
 *     --dark               the visitor prefers dark
 *     --out=<dir>          where the pictures go
 *     --chrome=<path>      also read from CHROME_PATH
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
const urls = args.filter((a) => !a.startsWith('--'));
const SIZES = { desktop: [1440, 900], phone: [390, 844], wide: [2000, 1100] };
const sizes = (flag('sizes') ?? 'desktop,phone').split(',');
const out = flag('out') ?? join(tmpdir(), 'curved-3d-check');
const press = flag('press');

if (!urls.length || sizes.some((size) => !SIZES[size])) {
  console.error('Usage: node check.mjs <url> [url…] [--press=<selector>] [--sizes=desktop,phone,wide] [--dark] [--out=<dir>] [--chrome=<path>]');
  process.exit(2);
}
if (typeof WebSocket === 'undefined') {
  console.error(`Needs Node 22 or later, this is ${process.version}.`);
  process.exit(2);
}

function findChrome() {
  const given = flag('chrome') ?? process.env.CHROME_PATH;
  if (given) return given;
  const { LOCALAPPDATA = '', PROGRAMFILES = '', 'PROGRAMFILES(X86)': x86 = '' } = process.env;
  const names = ['google-chrome-stable', 'google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge', 'brave-browser'];
  const apps = ['Google Chrome', 'Chromium', 'Microsoft Edge', 'Brave Browser'];
  return [
    ...apps.flatMap((app) => ['/Applications', join(homedir(), 'Applications')].map((dir) => `${dir}/${app}.app/Contents/MacOS/${app}`)),
    ...[PROGRAMFILES, x86, LOCALAPPDATA].filter(Boolean).flatMap((dir) => [join(dir, 'Google/Chrome/Application/chrome.exe'), join(dir, 'Microsoft/Edge/Application/msedge.exe')]),
    ...(process.env.PATH ?? '').split(':').flatMap((dir) => names.map((name) => join(dir, name)))
  ].find((file) => existsSync(file));
}

const chromePath = findChrome();
if (!chromePath) {
  console.error('No Chrome found. Pass --chrome=<path> or set CHROME_PATH.');
  process.exit(2);
}

const profile = mkdtempSync(join(tmpdir(), 'curved-3d-chrome-'));
const chrome = spawn(chromePath, [
  '--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars',
  // Draws 3D on machines without a graphics card too, only slowly.
  '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist',
  ...(process.getuid?.() === 0 ? ['--no-sandbox'] : []),
  'about:blank'
], { stdio: ['ignore', 'ignore', 'pipe'] });
const port = await new Promise((done, fail) => {
  let said = '';
  chrome.stderr.on('data', (chunk) => {
    const found = (said += chunk).match(/DevTools listening on ws:\/\/[^:]+:(\d+)\//);
    if (found) done(found[1]);
  });
  chrome.on('error', fail);
  chrome.on('exit', (code) => fail(new Error(`Chrome stopped (${code}): ${said.slice(-400)}`)));
  setTimeout(() => fail(new Error('Chrome did not start in 20 s')), 20_000).unref();
});
chrome.removeAllListeners('exit');

const pause = (ms) => new Promise((done) => setTimeout(done, ms));

async function openTab() {
  const { webSocketDebuggerUrl, id } = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json();
  const socket = new WebSocket(webSocketDebuggerUrl);
  await new Promise((done, fail) => ((socket.onopen = done), (socket.onerror = fail)));
  const waiting = new Map();
  const listeners = [];
  let count = 0;
  socket.onmessage = ({ data }) => {
    const { id, result, error, method, params } = JSON.parse(data);
    if (!id) return listeners.forEach((listen) => listen(method, params));
    const { done, fail } = waiting.get(id);
    waiting.delete(id);
    if (error) fail(new Error(error.message));
    else done(result);
  };
  const send = (method, params = {}) => new Promise((done, fail) => (waiting.set(++count, { done, fail }), socket.send(JSON.stringify({ id: count, method, params }))));
  return {
    send,
    on: (listen) => listeners.push(listen),
    async run(fn, ...given) {
      const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: `(${fn})(...${JSON.stringify(given)})`, awaitPromise: true, returnByValue: true });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      return result.value;
    },
    async shot(file, whole = false) {
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: whole });
      writeFileSync(file, Buffer.from(data, 'base64'));
    },
    close: () => fetch(`http://127.0.0.1:${port}/json/close/${id}`).then(() => socket.close())
  };
}

/** What must be the same before the view opens and after it closes. */
function state() {
  const attributes = (element) => [...element.attributes].map(({ name, value }) => `${name}="${value}"`).sort().join(' ');
  return {
    '<html>': attributes(document.documentElement),
    '<body>': attributes(document.body),
    'height of the page': document.documentElement.scrollHeight,
    'things left behind': document.querySelectorAll('curved-3d, [data-curved3d-page]').length
  };
}

/** Every piece of text a visitor can see on the flat page. */
function visible() {
  const found = [];
  // Words for screen readers only are kept in a box of a pixel.
  const unseen = (element) => {
    for (let at = element; at && at !== document.body; at = at.parentElement) if (at.offsetWidth <= 1 && at.offsetHeight <= 1 && getComputedStyle(at).overflow !== 'visible') return true;
    return false;
  };
  const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    const at = node.parentElement;
    if (!node.data.trim() || at.closest('script,style,noscript,template,[data-curved-3d-ignore]')) continue;
    if (!at.checkVisibility({ opacityProperty: true, visibilityProperty: true }) || unseen(at)) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    const { width, height, right, bottom } = range.getBoundingClientRect();
    if (width > 3 && height > 3 && right > 0 && bottom + scrollY > 0) found.push({ text: node.data.replace(/\s+/g, ' ').trim(), foot: !!at.closest('footer') });
  }
  return found;
}

/** The button's middle, and what lies over it if something does. */
function buttonAt(selector) {
  const button = document.querySelector(selector);
  if (!button) return null;
  button.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  const { left, top, width, height } = button.getBoundingClientRect();
  const [x, y] = [left + width / 2, top + height / 2];
  const over = document.elementFromPoint(x, y);
  const covered = over && !button.contains(over) && !over.contains(button) ? `<${over.tagName.toLowerCase()} class="${over.getAttribute('class') ?? ''}">` : null;
  return { x, y, covered, shown: width > 0 && height > 0 };
}

let wrong = 0;
async function check(url, size) {
  const [width, height] = SIZES[size];
  const touch = size === 'phone';
  const id = `${new URL(url).pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'}-${size}`;
  const picture = (name) => join(out, `${id}-${name}.png`);
  // Pictures of an earlier run would pass for this one's.
  for (const file of readdirSync(out)) if (file.startsWith(`${id}-`) && file.endsWith('.png')) rmSync(join(out, file));
  const lines = [`\n${url} (${size}, ${width}x${height})`];
  const say = (ok, what) => {
    if (!ok) wrong++;
    lines.push(`  ${ok ? 'ok   ' : 'WRONG'} ${what}`);
    return ok;
  };
  const note = (what) => lines.push(`  note  ${what}`);

  const tab = await openTab();
  const errors = [];
  const sent = new Map();
  const scripts = [];
  let last = Date.now();
  tab.on((method, params) => {
    if (method.startsWith('Network.')) last = Date.now();
    if (method === 'Network.responseReceived' && params.type === 'Script') sent.set(params.requestId, params.response.url);
    if (method === 'Network.loadingFinished' && sent.has(params.requestId)) scripts.push({ url: sent.get(params.requestId), kb: Math.round(params.encodedDataLength / 1024) });
    if (method === 'Runtime.exceptionThrown') errors.push(params.exceptionDetails.exception?.description?.split('\n')[0] ?? params.exceptionDetails.text);
    if (method === 'Runtime.consoleAPICalled' && params.args.some((arg) => String(arg.value).includes('[curved-3d]'))) errors.push(params.args.map((arg) => arg.value ?? arg.description?.split('\n')[0]).join(' '));
    if (method === 'Log.entryAdded' && params.entry.source === 'security') errors.push(params.entry.text);
  });
  try {
    await Promise.all(['Page', 'Runtime', 'Network', 'Log'].map((domain) => tab.send(`${domain}.enable`)));
    // Kept from one size to the next, the engine would look as if it had not been fetched.
    await tab.send('Network.setCacheDisabled', { cacheDisabled: true });
    await tab.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: touch });
    if (touch) await tab.send('Emulation.setTouchEmulationEnabled', { enabled: true });
    if (args.includes('--dark')) await tab.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
    const { errorText } = await tab.send('Page.navigate', { url });
    if (errorText) return say(false, `the page did not open: ${errorText}`);
    for (let i = 0; i < 100 && !(await tab.run(() => document.readyState === 'complete').catch(() => false)); i++) await pause(150);
    for (const from = Date.now(); Date.now() - last < 900 && Date.now() - from < 8000; ) await pause(100);
    await pause(1200);

    const tapAt = async ({ x, y }) => {
      if (touch) {
        await tab.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
        return tab.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      }
      for (const type of ['mouseMoved', 'mousePressed', 'mouseReleased']) {
        await tab.send('Input.dispatchMouseEvent', { type, x, y, button: type === 'mouseMoved' ? 'none' : 'left', clickCount: type === 'mouseMoved' ? 0 : 1 });
        await pause(60);
      }
    };
    const selector = press ?? 'curved-3d-button';
    const button = await tab.run(buttonAt, selector);
    if (!say(!!button?.shown, button ? `the button ${selector} shows` : `there is no ${selector} on the page`)) return;
    say(!button.covered, button.covered ? `the button lies under ${button.covered}` : 'nothing covers the button');
    await tab.shot(picture('flat'), true);
    const [before, said, errorsBefore, scriptsBefore] = [await tab.run(state), await tab.run(visible), errors.length, scripts.length];

    await tapAt(button);
    const pressed = Date.now();
    const open = () => document.querySelector('curved-3d')?.shadowRoot.querySelector('.root').dataset.phase === 'open';
    while (!(await tab.run(open)) && Date.now() - pressed < 25_000) await pause(50);
    const opened = say(await tab.run(open), 'the view opens');
    const engine = scripts.slice(scriptsBefore).sort((a, b) => b.kb - a.kb)[0];
    if (opened) {
      note(`it took ${((Date.now() - pressed) / 1000).toFixed(1)} s here`);
      say(engine?.kb > 100, engine?.kb > 100 ? `the engine (${engine.kb} KB) is fetched on the press, not with the page` : 'the engine came with the page: it must stay a chunk of its own, loaded on demand');
      await pause(3500);
      const scroll = (at) => {
        const track = document.querySelector('curved-3d').shadowRoot.querySelector('.track');
        track.scrollTop = (track.scrollHeight - track.clientHeight) * at;
      };
      for (const at of [0, 0.25, 0.5, 0.75, 1]) {
        await tab.run(scroll, at);
        await pause(1100);
        // The kit goes past the page underneath now and then. A still taken in that very moment comes out white.
        const under = () => scrollY;
        for (let tries = 0; tries < 5; tries++) {
          const from = await tab.run(under);
          await tab.shot(picture(`curved-${at * 100}`));
          await pause(120);
          if ((await tab.run(under)) === from) break;
        }
      }
      const { report, words, proof } = await tab.run(async () => {
        const view = document.querySelector('curved-3d');
        return { report: view.report(), words: view.words(), proof: await view.proof().catch(() => null) };
      });
      if (proof) writeFileSync(picture('read'), Buffer.from(proof.split(',')[1], 'base64'));
      else note('the read page could not be kept as a picture, as it holds one that may not be copied');
      const plain = (text) => text.toLowerCase().replace(/\s+/g, '');
      const all = plain(words);
      // Of joined pages only the last keeps its footer, as one in the middle would look like the end.
      const wanted = said.filter(({ foot }) => !foot || report.pages < 2).map(({ text }) => text);
      const lost = [...new Set(wanted)].filter((text) => {
        if (all.includes(plain(text))) return false;
        const each = text.split(' ').filter((word) => word.length > 1);
        return !each.length || each.filter((word) => all.includes(plain(word))).length < each.length * 0.6;
      }).filter((text) => text.length > 1);
      say(!lost.length, lost.length ? `text that is on the page but not on the sheet (${lost.length}):\n${lost.slice(0, 20).map((text) => `          "${text.slice(0, 80)}"`).join('\n')}` : 'every word of the page is on the sheet');
      const short = report.sheet.height < height * 1.5;
      say(report.sections.length > (short ? 0 : 1), report.sections.length ? `sections: ${report.sections.map(({ name, lines }) => `${name} (${lines.length} lines)`).join(', ')}` : 'no sections were found');
      say(!report.pictures.blocked.length, report.pictures.blocked.length ? `pictures of other domains that may not be copied:\n${report.pictures.blocked.map((src) => `          ${src.slice(0, 120)}`).join('\n')}` : 'every picture can be painted');
      note(`the sheet is ${report.sheet.width} wide and ${(report.sheet.height / height).toFixed(1)} screens long${short ? ': short, so join the site\'s other pages (settings.md, "pages")' : ''}`);
      for (const remark of report.notes) (/^(section|shape|page not)/.test(remark) ? say.bind(null, false) : note)(remark);

      await tab.run(scroll, 0);
      const gone = () => !document.querySelector('curved-3d');
      const left = async () => {
        for (const from = Date.now(); !(await tab.run(gone)) && Date.now() - from < 12_000; ) await pause(100);
        return tab.run(gone);
      };
      await tapAt(await tab.run(() => {
        const { left, top, width, height } = document.querySelector('curved-3d').shadowRoot.querySelector('.back').getBoundingClientRect();
        return { x: left + width / 2, y: top + height / 2 };
      }));
      const back = say(await left(), '"Back to flat" closes it');
      if (back && !touch) {
        await pause(900);
        await tapAt(await tab.run(buttonAt, selector));
        for (const from = Date.now(); !(await tab.run(open)) && Date.now() - from < 25_000; ) await pause(50);
        say(await tab.run(open), 'it opens a second time');
      }
      if (!back || !touch) for (const type of ['keyDown', 'keyUp']) await tab.send('Input.dispatchKeyEvent', { type, key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
      if (touch ? back || (await left()) : say(await left(), 'Escape closes it')) {
        await pause(900);
        const after = await tab.run(state);
        const changed = Object.keys(before).filter((key) => (typeof before[key] === 'number' ? Math.abs(before[key] - after[key]) > 4 : before[key] !== after[key]));
        say(!changed.length, changed.length ? `the page is not as it was: ${changed.map((key) => `${key} was ${before[key]}, is ${after[key]}`).join('; ')}` : 'the page is as it was');
        say((await tab.run(buttonAt, selector))?.shown, 'the button is back');
      }
    }
    const fresh = [...new Set(errors.slice(errorsBefore))];
    say(!fresh.length, fresh.length ? `errors since the press:\n${fresh.map((error) => `          ${error.slice(0, 300)}`).join('\n')}` : 'no errors since the press');
  } catch (error) {
    say(false, `the check stopped: ${error.message}`);
  } finally {
    await tab.close();
    console.log(lines.join('\n'));
  }
}

mkdirSync(out, { recursive: true });
try {
  for (const url of urls) for (const size of sizes) await check(url, size);
  console.log(`\nPictures: ${out}\n${readdirSync(out).filter((file) => file.endsWith('.png')).map((file) => `  ${file}`).join('\n')}`);
  console.log(wrong ? `\n${wrong} thing(s) wrong.` : '\nAll right. Now look at the pictures.');
} finally {
  const stopped = new Promise((done) => chrome.on('exit', done));
  chrome.kill();
  await stopped;
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
  } catch {
    // Chrome's helpers may still be writing. It is in the temporary folder, so it goes by itself.
  }
}
process.exit(wrong ? 1 : 0);
