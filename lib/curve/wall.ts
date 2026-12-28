import { BufferAttribute, BufferGeometry, InstancedBufferAttribute, InstancedBufferGeometry, Vector2, Vector3 } from 'three';
import { MONTHS, weekdayOf } from 'lib/dates';
import type { Activity } from 'lib/github-contributions';
import { COMMON, FALLOFF } from './shaders';
import { dayHeight } from './build';
import type { Path, View } from './path';
import type { Scan } from './scan';

/**
 * The contribution calendar stood up: its days leave the sheet, turn to face the visitor and settle
 * in a wall that bends round them, half a year to a row, each pushed out as far as it was busy.
 * Everything on the wall is measured in cells: u across from its middle, v up from the sheet, out
 * towards the visitor. `at` here and `wallAt` in the shader are the same sum.
 */

const RISE_MS = 1500;
const FALL_MS = 950;
/** Leans back by this much, and turns this far from its middle to its side, in radians. */
const TILT = 0.1;
const BOW = 0.2;
/** The strip along its foot that carries the year's total. */
const FOOT = 2.7;
/** A row of weeks with the names of its months above. */
const ROW = 8.45;
/** How far down the screen its foot comes to rest, where the page can scroll that far. */
const REST = 0.76;
/** A day is this much of its cell. */
const DAY = 0.84;
/** How bright a day is on the wall, by its level, and how far it reaches out. */
const LIT = [0.08, 0.19, 0.33, 0.54, 0.86];
const OUT = [0.14, 0.6, 1.05, 1.6, 2.2];

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export class Wall {
  /** From lying on the sheet (0) to standing (1), at an even pace; the shader eases each day by itself. */
  up = 0;
  standing = false;
  total = 0;
  months: { text: string; u: number; v: number }[] = [];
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
    uSize: { value: new Vector2(1, 1) },
    uHot: { value: new Vector2(-1, 0) }
  };

  private resting = 0;
  private arrived = false;
  private since = 0;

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
    this.months = [];
    this.days = year.map(({ date, count, level }, i) => {
      const week = Math.floor((before + i) / 7);
      const [row, column] = [Math.floor(week / columns), week % columns];
      const u = column - (columns - 1) / 2;
      const v = FOOT + (rows - 1 - row) * ROW;
      const last = this.months.at(-1);
      // Named over its first week, unless that would run off the end of the row.
      if (date.endsWith('-01') && column < columns - 1 && !(last?.v === v + 7.32 && u - last.u < 2)) {
        this.months.push({ text: MONTHS[Number(date.slice(5, 7)) - 1], u: u - DAY / 2, v: v + 7.32 });
      }
      return { date, count, u, v: v + 6.5 - ((before + i) % 7), out: OUT[level] ?? OUT[0] };
    });
    this.uniforms.uSize.value.set(this.width, this.height);
    return true;
  }

  /** The days as boxes that know both their places. */
  dayGeometry(year: Activity[], scan: Scan) {
    const half = scan.width / 2;
    const on = new Map(scan.days.map((day) => [day.date, day]));
    const right = Math.max(...scan.days.map((day) => day.x + day.w)) - half;
    const rowOf = new Map(scan.days.map((day) => [weekdayOf(day.date), day.y + day.h / 2]));
    const box = boxGeometry();
    const geometry = new InstancedBufferGeometry();
    geometry.setAttribute('position', box.getAttribute('position'));
    geometry.setAttribute('normal', box.getAttribute('normal'));
    const n = year.length;
    const flat = new Float32Array(n * 4);
    const wall = new Float32Array(n * 4);
    const look = new Float32Array(n * 4);
    year.forEach(({ date, level }, i) => {
      const day = on.get(date);
      const { u, v, out } = this.days[i];
      // One the page has no room for comes out from the calendar's edge.
      flat.set(day ? [day.x + day.w / 2 - half, day.y + day.h / 2, day.w, day.h] : [right, rowOf.get(weekdayOf(date)) ?? scan.days[0].y, 0, 0], i * 4);
      // The far weeks leave first and the rest follow in a sweep, no two days quite together.
      const loose = ((i * 7919) % 97) / 97;
      wall.set([u, v, out, clamp((0.74 * (u + this.width / 2)) / this.width + 0.26 * loose)], i * 4);
      look.set([day ? dayHeight(day) : 0, day?.shade ?? 0.1, LIT[level] ?? LIT[0], loose], i * 4);
    });
    geometry.setAttribute('flat4', new InstancedBufferAttribute(flat, 4));
    geometry.setAttribute('wall4', new InstancedBufferAttribute(wall, 4));
    geometry.setAttribute('look4', new InstancedBufferAttribute(look, 4));
    geometry.instanceCount = n;
    return geometry;
  }

  /** What the days are set in. It goes on below the sheet, so its curved foot is never seen to hover. */
  slabGeometry() {
    const cuts = 40;
    const position: number[] = [];
    for (let i = 0; i < cuts; i++) {
      const [a, b] = [i / cuts - 0.5, (i + 1) / cuts - 0.5].map((x) => x * this.width);
      for (const [u, v] of [[a, 0], [b, 0], [b, 1], [a, 0], [b, 1], [a, 1]]) position.push(u, v, 0);
    }
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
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
    const cell = Math.min(tall / (this.height * 1.05), wide / (this.width * 1.07)) / p.scale;
    this.uniforms.uCell.value = cell;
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
    path.point(0, this.foot - middle, 0, this.uniforms.uFoot.value);
    const hot = this.uniforms.uHot.value;
    if (this.hot >= 0) hot.x = this.hot;
    hot.y += ((this.hot >= 0 ? 1 : 0) - hot.y) * (reduced ? 1 : 1 - Math.exp(-dt / 70));
    // Once the visitor scrolls on from it, it goes back to its place by itself.
    this.since += dt;
    const away = Math.abs(window.scrollY - this.resting);
    if (away < 4 || this.since > 1400) this.arrived = true;
    if (this.standing && this.arrived && away > view.height * 0.4) this.stand(false);
  }

  /** Where a spot of the wall is on the screen. */
  project(path: Path, u: number, v: number, out = 0) {
    const { uFoot, uCell, uBow } = this.uniforms;
    const cell = uCell.value;
    const a = (u * cell) / uBow.value;
    const reach = uBow.value - out * cell;
    const across = Math.sin(a) * reach;
    const near = uBow.value - Math.cos(a) * reach;
    const [c, s] = [Math.cos(TILT), Math.sin(TILT)];
    const { x, y, z } = uFoot.value;
    return path.look(x + across, y + v * cell * c + near * s, z - v * cell * s + near * c);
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

/** A free spot for the button: beside the legend, or over the calendar's right end where there is none. */
function handleOf({ days, ops }: Scan) {
  const right = Math.max(...days.map((day) => day.x + day.w));
  const spot = { x: right, y: Math.min(...days.map((day) => day.y)) - 42 };
  const legend = ops.find((op) => op.kind === 'text' && op.text === 'Less');
  return legend ? { x: legend.x - 14, y: legend.y + legend.h / 2 + 5 } : spot;
}

/** A box of one, standing on its back: its five sides that can be seen. */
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
  side([0, 0, 1], [[-h, -h, 1], [h, -h, 1], [h, h, 1], [-h, h, 1]]);
  side([0, 1, 0], [[-h, h, 1], [h, h, 1], [h, h, 0], [-h, h, 0]]);
  side([0, -1, 0], [[-h, -h, 0], [h, -h, 0], [h, -h, 1], [-h, -h, 1]]);
  side([1, 0, 0], [[h, -h, 1], [h, -h, 0], [h, h, 0], [h, h, 1]]);
  side([-1, 0, 0], [[-h, -h, 0], [-h, -h, 1], [-h, h, 1], [-h, h, 0]]);
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(new Float32Array(position), 3));
  geometry.setAttribute('normal', new BufferAttribute(new Float32Array(normal), 3));
  return geometry;
}

