import type { Lines } from './build';
import type { Scan } from './scan';

/**
 * The line drawings that stand beside the sheet (`beside.ts` places them): plain ones, and three
 * sculptures of many hairlines that turn slowly, their far side dimmer than their near one. Also the
 * lines of the dark floor itself. Measures are page pixels; `h` is height off the floor.
 */

export type Label = { text: string; x: number; y: number; h: number; align: -1 | 0 | 1; thing: number };
type P = [x: number, y: number, h: number];

const TAU = Math.PI * 2;
const range = <T>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));

export class Pen {
  labels: Label[] = [];
  constructor(
    private lines: Lines,
    private size: number
  ) {}
  private at: P = [0, 0, 0];
  private mirror = 1;

  /** Moves to a spot; everything drawn next is relative to it and rises together. */
  place(x: number, y: number, mirror: number, delay = 0) {
    this.at = [x, y, 0];
    this.mirror = mirror;
    this.lines.thing(y, delay);
    this.still();
  }

  /** What is drawn next turns about the spot, `speed` radians a second, and is `radius` across. */
  turning(speed: number, radius: number) {
    this.lines.spin = [this.at[0], this.at[1], speed * this.mirror, radius * this.size];
  }

  /** The same, but swinging to and fro: for forms that would vanish seen from the side. */
  swaying(speed: number, radius: number) {
    this.lines.spin = [this.at[0], this.at[1], speed * this.mirror, -radius * this.size];
  }

  still() {
    this.lines.spin = [0, 0, 0, 0];
  }

  private to([x, y, h]: P): P {
    const k = this.size;
    return [this.at[0] + x * k * this.mirror, this.at[1] + y * k, h * k];
  }

  line(a: P, b: P, alpha = 0.5) {
    this.lines.segment(this.to(a), this.to(b), alpha);
  }

  poly(points: P[], closed = true, alpha = 0.5) {
    this.lines.path(points.map((p) => this.to(p)), closed, alpha);
  }

  /** A box standing on `h`, centred on x, y. */
  box(x: number, y: number, h: number, w: number, d: number, tall: number, alpha = 0.5) {
    const ring = (at: number): P[] => [
      [x - w / 2, y - d / 2, at],
      [x + w / 2, y - d / 2, at],
      [x + w / 2, y + d / 2, at],
      [x - w / 2, y + d / 2, at]
    ];
    const [a, b] = [ring(h), ring(h + tall)];
    this.poly(a, true, alpha * 0.7);
    this.poly(b, true, alpha);
    a.forEach((p, i) => this.line(p, b[i], alpha));
  }

  circle(x: number, y: number, h: number, r: number, n = 28, alpha = 0.5) {
    this.poly(Array.from({ length: n }, (_, i): P => [x + Math.cos((i / n) * 6.28318) * r, y + Math.sin((i / n) * 6.28318) * r, h]), true, alpha);
  }

  /** A circle facing the viewer. */
  disc(x: number, y: number, h: number, r: number, n = 28, alpha = 0.5) {
    this.poly(Array.from({ length: n }, (_, i): P => [x + Math.cos((i / n) * 6.28318) * r, y, h + Math.sin((i / n) * 6.28318) * r]), true, alpha);
  }

  label(text: string, x: number, y: number, h: number, align: -1 | 0 | 1 = 0) {
    const [px, py, ph] = this.to([x, y, h]);
    this.labels.push({ text, x: px, y: py, h: ph, align: (align * this.mirror) as -1 | 0 | 1, thing: -10 - this.lines.seed[2] });
  }

  /** An upright dimension line with its measure. */
  measure(text: string, x: number, y: number, from: number, to: number) {
    this.still();
    this.line([x, y, from], [x, y, to], 0.35);
    for (const h of [from, to]) this.line([x - 4, y, h], [x + 4, y, h], 0.35);
    this.label(text, x + 8, y, (from + to) / 2, 1);
  }
}

