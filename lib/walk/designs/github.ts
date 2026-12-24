import * as THREE from 'three';
import type { Activity } from 'lib/github-contributions';
import { MONTHS, weekdayOf } from 'lib/dates';
import { COLORS, block, extrude, label, lettering, mesh, solid } from '../kit';
import { blankYear } from '../stops/contributions';
import { type Layout, StopSet } from '../stops/set';
import { type Bar, bars, disc, ink } from './parts';

type Month = { name: string; days: Activity[]; total: number };

/** The last twelve months, oldest first. A few days of a thirteenth, at the start, are left out. */
function monthsOf(days: Activity[]): Month[] {
  const all = new Map<string, Month>();
  for (const d of days) {
    const key = d.date.slice(0, 7);
    const month = all.get(key) ?? { name: MONTHS[Number(key.slice(5)) - 1], days: [], total: 0 };
    month.days.push(d);
    month.total += d.count;
    all.set(key, month);
  }
  return Array.from(all.values()).slice(-12);
}

abstract class Year extends StopSet {
  protected corners: THREE.Vector3[] = [];
  protected days: Activity[];
  protected total: string;
  protected line: string;

  constructor(known: Activity[]) {
    super();
    this.days = known.length ? known : blankYear();
    this.total = known.length ? String(this.days.reduce((sum, d) => sum + d.count, 0)) : 'GitHub';
    this.line = known.length ? 'GitHub contributions in a year' : 'Not loading right now';
  }
  protected extraPoints() {
    return this.corners;
  }
  protected frame(x: number, y: number, z: number, x2: number, y2: number, z2: number) {
    for (let i = 0; i < 8; i++) this.corners.push(new THREE.Vector3(i & 1 ? x : x2, i & 2 ? y : y2, i & 4 ? z : z2));
  }

  /** The number of the year on a plate, `x` at its left end, or its middle. */
  protected sign(order: number, x: number, z: number, size: number, middle = false) {
    const piece = this.piece(order, x, z);
    const { geometry, width } = lettering(this.total, size, size * 0.34);
    const line = label(this.line, { size: size * 0.33, color: COLORS.soft, align: middle ? 'center' : 'left' });
    const wide = Math.max(width, size * 5) + size * 0.7;
    const plate = mesh(block(wide, size * 0.58, size * 0.85), solid());
    const word = mesh(geometry, ink());
    plate.position.x = middle ? 0 : wide / 2;
    word.position.set(middle ? -width / 2 : size * 0.35, size * 0.58, -size * 0.17);
    line.position.set(middle ? 0 : size * 0.35, size * 0.29, size * 0.43);
    piece.add(plate, word, line);
    this.thing('contributions', word, [word, plate]);
    return wide;
  }
}

/** Twelve towers, one a month: a floor for every week, as high as that week was busy. */
export class MonthTowers extends Year {
  pitch: number;

