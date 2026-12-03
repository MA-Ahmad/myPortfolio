import { GLOW } from './glow-data';
import { createGLRenderer, GlRenderer } from './gl';

/*
 * Phoenix intro. Every value here is measured from the reference recording
 * (2270x1618, the avatar 198 px wide at 1131,711):
 * - the page dims and blurs, an orange glow pours in from the edges (GLOW, the
 *   grid in grid-data.ts),
 * - the bird is the recording's own fire, lifted off its background as heat
 *   (scripts/phoenix-extract.py) and played back from /phoenix/fire.*, drawn
 *   through the same heat ramp as the glow and placed by the avatar,
 * - the avatar and title fade and sharpen in, then blur out (K).
 */

export const DURATION = 5250;
const OUTRO_START = 3650;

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

const STYLE_ID = 'phx-intro-style';
const CSS = `
@font-face{font-family:"PhxArchivo";src:url(/assets/fonts/Archivo.woff2) format("woff2");
  font-weight:100 900;font-stretch:62% 125%;font-display:block}
.phx{position:fixed;inset:0;z-index:2147483000;pointer-events:auto;touch-action:none;
  overscroll-behavior:contain;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none;contain:strict}
.phx-backdrop{position:absolute;inset:0;background:rgba(8,1,0,.8);
  -webkit-backdrop-filter:blur(14px) saturate(.6);backdrop-filter:blur(14px) saturate(.6);opacity:0;will-change:opacity}
.phx-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.phx-video{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}
.phx-center{position:absolute;left:0;top:0;width:var(--phx-L);display:flex;flex-direction:column;align-items:center;
  transform:translate(calc(var(--phx-cx) - 50%),calc(var(--phx-cy) - var(--phx-L) / 2))}
.phx-avatar{width:var(--phx-L);height:var(--phx-L);flex:none;border-radius:22.5%;object-fit:cover;display:block;opacity:0;
  box-shadow:0 calc(var(--phx-L)*.05) calc(var(--phx-L)*.22) rgba(0,0,0,.45),inset 0 0 0 1px rgba(255,255,255,.08);
  will-change:opacity,filter;-webkit-user-drag:none;pointer-events:none}
.phx-title{margin:calc(var(--phx-L)*.3) 0 0;font-family:"PhxArchivo",system-ui,sans-serif;
  font-variation-settings:"wdth" 125;font-stretch:125%;font-weight:900;text-transform:uppercase;color:#fff;
  font-size:calc(var(--phx-L)*.255);line-height:.86;letter-spacing:-.005em;text-align:center;white-space:nowrap;
  opacity:0;will-change:opacity,filter,transform;text-shadow:0 1px calc(var(--phx-L)*.08) rgba(40,4,0,.35)}
.phx-title span{display:block}
`;

function injectStyle() {
  if (document.getElementById(STYLE_ID)) return;
  const s = document.createElement('style');
  s.id = STYLE_ID;
  s.textContent = CSS;
  document.head.appendChild(s);
}

export type PhoenixOptions = {
  /** avatar image */
  src: string;
  alt?: string;
  lines?: string[];
  /** start paused (use seek) */
  paused?: boolean;
  startAt?: number;
  onDone?: () => void;
};

export type PhoenixIntro = {
  seek(ms: number): void;
  play(): void;
  skip(): void;
  destroy(): void;
  duration: number;
};

