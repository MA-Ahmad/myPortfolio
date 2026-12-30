import { BufferAttribute, BufferGeometry, InstancedBufferAttribute, InstancedBufferGeometry, Vector2, Vector3, Vector4 } from 'three';
import { MONTHS, weekdayOf } from 'lib/dates';
import type { Activity } from 'lib/github-contributions';
import { COMMON, FALLOFF } from './shaders';
import { dayHeight } from './build';
import type { Path, View } from './path';
import type { Scan } from './scan';

/**
 * The contribution calendar stood up. It moves as one board: it lies on the sheet with the days where
 * the page has them, turns up about its front edge and grows as it goes, and the days ride on it. Its
 * rows (half a year each) start side by side, as printed, and part on the way up. Nothing on it moves
 * by itself: every place is a sum of the three moves in `uMove` (turning up, growing tall, growing
 * wide). On the standing wall things are measured in cells: u across from its middle, v up from the
 * sheet, out towards the visitor. `on` here and `boardAt` in the shader are the same sum.
 */

const RISE_MS = 1700;
const FALL_MS = 1250;
/** Leans back by this much, and turns this far from its middle to its side, in radians. */
const TILT = 0.1;
const BOW = 0.2;
/** Standing, it is held this far clear of the sheet, and is this thick, in cells. */
const LIFT = 1.1;
const THICK = 0.6;
/** The strip along its foot that carries the year's total. */
const FOOT = 2.7;
/** A row of weeks with the names of its months above. */
const ROW = 8.95;
/** How high over the row's foot the names stand: clear of the tallest day of its top line. */
const NAME = 7.72;
/** How far down the screen its foot comes to rest, where the page can scroll that far. */
const REST = 0.76;
/** A day is this much of its cell. */
const DAY = 0.8;
/** Its edges are cut off by this much of it. */
const BEVEL = 0.09;
/** How bright a day is on the wall, by its level, and how far it reaches out. */
const LIT = [0.085, 0.2, 0.34, 0.55, 0.86];
const OUT = [0.22, 0.8, 1.35, 1.95, 2.6];

/** How round its corners are, in cells; as the shaders write it. */
const ROUND = '0.75';

/** How far the board lies above the sheet, and how far it reaches past the days, in the page's pixels. */
const CLEAR = 0.8;
const EDGE = 8;

