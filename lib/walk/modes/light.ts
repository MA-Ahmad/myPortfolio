import * as THREE from 'three';
import { SHADES } from '../city';
import { clamp, damp } from '../motion';
import { Mode } from './mode';
import { Beacon, Burst, GREEN, Roller, angleTo } from './parts';

const GLOW = 5.2;

/** The walk as a model seen from above: roll through the dark city and every roof you pass lights up. */
export class Light extends Mode {
  // A long lens from far away, so it reads as a model with no vanishing point.
  fov = 11;
  near = 20;
  fog: [number, number] = [190, 330];
  reach = 34;
  private me = new Roller(this.w.avatar, 1.25);
  private at = new THREE.Vector3();
  private yaw = 0;
  private speed = 0;
  private cam = new THREE.Vector3();
  private zoom = 1;
  private lit: Float32Array;
  private goal: Uint8Array;
  private live = new Set<number>();
  private cells = new Map<string, number[]>();
  private count = 0;
  private burst = new Burst(GREEN, 120);
  private target: THREE.Vector3 | null = null;
  private floods: { x: number; z: number; r: number; max: number }[] = [];
  private beacons: Beacon[];
  private shade = new THREE.Color();
  private tone = [0, 1, 2, 3, 4].map((l) => new THREE.Color(['#0e4429', '#0e4429', '#006d32', '#26a641', '#39d353'][l]).multiplyScalar(1.5));
  private stepped = 0;

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    const { blocks } = this.w.city;
    this.lit = new Float32Array(blocks.length);
    this.goal = new Uint8Array(blocks.length);
    blocks.forEach((b, i) => {
      const k = `${Math.floor(b.x / 8)},${Math.floor(b.z / 8)}`;
      const list = this.cells.get(k);
      if (list) list.push(i);
      else this.cells.set(k, [i]);
    });
    this.beacons = this.w.route.stops.map((s) => {
      const p = s.look.clone().addScaledVector(s.eye.clone().sub(s.look).setY(0).normalize(), 8);
      const beacon = new Beacon(p.x, p.z, 1.6, GREEN, 18);
      this.group.add(beacon.mesh);
      return beacon;
    });
    this.group.add(this.me.group, this.burst.mesh);
  }

  start() {
    const [first] = this.w.route.stops;
    this.at.set(first.look.x - 13, 0, first.look.z + 16);
    this.yaw = 0.6;
    this.speed = this.count = this.time = 0;
    this.over = false;
    this.target = null;
    this.floods = [];
    this.goal.fill(0);
    this.lit.fill(0);
    this.live.clear();
    this.w.city.blocks.forEach((b, i) => this.w.city.mesh.setColorAt(i, SHADES[b.level]));
    this.w.city.mesh.instanceColor!.needsUpdate = true;
    for (const b of this.beacons) b.on = true;
    this.cam.copy(this.at);
  }

  tap(x: number, y: number) {
    this.target = this.floorAt(x, y);
  }

  private light(x: number, z: number, r: number) {
    const { blocks } = this.w.city;
    const n = Math.ceil(r / 8);
    const cx = Math.floor(x / 8);
    const cz = Math.floor(z / 8);
    for (let i = cx - n; i <= cx + n; i++) {
      for (let k = cz - n; k <= cz + n; k++) {
        for (const at of this.cells.get(`${i},${k}`) ?? []) {
          if (this.goal[at]) continue;
          const b = blocks[at];
          if (Math.hypot(b.x - x, b.z - z) > r) continue;
          this.goal[at] = 1;
          this.live.add(at);
          this.count++;
        }
      }
    }
  }

  update(dt: number) {
    const { controls: c, camera, ground, sound, city } = this.w;
    this.time += dt;
    // Screen directions: up is up the picture.
    const turn = Math.PI / 4 - 0.35;
    let wish = new THREE.Vector2(c.x, c.y);
    if (wish.length() > 0.1) this.target = null;
    if (this.target) {
      const d = new THREE.Vector2(this.target.x - this.at.x, this.target.z - this.at.z);
      if (d.length() < 1) this.target = null;
      else wish = new THREE.Vector2(Math.cos(turn) * d.x - Math.sin(turn) * d.y, -(Math.sin(turn) * d.x + Math.cos(turn) * d.y)).normalize();
    }
    const push = Math.min(1, wish.length());
    if (push > 0.1) {
      const dx = wish.x * Math.cos(turn) - wish.y * Math.sin(turn);
      const dz = -wish.x * Math.sin(turn) - wish.y * Math.cos(turn);
      const off = angleTo(this.yaw, Math.atan2(dx, -dz));
      this.yaw += off * (1 - Math.exp(-dt * 7));
    }
    this.speed = damp(this.speed, push > 0.1 ? 17 * push : 0, 4, dt);
    this.at.x += Math.sin(this.yaw) * this.speed * dt;
    this.at.z -= Math.cos(this.yaw) * this.speed * dt;
    // It rides over the roofs, but goes round the letters and the bars.
    if (ground.push(this.at, 1.1, 3.4, 30)) this.speed *= Math.exp(-dt * 3);
    const floor = Math.max(ground.heightAt(this.at.x, this.at.z, 0.3, this.at.y + 3.4), 0);
    this.at.y = damp(this.at.y, floor, floor > this.at.y ? 18 : 9, dt);
    this.me.group.position.copy(this.at);
    this.me.group.rotation.y = -this.yaw;
    this.me.update(dt, this.speed * dt, 0);

    const before = this.count;
    this.light(this.at.x, this.at.z, GLOW);
    this.beacons.forEach((b) => {
      const p = b.mesh.position;
      if (b.on && Math.hypot(p.x - this.at.x, p.z - this.at.z) < 3.2) {
        b.on = false;
        this.burst.at(p.clone().setY(1), 40, 11);
        this.floods.push({ x: p.x, z: p.z, r: 4, max: 42 });
        sound.win();
      }
      b.update(dt);
    });
    const all = city.blocks.length;
    if (!this.over && this.beacons.every((b) => !b.on) && this.count / all > 0.5 && !this.floods.length) {
      this.over = true;
      this.floods.push({ x: this.at.x, z: this.at.z, r: 0, max: 260 });
      sound.win();
    }
    for (const f of this.floods) {
      f.r += dt * 30;
      this.light(f.x, f.z, Math.min(f.r, f.max));
      this.w.city.wave.value.set(f.x, f.z, f.r, 1.6 * clamp(1 - f.r / f.max));
    }
    this.floods = this.floods.filter((f) => f.r < f.max);
    if (!this.floods.length) this.w.city.wave.value.w = 0;
    if (this.count > before && (this.stepped += this.count - before) > 14) {
      this.stepped = 0;
      sound.step(Math.floor(this.count / 40) % 12, 0.07, 0.35);
    }
    this.live.forEach((i) => {
      const k = (this.lit[i] = Math.min(1, this.lit[i] + dt * 3.2));
      const { level } = city.blocks[i];
      // Flares white-green, then settles to its own green.
      this.shade.copy(SHADES[level]).lerp(this.tone[level], k).multiplyScalar(1 + Math.sin(k * Math.PI) * 1.4);
      city.mesh.setColorAt(i, this.shade);
      if (k >= 1) this.live.delete(i);
    });
    city.mesh.instanceColor!.needsUpdate = true;

    const tall = camera.aspect < 0.85;
    this.zoom = clamp(this.zoom * Math.exp(c.takeWheel() * 0.001), 0.65, 2.2);
    this.cam.x = damp(this.cam.x, this.at.x + Math.sin(this.yaw) * this.speed * 0.35, 2.6, dt);
    this.cam.z = damp(this.cam.z, this.at.z - Math.cos(this.yaw) * this.speed * 0.35, 2.6, dt);
    const far = (tall ? 265 : 205) * this.zoom;
    const flat = Math.cos(0.72) * far;
    camera.position.set(this.cam.x + Math.sin(turn) * flat, Math.sin(0.72) * far, this.cam.z + Math.cos(turn) * flat);
    camera.lookAt(this.cam.x, 1, this.cam.z);
    const fog = this.w.scene.fog as THREE.Fog;
    fog.near = far * 1.02;
    fog.far = far * 1.65;
    this.focus.set(this.cam.x, 0, this.cam.z);
    this.burst.update(dt);
    const found = this.beacons.filter((b) => !b.on).length;
    this.say({
      goal: found < 3 ? 'Light up the city, reach the three beacons' : 'Light half of the city',
      score: `${Math.round((this.count / all) * 100)}%  ${found}/3`,
      done: this.over ? 'The whole city is lit' : undefined
    });
  }

  leave() {
    const { city } = this.w;
    city.blocks.forEach((b, i) => city.mesh.setColorAt(i, SHADES[b.level]));
    city.wave.value.set(0, 0, 0, 0);
  }
}
