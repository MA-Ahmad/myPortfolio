import * as THREE from 'three';
import type { Activity } from 'lib/github-contributions';
import { MONTHS, weekdayOf } from 'lib/dates';
import { COLORS, extrude, label, lettering, mesh, solid, stroke } from '../kit';
import { blankYear } from '../stops/contributions';
import { type Layout, StopSet } from '../stops/set';
import { type Bar, bars, disc, ink, line, words } from './parts';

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

  /** What each whole week came to, oldest first. */
  protected weeks() {
    const { days } = this;
    return Array.from({ length: Math.floor(days.length / 7) }, (_, i) => days.slice(days.length % 7 + i * 7, (days.length % 7) + i * 7 + 7).reduce((sum, d) => sum + d.count, 0));
  }
  /** Where along the weeks each month begins, but for a month cut short at the start. */
  protected starts() {
    const { days } = this;
    return days.flatMap((d, i) => (i > 0 && d.date.endsWith('-01') ? [{ name: MONTHS[Number(d.date.slice(5, 7)) - 1], at: (i - (days.length % 7)) / 7 }] : []));
  }

  /** The number of the year over a line that says what it is, `x` at its left end, or its middle. */
  protected sign(order: number, x: number, z: number, size: number, middle = false) {
    const piece = this.piece(order, x, z);
    const { word, width } = words(this.total, size);
    const under = line(this.line, size * 0.33, { align: middle ? 'center' : 'left' });
    word.position.set(middle ? 0 : width / 2, size * 0.62, 0);
    under.position.set(0, size * 0.26, 0);
    piece.add(word, under);
    this.thing('contributions', word, [word]);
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
    this.piece(3, 0, far + (portrait ? 0.5 : 0)).add(line(this.line, portrait ? 0.86 : 0.62, { lying: true }));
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

/** One ray for every week, going round like a clock from the top, with the total in the middle. */
export class Sunburst extends Year {
  pitch: number;

  constructor(known: Activity[], { portrait }: Layout) {
    super(known);
    this.pitch = portrait ? 0.1 : 0.09;
    const weeks = this.weeks();
    const most = Math.max(1, ...weeks);
    const near = 3.7;
    const far = near + 2.6;
    const middle = far + 0.7;
    const angle = (week: number) => Math.PI / 2 - (week / weeks.length) * Math.PI * 2;
    const list = weeks.map((sum, i): Bar => {
      const along = new THREE.Vector3(Math.cos(angle(i + 0.5)), Math.sin(angle(i + 0.5)), 0);
      const share = sum / most;
      return { x: along.x * near, y: middle + along.y * near, z: 0, along, h: 0.22 + (far - near - 0.22) * share, level: sum ? Math.min(4, 1 + Math.floor(share * 3.6)) : 0 };
    });
    const sun = this.piece(0, 0, 0, middle + far + 1);
    sun.add(bars(list, 0.7, 0.26));
    for (const { name, at } of this.starts()) {
      const text = label(name, { size: portrait ? 0.46 : 0.38, color: COLORS.soft });
      const a = angle(at + 2);
      text.position.set(Math.cos(a) * (near - 0.55), middle + Math.sin(a) * (near - 0.55), 0);
      sun.add(text);
    }
    const { word } = words(this.total, 1.45);
    word.position.y = middle - 0.45;
    const under = line(this.line, 0.34);
    under.position.y = middle - 1.1;
    sun.add(word, under);
    this.thing('contributions', word, [word]);
    this.frame(-far, middle - far, -0.3, far, middle + far, 0.3);
  }
}

/** The whole year as one ribbon, rising and falling with every week. */
export class Ribbon extends Year {
  pitch: number;

  constructor(known: Activity[], { portrait }: Layout) {
    super(known);
    this.pitch = portrait ? 0.3 : 0.26;
    const weeks = this.weeks();
    const most = Math.max(1, ...weeks);
    const wide = portrait ? 10.5 : 20;
    const high = portrait ? 5 : 5.4;
    const x = (week: number) => (week / (weeks.length - 1) - 0.5) * wide;
    // Each week leans on its neighbours, so the ribbon flows instead of jumping.
    const soft = weeks.map((v, i) => ((weeks[i - 2] ?? v) + (weeks[i - 1] ?? v) * 2 + v * 3 + (weeks[i + 1] ?? v) * 2 + (weeks[i + 2] ?? v)) / 9);
    const top = Math.max(...soft, most * 0.2);
    const curve = new THREE.SplineCurve(soft.map((v, i) => new THREE.Vector2(x(i), 1.3 + (v / top) * high)));
    const points = curve.getPoints(weeks.length * 6).map((p) => [p.x, p.y] as [number, number]);
    const deep = portrait ? 2.6 : 3.2;
    const ribbon = mesh(extrude(stroke(points, 0.16), deep, 0.03), ink());
    ribbon.position.z = -deep / 2;
    ribbon.receiveShadow = false;
    const piece = this.piece(0);
    piece.add(ribbon);
    this.starts().forEach(({ name, at }, i) => {
      if (portrait && i % 2) return;
      const text = line(name, portrait ? 0.5 : 0.46);
      text.position.set(x(at + 2), 0.35, deep / 2);
      piece.add(text);
    });
    this.sign(1, portrait ? 0 : -wide / 2, portrait ? 12.5 : 10.5, portrait ? 1.9 : 1.5, portrait);
  }
}