/** Sets off and lands without a jolt. */
const glide = (t: number) => {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export class Wall {
  /** From lying on the sheet (0) to standing (1), at an even pace; `glide` eases it. */
  up = 0;
  standing = false;
  total = 0;
  months: { text: string; u: number; v: number; x: number }[] = [];
  days: { date: string; count: number; u: number; v: number; out: number }[] = [];
  width = 1;
  height = 1;
  /** Where its foot stands on the page. */
  foot = 0;
  /** Where its button goes while it lies on the page: the right end and the middle of it. */
  handle = { x: 0, y: 0 };
  /** The day pointed at, and how far it has answered. */
  hot = -1;

  readonly uniforms = {
    uFoot: { value: new Vector3() },
    uCell: { value: 1 },
    uBow: { value: 1 },
    uTilt: { value: TILT },
    uLift: { value: 0 },
    uHot: { value: new Vector2(-1, 0) },
    /** Turning up, growing tall and growing wide, each 0 to 1. */
    uMove: { value: new Vector3() },
    /** Half its width, its height, the middle of its lowest days and a cell: lying, and standing. */
    uFrom: { value: new Vector4(1, 1, 0, 1) },
    uTo: { value: new Vector4(1, 1, 0, 1) },
    /** How the sheet leans where the board is hinged. */
    uLean: { value: 0 },
    /** The point of the page it is hinged at. */
    uHinge: { value: 0 }
  };

  private resting = 0;
  private arrived = false;
  private since = 0;
  private spot = new Vector3();

  /** Lays the year out for this screen. False if the page shows no calendar. */
  set(year: Activity[], scan: Scan, phoneSize: boolean) {
    if (!scan.days.length || !year.length) return false;
    const rows = phoneSize ? 3 : 2;
    const before = weekdayOf(year[0].date);
    const columns = Math.ceil(Math.ceil((before + year.length) / 7) / rows);
    this.width = columns + 1.5;
    this.height = FOOT + rows * ROW + 0.35;
    this.total = year.reduce((sum, day) => sum + day.count, 0);
    // At the front edge of its section, so the print it left is all behind it.
    const section = scan.sections.find(({ key }) => key === 'github');
    this.foot = section ? section.y + section.h - 2 : Math.max(...scan.days.map((day) => day.y + day.h)) + 5;
    this.handle = handleOf(scan);
    const grid = gridOf(year, scan);
    const left = Math.min(...scan.days.map((day) => day.x)) - scan.width / 2;
    const right = Math.max(...scan.days.map((day) => day.x + day.w)) - scan.width / 2;
    const top = Math.min(...scan.days.map((day) => day.y));
    this.uniforms.uFrom.value.set(Math.max(right, -left) + EDGE, this.foot - top + 24, this.foot - grid.y(6), grid.pitch);
    this.uniforms.uHinge.value = this.foot;
    this.months = [];
    let owed = -1;
    this.days = year.map(({ date, count, level }, i) => {
      const week = Math.floor((before + i) / 7);
      const [row, column] = [Math.floor(week / columns), week % columns];
      const u = column - (columns - 1) / 2;
      const v = FOOT + (rows - 1 - row) * ROW;
      const last = this.months.at(-1);
      // Named over its first week, unless that would run off the end of the row.
      if (date.endsWith('-01') && column < columns - 1 && !(last?.v === v + NAME && u - last.u < 2)) {
        this.months.push({ text: MONTHS[Number(date.slice(5, 7)) - 1], u: u - DAY / 2, v: v + NAME, x: grid.x(week) - grid.w / 2 });
      }
      // The next row's first week names it then.
      if (date.endsWith('-01') && column === columns - 1) owed = week;
      else if (owed >= 0 && column === 0) {
        this.months.push({ text: MONTHS[Number(date.slice(5, 7)) - 1], u: u - DAY / 2, v: v + NAME, x: grid.x(owed) - grid.w / 2 });
        owed = -1;
      }
      return { date, count, u, v: v + 6.5 - ((before + i) % 7), out: OUT[level] ?? OUT[0] };
    });
    return true;
  }

  /** The days as boxes that know both their places. */
  dayGeometry(year: Activity[], scan: Scan) {
    const on = new Map(scan.days.map((day) => [day.date, day]));
    const shades = new Map(scan.days.map((day) => [day.level, day.shade]));
    const grid = gridOf(year, scan);
    const before = weekdayOf(year[0].date);
    const box = boxGeometry();
    const geometry = new InstancedBufferGeometry();
    geometry.setAttribute('position', box.getAttribute('position'));
    geometry.setAttribute('normal', box.getAttribute('normal'));
    const n = year.length;
    const flat = new Float32Array(n * 4);
    const wall = new Float32Array(n * 4);
    const look = new Float32Array(n * 3);
    year.forEach(({ date, level }, i) => {
      const day = on.get(date);
      const { u, v, out } = this.days[i];
      const weekday = (before + i) % 7;
      // One the page has no room for waits past the board's edge, and comes in as the board widens.
      flat.set([grid.x(Math.floor((before + i) / 7)), grid.y(weekday), grid.w, grid.w], i * 4);
      wall.set([u, v - (6 - weekday), out, 6 - weekday], i * 4);
      look.set([day ? dayHeight(day) : 0.5, day?.shade ?? shades.get(level) ?? 0.1, LIT[level] ?? LIT[0]], i * 3);
    });
    geometry.setAttribute('flat4', new InstancedBufferAttribute(flat, 4));
    geometry.setAttribute('wall4', new InstancedBufferAttribute(wall, 4));
    geometry.setAttribute('look3', new InstancedBufferAttribute(look, 3));
    geometry.instanceCount = n;
    return geometry;
  }

  /**
   * What the days are set in: its face, then the rim that gives it its thickness. `position` runs over
   * the board (-1 to 1 across, 0 to 1 up, 0 to -1 back), `out2` is which way the rim faces.
   */
  slabGeometry() {
    const cuts = 40;
    const position: number[] = [];
    const out: number[] = [];
    const up = 8;
    for (let i = 0; i < cuts; i++) {
      const [a, b] = [(i / cuts) * 2 - 1, ((i + 1) / cuts) * 2 - 1];
      for (let j = 0; j < up; j++) {
        const [c, d] = [j / up, (j + 1) / up];
        for (const [u, v] of [[a, c], [b, c], [b, d], [a, c], [b, d], [a, d]]) {
          position.push(u, v, 0);
          out.push(0, 0);
        }
      }
    }
    const round: [number, number, number, number][] = [];
    const corner = (u: number, v: number, from: number) => {
      for (let i = 0; i <= 8; i++) {
        const a = from + (i / 8) * (Math.PI / 2);
        round.push([u, v, Math.cos(a), Math.sin(a)]);
      }
    };
    corner(1, 0, -Math.PI / 2);
    corner(1, 1, 0);
    for (let i = 1; i < cuts; i++) round.push([1 - (i / cuts) * 2, 1, 0, 1]);
    corner(-1, 1, Math.PI / 2);
    corner(-1, 0, Math.PI);
    for (let i = 1; i < cuts; i++) round.push([(i / cuts) * 2 - 1, 0, 0, -1]);
    round.forEach((from, i) => {
      const to = round[(i + 1) % round.length];
      for (const [[u, v, x, y], z] of [[from, 0], [from, -1], [to, -1], [from, 0], [to, -1], [to, 0]] as const) {
        position.push(u, v, z);
        out.push(x, y);
      }
    });
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
    geometry.setAttribute('out2', new BufferAttribute(new Float32Array(out), 2));
    return geometry;
  }

  /**
   * Finds the scroll position it is best seen from and the largest it can be there. `middleAt` gives
   * the point of the page at the anchor for a scroll position, `scrollOf` the other way round.
   */
  fit(path: Path, view: View, most: number, sheet: number, listed: boolean, middleAt: (scroll: number) => number, scrollOf: (middle: number) => number) {
    const rest = path.unproject(view.width / 2, view.height * REST).s;
    this.resting = Math.round(clamp(scrollOf(this.foot - rest), 0, most));
    const p = path.project(0, this.foot - middleAt(this.resting));
    const tall = p.y - (view.width < 768 ? 14 : 30);
    const wide = Math.min(view.width - (listed ? 480 : 24), sheet * p.scale * 1.16);
    // The sides stand nearer than the middle, so they are seen a little larger.
    const cell = Math.min(tall / ((this.height + LIFT) * 1.05), wide / (this.width * 1.07)) / p.scale;
    this.uniforms.uCell.value = cell;
    this.uniforms.uLift.value = LIFT * cell;
    this.uniforms.uTo.value.set((this.width / 2) * cell, this.height * cell, 0, cell);
    this.uniforms.uBow.value = (this.width * cell) / 2 / BOW;
    return this.resting;
  }

  stand(on: boolean) {
    this.standing = on;
    this.arrived = false;
    this.since = 0;
    if (!on) this.hot = -1;
  }

  /** Moves it on by `dt`, and holds its foot to the sheet. */
  update(path: Path, middle: number, view: View, dt: number, reduced: boolean) {
    const aim = this.standing ? 1 : 0;
    this.up = reduced ? aim : clamp(this.up + (this.standing ? dt / RISE_MS : -dt / FALL_MS));
    if (!this.up) return;
    const { uFoot, uLean, uMove } = this.uniforms;
    const behind = path.point(0, this.foot - middle - 12, 0, this.spot);
    path.point(0, this.foot - middle, 0, uFoot.value);
    uLean.value = Math.atan2(uFoot.value.z - behind.z, behind.y - uFoot.value.y);
    // Tall a little ahead of wide, so the rows are clear of each other before they spread.
    uMove.value.set(glide(this.up), glide(this.up / 0.8), glide((this.up - 0.12) / 0.88));
    const hot = this.uniforms.uHot.value;
    if (this.hot >= 0) hot.x = this.hot;
    hot.y += ((this.hot >= 0 ? 1 : 0) - hot.y) * (reduced ? 1 : 1 - Math.exp(-dt / 70));
    // Once the visitor scrolls on from it, it goes back to its place by itself.
    this.since += dt;
    const away = Math.abs(window.scrollY - this.resting);
    if (away < 4 || this.since > 1400) this.arrived = true;
    if (this.standing && this.arrived && away > view.height * 0.4) this.stand(false);
  }

  /** Where a spot of the wall is on the screen; on the way up, the same spot of the board as it is by then. */
  project(path: Path, u: number, v: number, out = 0) {
    const { half, tall } = this.now();
    return this.on(path, (u / this.width) * 2 * half, (v / this.height) * tall, out * this.uniforms.uCell.value);
  }

  /** Where the name of a month is, which rides up with its days, and the size of a cell there. */
  ride(path: Path, { u, v, x }: { u: number; v: number; x: number }) {
    const { uFrom, uTo, uMove } = this.uniforms;
    const { y: l, z: w } = uMove.value;
    const cell = mix(uFrom.value.w, uTo.value.w, w);
    const across = mix(x, u * uTo.value.w, w);
    const p = this.on(path, across, mix(uFrom.value.z, (v - NAME + 0.5) * uTo.value.w, l) + (NAME - 0.5) * cell);
    return { ...p, cell: cell * p.scale, seen: across < this.now().half - cell * 1.6 };
  }

  private now() {
    const { uFrom, uTo, uMove } = this.uniforms;
    return { half: mix(uFrom.value.x, uTo.value.x, uMove.value.z), tall: mix(uFrom.value.y, uTo.value.y, uMove.value.y) };
  }

  private on(path: Path, x: number, v: number, out = 0) {
    const { uFoot, uBow, uLean, uLift, uMove } = this.uniforms;
    const turned = uMove.value.x;
    v += uLift.value * turned;
    const a = (x / uBow.value) * turned;
    const lean = mix(uLean.value, TILT, turned);
    const near = x * Math.tan(a / 2) + Math.cos(a) * out;
    const across = (a ? (Math.sin(a) / a) * x : x) - Math.sin(a) * out;
    const [c, s] = [Math.cos(lean), Math.sin(lean)];
    const foot = uFoot.value;
    return path.look(foot.x + across, foot.y + v * c + near * s, foot.z - v * s + near * c);
  }

  /** The day under a point of the screen. */
  pick(path: Path, point: { x: number; y: number }) {
    let best = -1;
    let least = 1;
    this.days.forEach((day, i) => {
      const p = this.project(path, day.u, day.v, day.out);
      const size = 0.52 * this.uniforms.uCell.value * p.scale;
      const off = Math.max(Math.abs(point.x - p.x), Math.abs(point.y - p.y)) / size;
      if (off < least) [best, least] = [i, off];
    });
    return best;
  }

  /** Whether a point of the screen is on it. */
  covers(path: Path, point: { x: number; y: number }) {
    const [left, right] = [-1, 1].map((side) => this.project(path, (side * this.width) / 2, this.height / 2).x);
    const top = this.project(path, 0, this.height).y;
    const bottom = this.project(path, 0, 0).y;
    return point.x > left && point.x < right && point.y > top && point.y < bottom + 8;
  }
}

/** The calendar's own grid on the page, which goes on past what a phone has room for. */
function gridOf(year: Activity[], scan: Scan) {
  const before = weekdayOf(year[0].date);
  const at = new Map(year.map((day, i) => [day.date, before + i]));
  const spots = scan.days.flatMap((day) => (at.has(day.date) ? [{ day, i: at.get(day.date)! }] : []));
  const [first, last] = [spots[0], spots.at(-1)!];
  const weeks = Math.floor(last.i / 7) - Math.floor(first.i / 7);
  const pitch = weeks ? (last.day.x - first.day.x) / weeks : first.day.w * 1.17;
  const { w, h } = first.day;
  return {
    pitch,
    w,
    x: (week: number) => first.day.x + (week - Math.floor(first.i / 7)) * pitch + w / 2 - scan.width / 2,
    y: (weekday: number) => first.day.y + (weekday - (first.i % 7)) * pitch + h / 2
  };
}

/** A free spot for the button: beside the legend, or over the calendar's right end where there is none. */
function handleOf({ days, ops }: Scan) {
  const right = Math.max(...days.map((day) => day.x + day.w));
  const spot = { x: right, y: Math.min(...days.map((day) => day.y)) - 42 };
  const legend = ops.find((op) => op.kind === 'text' && op.text === 'Less');
  return legend ? { x: legend.x - 14, y: legend.y + legend.h / 2 + 5 } : spot;
}

/**
 * A box standing on its back with the edges of its face cut off: the sides that can be seen. In z, 0 is
 * its back, 1 where the cut begins and 2 its face, which the shader draws in by the cut.
 */
function boxGeometry() {
  const position: number[] = [];
  const normal: number[] = [];
  const side = (n: number[], corners: number[][]) => {
    for (const k of [0, 1, 2, 0, 2, 3]) {
      position.push(...corners[k]);
      normal.push(...n);
    }
  };
  const h = 0.5;
  side([0, 0, 1], [[-h, -h, 2], [h, -h, 2], [h, h, 2], [-h, h, 2]]);
  // Each side in turn, counter-clockwise from the bottom one.
  const ring = [[-h, -h], [h, -h], [h, h], [-h, h]];
  const faces = [[0, -1], [1, 0], [0, 1], [-1, 0]];
  faces.forEach(([x, y], i) => {
    const [a, b] = [ring[i], ring[(i + 1) % 4]];
    side([x, y, 0], [[...a, 0], [...b, 0], [...b, 1], [...a, 1]]);
    side([x * Math.SQRT1_2, y * Math.SQRT1_2, Math.SQRT1_2], [[...a, 1], [...b, 1], [...b, 2], [...a, 2]]);
  });
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute('normal', new BufferAttribute(new Float32Array(normal), 3));
  return geometry;
}

const PLACE = /* glsl */ `
  uniform vec3 uFoot;
  uniform float uBow;
  uniform float uTilt;
  uniform float uLift;
  uniform vec3 uMove;
  uniform vec4 uFrom;
  uniform vec4 uTo;
  uniform float uLean;
  uniform float uHinge;
  // A spot of the board turned up by some amount: x across, v up from its hinge.
  vec3 boardAt(vec2 spot, float turned) {
    float a = spot.x / uBow * turned;
    float lean = mix(uLean, uTilt, turned);
    float near = spot.x * tan(a * 0.5);
    spot.y += uLift * turned;
    float x = abs(a) < 0.0001 ? spot.x : sin(a) / a * spot.x;
    return uFoot + vec3(x, spot.y * cos(lean) + near * sin(lean), near * cos(lean) - spot.y * sin(lean));
  }
  // Lying, the board follows the bend of the sheet, and straightens as it leaves it.
  vec3 settled(vec2 spot) {
    return (bend(spot.x, uHinge - spot.y - uScroll, 0.0) - boardAt(spot, 0.0)) * (1.0 - uMove.x);
  }
`;

export const wallDayVertex = /* glsl */ `${COMMON}${PLACE}
  in vec3 position;
  in vec3 normal;
  in vec4 flat4;
  in vec4 wall4;
  in vec3 look3;
  uniform vec2 uHot;
  out vec3 vNormal;
  out vec2 vAt;
  out float vRise;
  out vec3 vLook;
  out float vHot;
  out float vIn;
  void main() {
    float cell = mix(uFrom.w, uTo.w, uMove.z);
    vec2 spot = vec2(mix(flat4.x, wall4.x * uTo.w, uMove.z), mix(uFrom.z, wall4.y * uTo.w, uMove.y) + wall4.w * cell);
    vHot = float(gl_InstanceID) == uHot.x ? uHot.y : 0.0;

    float lean = mix(leanAt(flat4.y - uScroll), uTilt, uMove.x);
    float turn = spot.x / uBow * uMove.x;
    vec3 up = vec3(0.0, cos(lean), -sin(lean));
    vec3 face = vec3(0.0, sin(lean), cos(lean));
    vec3 across = vec3(cos(turn), 0.0, 0.0) + face * sin(turn);
    face = face * cos(turn) - vec3(sin(turn), 0.0, 0.0);

    vec2 size = mix(flat4.zw, vec2(uTo.w * ${DAY.toFixed(2)}), uMove.z);
    float deep = mix(look3.x, wall4.z * uTo.w, uMove.z) + vHot * 0.45 * uTo.w;
    vec3 at = boardAt(spot, uMove.x) + settled(vec2(flat4.x, uHinge - flat4.y));
    // The cut only comes with the turn: printed on the page, the days are plain.
    float cut = min(${BEVEL.toFixed(2)} * size.x * uMove.x, deep);
    size -= position.z > 1.5 ? 2.0 * cut : 0.0;
    float rise = position.z > 1.5 ? deep : position.z > 0.5 ? deep - cut : 0.0;
    at += across * position.x * size.x + up * position.y * size.y + face * (rise + ${(CLEAR * 2).toFixed(1)});

    vNormal = normal;
    vAt = position.xy;
    vRise = rise / uTo.w;
    vLook = vec3(look3.yz, uMove.y);
    vIn = mix(uFrom.x, uTo.x, uMove.z) - spot.x - position.x * size.x;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
  }
`;

export const wallDayFragment = /* glsl */ `
  precision highp float;
  in vec3 vNormal;
  in vec2 vAt;
  in float vRise;
  in vec3 vLook;
  in float vHot;
  in float vIn;
  out vec4 color;
  ${FALLOFF}
  void main() {
    if (vIn < 0.0) discard;
    float t = vLook.z;
    // The print's own grey to begin with, then lit from above and the left.
    float grey = mix(vLook.x + 0.045, vLook.y, t);
    // The cut edges catch the light above and lose it below; the sides go dark towards the board.
    float lit = 0.0;
    if (vNormal.z > 0.9) lit = 1.0 + 0.1 * (vAt.y - vAt.x) * t;
    else if (vNormal.z > 0.1) lit = 1.0 + (vNormal.y * 0.62 - vNormal.x * 0.4 + 0.12) * t;
    else lit = (0.5 + vNormal.y * 0.22 - vNormal.x * 0.14) * mix(1.0, 0.45 + 0.55 * smoothstep(0.0, 1.1, vRise), t);
    float cut = vNormal.z > 0.1 && vNormal.z < 0.9 ? max(vNormal.y - vNormal.x, 0.0) : 0.0;
    grey = mix(grey * lit + 0.012, min(lit, 1.0), vHot);
    grey += cut * 0.09 * t;
    color = vec4(vec3(grey, grey, grey * mix(1.04, 1.0, vHot)) * mix(falloff(), 1.0, t), 1.0);
  }
`;

export const slabVertex = /* glsl */ `${COMMON}${PLACE}
  in vec3 position;
  in vec2 out2;
  out vec2 vAt;
  out vec2 vSize;
  out vec3 vRim;
  void main() {
    vSize = vec2(mix(uFrom.x, uTo.x, uMove.z), mix(uFrom.y, uTo.y, uMove.y));
    float R = ${ROUND} * mix(uFrom.w, uTo.w, uMove.z);
    bool rim = dot(out2, out2) > 0.5;
    vAt = rim
      ? vec2(position.x * (vSize.x - R), mix(R, vSize.y - R, position.y)) + out2 * R
      : vec2(position.x * vSize.x, position.y * vSize.y);
    vRim = vec3(out2, position.z);
    float lean = mix(uLean, uTilt, uMove.x);
    float turn = vAt.x / uBow * uMove.x;
    vec3 at = boardAt(vAt, uMove.x) + settled(vec2(vAt.x, min(vAt.y, uFrom.y)));
    vec3 face = vec3(0.0, sin(lean), cos(lean)) * cos(turn) - vec3(sin(turn), 0.0, 0.0);
    at += face * (${CLEAR.toFixed(1)} + position.z * ${THICK} * uTo.w * uMove.x);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
    // Behind the days that are set in it, however flat they are.
    gl_Position.z += 0.0002 * gl_Position.w;
  }
`;

export const slabFragment = /* glsl */ `
  precision highp float;
  uniform vec3 uMove;
  uniform vec4 uFrom;
  uniform vec4 uTo;
  uniform float uUp;
  in vec2 vAt;
  in vec2 vSize;
  in vec3 vRim;
  out vec4 color;
  void main() {
    float there = smoothstep(0.0, 0.14, uUp);
    if (dot(vRim.xy, vRim.xy) > 0.5) {
      // Its thickness, lit from above.
      float edge = (0.13 + 0.1 * vRim.y) * (1.0 + 0.45 * vRim.z);
      color = vec4(vec3(edge, edge, edge * 1.06), there);
      return;
    }
    float R = ${ROUND} * mix(uFrom.w, uTo.w, uMove.z);
    // Distance in from its outline, rounded at the corners.
    vec2 q = vec2(vSize.x - abs(vAt.x), min(vSize.y - vAt.y, vAt.y));
    float in_ = q.x < R && q.y < R ? R - length(R - q) : min(q.x, q.y);
    float px = max(fwidth(in_), 0.0001);
    float grey = 0.047 + 0.022 * smoothstep(0.0, vSize.y, vAt.y);
    // The hairline over the strip at its foot, and the lit edge.
    float rule = 1.0 - smoothstep(0.4, 1.4, abs(vAt.y - ${(FOOT - 0.5).toFixed(2)} * uTo.w) / max(fwidth(vAt.y), 0.0001));
    grey = mix(grey, 0.16, rule * step(R, q.x) * smoothstep(0.5, 1.0, uMove.y));
    grey = mix(grey, 0.34 + 0.22 * smoothstep(0.0, vSize.y, vAt.y), 1.0 - smoothstep(0.7, 1.7, in_ / px));
    float a = clamp(in_ / px + 0.5, 0.0, 1.0) * there;
    if (a < 0.01) discard;
    color = vec4(vec3(grey, grey, grey * 1.06), a);
  }
`;
