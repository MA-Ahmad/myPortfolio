import * as THREE from 'three';
import { angleTo, Beacon } from './parts';
import { clamp, damp } from '../motion';
import { Mode } from './mode';

const EYE = 1.75;

/** At eye level: the letters are three times your height, and you go where you like. */
export class Street extends Mode {
  fov = 62;
  near = 0.12;
  fog: [number, number] = [26, 105];
  private at = new THREE.Vector3();
  private speed = new THREE.Vector2();
  private yaw = 0;
  private turn = 0;
  private pitch = 0;
  private look = 0;
  private stride = 0;
  private target: THREE.Vector3 | null = null;
  private lit: string | null = null;
  private beacons = this.w.route.stops.map((s) => {
    const to = s.eye.clone().sub(s.look).setY(0).normalize();
    const p = s.look.clone().addScaledVector(to, 7.5);
    const beacon = new Beacon(p.x, p.z);
    this.group.add(beacon.mesh);
    return beacon;
  });

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    if (this.w.view.portrait) this.fov = 76;
  }

  start() {
    const [first] = this.w.route.stops;
    this.at.set(first.eye.x + 1, 0, first.eye.z - 2);
    this.speed.set(0, 0);
    this.yaw = this.turn = 0.04;
    this.pitch = this.look = 0.06;
    this.target = null;
    this.over = false;
    for (const b of this.beacons) b.on = true;
  }

  tap(x: number, y: number) {
    const id = this.pick(x, y);
    if (id) return this.w.select(id);
    const p = this.floorAt(x, y);
    if (p && p.distanceTo(this.at) < 60) this.target = p;
  }

  update(dt: number) {
    const { controls: c, camera, ground } = this.w;
    this.time += dt;
    const drag = c.takeDrag();
    if (!c.touch) {
      this.turn += drag.x * 0.0042;
      this.look = clamp(this.look + drag.y * 0.0032, -0.7, 0.8);
    }
    let side = 0;
    let ahead = c.y;
    if (c.touch) this.turn += c.x * 1.7 * dt;
    else {
      // Arrows turn, A and D step sideways.
      side = (c.has('KeyD') ? 1 : 0) - (c.has('KeyA') ? 1 : 0);
      this.turn += ((c.has('ArrowRight') ? 1 : 0) - (c.has('ArrowLeft') ? 1 : 0)) * 1.9 * dt;
    }
    if (side || ahead) this.target = null;
    if (this.target) {
      const dx = this.target.x - this.at.x;
      const dz = this.target.z - this.at.z;
      const far = Math.hypot(dx, dz);
      if (far < 0.6) this.target = null;
      else {
        this.turn += angleTo(this.turn, Math.atan2(dx, -dz)) * Math.min(1, dt * 3);
        ahead = Math.min(1, far / 2);
      }
    }
    this.yaw = damp(this.yaw, this.turn, 14, dt);
    this.pitch = damp(this.pitch, this.look, 14, dt);
    const long = Math.max(1, Math.hypot(side, ahead));
    const pace = c.has('ShiftLeft', 'ShiftRight') ? 14 : 8.5;
    this.speed.x = damp(this.speed.x, (side / long) * pace, 9, dt);
    this.speed.y = damp(this.speed.y, (ahead / long) * pace, 9, dt);
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    this.at.x += (this.speed.x * cos + this.speed.y * sin) * dt;
    this.at.z += (this.speed.x * sin - this.speed.y * cos) * dt;
    if (ground.push(this.at, 0.75, 0.4, 3) && this.target) this.target = null;
    const step = ground.heightAt(this.at.x, this.at.z, 0.2, this.at.y + 0.5);
    this.at.y = damp(this.at.y, step, 10, dt);

    const going = this.speed.length() / 8.5;
    this.stride += this.speed.length() * dt * 1.25;
    const bob = this.w.reduced ? 0 : going * 0.055;
    camera.position.set(this.at.x, this.at.y + EYE + Math.abs(Math.sin(this.stride)) * bob, this.at.z);
    camera.rotation.set(-this.pitch, -this.yaw, this.w.reduced ? 0 : Math.sin(this.stride) * bob * 0.06, 'YXZ');
    this.focus.set(this.at.x + sin * 12, 0, this.at.z - cos * 12);

    this.beacons.forEach((b) => {
      if (b.on && Math.hypot(b.mesh.position.x - this.at.x, b.mesh.position.z - this.at.z) < 2.6) {
        b.on = false;
        this.w.sound.win();
      }
      b.update(dt);
    });
    const found = this.beacons.filter((b) => !b.on).length;
    this.lit = c.at.inside && !c.down && !c.touch ? this.pick(c.at.x, c.at.y) : null;
    this.w.renderer.domElement.style.cursor = this.lit ? 'pointer' : 'grab';
    this.say({
      goal: 'Walk into the three lights',
      score: `${found}/3`,
      done: found === 3 ? 'You walked the whole way' : undefined
    });
  }
  get pointed() {
    return this.lit;
  }
}
