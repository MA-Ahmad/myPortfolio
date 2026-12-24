import * as THREE from 'three';
import { clamp, lerp } from '../motion';
import { PLACES, type Place } from './bend';
import type { ViewKey } from './names';

/** What a curve's shape can depend on. Distances run along the ground, 0 at the first stop. */
export type Setting = {
  from: number;
  to: number;
  /** How far along each stop is. */
  stops: number[];
  /** The stretches between two stops where nothing stands and nobody rests: from behind one to where the next is seen from. */
  ways: [number, number][];
  /** Seconds since the view opened, and how much of the opening is done (0-1). */
  time: number;
  open: number;
  /** A tall, narrow picture. */
  portrait: boolean;
};

export type Curve = {
  /** Half the ground's width, for a ribbon; without it the city goes on to both sides. */
  half?: number;
  shape: (places: Place[], s: Setting) => void;
  /** Both sides of the ground roll up too: how far out they start, and how tightly they roll. */
  sides?: { from: number; radius: number };
  /** Half the way each stop's objects leave open for the camera, on a wide screen. */
  lane?: number;
  /** Curves evenly all the way, also where the camera rests. */
  round?: boolean;
  /** How far the camera looks up from each stop, in radians. */
  lift: number;
};

const at = (s: Setting, i: number) => lerp(s.from, s.to, i / (PLACES - 1));
/** A smooth hill over a-b that adds up to 1 along it. */
const bump = (x: number, a: number, b: number) => {
  const k = clamp((x - a) / (b - a));
  return (30 * k * k * (1 - k) * (1 - k)) / (b - a);
};

/** Follows a line that turns by `turn(x)` radians a unit in the upright plane, flat at the first stop. */
function draw(places: Place[], s: Setting, turn: (x: number) => number) {
  const step = (s.to - s.from) / (PLACES - 1);
  const zero = clamp(Math.round(-s.from / step), 0, PLACES - 1);
  for (const way of [1, -1]) {
    let angle = 0;
    let y = 0;
    let z = -at(s, zero);
    for (let i = zero; i >= 0 && i < PLACES; i += way) {
      const place = places[i];
      place.at.set(0, y, z);
      place.along.set(0, Math.sin(angle), -Math.cos(angle));
      place.up.set(0, Math.cos(angle), Math.sin(angle));
      place.tall = 1;
      const half = (turn(at(s, i) + (way * step) / 2) * step * way) / 2;
      angle += half;
      y += Math.sin(angle) * step * way;
      z -= Math.cos(angle) * step * way;
      angle += half;
    }
  }
}

/** You start at the bottom of ground that sweeps up in front of you, and climb it. */
const rise: Curve = {
  lift: 0.16,
  shape: (places, s) => {
    const two = s.stops[2];
    const breath = 1 + Math.sin(s.time * 0.5) * 0.02;
    draw(places, s, (x) => s.open * breath * (0.56 * bump(x, ...s.ways[0]) + 0.56 * bump(x, ...s.ways[1]) + 2 * bump(x, two + 8, s.to + 30)));
  }
};

/** Both sides of the city roll up as well, so the climb goes through a tunnel of blocks. */
const tunnel: Curve = {
  sides: { from: 11, radius: 17 },
  lift: 0.12,
  shape: (places, s) => {
    const two = s.stops[2];
    draw(places, s, (x) => s.open * (0.5 * bump(x, ...s.ways[0]) + 0.5 * bump(x, ...s.ways[1]) + 0.9 * bump(x, two + 10, s.to)));
  }
};

/** A ribbon that climbs in one wide, even spiral. */
const spiral: Curve = {
  half: 20,
  round: true,
  lane: 4,
  lift: 0.06,
  shape: (places, s) => {
    // Opening winds a straight strip up into the spiral.
    const open = Math.max(1e-3, s.open);
    const r = (s.portrait ? 160 : 50) / open;
    const climb = (s.portrait ? 0.24 : 0.34) * open;
    // Banked like a race track, so the way ahead comes up into view.
    const lean = (s.portrait ? 0.4 : 0.6) * open;
    for (let i = 0; i < PLACES; i++) {
      const x = at(s, i);
      const a = (x * Math.cos(climb)) / r;
      const { at: point, along, up } = places[i];
      point.set(-r + Math.cos(a) * r, x * Math.sin(climb), -Math.sin(a) * r);
      along.set(-Math.sin(a) * Math.cos(climb), Math.sin(climb), -Math.cos(a) * Math.cos(climb));
      up.set(0, 1, 0).addScaledVector(along, -along.y).normalize();
      SIDE.crossVectors(along, up);
      up.multiplyScalar(Math.cos(lean)).addScaledVector(SIDE, -Math.sin(lean)).normalize();
      places[i].tall = 1;
    }
  }
};

const SIDE = new THREE.Vector3();

export const CURVES: Record<ViewKey, Curve> = { rise, tunnel, spiral };