const PLACE = /* glsl */ `
  uniform vec3 uFoot;
  uniform float uCell;
  uniform float uBow;
  uniform float uTilt;
  uniform float uUp;
  vec3 wallAt(vec2 spot, float away) {
    float a = spot.x * uCell / uBow;
    float reach = uBow - away * uCell;
    float near = uBow - cos(a) * reach;
    float v = spot.y * uCell;
    return uFoot + vec3(sin(a) * reach, v * cos(uTilt) + near * sin(uTilt), near * cos(uTilt) - v * sin(uTilt));
  }
`;

export const wallDayVertex = /* glsl */ `${COMMON}${PLACE}
  in vec3 position;
  in vec3 normal;
  in vec4 flat4;
  in vec4 wall4;
  in vec4 look4;
  uniform vec2 uHot;
  out vec3 vNormal;
  out vec2 vAt;
  out vec3 vLook;
  out float vHot;
  void main() {
    float own = clamp(uUp * 1.75 - wall4.w * 0.75, 0.0, 1.0);
    float t = own < 0.5 ? 4.0 * own * own * own : 1.0 - pow(2.0 - 2.0 * own, 3.0) / 2.0;
    float s = flat4.y - uScroll;
    vHot = float(gl_InstanceID) == uHot.x ? uHot.y : 0.0;

    vec3 middle = mix(bend(flat4.x, s, 0.0), wallAt(wall4.xy, 0.0), t);
    // It swings out towards the visitor on the way, so it never passes through its neighbours.
    middle.z += sin(3.14159 * t) * uCell * (2.0 + 3.0 * look4.w);
    float lean = mix(leanAt(s), uTilt, t);
    float turn = wall4.x * uCell / uBow * t;
    vec3 up = vec3(0.0, cos(lean), -sin(lean));
    vec3 face = vec3(0.0, sin(lean), cos(lean));
    vec3 across = vec3(cos(turn), 0.0, 0.0) + face * sin(turn);
    face = face * cos(turn) - vec3(sin(turn), 0.0, 0.0);

    vec2 size = mix(flat4.zw, vec2(uCell * ${DAY.toFixed(2)}), t);
    // Pushed out once it is in its place.
    float pushed = backOut(clamp((own - 0.72) / 0.28, 0.0, 1.0));
    float deep = mix(look4.x, 0.1 * uCell, t) + (wall4.z - 0.1) * uCell * pushed + vHot * 0.45 * uCell;
    vec3 at = middle + across * position.x * size.x + up * position.y * size.y + face * position.z * max(deep, 0.01);

    vNormal = normal;
    vAt = normal.z > 0.5 ? position.xy : vec2(0.0);
    vLook = vec3(look4.yz, t);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
  }
`;