  constructor(known: Activity[], { portrait }: Layout) {
    super(known);
    this.pitch = portrait ? 0.32 : 0.3;
    const months = monthsOf(this.days);
    const most = Math.max(1, ...months.map((m) => m.total));
    const perRow = portrait ? 4 : 12;
    const step = portrait ? 3 : 1.95;
    const size = portrait ? 2.1 : 1.42;
    const high = portrait ? 4.2 : 7.4;
    const back = portrait ? 3.2 : 0;
    const shades = ['#1e1e23', '#2c2c32', '#45454d', '#70707a', '#a5a5ae'];
    const best = months.reduce((a, b) => (b.total > a.total ? b : a), months[0]);
    months.forEach((month, i) => {
      const row = Math.floor(i / perRow);
      const rows = Math.ceil(months.length / perRow);
      const piece = this.piece(i / 3, ((i % perRow) - (perRow - 1) / 2) * step, (row - (rows - 1) / 2) * back);
      // On a tall screen each season stands a level above the next.
      const base = portrait ? 0.75 + (rows - 1 - row) * 6.4 : 0.62;
      const foot = mesh(block(step - 0.12, base, size + 0.75), solid());
      const name = label(month.name, { size: portrait ? 0.56 : 0.44, color: month === best ? COLORS.ink : COLORS.soft });
      name.position.set(0, base - (portrait ? 0.375 : 0.31), (size + 0.75) / 2 + 0.01);
      piece.add(foot, name);
      let y = base;
      for (let w = 0; w < month.days.length; w += 7) {
        const week = month.days.slice(w, w + 7);
        const sum = week.reduce((a, d) => a + d.count, 0);
        const h = Math.max(0.12, (sum / most) * high);
        const level = Math.min(4, Math.floor((sum / week.length / (most / 30)) * 3.4));
        const floor = mesh(
          block(size, h - 0.06, size, Math.min(0.05, h * 0.2)),
          month === best ? solid({ color: '#e4e4e8', edge: '#ffffff', metal: 0, rough: 0.45 }) : solid({ color: shades[level], metal: 0.3, rough: 0.42 })
        );
        floor.position.y = y;
        // Floors sit a little off each other, as if stacked by hand.
        floor.rotation.y = ((w / 7) % 2 ? 1 : -1) * 0.035;
        piece.add(floor);
        y += h;
      }
      const count = label(String(month.total), { size: portrait ? 0.62 : 0.5, color: month === best ? COLORS.ink : COLORS.soft });
      count.position.set(0, y + (portrait ? 0.55 : 0.42), 0);
      piece.add(count);
    });
    const long = perRow * step;
    this.sign(4, portrait ? 0 : -long / 2, portrait ? 12.6 : 6.6, portrait ? 1.9 : 1.35, portrait);
  }
}

/** The year as a stadium: weeks go round, the days of a week rise outward, the total stands in the middle. */
export class Ring extends Year {
  pitch: number;

  constructor(known: Activity[], { portrait }: Layout) {
    super(known);
    this.pitch = portrait ? 0.95 : 0.62;
    const { days } = this;
    const first = weekdayOf(days[0].date);
    const weeks = Math.ceil((first + days.length) / 7);
    const most = Math.max(1, ...days.map((d) => d.count));
    // Open towards the camera, so the middle can be seen and walked into.
    const open = 1.05;
    const near = 5.4;
    const step = 0.72;
    const angle = (week: number) => -Math.PI / 2 - open / 2 - ((week + 0.5) / weeks) * (Math.PI * 2 - open);
    const list = days.map((d, i): Bar => {
      const a = angle(Math.floor((first + i) / 7));
      const r = near + ((first + i) % 7) * step;
      return { x: Math.cos(a) * r, z: -Math.sin(a) * r, turn: a + Math.PI / 2, h: d.count ? 0.25 + 3.9 * Math.sqrt(d.count / most) : 0.12, level: d.level };
    });
    this.piece(1, 0, 0, 4.4).add(bars(list, 0.5, step * 0.8));
    const far = near + 6 * step + 0.4;
    for (const b of list) this.corners.push(new THREE.Vector3(b.x, b.h, b.z));

    // The ground it stands on, and month names along the inside.
    const track = new THREE.Shape().absarc(0, 0, far + 0.25, -Math.PI / 2 + open / 2 - 0.03, Math.PI * 1.5 - open / 2 + 0.03, false);
    const inner: THREE.Vector2[] = [];
    for (let i = 0; i <= 96; i++) {
      const a = Math.PI * 1.5 - open / 2 + 0.03 - (i / 96) * (Math.PI * 2 - open + 0.06);
      inner.push(new THREE.Vector2(Math.cos(a) * (near - 1.95), Math.sin(a) * (near - 1.95)));
    }
    for (const p of inner) track.lineTo(p.x, p.y);
    const floor = mesh(extrude(track, 0.16, 0.03, 96), solid({ color: '#141417' }));
    floor.rotation.x = -Math.PI / 2;
    const ground = this.piece(0);
    ground.add(floor);
    let last = '';
    for (let week = 0; week < weeks - 2; week++) {
      const day = days[Math.max(0, week * 7 - first)];
      const next = days[Math.min(days.length - 1, (week + 2) * 7 - first)];
      const month = MONTHS[Number(day.date.slice(5, 7)) - 1];
      if (month === last || (!last && next.date.slice(5, 7) !== day.date.slice(5, 7))) continue;
      last = month;
      const a = angle(week + 0.6);
      const name = label(month, { size: 0.44, color: COLORS.soft });
      name.position.set(Math.cos(a) * (near - 1.3), 0.17, -Math.sin(a) * (near - 1.3));
      name.rotation.x = -Math.PI / 2;
      ground.add(name);
    }

    const middle = this.piece(2);
    const drum = mesh(disc(2.75, 0.9, 0.08), solid());
    drum.rotation.x = -Math.PI / 2;
    const { geometry, width } = lettering(this.total, 1.5, 0.55);
    const word = mesh(geometry, ink());
    word.position.set(-width / 2, 0.9, -0.27);
    middle.add(drum, word);
    this.thing('contributions', word, [word, drum]);
    const plate = this.piece(3, 0, far - 0.6);
    const sill = mesh(block(portrait ? 13 : 9, 0.85, portrait ? 1.7 : 1), solid());
    const line = label(this.line, { size: portrait ? 0.86 : 0.52, color: COLORS.soft });
    line.position.set(0, 0.425, 0.51);
    if (portrait) {
      line.position.set(0, 0.855, 0);
      line.rotation.x = -Math.PI / 2;
    }
    plate.add(sill, line);
  }
}

