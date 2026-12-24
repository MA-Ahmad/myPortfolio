import * as THREE from 'three';
import { clamp, damp, lerp, smooth } from '../motion';
import { PLACES, Place, bend, lay, roll } from './bend';
import { Mode, type World } from './mode';
import type { Curve, Setting } from './curves';

/** The walk's city on ground that curves upward. The camera travels on it as if it were flat, and leans out in between. */
export class Climb extends Mode {
  seer = new THREE.PerspectiveCamera();
  tilt = new THREE.Quaternion();
  private places = Array.from({ length: PLACES }, () => new Place());
  private setting: Setting;
  private eye = new THREE.Vector3();
  private look = new THREE.Vector3();
  private lifts: number[];
  private lean = { x: 0, y: 0 };
  private here = new Place();
  private under = new Place();
  private side = new THREE.Vector3();
  private m = new THREE.Matrix4();

  constructor(
    w: World,
    private curve: Curve
  ) {
    super(w);
    this.fov = w.view.fov + (w.view.portrait ? 8 : 12);
    const { stops } = w.route;
    const spots = stops.map((s) => -s.position.z);
    const ends = w.sets.map((set, i) => {
      const z = set.points.map((p) => p.z);
      return { front: spots[i] - Math.max(...z), back: spots[i] - Math.min(...z) };
    });
    const seams = [0, 1].map((i) => (ends[i].back + ends[i + 1].front) / 2);
    const ways = [0, 1].map((i): [number, number] => [ends[i].back + 1, -stops[i + 1].eye.z]);
    this.setting = { from: -stops[0].eye.z - 74, to: ends[2].back + 80, stops: spots, seams, ways, p: 0, time: 0, open: 0, portrait: w.view.portrait };
    this.lifts = stops.map((_, i) => this.room(i));
    // The ground itself, with points enough to bend at.
    const { from, to } = this.setting;
    const wide = (curve.half ?? 110) * 2;
    w.floor.geometry.dispose();
    w.floor.geometry = new THREE.PlaneGeometry(wide, to - from, Math.ceil(wide / 2), Math.ceil((to - from) / 1.2)).rotateX(-Math.PI / 2).translate(0, 0, -(from + to) / 2);
    (w.floor.material as THREE.Material).side = curve.half ? THREE.DoubleSide : THREE.FrontSide;
  }

  /** How far the camera can look up at a stop before its objects slip under the bar. */
  private room(i: number) {
    const { view, sets, route } = this.w;
    const { eye, look, position } = route.stops[i];
    const axis = Math.atan2(look.y - eye.y, eye.z - look.z);
    const lowest = Math.min(...sets[i].points.map((p) => Math.atan2(p.y + position.y - eye.y, eye.z - p.z - position.z)));
    const bar = Math.atan((1 - (2 * (view.bottom + view.height * 0.035)) / view.height) * Math.tan(THREE.MathUtils.degToRad(this.fov / 2)));
    return clamp(bar + lowest - axis, 0, this.curve.lift);
  }

  start() {
    this.time = 0;
    this.w.progress.jump(0);
    bend.value.set(1, 1, 0, 0);
    roll(1e4, 1e4);
  }

  away(stops: number) {
    return this.curve.upright ? 0 : super.away(stops);
  }

  /** The sheet at a distance along it. */
  private read(x: number, out: Place) {
    const { from, to } = this.setting;
    const k = clamp((x - from) / (to - from), 0, 0.99999) * (PLACES - 1);
    const a = this.places[Math.floor(k)];
    const b = this.places[Math.floor(k) + 1];
    const t = k - Math.floor(k);
    out.at.lerpVectors(a.at, b.at, t);
    out.along.lerpVectors(a.along, b.along, t).normalize();
    out.up.lerpVectors(a.up, b.up, t).normalize();
    return out;
  }