export const wallDayFragment = /* glsl */ `
  precision highp float;
  in vec3 vNormal;
  in vec2 vAt;
  in vec3 vLook;
  in float vHot;
  out vec4 color;
  ${FALLOFF}
  void main() {
    float t = vLook.z;
    // The print's own grey to begin with, then lit from above and the left.
    float grey = mix(vLook.x + 0.045, vLook.y, t);
    float lit = vNormal.z > 0.5 ? 1.0 : vNormal.y > 0.5 ? 0.74 : vNormal.y < -0.5 ? 0.36 : vNormal.x < 0.0 ? 0.6 : 0.46;
    vec2 edge = (0.5 - abs(vAt)) / max(fwidth(vAt), vec2(0.0001));
    float rim = vNormal.z > 0.5 ? 1.0 - smoothstep(0.6, 1.6, min(edge.x, edge.y)) : 0.0;
    grey = mix(grey * lit + 0.012, lit, vHot);
    grey += rim * (0.04 + 0.12 * grey) * t;
    color = vec4(vec3(grey, grey, grey * mix(1.04, 1.0, vHot)) * mix(falloff(), 1.0, t), 1.0);
  }
`;

export const slabVertex = /* glsl */ `${COMMON}${PLACE}
  in vec3 position;
  uniform vec2 uSize;
  out vec2 vAt;
  out float vGrown;
  void main() {
    // Up out of the sheet ahead of the days, and back into it behind them.
    float grown = 1.0 - pow(1.0 - clamp(uUp * 1.9, 0.0, 1.0), 3.0);
    vGrown = grown;
    vAt = vec2(position.x, mix(-1.6, uSize.y * grown, position.y));
    gl_Position = projectionMatrix * modelViewMatrix * vec4(wallAt(vAt, 0.0), 1.0);
    gl_Position.z += 0.00004 * gl_Position.w;
  }
`;

export const slabFragment = /* glsl */ `
  precision highp float;
  uniform vec2 uSize;
  in vec2 vAt;
  in float vGrown;
  out vec4 color;
  void main() {
    const float R = 0.75;
    // Distance in from its outline, rounded at the two corners that can be seen.
    vec2 q = vec2(uSize.x * 0.5 - abs(vAt.x), uSize.y * vGrown - vAt.y);
    float in_ = q.x < R && q.y < R ? R - length(R - q) : min(q.x, q.y);
    float px = max(fwidth(in_), 0.0001);
    float grey = 0.047 + 0.022 * smoothstep(0.0, uSize.y, vAt.y);
    // The hairline over the strip at its foot, and the lit edge.
    float rule = 1.0 - smoothstep(0.4, 1.4, abs(vAt.y - ${(FOOT - 0.5).toFixed(2)}) / max(fwidth(vAt.y), 0.0001));
    grey = mix(grey, 0.16, rule * step(0.75, q.x));
    grey = mix(grey, 0.34 + 0.22 * smoothstep(0.0, uSize.y, vAt.y), 1.0 - smoothstep(0.7, 1.7, in_ / px));
    float a = clamp(in_ / px + 0.5, 0.0, 1.0) * smoothstep(0.0, 0.12, vGrown);
    if (a < 0.01) discard;
    color = vec4(vec3(grey, grey, grey * 1.06), a);
  }
`;