/** Points round a rounded outline of `n` sides; more of them where it turns. */
function rounded(corners: [number, number][], r: number, steps = 5): [number, number][] {
  return corners.flatMap(([x, y], i) => {
    const [px, py] = corners[(i + corners.length - 1) % corners.length];
    const [nx, ny] = corners[(i + 1) % corners.length];
    const back = Math.hypot(px - x, py - y);
    const on = Math.hypot(nx - x, ny - y);
    const a = Math.min(r, back / 2) / back;
    const b = Math.min(r, on / 2) / on;
    return range(steps + 1, (k): [number, number] => {
      const t = k / steps;
      const u = 1 - t;
      return [
        x + (px - x) * a * u * u + (nx - x) * b * t * t,
        y + (py - y) * a * u * u + (ny - y) * b * t * t
      ];
    });
  });
}

const polygon = (sides: number, r: number) =>
  range(sides, (i): [number, number] => [Math.cos(((i + 0.5) / sides) * TAU) * r, Math.sin(((i + 0.5) / sides) * TAU) * r]);

/** Product: Nuqty's own mark, cut into slices. */
export function mark(pen: Pen) {
  pen.swaying(0.5, 62);
  const slices = 13;
  const cup = rounded([[-52, 78], [-52, 12], [52, 12], [52, 78], [26, 78], [26, 38], [-26, 38], [-26, 78]], 13);
  const dot = rounded([[-17, 98], [-17, 64], [17, 64], [17, 98]], 11);
  for (let i = 0; i < slices; i++) {
    const y = (i / (slices - 1) - 0.5) * 46;
    const alpha = i === 0 || i === slices - 1 ? 0.85 : 0.3;
    for (const outline of [cup, dot]) pen.poly(outline.map(([x, h]): P => [x, y, h + 14]), true, alpha);
  }
}

export function blossom(pen: Pen) {
  const at = (r: number, n: number, size: number) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.28318 + 0.3;
      pen.disc(Math.cos(a) * r, 0, 74 + Math.sin(a) * r, size, 18, 0.55);
    }
  };
  pen.disc(0, 0, 74, 12, 20, 0.8);
  at(24, 6, 12);
  at(47, 12, 12);
  pen.disc(0, 0, 74, 64, 48, 0.4);
  const arc = (r: number): P[] => Array.from({ length: 16 }, (_, i): P => {
    const a = -0.9 + (i / 15) * 1.8;
    return [Math.cos(a) * r, 0, 74 + Math.sin(a) * r];
  });
  pen.poly([...arc(76), ...arc(84).reverse()], true, 0.55);
  pen.line([0, 0, 0], [0, 0, 10], 0.5);
  pen.circle(0, 0, 0, 26, 24, 0.4);
}

/** A bar of pixels, two thirds of the way along. */
export function pixels(pen: Pen) {
  for (let i = 0; i < 12; i++) {
    for (let row = 0; row < 3; row++) {
      const x = -82 + i * 15;
      const full = i < 7 || (i === 7 && row < 2);
      if (full) pen.box(x, 0, 22 + row * 15, 12, 12, 12, 0.6);
      else pen.poly([[x - 6, 6, 22 + row * 15], [x + 6, 6, 22 + row * 15], [x + 6, 6, 34 + row * 15], [x - 6, 6, 34 + row * 15]], true, 0.22);
    }
  }
  pen.box(0, 0, 0, 200, 40, 6, 0.45);
  pen.line([-90, 6, 82], [17, 6, 82], 0.4);
  for (const x of [-90, 17]) pen.line([x, 6, 78], [x, 6, 86], 0.4);
  pen.label('64%', -36, 6, 96);
}

/** Stack: one floating layer for each row of it, each a little further round than the last. */
export function layers(pen: Pen) {
  pen.turning(0.12, 78);
  for (let i = 0; i < 6; i++) {
    const turn = i * 0.13;
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const size = 76 - i * 5;
    for (let ring = 0; ring < 6; ring++) {
      const outline = rounded(polygon(4, size * (1 - ring * 0.15)), 24 * (1 - ring * 0.12), 7);
      pen.poly(outline.map(([x, y]): P => [x * c - y * s, x * s + y * c, 10 + i * 27]), true, ring ? 0.34 - ring * 0.035 : 0.9);
    }
  }
}