  update(dt: number) {
    const { camera, route, sets, progress, pointer, view, reduced } = this.w;
    const { curve, setting, eye, look, here, under, side, seer } = this;
    this.time += dt;
    const p = clamp(progress.value, 0, 2);
    setting.p = p;
    setting.time = reduced ? 0 : this.time;
    setting.open = reduced ? 1 : smooth((this.time - 0.3) / 2.8);
    curve.shape(this.places, setting);
    lay(this.places, setting.from, setting.to);
    if (curve.sides) roll(curve.sides.from, curve.sides.radius / Math.max(1e-3, setting.open));

    // First on flat ground, as the plain walk would.
    const i = Math.min(1, Math.floor(p));
    const t = p - i;
    route.read(p, eye, look);
    let passing = 0;
    if (curve.through) {
      const { stops } = route;
      sets.forEach((set, n) => set.part(eye.z - stops[n].position.z, stops[n].eye.z - stops[n].position.z, view.portrait ? 1.6 : (curve.lane ?? 2.6)));
      // Nearly level all the way: a little lower between the objects than where it rests.
      const gate = stops[i].position.z - 1;
      passing = eye.z > gate ? smooth((stops[i].eye.z - eye.z) / (stops[i].eye.z - gate)) : smooth((eye.z - stops[i + 1].eye.z) / (gate - stops[i + 1].eye.z));
      eye.y = lerp(eye.z > gate ? stops[i].eye.y : stops[i + 1].eye.y, view.portrait ? 12 : i ? 5.4 : 5, passing);
    }
    this.focus.copy(look);
    seer.position.copy(eye);

    // Then moved with the ground under what it looks at.
    this.read(-look.z, here);
    side.crossVectors(here.along, here.up).normalize();
    const between = Math.sin(clamp(t) * Math.PI) ** 2;
    const narrow = view.portrait ? 0.25 : 1;
    const { swing } = curve;
    const from = look.z;
    const put = (v: THREE.Vector3, x: number, y: number, out: THREE.Vector3) =>
      out.copy(here.at).addScaledVector(side, v.x + x).addScaledVector(here.up, v.y + y).addScaledVector(here.along, from - v.z);
    this.lean.x = damp(this.lean.x, pointer.x, 3, dt);
    this.lean.y = damp(this.lean.y, pointer.y, 3, dt);
    const target = put(look, 0, between * swing.off * swing.look, TARGET);
    // It keeps its height over the ground it is passing, not over the ground it looks at.
    this.read(-eye.z, under);
    camera.position.copy(under.at).addScaledVector(side, eye.x).addScaledVector(under.up, eye.y);
    camera.position.addScaledVector(side, between * swing.side * narrow).addScaledVector(under.up, between * swing.off);
    // Between a stop's objects it looks along the ground they stand on, not yet up the slope.
    if (passing) {
      ACROSS.crossVectors(under.along, under.up);
      AWAY.copy(camera.position).addScaledVector(under.along, target.distanceTo(camera.position));
      AWAY.addScaledVector(ACROSS, ACROSS.dot(TO.subVectors(target, AWAY)));
      target.lerp(AWAY, passing * 0.6);
    }
    camera.up.copy(under.up);
    camera.lookAt(target);
    camera.up.set(0, 1, 0);
    camera.rotateX(lerp(this.lifts[i], this.lifts[i + 1], smooth(t)));

    // The pointer's own camera stands on flat ground and turns the same way.
    this.m.makeBasis(side, here.up, AWAY.copy(here.along).negate());
    this.tilt.setFromRotationMatrix(this.m);
    seer.quaternion.copy(this.tilt).invert().multiply(camera.quaternion);
    // Leaning comes after, so what is pointed at doesn't slide away from the pointer.
    const lean = reduced ? 0 : 1;
    camera.rotateY(-this.lean.x * 0.05 * lean);
    camera.rotateX(-this.lean.y * 0.03 * lean);
    seer.rotateY(-this.lean.x * 0.05 * lean);
    seer.rotateX(-this.lean.y * 0.03 * lean);
    seer.fov = camera.fov;
    seer.aspect = camera.aspect;
    seer.near = camera.near;
    seer.updateProjectionMatrix();
    seer.updateMatrixWorld();
  }
}

const TARGET = new THREE.Vector3();
const AWAY = new THREE.Vector3();
const ACROSS = new THREE.Vector3();
const TO = new THREE.Vector3();