/** The calendar as GitHub draws it, stood up as a wall whose days push out as far as they were busy. */
export class Wall extends Year {
  pitch: number;

  constructor(known: Activity[], { portrait }: Layout) {
    super(known);
    this.pitch = portrait ? 0.14 : 0.16;
    const { days } = this;
    const first = weekdayOf(days[0].date);
    const weeks = Math.ceil((first + days.length) / 7);
    const tiers = portrait ? 4 : 2;
    const perRow = Math.ceil(weeks / tiers);
    const step = 0.72;
    const head = 1.05;
    const tier = 7 * step + head;
    const base = 0.7;
    const most = Math.max(1, ...days.map((d) => d.count));
    // It bends round whoever stands in front of it.
    const round = portrait ? 26 : 22;
    const at = (column: number, out: number) => {
      const a = ((column - (perRow - 1) / 2) * step) / round;
      return { x: Math.sin(a) * (round - out), z: round - Math.cos(a) * (round - out), turn: -a };
    };
    const list = days.map((d, i): Bar => {
      const week = Math.floor((first + i) / 7);
      const row = Math.floor(week / perRow);
      const y = base + (tiers - 1 - row) * tier + (6 - ((first + i) % 7) + 0.5) * step + 0.2;
      return { ...at(week % perRow, 0), y, h: d.count ? 0.25 + 1.9 * Math.sqrt(d.count / most) : 0.14, level: d.level, out: true };
    });
    const wall = this.piece(0, 0, 0, tier * tiers + base + 1);
    wall.add(bars(list, step * 0.84, step * 0.84));
    const outline: THREE.Vector2[] = [];
    const edge = perRow / 2 + 0.35;
    for (let i = 0; i <= 48; i++) {
      const p = at((perRow - 1) / 2 - edge + (i / 48) * edge * 2, 0.02);
      outline.push(new THREE.Vector2(p.x, -p.z));
    }
    for (let i = 48; i >= 0; i--) {
      const p = at((perRow - 1) / 2 - edge + (i / 48) * edge * 2, -0.7);
      outline.push(new THREE.Vector2(p.x, -p.z));
    }
    const tall = base + tiers * tier + 0.15;
    const slab = mesh(extrude(new THREE.Shape(outline.reverse()), tall, 0.05), solid({ color: '#111114', rough: 0.6 }));
    slab.rotation.x = -Math.PI / 2;
    wall.add(slab);
    for (let row = 0; row < tiers; row++) {
      let last = '';
      for (let column = 0; column < perRow; column++) {
        const week = row * perRow + column;
        const day = days[Math.max(0, week * 7 - first)];
        if (!day) break;
        const month = MONTHS[Number(day.date.slice(5, 7)) - 1];
        const next = days[Math.min(days.length - 1, (week + 2) * 7 - first)];
        if (month === last || perRow - column < 2 || (!last && next.date.slice(5, 7) !== day.date.slice(5, 7))) continue;
        last = month;
        const p = at(column + 0.45, 0.05);
        const name = label(month, { size: 0.46, color: COLORS.soft });
        name.position.set(p.x, base + (tiers - 1 - row) * tier + 7 * step + 0.62, p.z);
        name.rotation.y = p.turn;
        wall.add(name);
      }
    }
    this.sign(1, portrait ? 0 : -(perRow * step) / 2, portrait ? 6.6 : 8.4, portrait ? 1.65 : 1.45, portrait);
  }
}

