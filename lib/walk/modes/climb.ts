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
  /** Where on the ground the camera rests at each stop, how high above it, and how it is turned from the way the ground runs there. */
  private rests: { z: number; y: number; turn: THREE.Euler }[];
  /** Its height and turn at any distance along the ground: one smooth line through the rests. */
  private pose: THREE.CubicInterpolant;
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
    const back = spots[2] - Math.min(...w.sets[2].points.map((p) => p.z));
    this.setting = { from: -stops[0].eye.z - 74, to: back + 80, last: spots[2], open: 0, portrait: w.view.portrait };
    this.rests = stops.map((_, i) => this.stand(i));
    this.pose = new THREE.CubicInterpolant(
      Float64Array.from(this.rests, (rest) => -rest.z),
      Float64Array.from(this.rests.flatMap(({ y, turn }) => [y, turn.x, turn.y, turn.z])),
      4
    );
    w.sets.forEach((set, i) => set.through(this.pose.evaluate(-stops[i].position.z)[0]));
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
    const bar = Math.atan((1 - (2 * (view.bottom + view.height * 0.08)) / view.height) * Math.tan(THREE.MathUtils.degToRad(this.fov / 2)));
    return clamp(bar + lowest - axis, 0, this.curve.lift);
  }

  /**
   * The ground never lies flat, and a stop is seen from the middle of it all the same: finds the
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
    // The view from there, straightened for that slope and lifted, against the way the ground runs under the camera.
    this.read(-z, under);
    const from = TO.copy(under.at).addScaledVector(under.up, y);
    const target = TARGET.copy(here.at).addScaledVector(side, look.x).addScaledVector(here.up, look.y);
    const level = AWAY.copy(here.up).addScaledVector(side, -Math.tan(roll));
    const view = new THREE.Quaternion().setFromRotationMatrix(this.m.lookAt(from, target, level));
    view.multiply(LIFT.setFromAxisAngle(ACROSS.set(1, 0, 0), this.room(i)));
    return { z, y, turn: new THREE.Euler().setFromQuaternion(this.lie(under, TURN).invert().multiply(view), 'YXZ') };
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

  /** How something standing straight on the ground there is turned. */
  private lie({ along, up }: Place, out: THREE.Quaternion) {
    this.m.makeBasis(ACROSS.crossVectors(along, up).normalize(), up, AWAY.copy(along).negate());
    return out.setFromRotationMatrix(this.m);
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
    setting.open = reduced ? 1 : smooth((this.time - 0.3) / 2.8);
    curve.shape(this.places, setting);
    lay(this.places, setting.from, setting.to);
    if (curve.sides) roll(curve.sides.from, curve.sides.radius / Math.max(1e-3, setting.open));

    // First on flat ground, as the plain walk would.
    const i = Math.min(1, Math.floor(p));
    const t = p - i;
    route.read(p, eye, look);
    const { stops } = route;
    eye.z += lerp(this.rests[i].z - stops[i].eye.z, this.rests[i + 1].z - stops[i + 1].eye.z, smooth(t));
    sets.forEach((set, n) => set.part(eye.z - stops[n].position.z, this.rests[n].z - stops[n].position.z, view.portrait ? 1.6 : (curve.lane ?? 2.6)));
    this.focus.copy(look);

    // Then moved with the ground it is over, and turned with it: the ground bends evenly, so nothing else has to
    // happen between two stops, and the turning is as even as the going.
    this.read(-look.z, here);
    side.crossVectors(here.along, here.up).normalize();
    this.lean.x = damp(this.lean.x, pointer.x, 3, dt);
    this.lean.y = damp(this.lean.y, pointer.y, 3, dt);
    this.read(-eye.z, under);
    const { 0: y, 1: pitch, 2: yaw, 3: tip } = this.pose.evaluate(-eye.z);
    camera.position.copy(under.at).addScaledVector(under.up, y);
    this.lie(under, camera.quaternion).multiply(TURN.setFromEuler(BY.set(pitch, yaw, tip, 'YXZ')));

    // The pointer's own camera stands on flat ground and turns the same way.
    this.lie(here, this.tilt);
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
const TURN = new THREE.Quaternion();
const LIFT = new THREE.Quaternion();
const BY = new THREE.Euler();