export function createPhoenixIntro(host: HTMLElement, opts: PhoenixOptions): PhoenixIntro {
  injectStyle();
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const root = document.createElement('div');
  root.className = 'phx';
  root.setAttribute('aria-hidden', 'true');
  const backdrop = document.createElement('div');
  backdrop.className = 'phx-backdrop';
  const canvas = document.createElement('canvas');
  canvas.className = 'phx-canvas';
  const center = document.createElement('div');
  center.className = 'phx-center';
  const img = document.createElement('img');
  img.className = 'phx-avatar';
  img.alt = opts.alt ?? '';
  img.decoding = 'async';
  img.src = opts.src;
  const title = document.createElement('div');
  title.className = 'phx-title';
  for (const l of opts.lines ?? ['Welcome to', 'my portfolio']) {
    const s = document.createElement('span');
    s.textContent = l;
    title.appendChild(s);
  }
  center.append(img, title);

  const video = document.createElement('video');
  video.className = 'phx-video';
  video.muted = true;
  video.playsInline = true;
  video.preload = 'auto';
  video.setAttribute('muted', '');
  video.setAttribute('playsinline', '');
  for (const [src, type] of [
    ['/phoenix/fire.webm', 'video/webm; codecs="vp9"'],
    ['/phoenix/fire.mp4', 'video/mp4']
  ]) {
    const s = document.createElement('source');
    s.src = src;
    s.type = type;
    video.appendChild(s);
  }

  const glr: GlRenderer | null = createGLRenderer(canvas);
  root.append(backdrop, canvas, center, video);
  root.dataset.renderer = glr ? 'webgl' : 'none';
  host.appendChild(root);

  let W = 0;
  let H = 0;
  let L = 100;
  let cx = 0;
  let cy = 0;
  let s = 1; // css px per recording px

  function layout() {
    W = window.innerWidth;
    H = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, W * H > 1.2e6 ? 1.25 : 1.75);
    L = clamp(Math.min(W * 0.088, H * 0.124), 72, 190);
    cx = W / 2;
    cy = H * 0.4394;
    s = Math.min(L / REF_AVATAR, (W * 0.98) / REF_SPAN);
    if (glr) {
      const res = clamp(Math.min(dpr, Math.sqrt(1.4e6 / (W * H))), 0.45, 2);
      glr.resize(W * res, H * res);
    }
    root.style.setProperty('--phx-L', L + 'px');
    root.style.setProperty('--phx-cx', cx + 'px');
    root.style.setProperty('--phx-cy', cy + 'px');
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

  const last = new Map<string, string>();
  function set(el: HTMLElement, prop: string, v: string) {
    const key = el.className + prop;
    if (last.get(key) === v) return;
    last.set(key, v);
    (el.style as unknown as Record<string, string>)[prop] = v;
  }

  function render(t: number) {
    if (glr) {
      syncFire(t);
      const fireOn = !reduced && fireReady && t >= FIRE_T0 && t < FIRE_END;
      if (fireOn) glr.uploadFire(video);
      const g = glowRow(t);
      const fireGain = fireOn ? clamp((FIRE_END - t) / 200, 0, 1) : 0;
      glr.draw({
        W,
        H,
        // small gain: our backdrop is darker than the recording's dimmed app UI
        prof: g.slice(1, 10).map((v, k) => v * (k < 4 ? 1.12 : k < 8 ? 1.22 : 1.05)),
        c2: g[10],
        ph: reduced ? 1.2 : g[11],
        gridF: reduced ? 2700 / 80 : t / 80,
        gain: (reduced ? Math.min(1, g[1] / 120) : 1) * 1.22,
        shadow: reduced ? 0 : kf(K.shadow, t) * 0.85,
        cx,
        cy: cy - 110 * s,
        sx: 190 * s,
        sy: 270 * s,
        fireRect: [cx - REF_CX * s, cy - REF_CY * s, REF_W * s, REF_H * s],
        fireGain
      });
    }
    const ab = kf(K.avatarBlur, t) * L;
    const tb = kf(K.titleBlur, t) * L;
    set(backdrop, 'opacity', kf(K.backdrop, t).toFixed(3));
    set(img, 'opacity', kf(K.avatarOpacity, t).toFixed(3));
    set(img, 'filter', ab > 0.2 ? `blur(${ab.toFixed(1)}px)` : 'none');
    set(title, 'opacity', kf(K.titleOpacity, t).toFixed(3));
    set(title, 'filter', tb > 0.2 ? `blur(${tb.toFixed(1)}px)` : 'none');
    set(title, 'transform', `scale(${kf(K.titleScale, t).toFixed(3)})`);
  }

  let raf = 0;
  let t0 = 0;
  let cur = opts.startAt ?? 0;
  let dead = false;

  function frame(now: number) {
    if (dead) return;
    if (!t0) t0 = now - cur;
    cur = now - t0;
    if (cur >= DURATION) {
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
    cur = clamp(ms, 0, DURATION - 1);
    t0 = 0;
    render(cur);
  }

  function skip() {
    if (cur < OUTRO_START) {
      cur = OUTRO_START;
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
    window.removeEventListener('keydown', onKey);
    video.pause();
    video.removeAttribute('src');
    root.remove();
  }

  const onResize = () => {
    layout();
    if (!playing) render(cur);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') skip();
  };
  // a paused intro shows a frame once the video has it
  video.addEventListener('seeked', () => {
    if (!playing && !dead) render(cur);
  });
  video.addEventListener('loadeddata', () => {
    if (!playing && !dead) render(cur);
  });
  window.addEventListener('resize', onResize);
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
      document.fonts?.load('900 20px PhxArchivo').catch(() => {}),
      reduced ? null : videoReady
    ]);
    Promise.race([ready, new Promise((r) => setTimeout(r, 1500))]).then(play);
  }

  return { seek, play, skip, destroy, duration: DURATION };
}
