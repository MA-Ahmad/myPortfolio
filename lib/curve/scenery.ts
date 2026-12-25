import type { Lines } from './build';
import type { Scan } from './scan';

/**
 * The line sculptures that stand on the dark floor beside the sheet, each about the section it
 * stands next to. All of one family: a single form built from many hairlines, turning slowly, its
 * far side dimmer than its near one. Measures are page pixels; `h` is height off the floor.
 */

export type Label = { text: string; x: number; y: number; h: number; align: -1 | 0 | 1 };
type P = [x: number, y: number, h: number];

const TAU = Math.PI * 2;
const range = <T>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));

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

  /** A line through `n` points of a curve, `t` running from 0 to 1 along it. */
  curve(n: number, at: (t: number) => P, closed: boolean, alpha: number) {
    this.poly(range(n, (i) => at(i / (closed ? n : n - 1))), closed, alpha);
  }

  label(text: string, x: number, y: number, h: number, align: -1 | 0 | 1 = 0) {
    const [px, py, ph] = this.to([x, y, h]);
    this.labels.push({ text, x: px, y: py, h: ph, align: (align * this.mirror) as -1 | 0 | 1 });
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

/** Intro: one ribbon of strands, tied in a knot. */
function knot(pen: Pen) {
  pen.swaying(0.42, 92);
  const strands = 15;
  for (let s = 0; s < strands; s++) {
    const u = (s / (strands - 1) - 0.5) * 1.5;
    pen.curve(150, (t) => {
      const a = t * TAU;
      const lean = 3 * a + Math.PI / 3;
      const r = 2.1 + Math.cos(3 * a) + u * Math.cos(lean) * 0.5;
      const up = Math.sin(3 * a) + u * Math.sin(lean) * 0.5;
      // Stood on its edge, so the three loops face the viewer.
      return [r * Math.sin(2 * a) * 29, up * 24, 106 + r * Math.cos(2 * a) * 29];
    }, true, s === 0 || s === strands - 1 ? 0.8 : 0.3);
  }
}

/** Intro: a fluted orb, its flutes turning as they climb. */
function orb(pen: Pen) {
  pen.turning(-0.14, 66);
  for (let i = 1; i < 30; i++) {
    const lat = (i / 30) * Math.PI;
    pen.curve(84, (t) => {
      const a = t * TAU;
      const r = 62 * Math.sin(lat) * (1 + 0.1 * Math.sin(lat) * Math.cos(7 * a + lat * 3.2));
      return [Math.cos(a) * r, Math.sin(a) * r, 84 - Math.cos(lat) * 66];
    }, true, 0.42);
  }
}

/** GitHub: the year's own contributions as a range of ridges, one line for every slice of a week. */
function ridges(pen: Pen, days: Scan['days']) {
  const xs = [...new Set(days.map((d) => Math.round(d.x)))].sort((a, b) => a - b);
  const ys = [...new Set(days.map((d) => Math.round(d.y)))].sort((a, b) => a - b);
  const level = ys.map(() => xs.map(() => 0));
  for (const d of days) level[ys.indexOf(Math.round(d.y))][xs.indexOf(Math.round(d.x))] = d.level;
  const smooth = (t: number) => t * t * (3 - 2 * t);
  // Each day borrows from those round it, so the year reads as hills and not as steps.
  const soft = level.map((row, j) =>
    row.map((_, i) => {
      let [sum, weight] = [0, 0];
      for (let y = -2; y <= 2; y++) {
        for (let x = -2; x <= 2; x++) {
          const near = level[j + y]?.[i + x];
          if (near === undefined) continue;
          const w = Math.exp(-(x * x + y * y) / 2.2);
          sum += near * w;
          weight += w;
        }
      }
      return sum / weight;
    })
  );
  const height = (u: number, v: number) => {
    const [x, y] = [u * (xs.length - 1), v * (ys.length - 1)];
    const [i, j] = [Math.min(xs.length - 2, Math.floor(x)), Math.min(ys.length - 2, Math.floor(y))];
    const [fx, fy] = [smooth(x - i), smooth(y - j)];
    const row = (k: number) => soft[k][i] * (1 - fx) + soft[k][i + 1] * fx;
    return (row(j) * (1 - fy) + row(j + 1) * fy) * 23 * Math.sin(Math.PI * Math.min(1, Math.max(0, u))) ** 0.5;
  };
  if (xs.length < 3 || ys.length < 3) return;
  const lines = 19;
  for (let i = 0; i < lines; i++) {
    const v = i / (lines - 1);
    pen.curve(150, (t) => [(t - 0.5) * 210, (v - 0.5) * 120, 8 + height(t, v)], false, 0.16 + 0.55 * v * v);
  }
}

/** Product: Nuqty's own mark, cut into slices. */
function mark(pen: Pen) {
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

/** Football stickers: a round sticker of fine lines, peeling off from one corner. */
function peel(pen: Pen) {
  pen.turning(0, 70);
  const R = 66;
  const curl = 17;
  const fold = 6;
  const [c, s] = [Math.cos(0.85), Math.sin(0.85)];
  // `along` runs towards the corner that lifts, `across` along the fold.
  const on = (along: number, across: number): P => {
    const past = along - fold;
    const turn = Math.min(Math.PI * 1.12, Math.max(0, past) / curl);
    const rest = Math.max(0, past - curl * Math.PI * 1.12);
    const flat = past <= 0 ? along : fold + Math.sin(turn) * curl + Math.cos(turn) * rest;
    const out = past <= 0 ? 0 : (1 - Math.cos(turn)) * curl + Math.sin(turn) * rest;
    return [flat * c - across * s, out, 78 + flat * s + across * c];
  };
  const lines = 34;
  for (let i = 1; i < lines; i++) {
    const across = (i / lines - 0.5) * 2 * R;
    const reach = Math.sqrt(R * R - across * across);
    pen.curve(48, (t) => on((t * 2 - 1) * reach, across), false, 0.4);
  }
  pen.curve(110, (t) => on(Math.cos(t * TAU) * R, Math.sin(t * TAU) * R), true, 0.95);
  // The mark it leaves where it was.
  pen.curve(70, (t) => {
    const a = (t - 0.5) * 2.95;
    const [along, across] = [Math.cos(a) * R, Math.sin(a) * R];
    return [along * c - across * s, 0, 78 + along * s + across * c];
  }, false, 0.3);
}

/** Ember intro: strands of fire winding up to a point. */
function ember(pen: Pen) {
  pen.turning(0.55, 52);
  for (const [n, scale, twist, alpha] of [[30, 1, 1.5, 0.42], [14, 0.5, -1.9, 0.6]] as const) {
    for (let i = 0; i < n; i++) {
      pen.curve(54, (t) => {
        const r = 58 * scale * Math.sin(Math.PI * Math.pow(t, 0.62)) * (1 - 0.35 * t);
        const a = (i / n) * TAU + twist * t * Math.PI;
        return [Math.cos(a) * r, Math.sin(a) * r, 6 + t * 176 * (scale * 0.5 + 0.5)];
      }, false, alpha);
    }
  }
}

/** Blossom picker: a flower made only of circles. */
function bloom(pen: Pen) {
  pen.swaying(0.4, 74);
  const petals = 40;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * TAU;
    pen.curve(56, (t) => {
      const b = t * TAU;
      const r = 37 + Math.cos(b) * 33;
      const off = a + Math.sin(b) * 0.55;
      return [Math.cos(off) * r, Math.sin(b * 2) * 9 + Math.cos(b) * 12, 82 + Math.sin(off) * r];
    }, true, 0.34);
  }
}

/** Pixel progress: a dial of fine ticks, lit as far as it has got. */
function dial(pen: Pen) {
  const ticks = 96;
  for (let i = 0; i < ticks; i++) {
    const a = Math.PI / 2 - (i / ticks) * TAU;
    const lit = i / ticks < 0.64;
    const [from, to] = lit ? [47, 70 + 5 * Math.sin(i * 0.33)] : [58, 66];
    for (const y of lit ? [-7, 0, 7] : [0]) {
      pen.line([Math.cos(a) * from, y, 84 + Math.sin(a) * from], [Math.cos(a) * to, y, 84 + Math.sin(a) * to], lit ? 0.35 + 0.1 * (y + 1) : 0.3);
    }
  }
  pen.curve(80, (t) => {
    const a = Math.PI / 2 - t * 0.64 * TAU;
    return [Math.cos(a) * 40, 7, 84 + Math.sin(a) * 40];
  }, false, 0.9);
  pen.label('64%', 0, 7, 84);
}

/** Stack: one floating layer for each row of it, each a little further round than the last. */
function layers(pen: Pen) {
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

/** Stack: one long thread wound round and round into a ring. */
function coil(pen: Pen) {
  pen.turning(-0.16, 78);
  const threads = 44;
  for (let i = 0; i < threads; i++) {
    const from = (i / threads) * TAU;
    pen.curve(60, (t) => {
      const b = t * TAU;
      const a = from + t * 1.7;
      // Flared a little on top, so it opens towards the viewer.
      const r = 50 + Math.cos(b) * (27 + 5 * Math.sin(b));
      return [Math.cos(a) * r, Math.sin(a) * r, 62 + Math.sin(b) * 40];
    }, false, 0.42);
  }
}

/** Experience: a twisting spire for each job, as tall as the years spent there. */
function spire(pen: Pen, years: number, index: number) {
  const tall = 40 + years * 36;
  const sides = [4, 3, 5][index % 3];
  const floors = Math.round(tall / 5);
  const outline = rounded(polygon(sides, 45), 22, 6);
  pen.turning(index % 2 ? -0.1 : 0.1, 46);
  const at = (k: number, up: number): P => {
    const [x, y] = outline[k % outline.length];
    const turn = up * tall * 0.0085;
    const size = 1 - 0.42 * up * up;
    return [(x * Math.cos(turn) - y * Math.sin(turn)) * size, (x * Math.sin(turn) + y * Math.cos(turn)) * size, 4 + up * tall];
  };
  for (let i = 0; i <= floors; i++) {
    const up = i / floors;
    pen.poly(outline.map((_, k) => at(k, up)), true, i === floors ? 0.95 : 0.24 + 0.3 * up);
  }
  for (let side = 0; side < sides; side++) pen.curve(30, (t) => at(side * 7 + 3, t), false, 0.6);
  pen.measure(`${years} ${years === 1 ? 'year' : 'years'}`, 58, 0, 4, 4 + tall);
}

/** Education: pointed arches, one within another, going back into the dark. */
function arches(pen: Pen) {
  const count = 15;
  for (let i = 0; i < count; i++) {
    const back = i / (count - 1);
    const wide = 70 - back * 48;
    const tall = 84 - back * 34;
    const half = (side: number) => range(22, (k): P => {
      const t = k / 21;
      // Straight up, then over to the point.
      const over = Math.max(0, (t - 0.42) / 0.58);
      return [side * wide * Math.cos((over * Math.PI) / 2) ** 0.8, 56 - back * 112, tall * (t < 0.42 ? t / 0.42 : 1) + over ** 1.15 * wide * 0.95];
    });
    pen.poly([...half(-1), ...half(1).reverse()], false, 0.85 - back * 0.62);
  }
}

/** Education: a head of seeds about to fly, laid out the way a sunflower does it. */
function seeds(pen: Pen) {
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
  pen.curve(30, (t) => [Math.sin(t * 2.4) * 5 * t, 0, 84 * (1 - t)], false, 0.6);
}

/** Projects: panes of glass, one behind another, swinging open. */
function panes(pen: Pen) {
  const outline = rounded([[-58, 0], [58, 0], [58, 84], [-58, 84]], 13, 6);
  const count = 9;
  for (let i = 0; i < count; i++) {
    const front = i / (count - 1);
    const turn = -0.75 + front * 1.05;
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    const at = ([x, h]: [number, number]): P => [(x + 58) * c - 62 + front * 16, (x + 58) * s + front * 34, h + 10 + (1 - front) * 40];
    pen.poly(outline.map(at), true, 0.16 + 0.74 * front ** 2);
  }
}

/** Projects: bands turning inside one another. */
function gyre(pen: Pen) {
  for (const [r, tilt, speed, alpha] of [[74, 0.35, 0.18, 0.5], [54, 1.15, -0.3, 0.5], [34, 0.75, 0.5, 0.6]] as const) {
    pen.turning(speed, r);
    for (let i = 0; i < 9; i++) {
      const off = (i / 8 - 0.5) * r * 0.36;
      const size = Math.sqrt(r * r - off * off);
      pen.curve(76, (t) => {
        const a = t * TAU;
        const [x, y, z] = [Math.cos(a) * size, Math.sin(a) * size, off];
        return [x, y * Math.cos(tilt) - z * Math.sin(tilt), 88 + y * Math.sin(tilt) + z * Math.cos(tilt)];
      }, true, i === 0 || i === 8 ? 0.85 : alpha * 0.6);
    }
  }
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
  lines.spin = [0, 0, 0, 0];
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

  put('intro', 0.62, -1, orb, 20);
  put('intro', 0.5, 1, knot, 10);
  put('github', 0.95, 1, (p) => ridges(p, scan.days));
  put('product', 0.5, -1, mark);
  put('blocks', 0.3, -1, peel);
  put('blocks', 0.34, 1, ember);
  put('blocks', 0.8, -1, bloom);
  put('blocks', 0.84, 1, dial);
  put('stack', 0.42, -1, layers);
  put('stack', 0.5, 1, coil);
  scan.jobs.forEach((job, i) => {
    // One either side in turn, so no two stand in each other's way.
    const side = i % 2 ? -1 : 1;
    pen.place(side * out, job.y, side, 0.15);
    spire(pen, Number(job.years), i);
  });
  put('education', 0.62, -1, arches, 10);
  put('education', 0.95, 1, seeds);
  put('projects', 0.55, -1, panes);
  put('projects', 1.15, 1, gyre, 14);
  return pen.labels;
}
