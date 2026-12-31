/**
 * What the bench scripts share: the list of sites, a small server for the ones kept on disk
 * (bench/sites, not checked in), and stand-ins for two hosts they load from.
 */
import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)('playwright');
export const here = dirname(fileURLToPath(import.meta.url));
const disk = join(here, 'sites');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf' };
const type = (file) => TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream';

function serve(root) {
  const server = createServer((req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    const file = [path, `${path}.html`, join(path, 'index.html')].map((p) => join(root, p)).find((f) => f.startsWith(root) && existsSync(f) && statSync(f).isFile());
    if (!file) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': type(file) }).end(readFileSync(file));
  });
  server.unref();
  return new Promise((done) => server.listen(0, '127.0.0.1', () => done(server.address().port)));
}

/** The sites asked for by name; `open` is the open-source ones, `chunk1` a chunk of the live ones, nothing the portfolio's own. */
export async function pick(names) {
  const read = (file, set) => JSON.parse(readFileSync(join(here, file), 'utf8')).map((s) => ({ ...s, sets: [s.name, set, `chunk${s.chunk}`] }));
  const all = [...read('sites.json', 'own'), ...read('open-sites.json', 'open'), ...read('live-sites.json', 'live')];
  const list = all.filter((s) => (names.length ? names : ['own']).some((name) => s.sets.includes(name)));
  return Promise.all(list.map(async (s) => (s.url ? s : { ...s, url: `http://localhost:${await serve(join(disk, s.root))}${s.path ?? '/'}` })));
}

export const launch = () => chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });

const CDN = [[/^https:\/\/use\.fontawesome\.com\/releases\/v[^/]+\/(.*)$/, (m) => `@fortawesome/fontawesome-free/${m[1]}`]];

// What a live site sent the first time, so that it is asked once however often it is tested.
const kept = join(disk, '_kept');
const keep = (url) => join(kept, createHash('sha1').update(url).digest('hex'));

// Text sent without its charset comes back from the browser with every byte taken for a letter.
const LATIN = new Map(Array.from({ length: 32 }, (_, i) => [new TextDecoder('windows-1252').decode(new Uint8Array([128 + i])), 128 + i]));
const right = (body, headers) => {
  const type = headers['content-type'] ?? '';
  if (!/text|json|javascript/.test(type) || /charset/i.test(type)) return body;
  const text = body.toString('utf8');
  return /â€|â†|Ã[\u0080-\u00bf]|Â[\u0080-\u00bf]/.test(text) ? Buffer.from([...text].map((c) => (LATIN.has(c) ? LATIN.get(c) : c.charCodeAt(0)))) : body;
};

/** The kit at /__curved/, copies of what a cloud container can't reach, and of what live sites sent before. */
export async function wire(target) {
  await target.route(/^https:\/\//, async (route) => {
    const url = route.request().url().split('?')[0];
    for (const [match, to] of CDN) {
      const file = url.match(match) && join(disk, '_cdn', to(url.match(match)));
      if (file && existsSync(file)) return route.fulfill({ contentType: type(file), headers: { 'access-control-allow-origin': '*' }, body: readFileSync(file) });
    }
    // Sends no CORS header, as the real one does not: a picture that can be shown but not copied.
    const size = url.match(/dummyimage\.com\/(\d+)x(\d+)/);
    if (size) return route.fulfill({ contentType: 'image/svg+xml', body: `<svg xmlns="http://www.w3.org/2000/svg" width="${size[1]}" height="${size[2]}"><rect width="100%" height="100%" fill="#dee2e6"/><text x="50%" y="55%" text-anchor="middle" font-family="sans-serif" font-size="60" fill="#6c757d">${size[1]} x ${size[2]}</text></svg>` });
    const file = keep(route.request().url());
    if (route.request().method() === 'GET' && !route.request().headers().range && existsSync(`${file}.json`)) {
      return route.fulfill({ ...JSON.parse(readFileSync(`${file}.json`, 'utf8')), body: right(readFileSync(file), JSON.parse(readFileSync(`${file}.json`, 'utf8')).headers) });
    }
    return route.continue();
  });
  mkdirSync(kept, { recursive: true });
  target.on('response', async (response) => {
    const url = response.url();
    const file = keep(url);
    if (!url.startsWith('https://') || response.request().method() !== 'GET' || ![200, 301, 302, 307, 308].includes(response.status()) || existsSync(`${file}.json`)) return;
    const headers = await response.allHeaders();
    for (const name of ['content-encoding', 'content-length', 'transfer-encoding', 'set-cookie']) delete headers[name];
    const body = response.status() === 200 ? await response.body().catch(() => null) : Buffer.alloc(0);
    // The browser hands these over as text when they are sent as such, which spoils them.
    if (!body || (/text\/plain/.test(headers['content-type']) && /\.(riv|lottie|glb|bin)$/.test(url))) return;
    writeFileSync(file, right(body, headers));
    writeFileSync(`${file}.json`, JSON.stringify({ status: response.status(), headers }));
  });
  // Asked for last, so it is tried first.
  await target.route('**/__curved/*', (route) => route.fulfill({ contentType: 'text/javascript', body: readFileSync(join(process.env.KIT ?? join(here, '..', 'dist'), route.request().url().split('/').pop()), 'utf8') }));
}
