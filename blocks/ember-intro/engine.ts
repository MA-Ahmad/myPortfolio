import { GLOW } from './glow-data';
import { createGLRenderer, GlRenderer } from './gl';
import { PALETTES, PaletteName } from './palettes';

/*
 * Ember intro. Timing and shapes are measured from a reference recording
 * (2270x1618, the avatar 198 px wide at 1131,711):
 * - the page dims and blurs, a glow pours in from the edges (GLOW, the grid in
 *   grid-data.ts),
 * - the bird is the recording's own fire, lifted off its background as heat
 *   (scripts/ember-extract.py) and played back from fire.{webm,mp4}, drawn
 *   through the palette's heat ramp together with the glow, placed by the avatar,
 * - the avatar and title fade and sharpen in (K), then either blur out like the
 *   reference ("fade") or fly into the page's own avatar and name ("handoff"),
 * - either way the glow leaves as the reference's does: its lobes sweep on round
 *   the edges and pull back into the corners while the page clears.
 *
 * It covers its host: the viewport when that is document.body, else the host's
 * box (the host should be position: relative).
 */

/** Where the reference starts its outro. */
const REF_OUTRO = 3650;

/** The fire video: frame 0 is t = 400 ms, 30 fps, 99 frames. */
const FIRE_T0 = 400;
const FIRE_END = 3700;
/** Reference frame in recording px, and the avatar inside it. */
const REF_W = 2270;
const REF_H = 1618;
const REF_AVATAR = 198;
const REF_CX = 1131;
const REF_CY = 711;
/** Wingspan at its widest, in recording px; kept on screen on narrow viewports. */
const REF_SPAN = 1800;

/** Outro starts: the reference's, or as the wings reach the corners. */
const OUTRO = { full: REF_OUTRO, short: 2700 };
/** From the outro to the end: the reference's 3.65 s to 5.25 s. */
const OUTRO_MS = 1600;
/** The avatar's flight; the page clears after it (backdrop keys). */
const HANDOFF_MS = 900;
/** Short: how quickly the glow skips the reference's hold to its outro. */
const SKIP_MS = 400;

type Keys = [number, number][];

const K: Record<string, Keys> = {
  backdrop: [
    [0, 0],
    [380, 1],
    [4650, 1],
    [5250, 0]
  ],
  avatarOpacity: [
    [460, 0],
    [540, 0.18],
    [600, 0.38],
    [650, 0.5],
    [700, 0.78],
    [750, 0.93],
    [830, 1],
    [3650, 1],
    [3780, 0.94],
    [3900, 0.82],
    [4060, 0.68],
    [4180, 0.54],
    [4310, 0.39],
    [4430, 0.27],
    [4540, 0.17],
    [4630, 0.11],
    [4740, 0.05],
    [4900, 0]
  ],
  // blur in units of avatar size
  avatarBlur: [
    [460, 0.035],
    [650, 0],
    [3650, 0],
    [3750, 0.003],
    [3800, 0.008],
    [3900, 0.015],
    [4000, 0.022],
    [4100, 0.035],
    [4300, 0.055],
    [4700, 0.09]
  ],
  titleOpacity: [
    [660, 0],
    [750, 0.3],
    [830, 0.55],
    [910, 0.8],
    [1030, 0.95],
    [1110, 1],
    [3750, 1],
    [3950, 0.85],
    [4100, 0.7],
    [4250, 0.45],
    [4400, 0.25],
    [4550, 0.12],
    [4700, 0]
  ],
  titleBlur: [
    [660, 0.18],
    [830, 0.09],
    [930, 0.04],
    [1080, 0],
    [3700, 0],
    [3800, 0.009],
    [3900, 0.015],
    [4000, 0.035],
    [4100, 0.06],
    [4350, 0.12]
  ],
  titleScale: [
    [660, 1.05],
    [1120, 1]
  ],
  // the bird's dark body, behind the fire
  shadow: [
    [820, 0],
    [1000, 1],
    [1400, 1],
    [1700, 0]
  ]
};

/** The backdrop for `covered`: dimmed from the start, clearing as the reference's does. */
const COVERED_BACKDROP: Keys = [
  [0, 1],
  [4650, 1],
  [5250, 0]
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (x: number) => x * x * (3 - 2 * x);

function kf(keys: Keys, t: number) {
  if (t <= keys[0][0]) return keys[0][1];
  const last = keys[keys.length - 1];
  if (t >= last[0]) return last[1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      return v0 + (v1 - v0) * smooth((t - t0) / (t1 - t0));
    }
  }
  return last[1];
}

