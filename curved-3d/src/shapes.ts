import type { Lines } from './build';
import type { Scan } from './read';
import type { ShapeAt } from './settings';

/**
 * Optional drawings on the dark floor beside the sheet: abstract forms made of hairlines, some turning
 * slowly, their far side dimmer than their near one. Measures are page pixels; `h` is height off the floor.
 */

export type Label = { text: string; x: number; y: number; h: number; align: -1 | 0 | 1; thing: number };
type P = [x: number, y: number, h: number];

const PHI = (1 + Math.sqrt(5)) / 2;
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
}

/** Floating layers, each a little further round than the last. */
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

/** A burst of rays from one middle, laid out the way a sunflower sets its seeds. */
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

/** Hoops about one middle, each tipped a little further than the last. */
function rings(pen: Pen) {
  pen.turning(0.16, 74);
  for (let i = 0; i < 13; i++) {
    const tip = (i / 13) * Math.PI;
    pen.poly(range(56, (k): P => {
      const a = (k / 56) * TAU;
      return [Math.cos(a) * 70, Math.sin(a) * 70 * Math.cos(tip), 82 + Math.sin(a) * 70 * Math.sin(tip)];
    }), true, i % 4 ? 0.28 : 0.8);
  }
}

/** Ridges one behind the other, as a range of hills. */
function wave(pen: Pen) {
  pen.swaying(0.35, 80);
  for (let i = 0; i < 16; i++) {
    const y = (i / 15 - 0.5) * 92;
    pen.poly(range(46, (k): P => {
      const x = (k / 45 - 0.5) * 150;
      const near = Math.exp(-((x / 40) ** 2));
      const h = near * (46 + 30 * Math.sin(x / 9 + i * 0.7) * Math.sin(i * 0.45 + 1)) + 4 * Math.sin(x / 7 + i);
      return [x, y, 12 + Math.max(0, h)];
    }), false, i === 15 ? 0.95 : 0.3 + 0.02 * i);
  }
}

/** The site's own mark, cut into slices. Its outlines are walked along, so any path will do. */
function logo(pen: Pen, from: string, doc: Document) {
  const NS = 'http://www.w3.org/2000/svg';
  let paths: SVGGeometryElement[] = [];
  const own = document.createElementNS(NS, 'svg');
  own.style.cssText = 'position:fixed;width:0;height:0;visibility:hidden';
  if (/^\s*[Mm][\d\s.,-]/.test(from)) {
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', from);
    own.append(path);
    document.body.append(own);
    paths = [path];
  } else {
    const found = doc.querySelector(from);
    const svg = found?.closest('svg') ?? found?.querySelector('svg');
    paths = [...(svg?.querySelectorAll<SVGGeometryElement>('path,rect,circle,ellipse,polygon,polyline') ?? [])].filter((p) => !p.closest('defs,clipPath,mask'));
  }
  const outlines: [number, number][][] = [];
  for (const path of paths.slice(0, 24)) {
    const whole = path.getTotalLength();
    if (!whole) continue;
    const steps = Math.min(260, Math.max(24, Math.round(whole / 2)));
    const step = whole / steps;
    let line: [number, number][] = [];
    for (let i = 0; i <= steps; i++) {
      const p = path.getPointAtLength(i * step);
      const last = line[line.length - 1];
      // A jump further than a step is where one outline ends and the next begins.
      if (last && Math.hypot(p.x - last[0], p.y - last[1]) > step * 1.6) {
        outlines.push(line);
        line = [];
      }
      line.push([p.x, p.y]);
    }
    outlines.push(line);
  }
  own.remove();
  const all = outlines.flat();
  if (!all.length) return;
  const [x0, x1] = [Math.min(...all.map((p) => p[0])), Math.max(...all.map((p) => p[0]))];
  const [y0, y1] = [Math.min(...all.map((p) => p[1])), Math.max(...all.map((p) => p[1]))];
  const k = 112 / Math.max(x1 - x0, y1 - y0, 0.001);
  pen.swaying(0.5, 66);
  const slices = 11;
  for (let i = 0; i < slices; i++) {
    const y = (i / (slices - 1) - 0.5) * 40;
    const alpha = i === 0 || i === slices - 1 ? 0.85 : 0.26;
    for (const line of outlines) if (line.length > 2) pen.poly(line.map(([x, h]): P => [(x - (x0 + x1) / 2) * k, y, (y1 - h) * k + 14]), true, alpha);
  }
}

