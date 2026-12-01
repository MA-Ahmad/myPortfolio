// pixel-field.ts: a canvas of tiny pixels on one grid (the glow round the disc, glow.tsx): each cell asks `sample` for a
// colour and a level, and an ordered dither turns the level into checkers and diamonds that drift.
// Heat pushes a cell to solid and white; a few lit cells flare white-hot for a moment.

export type Rgb = [number, number, number];

export type Cell = {
  color: Rgb;
  /** How many cells around here are lit, 0 to 1 (dithered). */
  level: number;
  /** White-hot, 0 to 1: forces the cell lit and mixes it toward white. */
  heat?: number;
  /** Fades the whole cell, lit or dim. */
  alpha?: number;
} | null;

export type Sampler = (x: number, y: number, time: number, width: number, height: number) => Cell;

export type FieldOptions = {
  pitch?: number;
  shape?: 'square' | 'round';
  /** Alpha of the cells the dither leaves dark. */
  dim?: number;
  /** White-hot flares per 1000 cells that are drawn. */
  sparkle?: number;
  /** Drawn under the cells and over them, in CSS px. */
  under?: (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void;
  over?: (ctx: CanvasRenderingContext2D, width: number, height: number, time: number) => void;
};

export const WHITE: Rgb = [255, 255, 255];

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (v: number) => v * v * (3 - 2 * v);
export const mix = (a: Rgb, b: Rgb, k: number): Rgb => [
  a[0] + (b[0] - a[0]) * k,
  a[1] + (b[1] - a[1]) * k,
  a[2] + (b[2] - a[2]) * k
];
export const css = (c: Rgb, alpha = 1) =>
  `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${alpha.toFixed(3)})`;
export const rgb = (hex: string): Rgb => {
  const h = hex.length === 4 ? `#${hex[1]}${hex[1]}${hex[2]}${hex[2]}${hex[3]}${hex[3]}` : hex;
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) || 0) as Rgb;
};

function hash(x: number, y: number, seed: number) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(seed, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function noise(x: number, y: number, z: number, seed = 17) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const iz = Math.floor(z);
  const sx = x - ix;
  const sy = y - iy;
  const sz = z - iz;
  const u = sx * sx * (3 - 2 * sx);
  const v = sy * sy * (3 - 2 * sy);
  const w = sz * sz * (3 - 2 * sz);
  const at = (dz: number) => {
    const s = seed + (iz + dz) * 101;
    const a = hash(ix, iy, s);
    const b = hash(ix + 1, iy, s);
    const c = hash(ix, iy + 1, s);
    const d = hash(ix + 1, iy + 1, s);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const lo = at(0);
  return lo + (at(1) - lo) * w;
}

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

type Hop = { col: number; row: number; born: number; life: number };

export function runPixelField(
  canvas: HTMLCanvasElement,
  sample: () => Sampler,
  options: () => FieldOptions
) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const started = performance.now();
  let ctx: CanvasRenderingContext2D | null = null;
  let width = 0;
  let height = 0;
  let frame = 0;
  let hops: Hop[] = [];

  const draw = (now: number) => {
    frame = requestAnimationFrame(draw);
    if (!ctx || !width) return;
    const { pitch: P = 3, shape = 'square', dim = 0.16, sparkle = 6, under, over } = options();
    const at = sample();
    const time = reduced ? 0 : (now - started) / 1000;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    under?.(ctx, width, height, time);

    const k = P / 6;
    const LIT = 4 * k;
    const DIM = Math.max(0.75, 1.5 * k);
    const round = shape === 'round';
    const cols = Math.floor(width / P);
    const rows = Math.floor(height / P);
    const ox = (width - (cols - 1) * P) / 2;
    const oy = (height - (rows - 1) * P) / 2;
    const dot = (x: number, y: number, size: number) => {
      if (!round) return ctx!.fillRect(x - size / 2, y - size / 2, size, size);
      ctx!.beginPath();
      ctx!.arc(x, y, size / 2 + 0.25 * k, 0, Math.PI * 2);
      ctx!.fill();
    };
    let drawn = 0;
    for (let row = 0; row < rows; row++) {
      const y = oy + row * P;
      for (let col = 0; col < cols; col++) {
        const x = ox + col * P;
        const c = at(x, y, time, width, height);
        if (!c) continue;
        drawn++;
        const heat = clamp(c.heat ?? 0);
        const alpha = c.alpha ?? 1;
        let level = clamp(c.level);
        level += (1 - level) * smooth(clamp(heat * 1.35));
        const color = mix(c.color, WHITE, clamp(heat * 1.5));
        if (BAYER[(row & 3) * 4 + (col & 3)] < level) {
          ctx.fillStyle = css(color, alpha);
          dot(x, y, round ? LIT + 0.5 * k : LIT);
        } else if (dim > 0) {
          ctx.fillStyle = css(color, (dim + 0.5 * heat) * alpha);
          dot(x, y, DIM);
        }
      }
    }

    hops = hops.filter((hop) => now - hop.born < hop.life && hop.col < cols && hop.row < rows);
    const want = reduced ? 0 : Math.round((drawn * sparkle) / 1000);
    for (let tries = 0; hops.length < want && tries < 40; tries++) {
      const col = Math.floor(Math.random() * cols);
      const row = Math.floor(Math.random() * rows);
      const c = at(ox + col * P, oy + row * P, time, width, height);
      if (c && c.level > 0.15) hops.push({ col, row, born: now, life: 350 + Math.random() * 1100 });
    }
    for (const hop of hops) {
      const x = ox + hop.col * P;
      const y = oy + hop.row * P;
      const c = at(x, y, time, width, height);
      if (!c) continue;
      const age = (now - hop.born) / hop.life;
      ctx.fillStyle = css(
        mix(c.color, WHITE, 0.8),
        Math.sin(Math.PI * age) ** 0.5 * (c.alpha ?? 1)
      );
      dot(x, y, round ? LIT + 0.5 * k : LIT);
    }
    over?.(ctx, width, height, time);
  };

  const observer = new ResizeObserver(() => {
    const dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx = canvas.getContext('2d');
  });
  observer.observe(canvas);
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
  };
}
