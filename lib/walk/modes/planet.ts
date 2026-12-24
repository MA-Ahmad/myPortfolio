import * as THREE from 'three';
import { bend, bendAt } from './bend';
import { clamp, damp, smooth } from '../motion';
import { Mode } from './mode';
import { Arrow, Burst, Commits, Roller, clock } from './parts';

const RADIUS = 23;
/** The camera follows from a little to the side, so the coin shows its face. */
const ASIDE = 0.5;

/** The whole walk wrapped round a planet you can roll across. */
export class Planet extends Mode {
  static bent = true;
  fov = 46;
  fog: [number, number] = [60, 170];
  reach = 26;
  private me = new Roller(this.w.avatar, 1.05);
  private at = new THREE.Vector3();
  private yaw = 0;
  private view = 0;
  private speed = 0;
  private up = 0;
  private commits: Commits;
  private burst = new Burst();
  private arrow = new Arrow();
  private stars: THREE.Points;
  private took = 0;

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    this.commits = new Commits(scatter(this.w, 24), 0.75);
    const spots = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const z = Math.random() * 2 - 1;
      const a = Math.random() * Math.PI * 2;
      const r = Math.sqrt(1 - z * z);
      spots.set([Math.cos(a) * r * 200, z * 200, Math.sin(a) * r * 200], i * 3);
    }
    const material = new THREE.PointsMaterial({ color: '#c9c9d2', size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.7 });
    material.userData.straight = true;
    this.stars = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(spots, 3)), material);
    this.group.add(this.me.group, this.arrow.mesh, this.commits.group, this.burst.mesh, this.stars);
  }

  start() {
    const [first] = this.w.route.stops;
    this.at.set(first.look.x + 1, 0, first.look.z + 9);
    this.yaw = this.view = 0;
    this.speed = this.took = this.time = 0;
    this.over = false;
    this.commits.reset();
    bend.value.set(0, RADIUS, 0, 0);
  }

  press() {
    if (!this.w.controls.touch && this.at.y < 0.05) this.up = 9;
  }
  tap() {
    if (this.w.controls.touch && this.at.y < 0.05) this.up = 9;
  }

  update(dt: number) {
    const { controls: c, camera, ground, sound } = this.w;
    this.time += dt;
    // The flat world curls up into a ball as the view opens.
    bend.value.x = this.w.reduced ? 1 : 0.02 + 0.98 * smooth(this.time / 2.4);
    const turn = c.x * 2.3 * (this.speed < -0.5 ? -1 : 1);
    this.yaw += turn * dt * clamp(Math.abs(this.speed) / 5, 0.35, 1);
    this.speed = damp(this.speed, c.y > 0 ? c.y * 13 : c.y * 6, c.y ? 2.6 : 1.8, dt);
    const sin = Math.sin(this.yaw);
    const cos = Math.cos(this.yaw);
    this.at.x += sin * this.speed * dt;
    this.at.z -= cos * this.speed * dt;
    if (ground.push(this.at, 1, 0.7, 2)) {
      if (Math.abs(this.speed) > 7) sound.thud();
      this.speed *= Math.exp(-dt * 5);
    }
    const floor = ground.heightAt(this.at.x, this.at.z, 0.2, this.at.y + 0.75);
    this.up -= 24 * dt;
    this.at.y += this.up * dt;
    if (this.at.y < floor) {
      this.at.y = damp(this.at.y, floor, 22, dt);
      this.up = Math.max(0, this.up);
    }
    this.me.group.position.copy(this.at);
    this.me.group.rotation.y = -this.yaw;
    this.me.update(dt, this.speed * dt, -c.x * Math.min(1, Math.abs(this.speed) / 6));

    this.view = damp(this.view, this.yaw, 3.2, dt);
    const tall = camera.aspect < 0.85;
    const back = tall ? 21 : 19;
    const from = this.view - ASIDE;
    camera.position.set(this.at.x - Math.sin(from) * back, this.at.y * 0.4 + (tall ? 19 : 14), this.at.z + Math.cos(from) * back);
    // Bent round the player, not the camera: it stays on top of its planet.
    bendAt(this.at);
    camera.lookAt(this.at.x, this.at.y * 0.4 + (tall ? 1 : 2.6), this.at.z);
    this.focus.copy(this.at).setY(0);
    this.stars.position.copy(camera.position);

    if (!this.over) this.took = this.time;
    const centre = this.at.clone().setY(this.at.y + 1);
    for (const p of this.commits.take(centre, 1.9, 2.4)) {
      this.burst.at(p, 14);
      sound.got(this.commits.taken);
      if (!this.commits.left) {
        this.over = true;
        sound.win();
      }
    }
    this.arrow.update(this.at, this.commits, dt);
    this.commits.update(dt, this.time);
    this.burst.update(dt);
    const { taken, at } = this.commits;
    this.say({
      goal: 'Collect the commits',
      score: `${taken}/${at.length}  ${clock(this.took)}`,
      done: this.over ? `All ${at.length} commits in ${clock(this.took)}` : undefined
    });
  }
}

/** Open spots along the route and round each stop, a few units apart, the same every time. */
export function scatter({ route, ground }: ConstructorParameters<typeof Mode>[0], many: number, high = 1.1) {
  const spots: THREE.Vector3[] = [];
  const at = new THREE.Vector3();
  const eye = new THREE.Vector3();
  const look = new THREE.Vector3();
  const last = route.stops.length - 1;
  for (let i = 0, tries = 0; spots.length < many && tries < 900; tries++) {
    const p = ((i % many) + 0.5) / many;
    route.read(p * last, eye, look);
    const a = tries * 2.4;
    const r = 2 + ((tries * 5.3) % 13);
    at.copy(look).lerp(eye, 0.4).setY(0);
    at.x += Math.cos(a) * r;
    at.z += Math.sin(a) * r;
    if (ground.heightAt(at.x, at.z, 1.3) > 0.05 || spots.some((s) => Math.hypot(s.x - at.x, s.z - at.z) < 4)) continue;
    spots.push(new THREE.Vector3(at.x, high, at.z));
    i++;
  }
  return spots;
}
