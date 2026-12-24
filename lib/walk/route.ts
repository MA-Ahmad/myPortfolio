import * as THREE from 'three';
import { clamp } from './motion';

export type View = {
  width: number;
  height: number;
  /** Covered by the header and the bottom bar, in px. */
  top: number;
  bottom: number;
  portrait: boolean;
  fov: number;
};

const MARGIN = 0.08;

/**
 * Where the camera must stand for every point to sit between the header and the bottom bar with
 * the margin to spare, looking down by `pitch`. Works in the stop's own space, facing -z.
 */
export function frameSet(points: THREE.Vector3[], pitch: number, view: View) {
  const camera = new THREE.PerspectiveCamera(view.fov, view.width / view.height, 0.1, 1000);
  const room = view.height - view.top - view.bottom;
  const half = { x: 1 - 2 * MARGIN, y: ((1 - 2 * MARGIN) * room) / view.height };
  const middle = (view.bottom - view.top) / view.height;
  const tan = Math.tan(THREE.MathUtils.degToRad(view.fov / 2));
  const look = new THREE.Box3().setFromPoints(points).getCenter(new THREE.Vector3());
  const back = new THREE.Vector3(0, Math.sin(pitch), Math.cos(pitch));
  const up = new THREE.Vector3(0, Math.cos(pitch), -Math.sin(pitch));
  const at = new THREE.Vector3();
  let distance = 30;
  for (let i = 0; i < 40; i++) {
    camera.position.copy(look).addScaledVector(back, distance);
    camera.lookAt(look);
    camera.updateMatrixWorld();
    let [x0, x1, y0, y1] = [9, -9, 9, -9];
    for (const p of points) {
      at.copy(p).project(camera);
      x0 = Math.min(x0, at.x);
      x1 = Math.max(x1, at.x);
      y0 = Math.min(y0, at.y);
      y1 = Math.max(y1, at.y);
    }
    const cy = (y0 + y1) / 2 - middle;
    look.x += ((x0 + x1) / 2) * distance * tan * camera.aspect * 0.9;
    look.addScaledVector(up, cy * distance * tan * 0.9);
    distance *= clamp(Math.max((x1 - x0) / 2 / half.x, (y1 - y0) / 2 / half.y), 0.6, 1.8);
  }
  return { eye: look.clone().addScaledVector(back, distance), look, distance };
}

/** The slopes of a cubic spline through `at`, one apart: easing in from the first, loose at the last. */
function slopes(at: number[]) {
  const n = at.length - 1;
  const over: number[] = [0];
  const out: number[] = [(at[1] - at[0]) / 2];
  for (let i = 1; i <= n; i++) {
    const end = i === n;
    const side = end ? 3 * (at[n] - at[n - 1]) : 3 * (at[i + 1] - at[i - 1]);
    const by = (end ? 2 : 4) - over[i - 1];
    over[i] = 1 / by;
    out[i] = (side - out[i - 1]) / by;
  }
  for (let i = n - 1; i > 0; i--) out[i] -= over[i] * out[i + 1];
  return out;
}

/** One smooth curve through all stops that can be read by stop number (0, 1, 2 …, or between). */
class Rail {
  private curve: THREE.CatmullRomCurve3;
  private at: number[] = [];
  private slope: number[] = [];
  private length: number;

  constructor(points: THREE.Vector3[]) {
    this.curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    this.curve.arcLengthDivisions = points.length * 200;
    const lengths = this.curve.getLengths();
    this.length = lengths[lengths.length - 1];
    this.at = points.map((_, i) => lengths[i * Math.round(this.curve.arcLengthDivisions / (points.length - 1))] ?? this.length);
    this.at[points.length - 1] = this.length;
    // Distance along the curve against stop number is a cubic spline: speed and how fast it changes
    // both carry on unbroken past a stop, so passing one without stopping can't be felt.
    this.slope = slopes(this.at);
  }

  read(p: number, out: THREE.Vector3) {
    const n = this.at.length - 1;
    const i = clamp(Math.floor(p), 0, n - 1);
    const t = clamp(p - i);
    const t2 = t * t;
    const t3 = t2 * t;
    const s =
      (2 * t3 - 3 * t2 + 1) * this.at[i] +
      (t3 - 2 * t2 + t) * this.slope[i] +
      (3 * t2 - 2 * t3) * this.at[i + 1] +
      (t3 - t2) * this.slope[i + 1];
    return this.curve.getPointAt(clamp(s / this.length), out);
  }
}

export type Framed = ReturnType<typeof frameSet>;
export type Placed = { position: THREE.Vector3; yaw: number; eye: THREE.Vector3; look: THREE.Vector3 };

/** How the route runs on from a stop: past it on the right, then round to the left a little. */
const TURN = THREE.MathUtils.degToRad(11);

export class Route {
  stops: Placed[] = [];
  private eyes: Rail;
  private looks: Rail;

  /** With `line`, the stops stand straight behind each other at those depths. */
  constructor(framed: Framed[], portrait: boolean, line?: number[]) {
    const UP = new THREE.Vector3(0, 1, 0);
    const eye = new THREE.Vector3();
    framed.forEach((f, i) => {
      const yaw = line ? 0 : i * TURN;
      if (i > 0) {
        const last = framed[i - 1];
        const step = portrait
          ? // Tall screens look down from higher up, so there the camera passes over the last set.
            new THREE.Vector3(7, 0, -(last.eye.z - last.look.z + 11))
          : new THREE.Vector3(25, 0, -(last.distance + 15));
        eye.add(step.applyAxisAngle(UP, yaw - TURN));
      }
      // The stop goes where its own framing puts the camera on the route.
      const offset = f.eye.clone().setY(0).applyAxisAngle(UP, yaw);
      const position = line ? new THREE.Vector3(-f.look.x, 0, line[i]) : eye.clone().sub(offset);
      const place = (v: THREE.Vector3) => v.clone().applyAxisAngle(UP, yaw).add(position);
      this.stops.push({ position, yaw, eye: place(f.eye), look: place(f.look) });
    });
    // The walk opens from a few steps behind the first stop.
    const first = this.stops[0];
    const back = first.eye.clone().sub(first.look).setY(0).normalize();
    const start = first.eye.clone().addScaledVector(back, 12).setY(first.eye.y + 1.5);
    const startLook = first.look.clone().addScaledVector(back, 6);
    this.eyes = new Rail([start, ...this.stops.map((s) => s.eye)]);
    this.looks = new Rail([startLook, ...this.stops.map((s) => s.look)]);
  }

  /** `progress` is 0 at the first stop; -1 is where the walk opens from. */
  read(progress: number, eye: THREE.Vector3, look: THREE.Vector3) {
    this.eyes.read(progress + 1, eye);
    this.looks.read(progress + 1, look);
  }
}
