import type { Lines } from './build';
import type { Scan } from './scan';

/**
 * The line drawings that stand on the dark floor beside the sheet, each about the section it stands
 * next to. Measures are page pixels; `h` is height off the floor.
 */

export type Label = { text: string; x: number; y: number; h: number; align: -1 | 0 | 1 };
type P = [x: number, y: number, h: number];

const PHI = (1 + Math.sqrt(5)) / 2;

class Pen {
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
    this.lines.seed = [y, delay, -1];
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
    this.labels.push({ text, x: px, y: py, h: ph, align: (align * this.mirror) as -1 | 0 | 1 });
  }

  /** An upright dimension line with its measure. */
  measure(text: string, x: number, y: number, from: number, to: number) {
    this.line([x, y, from], [x, y, to], 0.35);
    for (const h of [from, to]) this.line([x - 4, y, h], [x + 4, y, h], 0.35);
    this.label(text, x + 8, y, (from + to) / 2, 1);
  }
}

function laptop(pen: Pen) {
  pen.box(0, 10, 0, 150, 96, 5, 0.6);
  for (let row = 0; row < 4; row++) {
    for (let key = 0; key < 11; key++) {
      const x = -62 + key * 11.4;
      const y = -22 + row * 11;
      pen.poly([[x, y, 5], [x + 8.5, y, 5], [x + 8.5, y + 8, 5], [x, y + 8, 5]], true, 0.3);
    }
  }
  pen.poly([[-24, 28, 5], [24, 28, 5], [24, 52, 5], [-24, 52, 5]], true, 0.4);
  const screen = (x: number, up: number): P => [x, -38 - up * 0.28, 5 + up];
  pen.poly([screen(-75, 0), screen(75, 0), screen(75, 100), screen(-75, 100)], true, 0.75);
  pen.poly([screen(-69, 7), screen(69, 7), screen(69, 94), screen(-69, 94)], true, 0.4);
  [52, 78, 36, 88, 60, 44, 70].forEach((length, i) => {
    const indent = [0, 10, 20, 20, 10, 10, 0][i];
    pen.line(screen(-60 + indent, 84 - i * 11), screen(-60 + indent + length * 0.8, 84 - i * 11), 0.6);
  });
}

/** Minar-e-Pakistan, in Lahore. */
function minar(pen: Pen) {
  for (const [r, h] of [[74, 0], [74, 6], [58, 6], [58, 14]] as const) {
    pen.poly(Array.from({ length: 16 }, (_, i): P => {
      const reach = i % 2 ? r * 0.8 : r;
      return [Math.cos((i / 16) * 6.28318) * reach, Math.sin((i / 16) * 6.28318) * reach, h];
    }), true, 0.45);
  }
  const profile: [number, number][] = [[34, 14], [24, 26], [18, 42], [15, 64], [12.5, 100], [11, 140], [10, 176], [15, 180], [15, 188], [9, 190], [9, 204], [12, 207], [10, 214], [5, 222], [0.5, 230]];
  const sides = 10;
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * 6.28318;
    pen.poly(profile.map(([r, h]): P => [Math.cos(a) * r, Math.sin(a) * r, h]), false, 0.5);
  }
  for (const [r, h] of profile) pen.circle(0, 0, h, r, 20, 0.35);
  // The petals its tower grows out of.
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.28318;
    const on = (r: number, h: number, turn = 0): P => [Math.cos(a + turn) * r, Math.sin(a + turn) * r, h];
    pen.poly([on(50, 14, -0.3), on(48, 34, -0.16), on(42, 52), on(48, 34, 0.16), on(50, 14, 0.3)], false, 0.55);
  }
  pen.measure('70 m', 84, 0, 0, 230);
}