function glowRow(t: number) {
  const f = clamp(t / 40, 0, GLOW.length - 1);
  const i = Math.floor(f);
  const j = Math.min(GLOW.length - 1, i + 1);
  const u = f - i;
  const a = GLOW[i];
  const b = GLOW[j];
  return a.map((v, k) => v + (b[k] - v) * u);
}

const STYLE_ID = 'ember-intro-style';
const CSS = `
@font-face{font-family:"EmberArchivo";src:url(/assets/fonts/Archivo.woff2) format("woff2");
  font-weight:100 900;font-stretch:62% 125%;font-display:block}
.ember{position:fixed;inset:0;z-index:2147483000;pointer-events:auto;touch-action:none;
  overscroll-behavior:contain;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;contain:strict}
.ember-backdrop{position:absolute;inset:0;background:var(--ember-backdrop);
  -webkit-backdrop-filter:blur(14px) saturate(.6);backdrop-filter:blur(14px) saturate(.6);opacity:0;will-change:opacity}
.ember-canvas{position:absolute;inset:0;width:100%;height:100%;display:block;will-change:opacity}
.ember-video{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.ember-center{position:absolute;left:0;top:0;width:var(--ember-L);display:flex;flex-direction:column;align-items:center;
  transform:translate(calc(var(--ember-cx) - 50%),calc(var(--ember-cy) - var(--ember-L) / 2))}
.ember-avatar{width:var(--ember-L);height:var(--ember-L);flex:none;border-radius:22.5%;object-fit:cover;display:block;opacity:0;
  box-shadow:0 calc(var(--ember-L)*.05) calc(var(--ember-L)*.22) rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.08);
  transform-origin:0 0;will-change:opacity,filter,transform;-webkit-user-drag:none;pointer-events:none}
.ember-circle .ember-avatar{border-radius:50%}
.ember-title{margin:calc(var(--ember-L)*.3) 0 0;font-family:"EmberArchivo",system-ui,sans-serif;
  font-variation-settings:"wdth" 125;font-stretch:125%;font-weight:900;text-transform:uppercase;color:var(--ember-text);
  font-size:calc(var(--ember-L)*.255);line-height:.86;letter-spacing:-.005em;text-align:center;white-space:nowrap;
  opacity:0;will-change:opacity,filter,transform;text-shadow:0 1px calc(var(--ember-L)*.08) rgba(40,4,0,.35)}
.ember-title span{display:block}
.ember-hero .ember-title{font-family:var(--font-inter),system-ui,sans-serif;font-variation-settings:normal;font-stretch:normal;
  font-weight:500;text-transform:none;letter-spacing:-.025em;line-height:1;font-size:calc(var(--ember-L)*.2);
  margin-top:calc(var(--ember-L)*.26);text-shadow:none;transform-origin:0 0}
.ember-sub{display:block;margin-top:calc(var(--ember-L)*.1);font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  font-weight:400;letter-spacing:0;font-size:calc(var(--ember-L)*.1);color:var(--ember-sub)}
.ember-local{position:absolute;z-index:10}
.ember-title .ember-name{display:block;width:max-content;margin:0 auto}
`;

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement('style');
  s.id = STYLE_ID;
  s.textContent = CSS;
  document.head.appendChild(s);
}

/** Hides the page's own avatar and name while the intro's fly into their place. */
const HIDE_ATTR = 'data-ember-handoff';
const HIDE_STYLE_ID = 'ember-hide-style';
function injectHideStyle() {
  if (document.getElementById(HIDE_STYLE_ID)) return;
  const s = document.createElement('style');
  s.id = HIDE_STYLE_ID;
  s.textContent = `[${HIDE_ATTR}] [data-ember-avatar],[${HIDE_ATTR}] [data-ember-name]{visibility:hidden}`;
  document.head.appendChild(s);
}

export type EmberText =
  | { kind: 'welcome'; lines: string[] }
  | { kind: 'hero'; name: string; sub?: string };

export type EmberOptions = {
  /** avatar image */
  src: string;
  alt?: string;
  text?: EmberText;
  palette?: PaletteName;
  ending?: 'fade' | 'handoff';
  length?: 'full' | 'short';
  shape?: 'squircle' | 'circle';
  /** fire video, without extension (.webm and .mp4 are tried) */
  fireSrc?: string;
  /** handoff: the avatar and name to fly into (found by data attribute in the host if omitted) */
  targets?: { avatar?: HTMLElement | null; name?: HTMLElement | null };
  /** start paused (use seek) */
  paused?: boolean;
  startAt?: number;
  /** open with the page already dimmed (a loader), instead of dimming it in */
  covered?: boolean;
  onDone?: () => void;
};

