import * as THREE from 'three';
import { COLORS, block, mesh, solid } from '../kit';
import { clamp, damp } from '../motion';
import { Mode } from './mode';
import { Burst, GREEN, clock } from './parts';

const GREENISH = new THREE.Color(GREEN);
const DIM = new THREE.Color('#5a5a64');

/** A small drone and a course of rings through the letters and over the year. */
export class Drone extends Mode {
  fov = 58;
  fog: [number, number] = [45, 170];
  reach = 24;
  private body = new THREE.Group();
  private rotors: THREE.Object3D[] = [];
  private rings: { mesh: THREE.Mesh; at: THREE.Vector3; ahead: THREE.Vector3; hit: number }[] = [];
  private shadow: THREE.Mesh;
  private at = new THREE.Vector3();
  private before = new THREE.Vector3();
  private yaw = 0;
  private pitch = 0;
  private roll = 0;
  private speed = 0;
  private next = 0;
  private began = 0;
  private took = 0;
  private burst = new Burst(GREEN, 120);
  private eye = new THREE.Vector3();
  private look = new THREE.Vector3();

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    if (this.w.view.portrait) this.fov = 70;
    const metal = solid({ color: '#2a2a31', metal: 0.7, rough: 0.35 });
    const hull = mesh(block(0.62, 0.24, 0.95, 0.09).translate(0, -0.12, 0), metal);
    this.body.add(hull);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      const arm = mesh(block(0.74, 0.07, 0.1, 0.03), metal);
      arm.position.set(x * 0.42, 0, z * 0.42);
      arm.rotation.y = -Math.atan2(z, x);
      const guard = mesh(new THREE.TorusGeometry(0.36, 0.028, 8, 36).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: COLORS.edge, metalness: 0.7, roughness: 0.3 }));
      guard.position.set(x * 0.68, 0.1, z * 0.68);
      const blade = mesh(new THREE.BoxGeometry(0.62, 0.015, 0.06), new THREE.MeshBasicMaterial({ color: '#8a8a94' }));
      blade.position.copy(guard.position);
      this.rotors.push(blade);
      this.body.add(arm, guard, blade);
    }
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.07, 0.03), new THREE.MeshBasicMaterial({ color: GREEN }));
    tail.position.set(0, 0, 0.49);
    this.body.add(tail);
    this.shadow = new THREE.Mesh(
      new THREE.RingGeometry(0.5, 0.62, 40).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.35, depthWrite: false })
    );
    this.group.add(this.body, this.shadow, this.burst.mesh);

    const course = this.course();
    course.forEach((at, i) => {
      const from = course[Math.max(0, i - 1)];
      const to = course[Math.min(course.length - 1, i + 1)];
      const ahead = to.clone().sub(from).setY((to.y - from.y) * 0.4).normalize();
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(2.1, 0.11, 12, 72),
        new THREE.MeshStandardMaterial({ color: '#2a2a31', metalness: 0.6, roughness: 0.35, emissive: DIM.clone() })
      );
      ring.castShadow = true;
      ring.position.copy(at);
      ring.lookAt(at.clone().add(ahead));
      this.rings.push({ mesh: ring, at, ahead, hit: 0 });
      this.group.add(ring);
    });
  }

  private course() {
    const { stops } = this.w.route;
    const on = (i: number, x: number, y: number, z: number) =>
      new THREE.Vector3(x, 0, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), stops[i].yaw).add(stops[i].position).setY(y);
    return [
      on(0, 1, 3.4, 12),
      // Between the letters and the coin.
      on(0, 4.2, 3.6, 3),
      on(0, 5, 6.5, -9),
      on(0, 12, 9.5, -19),
      on(1, 2, 6, 14),
      on(1, 3, 3.4, 2.2 + 4.4),
      on(1, 3.05, 4, -2.5),
      on(1, 2, 8, -13),
      on(1, 9, 12, -24),
      on(2, 14, 10, 12),
      on(2, 9, 4.6, 6.4),
      on(2, 0, 3.6, 5.8),
      on(2, -9, 4.6, 6),
      on(2, -16, 9, -2),
      on(2, -5, 10, -9),
      on(2, 6, 9.5, -2)
    ];
  }

  start() {
    const [first] = this.rings;
    this.at.copy(first.at).addScaledVector(first.ahead, -17).setY(3.2);
    this.yaw = Math.atan2(first.ahead.x, -first.ahead.z);
    this.pitch = this.roll = this.speed = this.next = this.began = this.took = this.time = 0;
    this.over = false;
    for (const r of this.rings) r.hit = 0;
    this.aim(0);
    this.eye.copy(this.look).addScaledVector(first.ahead, -9);
  }

  private aim(back: number) {
    const f = new THREE.Vector3(Math.sin(this.yaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.yaw) * Math.cos(this.pitch));
    this.look.copy(this.at).addScaledVector(f, 5).setY(this.at.y + 0.9 + f.y * 3);
    return new THREE.Vector3().copy(this.at).addScaledVector(f, -back).setY(this.at.y + 1.9 - f.y * back * 0.55);
  }

  update(dt: number) {
    const { controls: c, camera, ground, sound } = this.w;
    this.time += dt;
    const fast = c.has('ShiftLeft', 'ShiftRight') ? 1.55 : 1;
    // Hovers until the first touch, so there is time to look round.
    if (!this.began && (c.x || c.y || c.has('Space'))) this.began = this.time;
    this.speed = damp(this.speed, this.began && !this.over ? 12.5 * fast * (1 - 0.35 * Math.abs(this.roll)) : 0, 1.6, dt);
    this.roll = damp(this.roll, c.x, 6, dt);
    this.pitch = damp(this.pitch, c.y * 0.52, 4, dt);
    this.yaw += this.roll * 2 * dt;
    this.before.copy(this.at);
    this.at.x += Math.sin(this.yaw) * Math.cos(this.pitch) * this.speed * dt;
    this.at.z -= Math.cos(this.yaw) * Math.cos(this.pitch) * this.speed * dt;
    this.at.y = clamp(this.at.y + Math.sin(this.pitch) * this.speed * dt, 0.7, 24);
    // Things in the way push it aside; low ones it slides over.
    const probe = this.at.clone().setY(this.at.y - 0.4);
    if (ground.push(probe, 0.75, 0.35, 0.8)) {
      this.at.x = probe.x;
      this.at.z = probe.z;
      if (this.speed > 9) sound.thud();
      this.speed *= Math.exp(-dt * 9);
    }
    const floor = ground.heightAt(this.at.x, this.at.z, 0.4, this.at.y);
    if (this.at.y < floor + 0.55) this.at.y = damp(this.at.y, floor + 0.55, 20, dt);

    const hover = Math.sin(this.time * 2.6) * 0.06;
    this.body.position.copy(this.at).setY(this.at.y + hover);
    this.body.rotation.set(this.pitch * 0.55 - (this.speed / 12.5) * 0.2, -this.yaw, -this.roll * 0.65, 'YXZ');
    this.rotors.forEach((r, i) => (r.rotation.y += dt * 46 * (i % 2 ? 1 : -1)));
    this.shadow.position.set(this.at.x, floor + 0.05, this.at.z);

    const goal = this.rings[this.next];
    if (goal) {
      const a = this.before.clone().sub(goal.at).dot(goal.ahead);
      const b = this.at.clone().sub(goal.at).dot(goal.ahead);
      // Either way through counts.
      if (a * b <= 0 && a !== b) {
        const through = this.before.clone().lerp(this.at, a / (a - b));
        if (through.distanceTo(goal.at) < 2.6) {
          goal.hit = 1;
          this.next++;
          this.burst.at(goal.at, 26, 8);
          sound.got(this.next);
          if (this.next === this.rings.length) {
            this.over = true;
            sound.win();
          }
        }
      }
    }
    if (this.began && !this.over) this.took = this.time - this.began;
    this.rings.forEach((r, i) => {
      const material = r.mesh.material as THREE.MeshStandardMaterial;
      const on = i === this.next;
      const target = on ? 1 : 0;
      r.hit = r.hit > 0 ? Math.max(0.001, r.hit - dt * 1.6) : 0;
      material.emissive.copy(DIM).multiplyScalar(i < this.next ? 0.12 : 0.6).lerp(GREENISH, target);
      material.emissiveIntensity = on ? 1.1 + Math.sin(this.time * 5) * 0.3 : 0.6;
      r.mesh.scale.setScalar(damp(r.mesh.scale.x, (on ? 1.08 : 1) + r.hit * 0.5, 9, dt));
    });
    this.burst.update(dt);

    const from = this.aim(camera.aspect < 0.85 ? 8 : 6);
    this.eye.lerp(from, 1 - Math.exp(-7 * dt));
    this.eye.y = Math.max(this.eye.y, 0.8);
    camera.position.copy(this.eye);
    camera.up.set(Math.cos(this.yaw) * this.roll * 0.16, 1, Math.sin(this.yaw) * this.roll * 0.16).normalize();
    camera.lookAt(this.look);
    camera.up.set(0, 1, 0);
    this.focus.copy(this.at).setY(0).addScaledVector(new THREE.Vector3(Math.sin(this.yaw), 0, -Math.cos(this.yaw)), 9);
    this.say({
      goal: 'Fly through the green rings',
      score: `${this.next}/${this.rings.length}  ${clock(this.took)}`,
      done: this.over ? `Course finished in ${this.took.toFixed(1)} s` : undefined
    });
  }
}