/** A branch, two merges and their commits, standing like a pane of glass. */
function branches(pen: Pen) {
  const lanes = [0, 34, 68];
  pen.line([lanes[0], 0, 0], [lanes[0], 0, 200], 0.7);
  const fork = (lane: number, from: number, to: number) => {
    const x = lanes[lane];
    // Leaves the trunk, or comes back to it, on an S.
    const bend = (start: number, up: number): P[] =>
      Array.from({ length: 9 }, (_, i): P => {
        const t = i / 8;
        const eased = t * t * (3 - 2 * t);
        return [x * (up > 0 ? eased : 1 - eased), 0, start + 22 * t];
      });
    pen.poly(bend(from, 1), false, 0.6);
    pen.line([x, 0, from + 22], [x, 0, to], 0.6);
    pen.poly(bend(to, -1), false, 0.6);
  };
  fork(1, 20, 92);
  fork(2, 56, 150);
  for (const [lane, h] of [[0, 8], [0, 66], [0, 120], [0, 186], [1, 50], [1, 80], [2, 92], [2, 118], [2, 140]] as const) {
    pen.disc(lanes[lane], 0, h, 5, 14, 0.9);
    pen.disc(lanes[lane], 0, h, 2, 8, 0.9);
  }
  pen.box(34, 0, 0, 110, 30, 3, 0.35);
}

function voxels(pen: Pen) {
  const rows = ['...##', '...##', '.....', '#...#', '#...#', '#####'];
  const size = 17;
  rows.forEach((row, r) =>
    [...row].forEach((cell, c) => {
      if (cell === '#') pen.box((c - 2) * (size + 3), 0, (rows.length - 1 - r) * (size + 3), size, size, size, 0.5);
    })
  );
  pen.measure('6 px', 62, 0, 0, 117);
}

function football(pen: Pen) {
  const points: P[] = [];
  const turn = (x: number, y: number, z: number) => points.push([x, y, z], [y, z, x], [z, x, y]);
  for (const a of [1, -1]) {
    for (const b of [1, -1]) {
      turn(0, a, b * 3 * PHI);
      for (const c of [1, -1]) {
        turn(a, b * (2 + PHI), c * 2 * PHI);
        turn(a * PHI, b * 2, c * (2 * PHI + 1));
      }
    }
  }
  const k = 11;
  points.forEach((p, i) => {
    for (const q of points.slice(i + 1)) {
      if (Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - 2) > 0.01) continue;
      const front = (p[1] + q[1]) / 2 > -1;
      pen.line([p[0] * k, p[1] * k, p[2] * k + 55], [q[0] * k, q[1] * k, q[2] * k + 55], front ? 0.7 : 0.18);
    }
  });
  pen.circle(0, 0, 0, 40, 28, 0.25);
}

function blossom(pen: Pen) {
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

function rack(pen: Pen, x: number, tall: number) {
  const units = Math.round(tall / 17);
  pen.box(x, 0, 0, 56, 60, tall, 0.65);
  for (let i = 0; i < units; i++) {
    const h = 6 + i * 16;
    pen.poly([[x - 23, 30, h], [x + 23, 30, h], [x + 23, 30, h + 11], [x - 23, 30, h + 11]], true, 0.4);
    pen.line([x + 6, 30, h + 5.5], [x + 18, 30, h + 5.5], 0.5);
    pen.disc(x - 17, 30, h + 5.5, 1.6, 6, i % 3 ? 0.5 : 1);
  }
}

function drum(pen: Pen, x: number, y: number) {
  for (let i = 0; i < 4; i++) pen.circle(x, y, i * 24, 30, 32, i === 3 ? 0.75 : 0.45);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * 6.28318;
    pen.line([x + Math.cos(a) * 30, y + Math.sin(a) * 30, 0], [x + Math.cos(a) * 30, y + Math.sin(a) * 30, 72], 0.22);
  }
}