export type EmberIntro = {
  seek(ms: number): void;
  play(): void;
  skip(): void;
  destroy(): void;
  duration: number;
};

const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Move the reference's outro keys (from 3.6 s on) by d ms. */
const shiftOutro = (keys: Keys, d: number): Keys => keys.map(([t, v]) => [t >= 3600 ? t + d : t, v]);

export function createEmberIntro(host: HTMLElement, opts: EmberOptions): EmberIntro {
  injectStyle();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  const palette = PALETTES[opts.palette ?? 'ember'];
  const ending = opts.ending ?? 'fade';
  const length = opts.length ?? 'full';
  const text: EmberText = opts.text ?? { kind: 'welcome', lines: ['Welcome to', 'my portfolio'] };
  const outro = OUTRO[length];
  const duration = outro + OUTRO_MS;
  const local = host !== document.body;
  const d = outro - REF_OUTRO;
  const keys = {
    backdrop: shiftOutro(opts.covered ? COVERED_BACKDROP : K.backdrop, d),
    avatarOpacity: shiftOutro(K.avatarOpacity, d),
    avatarBlur: shiftOutro(K.avatarBlur, d),
    titleOpacity: shiftOutro(K.titleOpacity, d),
    titleBlur: shiftOutro(K.titleBlur, d),
    titleScale: K.titleScale,
    shadow: K.shadow
  };

  const root = document.createElement('div');
  root.className = local ? 'ember ember-local' : 'ember';
  if ((opts.shape ?? 'squircle') === 'circle') root.classList.add('ember-circle');
  if (text.kind === 'hero') root.classList.add('ember-hero');
  root.setAttribute('aria-hidden', 'true');
  root.style.setProperty('--ember-backdrop', palette.backdrop);
  root.style.setProperty('--ember-text', palette.text);
  root.style.setProperty('--ember-sub', palette.subText);
  const backdrop = document.createElement('div');
  backdrop.className = 'ember-backdrop';
  const canvas = document.createElement('canvas');
  canvas.className = 'ember-canvas';
  const center = document.createElement('div');
  center.className = 'ember-center';
  const img = document.createElement('img');
  img.className = 'ember-avatar';
  img.alt = opts.alt ?? '';
  img.decoding = 'async';
  img.src = opts.src;
  const title = document.createElement('div');
  title.className = 'ember-title';
  let nameEl: HTMLElement | null = null;
  let subEl: HTMLElement | null = null;
  if (text.kind === 'hero') {
    nameEl = document.createElement('span');
    nameEl.className = 'ember-name';
    nameEl.textContent = text.name;
    title.appendChild(nameEl);
    if (text.sub) {
      subEl = document.createElement('span');
      subEl.className = 'ember-sub';
      subEl.textContent = text.sub;
      title.appendChild(subEl);
    }
  } else {
    for (const l of text.lines) {
      const sp = document.createElement('span');
      sp.textContent = l;
      title.appendChild(sp);
    }
  }
  center.append(img, title);

  const video = document.createElement('video');
  video.className = 'ember-video';
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  for (const [src, type] of [
    [`${opts.fireSrc ?? '/blocks/ember-intro/fire'}.webm`, 'video/webm; codecs="vp9"'],
    [`${opts.fireSrc ?? '/blocks/ember-intro/fire'}.mp4`, 'video/mp4']
  ]) {
    const so = document.createElement('source');
    so.src = src;
    so.type = type;
    video.appendChild(so);
  }

  const glr: GlRenderer | null = createGLRenderer(canvas);
  glr?.setRamp(palette.ramp);
  root.append(backdrop, canvas, center, video);
  root.dataset.renderer = glr ? 'webgl' : 'none';
  host.appendChild(root);

  const targets = {
    avatar: opts.targets?.avatar ?? host.querySelector<HTMLElement>('[data-ember-avatar]'),
    name: opts.targets?.name ?? host.querySelector<HTMLElement>('[data-ember-name]')
  };
  const canHandoff = ending === 'handoff' && !!targets.avatar;
  if (canHandoff) injectHideStyle();

  let W = 0;
  let H = 0;
  let L = 100;
  let cx = 0;
  let cy = 0;
  let s = 1; // css px per recording px

  function layout() {
    W = local ? host.clientWidth : window.innerWidth;
    H = local ? host.clientHeight : window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, W * H > 1.2e6 ? 1.25 : 1.75);
    L = clamp(Math.min(W * 0.088, H * 0.124), local ? 40 : 72, 190);
    cx = W / 2;
    cy = H * 0.4394;
    s = Math.min(L / REF_AVATAR, (W * 0.98) / REF_SPAN);
    if (glr) {
      const res = clamp(Math.min(dpr, Math.sqrt(1.4e6 / (W * H))), 0.45, 2);
      glr.resize(W * res, H * res);
    }
    root.style.setProperty('--ember-L', L + 'px');
    root.style.setProperty('--ember-cx', cx + 'px');
    root.style.setProperty('--ember-cy', cy + 'px');
  }
  layout();

  let playing = false;
  let fireReady = false;

  /** Keep the fire video on the intro's clock. */
  function syncFire(t: number) {
    if (reduced || video.readyState < 2) return;
    const vt = (t - FIRE_T0) / 1000;
    const inside = t >= FIRE_T0 && t < FIRE_END;
    if (!inside) {
      if (!video.paused) video.pause();
      return;
    }
    if (playing) {
      if (video.paused) {
        video.currentTime = vt;
        video.play().catch(() => {});
      } else if (Math.abs(video.currentTime - vt) > 0.07) {
        video.currentTime = vt;
      }
    } else if (Math.abs(video.currentTime - vt) > 0.01) {
      video.currentTime = vt;
    }
    fireReady = true;
  }

  const last = new Map<HTMLElement, Map<string, string>>();
  function set(el: HTMLElement, prop: string, v: string) {
    let m = last.get(el);
    if (!m) last.set(el, (m = new Map()));
    if (m.get(prop) === v) return;
    m.set(prop, v);
    (el.style as unknown as Record<string, string>)[prop] = v;
  }

  /** The intro's avatar and name, laid out (untransformed) in the viewport. */
  function from(el: HTMLElement) {
    const prev = el.style.transform;
    el.style.transform = 'none';
    const r = el.getBoundingClientRect();
    el.style.transform = prev;
    return r;
  }

  let handoffOn = false;
  function setHandoff(on: boolean) {
    if (on === handoffOn) return;
    handoffOn = on;
    if (on) host.setAttribute(HIDE_ATTR, '');
    else host.removeAttribute(HIDE_ATTR);
  }

  function render(t: number) {
    // the glow's clock: short skips the reference's hold (2.7-3.65 s) so its
    // outro, the lobes sweeping on and pulling back into the corners, starts now
    const gt = t + (REF_OUTRO - outro) * smooth(clamp((t - outro) / SKIP_MS, 0, 1));
    if (glr) {
      syncFire(t);
      const fireOn = !reduced && fireReady && t >= FIRE_T0 && t < FIRE_END;
      if (fireOn) glr.uploadFire(video);
      const g = glowRow(gt);
      const fireGain = fireOn ? clamp((FIRE_END - t) / 200, 0, 1) : 0;
      glr.draw({
        W,
        H,
        // small gain: our backdrop is darker than the recording's dimmed app UI
        prof: g.slice(1, 10).map((v, k) => v * (k < 4 ? 1.12 : k < 8 ? 1.22 : 1.05)),
        c2: g[10],
        ph: reduced ? 1.2 : g[11],
        gridF: reduced ? 2700 / 80 : gt / 80,
        gain: (reduced ? Math.min(1, g[1] / 120) : 1) * 1.22,
        shadow: reduced ? 0 : kf(keys.shadow, t) * 0.85 * (opts.palette === 'ink' ? 0 : 1),
        cx,
        cy: cy - 110 * s,
        sx: 190 * s,
        sy: 270 * s,
        fireRect: [cx - REF_CX * s, cy - REF_CY * s, REF_W * s, REF_H * s],
        fireGain,
        edge: palette.edge
      });
    }

    const handoff = canHandoff && t >= outro;
    setHandoff(handoff);
    if (handoff) {
      // fly the avatar (and name) into the page's own
      const p = easeInOut(clamp((t - outro) / HANDOFF_MS, 0, 1));
      set(backdrop, 'opacity', kf(keys.backdrop, t).toFixed(3));
      set(img, 'opacity', '1');
      set(img, 'filter', 'none');
      const a = from(img);
      const b = targets.avatar!.getBoundingClientRect();
      const k = 1 + (b.width / a.width - 1) * p;
      set(img, 'transform', `translate(${((b.left - a.left) * p).toFixed(2)}px,${((b.top - a.top) * p).toFixed(2)}px) scale(${k.toFixed(4)})`);
      if (opts.shape !== 'circle') set(img, 'borderRadius', `${22.5 + 27.5 * p}%`);
      set(img, 'boxShadow', p > 0.99 ? 'none' : '');
      if (nameEl && targets.name) {
        set(title, 'opacity', '1');
        set(title, 'filter', 'none');
        set(title, 'transform', 'none');
        const na = from(nameEl);
        const nb = targets.name.getBoundingClientRect();
        // match the text's glyph box: the page's h1 is one line, leading-none
        const nk = 1 + (nb.height / na.height - 1) * p;
        set(nameEl, 'transform', `translate(${((nb.left - na.left) * p).toFixed(2)}px,${((nb.top - na.top) * p).toFixed(2)}px) scale(${nk.toFixed(4)})`);
        set(nameEl, 'transformOrigin', '0 0');
        if (subEl) set(subEl, 'opacity', (1 - smooth(clamp(p * 2.2, 0, 1))).toFixed(3));
      } else {
        set(title, 'opacity', (1 - smooth(clamp(p * 2, 0, 1))).toFixed(3));
      }
      return;
    }
    const ab = kf(keys.avatarBlur, t) * L;
    const tb = kf(keys.titleBlur, t) * L;
    set(backdrop, 'opacity', kf(keys.backdrop, t).toFixed(3));
    set(img, 'opacity', kf(keys.avatarOpacity, t).toFixed(3));
    set(img, 'filter', ab > 0.2 ? `blur(${ab.toFixed(1)}px)` : 'none');
    set(img, 'transform', 'none');
    set(title, 'opacity', kf(keys.titleOpacity, t).toFixed(3));
    set(title, 'filter', tb > 0.2 ? `blur(${tb.toFixed(1)}px)` : 'none');
    set(title, 'transform', `scale(${kf(keys.titleScale, t).toFixed(3)})`);
    if (nameEl) set(nameEl, 'transform', 'none');
    if (subEl) set(subEl, 'opacity', '1');
  }

  let raf = 0;
  let t0 = 0;
  let cur = opts.startAt ?? 0;
  let dead = false;

  function frame(now: number) {
    if (dead) return;
    if (!t0) t0 = now - cur;
    cur = now - t0;
    if (cur >= duration) {
      finish();
      return;
    }
    render(cur);
    raf = requestAnimationFrame(frame);
  }

  function play() {
    if (playing || dead) return;
    playing = true;
    t0 = 0;
    raf = requestAnimationFrame(frame);
  }

  function seek(ms: number) {
    cur = clamp(ms, 0, duration - 1);
    t0 = 0;
    render(cur);
  }

  function skip() {
    if (cur < outro) {
      cur = outro;
      t0 = 0;
      if (!playing) render(cur);
    }
  }

  function finish() {
    destroy();
    opts.onDone?.();
  }

  function destroy() {
    if (dead) return;
    dead = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', onResize);
    resizeObs?.disconnect();
    window.removeEventListener('keydown', onKey);
    setHandoff(false);
    video.pause();
    video.removeAttribute('src');
    root.remove();
  }

  const onResize = () => {
    layout();
    if (!playing) render(cur);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      skip();
    }
  };
  // the page stays put underneath while the intro plays
  root.addEventListener('wheel', (e) => e.preventDefault(), { passive: false });
  // a paused intro shows a frame once the video has it
  video.addEventListener('seeked', () => {
    if (!playing && !dead) render(cur);
  });
  video.addEventListener('loadeddata', () => {
    if (!playing && !dead) render(cur);
  });
  window.addEventListener('resize', onResize);
  const resizeObs = local ? new ResizeObserver(onResize) : null;
  resizeObs?.observe(host);
  window.addEventListener('keydown', onKey);
  root.addEventListener('pointerup', skip);
  render(cur);

  if (!opts.paused) {
    const videoReady = new Promise<void>((r) => {
      if (video.readyState >= 3) r();
      else video.addEventListener('canplaythrough', () => r(), { once: true });
    });
    const ready = Promise.all([
      img.decode?.().catch(() => {}),
      text.kind === 'welcome' ? document.fonts?.load('900 20px EmberArchivo').catch(() => {}) : null,
      reduced ? null : videoReady
    ]);
    Promise.race([ready, new Promise((r) => setTimeout(r, 1200))]).then(play);
  }

  return { seek, play, skip, destroy, duration };
}