/** Twelve ridges, one a month, cut from solid black: the bright line on top is how each month went. */
export class Ridges extends Year {
  pitch: number;

  constructor(known: Activity[], { portrait }: Layout) {
    super(known);
    this.pitch = portrait ? 0.62 : 0.52;
    const months = monthsOf(this.days);
    const wide = portrait ? 9 : 17;
    const step = portrait ? 1.75 : 1.35;
    const most = Math.max(1, ...this.days.map((d) => d.count));
    const high = portrait ? 3 : 4;
    const black = solid({ color: '#131316', edge: '#e4e4e8', metal: 0.3, rough: 0.5 });
    const bright = solid({ color: '#dcdce0', edge: '#ffffff', metal: 0, rough: 0.45 });
    const best = months.reduce((a, b) => (b.total > a.total ? b : a), months[0]);
    months.forEach((month, i) => {
      const z = (i - (months.length - 1) / 2) * step;
      const piece = this.piece(i / 3, 0, z);
      const heights = month.days.map((d) => 0.25 + high * Math.sqrt(d.count / most));
      // A little smoothing keeps each busy day a peak of its own without needles.
      const soft = heights.map((h, k) => h * 0.6 + ((heights[k - 1] ?? h) + (heights[k + 1] ?? h)) * 0.2);
      const line = new THREE.SplineCurve([
        new THREE.Vector2(-wide / 2, 0.16),
        new THREE.Vector2(-wide / 2 + 0.7, 0.2),
        ...soft.map((h, k) => new THREE.Vector2(((k + 0.5) / soft.length - 0.5) * (wide - 2.6), h)),
        new THREE.Vector2(wide / 2 - 0.7, 0.2),
        new THREE.Vector2(wide / 2, 0.16)
      ]).getPoints(soft.length * 5);
      const shape = new THREE.Shape([new THREE.Vector2(-wide / 2, 0), new THREE.Vector2(wide / 2, 0), ...line.reverse()]);
      const ridge = mesh(extrude(shape, 0.42, 0.045), month === best ? bright : black);
      ridge.position.z = -0.21;
      piece.add(ridge);
      const name = label(month.name, { size: portrait ? 0.6 : 0.5, color: COLORS.soft, align: 'right' });
      name.position.set(-wide / 2 - 0.35, 0.02, 0);
      name.rotation.x = -Math.PI / 2;
      const sum = label(String(month.total), { size: portrait ? 0.6 : 0.5, color: COLORS.soft, align: 'left' });
      sum.position.set(wide / 2 + 0.35, 0.02, 0);
      sum.rotation.x = -Math.PI / 2;
      piece.add(name, sum);
    });
    this.sign(4, portrait ? 0 : -wide / 2, ((months.length - 1) / 2) * step + (portrait ? 3.6 : 4.2), portrait ? 1.6 : 1.3, portrait);
  }
}