function tower(pen: Pen, years: number, seed: number) {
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

function campus(pen: Pen) {
  for (let i = 0; i < 3; i++) pen.box(0, 0, i * 5, 176 - i * 12, 84 - i * 10, 5, 0.4);
  for (let i = 0; i < 6; i++) {
    const x = -62 + i * 24.8;
    for (const [r, h] of [[6, 15], [4.6, 20], [4, 78], [6, 82]] as const) pen.circle(x, 24, h, r, 10, 0.5);
    for (const a of [0.4, 1.6, 2.7]) {
      pen.line([x + Math.cos(a) * 4.6, 24 + Math.sin(a) * 4.6, 20], [x + Math.cos(a) * 4, 24 + Math.sin(a) * 4, 78], 0.45);
    }
  }
  pen.box(0, 0, 82, 152, 64, 9, 0.65);
  const gable = (y: number): P[] => [[-76, y, 91], [0, y, 122], [76, y, 91]];
  pen.poly(gable(32), true, 0.75);
  pen.poly(gable(-32), true, 0.3);
  pen.line([0, 32, 122], [0, -32, 122], 0.5);
  pen.disc(0, 32, 102, 6, 18, 0.7);
}

function books(pen: Pen) {
  pen.box(0, 0, 0, 104, 72, 16, 0.55);
  pen.box(5, 2, 16, 92, 66, 13, 0.55);
  pen.box(-3, 0, 29, 98, 62, 18, 0.55);
  for (const h of [4, 8, 12, 20, 24, 34, 38, 42]) pen.line([-44, 36 - (h > 16 ? 3 : 0), h], [46, 36 - (h > 16 ? 3 : 0), h], 0.18);
  // The cap on top, with its tassel.
  pen.poly([[0, -40, 66], [52, 0, 66], [0, 40, 66], [-52, 0, 66]], true, 0.85);
  pen.circle(0, 0, 47, 22, 20, 0.45);
  pen.circle(0, 0, 60, 22, 20, 0.45);
  pen.poly([[0, 0, 66], [40, 14, 66], [44, 16, 44]], false, 0.8);
}

function phone(pen: Pen) {
  const lean = (x: number, h: number): P => [x, -h * 0.16, h];
  const slab = (inset: number, alpha: number) => {
    const w = 38 - inset;
    pen.poly([lean(-w + 7, inset), lean(w - 7, inset), lean(w, inset + 7), lean(w, 153 - inset), lean(w - 7, 160 - inset), lean(-w + 7, 160 - inset), lean(-w, 153 - inset), lean(-w, inset + 7)], true, alpha);
  };
  slab(0, 0.8);
  slab(4, 0.4);
  pen.poly([lean(-11, 148), lean(11, 148), lean(11, 142), lean(-11, 142)], true, 0.6);
  for (let i = 0; i < 4; i++) {
    const h = 118 - i * 30;
    pen.poly([lean(-27, h), lean(27, h), lean(27, h - 22), lean(-27, h - 22)], true, 0.4);
    pen.line(lean(-20, h - 8), lean(8 + (i % 2) * 10, h - 8), 0.55);
    pen.line(lean(-20, h - 14), lean(-2, h - 14), 0.35);
  }
}

function browser(pen: Pen) {
  const lean = (x: number, h: number): P => [x, -h * 0.2, h + 8];
  pen.poly([lean(-82, 0), lean(82, 0), lean(82, 112), lean(-82, 112)], true, 0.8);
  pen.line(lean(-82, 98), lean(82, 98), 0.5);
  for (const x of [-74, -66, -58]) pen.poly(Array.from({ length: 8 }, (_, i): P => lean(x + Math.cos(i * 0.785) * 2.4, 105 + Math.sin(i * 0.785) * 2.4)), true, 0.7);
  pen.poly([lean(-70, 86), lean(-6, 86), lean(-6, 44), lean(-70, 44)], true, 0.45);
  pen.line(lean(-70, 44), lean(-6, 86), 0.2);
  for (const [i, length] of [56, 64, 40, 50].entries()) pen.line(lean(8, 82 - i * 11), lean(8 + length, 82 - i * 11), 0.5);
  for (const x of [-70, -18, 34]) pen.poly([lean(x, 34), lean(x + 36, 34), lean(x + 36, 10), lean(x, 10)], true, 0.4);
}

/** A flame, for the ember intro: three tongues of it, one inside the other, in upright panes. */
function flame(pen: Pen) {
  // Up one side, over the tip and down past the smaller lick on the other.
  const CURVES = [
    [0, 0, -34, 0, -56, 22, -54, 54],
    [-54, 54, -52, 88, -14, 104, -8, 164],
    [-8, 164, 20, 142, 30, 116, 26, 90],
    [26, 90, 36, 96, 42, 108, 42, 120],
    [42, 120, 58, 96, 62, 70, 56, 46],
    [56, 46, 50, 16, 30, 0, 0, 0]
  ];
  const outline = CURVES.flatMap(([x0, h0, x1, h1, x2, h2, x3, h3]) =>
    Array.from({ length: 10 }, (_, i) => {
      const t = i / 10;
      const u = 1 - t;
      const mix = (a: number, b: number, c: number, d: number) => u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
      return [mix(x0, x1, x2, x3), mix(h0, h1, h2, h3)];
    })
  );
  for (const [scale, depth, alpha] of [[1, 9, 0.8], [0.64, 6, 0.6], [0.32, 3, 0.85]] as const) {
    const pane = (y: number) => outline.map(([x, h]): P => [x * scale, y, h * scale + 8]);
    const [front, back] = [pane(depth), pane(-depth)];
    pen.poly(front, true, alpha);
    pen.poly(back, true, alpha * 0.4);
    front.forEach((p, i) => i % 5 === 0 && pen.line(p, back[i], alpha * 0.5));
  }
  pen.circle(0, 0, 0, 60, 36, 0.4);
  pen.circle(0, 0, 0, 44, 36, 0.22);
}

/** A bar of pixels, two thirds of the way along. */
function pixels(pen: Pen) {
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

/** The floor: rulers up both edges, long guide lines beyond them, and small cubes adrift. */
function floor(lines: Lines, scan: Scan, edge: number, phoneSize: boolean) {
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

export function buildScenery(lines: Lines, scan: Scan, phoneSize: boolean): Label[] {
  const edge = scan.width / 2 + scan.gutter;
  const size = phoneSize ? 0.62 : 1.12;
  const out = edge + (phoneSize ? 74 : 190);
  floor(lines, scan, edge, phoneSize);

  const pen = new Pen(lines, size);
  const at = (key: string, part: number) => {
    const section = scan.sections.find((s) => s.key === key);
    return section ? section.y + section.h * part : null;
  };
  const put = (key: string, part: number, side: -1 | 1, draw: (pen: Pen) => void, shift = 0) => {
    const y = at(key, part);
    if (y === null) return;
    pen.place(side * (out + shift), y, side, side > 0 ? 0.3 : 0);
    draw(pen);
  };

  put('intro', 0.62, -1, laptop, 20);
  put('intro', 0.5, 1, minar, 10);
  put('github', 0.95, 1, branches);
  put('product', 0.5, -1, voxels);
  put('blocks', 0.3, -1, football);
  put('blocks', 0.34, 1, flame);
  put('blocks', 0.8, -1, blossom);
  put('blocks', 0.84, 1, pixels);
  put('stack', 0.42, -1, (p) => {
    rack(p, -34, 190);
    rack(p, 32, 150);
  });
  put('stack', 0.5, 1, (p) => {
    drum(p, -30, 0);
    drum(p, 44, -26);
  });
  scan.jobs.forEach((job, i) => {
    // One either side in turn, so no two stand in each other's way.
    const side = i % 2 ? -1 : 1;
    pen.place(side * out, job.y, side, 0.15);
    tower(pen, Number(job.years), i + side);
  });
  put('education', 0.62, -1, campus, 24);
  put('education', 0.35, 1, books);
  put('projects', 0.55, -1, phone);
  put('projects', 0.75, 1, browser, 14);
  return pen.labels;
}