export function drum(pen: Pen, x: number, y: number) {
  for (let i = 0; i < 4; i++) pen.circle(x, y, i * 24, 30, 32, i === 3 ? 0.75 : 0.45);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.28318;
    pen.line([x + Math.cos(a) * 30, y + Math.sin(a) * 30, 0], [x + Math.cos(a) * 30, y + Math.sin(a) * 30, 72], 0.22);
  }
}

export function tower(pen: Pen, years: number, seed: number) {
  const tall = 34 + years * 36;
  const w = 62;
  const d = 48;
  pen.box(0, 0, 0, w, d, tall, 0.65);
  pen.box(seed % 2 ? 12 : -10, 0, tall, 22, 20, 12, 0.45);
  pen.line([seed % 2 ? 12 : -10, 0, tall + 12], [seed % 2 ? 12 : -10, 0, tall + 34], 0.5);
  for (let h = 16; h < tall - 12; h += 18) {
    for (let i = 0; i < 4; i++) {
      const x = -w / 2 + 8 + i * 13;
      const lit = (i * 7 + h + seed * 5) % 5 === 0;
      pen.poly([[x, d / 2, h], [x + 8, d / 2, h], [x + 8, d / 2, h + 10], [x, d / 2, h + 10]], true, lit ? 0.95 : 0.32);
    }
  }
  pen.poly([[-7, d / 2, 0], [7, d / 2, 0], [7, d / 2, 12], [-7, d / 2, 12]], true, 0.6);
  pen.measure(`${years} ${years === 1 ? 'year' : 'years'}`, w / 2 + 14, d / 2, 0, tall);
}

/** Education: a head of seeds about to fly, laid out the way a sunflower does it. */
export function seeds(pen: Pen) {
  pen.turning(0.1, 72);
  const count = 210;
  for (let i = 0; i < count; i++) {
    const up = 1 - ((i + 0.5) / count) * 1.72;
    const r = Math.sqrt(1 - up * up);
    const a = i * 2.39996;
    const dir: P = [Math.cos(a) * r, Math.sin(a) * r, up];
    const on = (d: number): P => [dir[0] * d, dir[1] * d, 98 + dir[2] * d];
    const far = 62 + 7 * Math.sin(i * 1.7);
    pen.line(on(30), on(far), 0.2);
    pen.line(on(far), on(far + 3.5), 1);
  }
  pen.poly(range(30, (i): P => [Math.sin((i / 29) * 2.4) * 5 * (i / 29), 0, 84 * (1 - i / 29)]), false, 0.6);
}

/** The floor: rulers up both edges, long guide lines beyond them, and small cubes adrift. */
export function floor(lines: Lines, scan: Scan, edge: number, phoneSize: boolean) {
  lines.seed = [-9999, 0, -1];
  const from = -1400;
  const to = scan.height + 1400;
  for (const side of [-1, 1]) {
    for (let y = 0; y <= scan.height; y += 50) {
      const long = y % 500 === 0 ? 13 : y % 100 === 0 ? 7 : 4;
      lines.segment([side * (edge + 5), y, 0], [side * (edge + 5 + long), y, 0], y % 500 === 0 ? 0.7 : 0.3);
    }
    const guides = phoneSize ? [90, 230] : [360, 620, 980, 1500];
    guides.forEach((out, i) => {
      // Broken here and there, so the floor visibly runs as the page scrolls.
      let y = from + i * 170;
      while (y < to) {
        const run = 520 + ((y * 7 + i * 131) % 460);
        lines.segment([side * (edge + out), y, 0], [side * (edge + out), Math.min(to, y + run), 0], 0.15 - i * 0.025);
        y += run + 180 + ((y * 3) % 160);
      }
    });
    for (let y = from; y < to; y += 100) {
      lines.segment([side * (edge + 34), y, 0], [side * (edge + (phoneSize ? 400 : 2200)), y, 0], y % 500 === 0 ? 0.085 : 0.04);
    }
  }
}