/** Two strands wound round each other, with rungs between them. */
function helix(pen: Pen) {
  pen.turning(0.3, 40);
  const n = 72;
  const at = (i: number, side: number): P => {
    const a = (i / n) * TAU * 1.6 + side * Math.PI;
    return [Math.cos(a) * 34, Math.sin(a) * 34, 8 + (i / n) * 158];
  };
  for (const side of [0, 1]) pen.poly(range(n + 1, (i) => at(i, side)), false, 0.9);
  for (let i = 2; i < n; i += 4) pen.line(at(i, 0), at(i, 1), 0.3);
}

/** One long line that goes through itself, drawn as a few side by side. */
function knot(pen: Pen) {
  pen.turning(0.14, 74);
  for (let strand = 0; strand < 7; strand++) {
    const off = (strand / 7) * TAU;
    pen.poly(range(150, (i): P => {
      const t = (i / 150) * TAU;
      const r = 46 + 18 * Math.cos(3 * t) + 7 * Math.cos(off);
      return [Math.cos(2 * t) * r, Math.sin(2 * t) * r, 62 + 30 * Math.sin(3 * t) + 7 * Math.sin(off)];
    }), true, strand ? 0.3 : 0.9);
  }
}

const drums = (pen: Pen) => {
  drum(pen, -30, 0);
  drum(pen, 44, -26);
};

const DRAW: Record<Exclude<ShapeAt['shape'], 'logo'>, (pen: Pen) => void> = {
  layers,
  burst: seeds,
  blossom,
  pixels,
  rings,
  wave,
  drums,
  helix,
  knot
};

export function buildShapes(lines: Lines, scan: Scan, phoneSize: boolean, asked: ShapeAt[] | undefined): Label[] {
  const edge = scan.width / 2 + scan.gutter;
  const out = edge + (phoneSize ? 74 : 190);
  lines.spin = [0, 0, 0, 0];
  floor(lines, scan, edge, phoneSize);
  const pen = new Pen(lines, phoneSize ? 0.62 : 1.12);
  if (asked) {
    asked.slice(0, 24).forEach(({ shape, at, side, from }, i) => {
      const box = scan.find(at);
      if (!box) return void scan.remarks.push(`shape "${shape}": nothing matches ${at}`);
      const way = side === 'left' || (!side && i % 2 === 0) ? -1 : 1;
      pen.place(way * out, box.y + Math.min(box.h / 2, 260), way, way > 0 ? 0.3 : 0);
      if (shape === 'logo') logo(pen, from ?? 'header svg', document);
      else DRAW[shape]?.(pen);
    });
    return pen.labels;
  }
  // Nothing asked for: one on the right about every screen and fewer on the left, where the list of
  // sections takes most of the room. None comes twice.
  const right = [layers, blossom, rings, drums, knot];
  const left = [seeds, wave, helix, pixels];
  const beside = (some: ((pen: Pen) => void)[], way: number, from: number, least: number) => {
    const room = scan.height - 160 - from;
    const count = Math.min(some.length, Math.floor(room / least) + 1);
    const gap = Math.max(least, room / Math.max(1, some.length - 0.5));
    for (let i = 0; i < count; i++) {
      let y = from + i * gap;
      // Not behind the names beside the sheet.
      while (scan.notes.some((note) => note.side === way && y > note.y - 90 && y < note.y + 210) && y < scan.height) y += 30;
      if (i && y > scan.height - 100) break;
      pen.place(way * out, y, way, way > 0 ? 0.3 : 0);
      some[i](pen);
    }
  };
  beside(right, 1, 460, phoneSize ? 900 : 720);
  beside(left, -1, 900, phoneSize ? 1100 : 860);
  return pen.labels;
}
