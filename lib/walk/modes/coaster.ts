import * as THREE from 'three';
import { block, mesh, solid } from '../kit';
import { clamp, damp } from '../motion';
import { Mode } from './mode';
import { Burst, Commits } from './parts';

const UP = new THREE.Vector3(0, 1, 0);
const G = 15;
const STEPS = 900;

type Frame = { p: THREE.Vector3; f: THREE.Vector3; u: THREE.Vector3; r: THREE.Vector3 };

/** A rollercoaster through all of it. Gravity sets the speed; lean out of the seat to grab commits. */
export class Coaster extends Mode {
  fov = 72;
  near = 0.15;
  fog: [number, number] = [45, 170];
  reach = 24;
  private frames: Frame[] = [];
  private length: number;
  private s = 0;
  private speed = 6;
  private lean = 0;
  private sway = { x: 0, y: 0 };
  private commits: Commits;
  private burst = new Burst();
  private cart = new THREE.Group();
  private top = 0;
  private laps = 0;
  private quat = new THREE.Quaternion();
  private m = new THREE.Matrix4();

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    const { stops } = this.w.route;
    const on = (i: number, x: number, y: number, z: number) =>
      new THREE.Vector3(x, 0, z).applyAxisAngle(UP, stops[i].yaw).add(stops[i].position).setY(y);
    const points = [
      on(0, -14, 9, 22),
      on(0, -9, 13, 12),
      // Over the top of the letters and down their far side.
      on(0, -3.5, 11, 3),
      on(0, 0, 7.6, -6),
      on(0, 5, 2.2, -15),
      on(0, 13, 2.4, -20),
      on(1, 8, 4.5, 16),
      on(1, 11.5, 3, 7),
      on(1, 11, 3.4, -3),
      on(1, 4, 6, -9),
      on(1, -5, 9, -10),
      on(1, -10.5, 13, -17),
      on(1, -4, 15.5, -26),
      on(2, -16, 13, 14),
      // Down along the front of the year, close to the ground, then up into a loop beside it.
      on(2, -18, 5, 8.6),
      on(2, -9, 1.7, 5.6),
      on(2, 0, 1.5, 5),
      on(2, 9, 1.7, 5.2),
      on(2, 17, 2.4, 5.2),
      on(2, 24, 7, 4.4),
      on(2, 21.5, 13, 3.2),
      on(2, 15.5, 13, 1.8),
      on(2, 13.5, 8.6, 0.4),
      on(2, 18, 7.4, -6),
      on(2, 14, 8.2, -12),
      on(2, 0, 8.6, -9),
      on(2, -14, 10, -7),
      on(2, -24, 11.5, 4),
      on(1, -19, 13.5, -10),
      on(1, -21, 14, 6),
      on(0, -20, 14.6, -14),
      on(0, -22, 12, 8)
    ];
    const curve = new THREE.CatmullRomCurve3(points, true, 'centripetal');
    curve.arcLengthDivisions = 1600;
    this.length = curve.getLength();
    const at = Array.from({ length: STEPS }, (_, i) => curve.getPointAt(i / STEPS));
    const ds = this.length / STEPS;
    const high = Math.max(...at.map((p) => p.y)) + 1.2;
    const wrap = (i: number) => (i + STEPS) % STEPS;
    // The seat's "up" is where the ride presses you: gravity plus the pull of the bend.
    const felt = at.map((p, i) => {
      const a = at[wrap(i - 6)];
      const b = at[wrap(i + 6)];
      const bend = a.clone().add(b).addScaledVector(p, -2).divideScalar((6 * ds) ** 2);
      const v2 = 2 * G * (high - p.y) * 0.62 + 40;
      return UP.clone().multiplyScalar(G).addScaledVector(bend, v2).normalize();
    });
    for (let round = 0; round < 24; round++) {
      const old = felt.map((v) => v.clone());
      felt.forEach((v, i) => v.add(old[wrap(i - 1)]).add(old[wrap(i + 1)]).normalize());
    }
    this.frames = at.map((p, i) => {
      const f = at[wrap(i + 1)].clone().sub(at[wrap(i - 1)]).normalize();
      const r = f.clone().cross(felt[i]).normalize();
      return { p, f, u: r.clone().cross(f).normalize(), r };
    });
    this.build();
    // Commits left and right of the seat, in clusters, always reachable by leaning.
    const spots: THREE.Vector3[] = [];
    for (let i = 0; i < 34; i++) {
      const frame = this.frames[Math.floor(((i + 1.5) / 36) * STEPS)];
      const side = Math.sin(i * 1.9) > 0 ? 1 : -1;
      spots.push(frame.p.clone().addScaledVector(frame.u, 1.45).addScaledVector(frame.r, side * 1.75));
    }
    this.commits = new Commits(spots, 0.42);
    this.group.add(this.commits.group, this.burst.mesh, this.cart);
  }

  private build() {
    const metal = new THREE.MeshStandardMaterial({ color: '#b9b9c4', metalness: 0.85, roughness: 0.28 });
    const dark = new THREE.MeshStandardMaterial({ color: '#2c2c33', metalness: 0.6, roughness: 0.4 });
    for (const side of [-0.62, 0.62]) {
      const line = new THREE.CatmullRomCurve3(this.frames.filter((_, i) => i % 3 === 0).map((f) => f.p.clone().addScaledVector(f.r, side)), true);
      this.group.add(mesh(new THREE.TubeGeometry(line, 900, 0.075, 8, true), metal));
    }
    const spine = new THREE.CatmullRomCurve3(this.frames.filter((_, i) => i % 3 === 0).map((f) => f.p.clone().addScaledVector(f.u, -0.42)), true);
    this.group.add(mesh(new THREE.TubeGeometry(spine, 700, 0.15, 8, true), dark));
    const ties = new THREE.InstancedMesh(new THREE.BoxGeometry(1.3, 0.07, 0.12), dark, STEPS / 3);
    const basis = new THREE.Matrix4();
    for (let i = 0; i < STEPS / 3; i++) {
      const { p, f, u, r } = this.frames[i * 3];
      basis.makeBasis(r, u, f.clone().negate()).setPosition(p.clone().addScaledVector(u, -0.1));
      ties.setMatrixAt(i, basis);
    }
    ties.castShadow = true;
    ties.frustumCulled = false;
    this.group.add(ties);
    // Legs, where nothing stands below.
    const legs: THREE.Matrix4[] = [];
    for (let i = 0; i < STEPS; i += 16) {
      const { p, u } = this.frames[i];
      if (u.y < 0.35) continue;
      const top = p.clone().addScaledVector(u, -0.5);
      if (top.y < 1 || this.w.ground.heightAt(top.x, top.z, 0.35) > 0.9) continue;
      // Nor may one stand in the way of another part of the ride.
      if (this.frames.some((f) => f.p.y < p.y - 1.5 && Math.hypot(f.p.x - top.x, f.p.z - top.z) < 1.9)) continue;
      legs.push(new THREE.Matrix4().makeScale(1, top.y, 1).setPosition(top.x, 0, top.z));
    }
    const posts = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.11, 0.15, 1, 12).translate(0, 0.5, 0), dark, legs.length);
    legs.forEach((m, i) => posts.setMatrixAt(i, m));
    posts.castShadow = true;
    posts.frustumCulled = false;
    this.group.add(posts);
    // The front of the car, seen from its seat.
    const shell = solid({ color: '#17171b', metal: 0.5, rough: 0.35 });
    const nose = mesh(block(1.15, 0.42, 0.7, 0.14), shell);
    nose.position.set(0, 0.05, -1.25);
    const bar = mesh(new THREE.TorusGeometry(0.42, 0.035, 10, 40, Math.PI), new THREE.MeshStandardMaterial({ color: '#c9c9d2', metalness: 0.8, roughness: 0.25 }));
    bar.position.set(0, 0.42, -0.95);
    this.cart.add(nose, bar);
  }

  start() {
    this.s = 2;
    this.speed = 7;
    this.lean = this.laps = this.top = this.time = 0;
    this.over = false;
    this.commits.reset();
  }

  private read(s: number): Frame {
    const k = ((((s / this.length) % 1) + 1) % 1) * STEPS;
    const i = Math.floor(k) % STEPS;
    const t = k - Math.floor(k);
    const a = this.frames[i];
    const b = this.frames[(i + 1) % STEPS];
    const mix = (n: keyof Frame) => a[n].clone().lerp(b[n], t);
    return { p: mix('p'), f: mix('f').normalize(), u: mix('u').normalize(), r: mix('r').normalize() };
  }

  update(dt: number) {
    const { controls: c, camera, sound } = this.w;
    this.time += dt;
    const here = this.read(this.s);
    // Falling speeds it up, climbing slows it, and a chain keeps it from ever stopping.
    this.speed += (-G * 0.62 * here.f.y - this.speed * 0.045 + c.y * 5) * dt;
    this.speed = Math.max(this.speed, damp(this.speed, 7.5, 3, dt));
    this.speed = Math.min(this.speed, 27);
    this.top = Math.max(this.top, this.speed);
    const before = this.s;
    this.s += this.speed * dt;
    if (Math.floor(this.s / this.length) > Math.floor(before / this.length)) {
      this.laps++;
      sound.win();
    }
    this.lean = damp(this.lean, c.x, 7, dt);
    this.sway.x = damp(this.sway.x, c.at.inside && !c.touch ? c.at.x : 0, 4, dt);
    this.sway.y = damp(this.sway.y, c.at.inside && !c.touch ? c.at.y : 0, 4, dt);

    const at = this.read(this.s);
    // Looks a little way along the track, as a rider does.
    const far = this.read(this.s + 5 + this.speed * 0.22);
    const eye = at.p.clone().addScaledVector(at.u, 1.45).addScaledVector(at.r, this.lean * 1.6);
    const ahead = far.p.clone().addScaledVector(far.u, 1.15);
    this.m.lookAt(eye, ahead, at.u);
    this.quat.setFromRotationMatrix(this.m);
    camera.position.copy(eye);
    camera.quaternion.slerp(this.quat, this.time < 0.1 ? 1 : 1 - Math.exp(-14 * dt));
    const settled = camera.quaternion.clone();
    camera.rotateY(-this.sway.x * 0.5);
    camera.rotateX(-this.sway.y * 0.3);
    camera.rotateZ(-this.lean * 0.12);
    const wide = 68 + clamp((this.speed - 8) / 18) * 16 + (camera.aspect < 0.85 ? 10 : 0);
    camera.fov = this.w.reduced ? 70 : damp(camera.fov, wide, 4, dt);
    camera.updateProjectionMatrix();
    this.cart.position.copy(at.p).addScaledVector(at.u, 0.16);
    this.cart.quaternion.setFromRotationMatrix(this.m.makeBasis(at.r, at.u, at.f.clone().negate()));
    this.focus.copy(at.p).addScaledVector(at.f, 10).setY(0);

    for (const p of this.commits.take(eye, 1.15, 1.15)) {
      this.burst.at(p, 8, 3);
      sound.got(this.commits.taken);
    }
    this.commits.update(dt, this.time);
    this.burst.update(dt);
    camera.userData.settled = settled;
    if (this.laps === 1 && !this.over) this.over = true;
    const { taken, at: all } = this.commits;
    this.say({
      goal: 'Lean left and right to grab commits',
      score: `${taken}/${all.length}  ${Math.round(this.speed * 3.6)} km/h`,
      done: this.over ? `${taken} of ${all.length} commits, top speed ${Math.round(this.top * 3.6)} km/h` : undefined
    });
  }
}
