import * as THREE from 'three';
import { clamp, damp, lerp, smooth } from '../motion';
import { PLACES, Place, lay, roll } from './bend';
import { Mode, type World } from './mode';
import type { Curve, Setting } from './curves';

/** The walk's city on ground that curves upward. The camera goes along it from stop to stop, straight through each one, whose objects move aside. */
export class Climb extends Mode {
  seer = new THREE.PerspectiveCamera();
  tilt = new THREE.Quaternion();
  private places = Array.from({ length: PLACES }, () => new Place());
  private setting: Setting;
  private eye = new THREE.Vector3();
  private look = new THREE.Vector3();
  private lifts: number[];
  /** Where on the ground the camera rests at each stop, how high above it, and how far it rolls for the stop to look level. */
  private rests: { z: number; y: number; roll: number }[];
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
      return { back: spots[i] - Math.min(...z) };
    });
    const ways = [0, 1].map((i): [number, number] => [ends[i].back + 1, -stops[i + 1].eye.z]);
    this.setting = { from: -stops[0].eye.z - 74, to: ends[2].back + 80, stops: spots, ways, time: 0, open: 0, portrait: w.view.portrait };
    this.rests = stops.map((s, i) => (curve.round ? this.stand(i) : { z: s.eye.z, y: s.eye.y, roll: 0 }));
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

  /**
   * Where the ground never lies flat, a stop is seen from the middle of the road all the same: finds the
   * place there that is as far off and as high as the stop's framing asks, and turns the stop to face it.
   */
  private stand(i: number) {
    const { route, sets } = this.w;
    const { eye, look, position } = route.stops[i];
    const { here, under, side } = this;
    this.curve.shape(this.places, { ...this.setting, open: 1 });
    this.read(-look.z, here);
    side.crossVectors(here.along, here.up).normalize();
    let [z, y, turn] = [eye.z, eye.y, 0];
    for (let n = 0; n < 40; n++) {
      this.read(-z, under);
      TO.copy(under.at).addScaledVector(under.up, y).sub(here.at);
      const [across, back] = [TO.dot(side), -TO.dot(here.along)];
      turn = Math.atan2(across, back);
      y += eye.y - TO.dot(here.up);
      z += (eye.z - look.z - Math.hypot(across, back)) * 0.8;
    }
    // The ground turns a little under a wide stop: the slope from one end of it to the other.
    const half = Math.max(...sets[i].points.map((v) => Math.abs(v.x + position.x)));
    const end = (way: number, out: THREE.Vector3) => {
      this.read(-look.z + way * half * Math.sin(turn), under);
      return out.copy(under.at).addScaledVector(ACROSS.crossVectors(under.along, under.up), way * half * Math.cos(turn));
    };
    const roll = Math.asin(end(1, TO).sub(end(-1, AWAY)).normalize().dot(here.up));
    const { group } = sets[i];
    group.position.set(position.x, 0, position.z - look.z).applyAxisAngle(UP, turn).add(TO.set(0, 0, look.z));
    group.rotation.y = turn;
    return { z, y, roll };
  }

  start() {
    this.time = 0;
    this.w.progress.jump(0);
    roll(1e4, 1e4);
  }

  /** Every stop stands from the start, so the next one can be seen. */
  away() {
    return 0;
  }

  /** The ground at a distance along it. */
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
    setting.time = reduced ? 0 : this.time;
    setting.open = reduced ? 1 : smooth((this.time - 0.3) / 2.8);
    curve.shape(this.places, setting);
    lay(this.places, setting.from, setting.to);
    if (curve.sides) roll(curve.sides.from, curve.sides.radius / Math.max(1e-3, setting.open));

    // First on flat ground, as the plain walk would.
    const i = Math.min(1, Math.floor(p));
    const t = p - i;
    route.read(p, eye, look);
    const { stops } = route;
    const [from, to] = [this.rests[i], this.rests[i + 1]];
    eye.z += lerp(from.z - stops[i].eye.z, to.z - stops[i + 1].eye.z, smooth(t));
    sets.forEach((set, n) => set.part(eye.z - stops[n].position.z, this.rests[n].z - stops[n].position.z, view.portrait ? 1.6 : (curve.lane ?? 2.6)));
    // Nearly level all the way: a little lower between the objects than where it rests.
    const gate = stops[i].position.z - 1;
    const passing = smooth(eye.z > gate ? (from.z - eye.z) / (from.z - gate) : (eye.z - to.z) / (gate - to.z));
    const rest = eye.z > gate ? from.y : to.y;
    eye.y = lerp(rest, Math.min(rest, view.portrait ? 12 : i ? 5.4 : 5), passing);
    this.focus.copy(look);

    // Then moved with the ground under what it looks at.
    this.read(-look.z, here);
    side.crossVectors(here.along, here.up).normalize();
    this.lean.x = damp(this.lean.x, pointer.x, 3, dt);
    this.lean.y = damp(this.lean.y, pointer.y, 3, dt);
    const target = TARGET.copy(here.at).addScaledVector(side, look.x).addScaledVector(here.up, look.y);
    // It keeps its height over the ground it is passing, not over the ground it looks at.
    this.read(-eye.z, under);
    camera.position.copy(under.at).addScaledVector(under.up, eye.y);
    // Between a stop's objects it looks along the ground they stand on, not yet up the slope.
    if (passing) {
      ACROSS.crossVectors(under.along, under.up);
      AWAY.copy(camera.position).addScaledVector(under.along, target.distanceTo(camera.position));
      AWAY.addScaledVector(ACROSS, ACROSS.dot(TO.subVectors(target, AWAY)));
      target.lerp(AWAY, passing * 0.6);
    }
    const tip = lerp(from.roll, to.roll, smooth(t)) * setting.open;
    camera.up.copy(here.up).addScaledVector(side, -Math.tan(tip)).normalize().lerp(under.up, passing);
    camera.lookAt(target);
    camera.up.set(0, 1, 0);
    camera.rotateX(lerp(this.lifts[i], this.lifts[i + 1], smooth(t)));

    // The pointer's own camera stands on flat ground and turns the same way.
    this.m.makeBasis(side, here.up, AWAY.copy(here.along).negate());
    this.tilt.setFromRotationMatrix(this.m);
    TO.subVectors(camera.position, here.at);
    seer.position.set(TO.dot(side), TO.dot(here.up), look.z - TO.dot(here.along));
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
const UP = new THREE.Vector3(0, 1, 0);
