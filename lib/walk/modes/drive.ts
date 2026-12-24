import * as THREE from 'three';
import { block, extrude, mesh, solid } from '../kit';
import { clamp, damp } from '../motion';
import { Mode } from './mode';
import { Arrow, Burst, Commits, clock } from './parts';
import { scatter } from './planet';

type Loose = { p: THREE.Vector3; v: THREE.Vector3; q: THREE.Quaternion; w: THREE.Vector3; home: THREE.Vector3; turn: number; free: boolean; still: number };
const SIZE = 0.85;

/** A small car, piles of blocks to drive through, and commits to collect against the clock. */
export class Drive extends Mode {
  fov = 48;
  fog: [number, number] = [40, 135];
  reach = 24;
  private car = new THREE.Group();
  private shell = new THREE.Group();
  private wheels: { hub: THREE.Group; tyre: THREE.Object3D; front: boolean }[] = [];
  private at = new THREE.Vector3();
  private v = new THREE.Vector2();
  private yaw = 0;
  private steer = 0;
  private view = 0;
  private up = 0;
  private commits: Commits;
  private arrow = new Arrow(3);
  private burst = new Burst();
  private dust = new Burst('#77777f', 60);
  private loose: Loose[] = [];
  private boxes: THREE.InstancedMesh;
  private lamp: THREE.SpotLight;
  private began = 0;
  private took = 0;
  private hits = 0;
  private m = new THREE.Matrix4();
  private one = new THREE.Vector3(1, 1, 1);
  private jolt = 0;

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    if (this.w.view.portrait) this.fov = 58;
    this.commits = new Commits(scatter(this.w, 20), 0.7);
    this.build();
    this.boxes = new THREE.InstancedMesh(block(SIZE, SIZE, SIZE, 0.06).translate(0, -SIZE / 2, 0), solid({ color: '#3a3a42', metal: 0.3 }), 0);
    this.pile();
    this.lamp = new THREE.SpotLight('#fff4dd', 260, 34, 0.5, 0.7, 1.8);
    this.group.add(this.car, this.arrow.mesh, this.commits.group, this.burst.mesh, this.dust.mesh, this.boxes, this.lamp, this.lamp.target);
  }

  private build() {
    const paint = solid({ color: '#ececef', edge: '#ffffff', metal: 0.2, rough: 0.32 });
    const dark = solid({ color: '#121216', metal: 0.6, rough: 0.25 });
    const side = new THREE.Shape(
      ([[-1.5, 0.32], [1.5, 0.32], [1.55, 0.78], [0.72, 0.92], [0.28, 1.34], [-0.86, 1.34], [-1.28, 0.95], [-1.55, 0.88]] as [number, number][]).map(
        ([x, y]) => new THREE.Vector2(x, y)
      )
    );
    const body = mesh(extrude(side, 1.36, 0.07), paint);
    body.position.z = -0.68;
    const glass = new THREE.Shape(
      ([[-0.95, 0.9], [0.66, 0.9], [0.24, 1.27], [-0.8, 1.27]] as [number, number][]).map(([x, y]) => new THREE.Vector2(x, y))
    );
    const windows = mesh(extrude(glass, 1.4, 0.02), dark);
    windows.position.z = -0.7;
    const hull = new THREE.Group();
    // Drawn from the side, nose to the right; here the nose points along -z.
    hull.rotation.y = Math.PI / 2;
    hull.add(body, windows);
    const light = (x: number, z: number, color: string) => {
      const l = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.13, 0.05), new THREE.MeshBasicMaterial({ color }));
      l.position.set(x, 0.66, z);
      return l;
    };
    this.shell.add(hull, light(-0.45, -1.55, '#fff6e0'), light(0.45, -1.55, '#fff6e0'), light(-0.45, 1.54, '#ff4a4a'), light(0.45, 1.54, '#ff4a4a'));
    // The back window, bumpers and a plate, since the back is what is seen most.
    const rear = mesh(block(1.12, 0.34, 0.05, 0.02), dark);
    rear.position.set(0, 0.94, 1.12);
    rear.rotation.x = -0.82;
    const plate = mesh(block(0.42, 0.13, 0.03, 0.01), paint);
    plate.position.set(0, 0.42, 1.6);
    for (const z of [-1.5, 1.5]) {
      const bumper = mesh(block(1.44, 0.2, 0.22, 0.05), dark);
      bumper.position.set(0, 0.3, z);
      this.shell.add(bumper);
    }
    const stripe = mesh(block(0.3, 0.02, 1.02, 0.008), new THREE.MeshStandardMaterial({ color: '#39d353', roughness: 0.4 }));
    stripe.position.set(0, 1.335, 0.29);
    this.shell.add(rear, plate, stripe);
    this.car.add(this.shell);
    const rubber = new THREE.MeshStandardMaterial({ color: '#0c0c0e', roughness: 0.8 });
    const metal = new THREE.MeshStandardMaterial({ color: '#b9b9c4', metalness: 0.8, roughness: 0.3 });
    for (const [x, z] of [[-0.72, -0.95], [0.72, -0.95], [-0.72, 0.95], [0.72, 0.95]]) {
      const hub = new THREE.Group();
      const tyre = new THREE.Group();
      tyre.add(mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 28).rotateZ(Math.PI / 2), rubber));
      tyre.add(mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.28, 6).rotateZ(Math.PI / 2), metal));
      hub.position.set(x, 0.36, z);
      hub.add(tyre);
      this.car.add(hub);
      this.wheels.push({ hub, tyre, front: z < 0 });
    }
  }

  /** Walls and pyramids of blocks across the way between the stops. */
  private pile() {
    const { route, ground } = this.w;
    const eye = new THREE.Vector3();
    const look = new THREE.Vector3();
    const next = new THREE.Vector3();
    const spots: { p: THREE.Vector3; turn: number }[] = [];
    [0.22, 0.42, 0.62, 0.8, 1.2, 1.42, 1.62, 1.82].forEach((p, i) => {
      route.read(p, eye, look);
      const at = look.clone().lerp(eye, 0.55).setY(0);
      route.read(p + 0.05, eye, look);
      next.copy(look).lerp(eye, 0.55).sub(at).setY(0).normalize();
      at.addScaledVector(new THREE.Vector3(-next.z, 0, next.x), ((i % 3) - 1) * 4);
      if (ground.heightAt(at.x, at.z, 2.6) < 0.05) spots.push({ p: at, turn: Math.atan2(next.x, -next.z) });
    });
    for (const { p, turn } of spots) {
      const right = new THREE.Vector3(Math.cos(turn), 0, Math.sin(turn));
      for (let row = 0; row < 4; row++) {
        for (let k = 0; k < 4 - row; k++) {
          const home = p.clone().addScaledVector(right, (k - (3 - row) / 2) * (SIZE + 0.05)).setY(SIZE / 2 + row * SIZE);
          this.loose.push({ p: home.clone(), v: new THREE.Vector3(), q: new THREE.Quaternion(), w: new THREE.Vector3(), home, turn: -turn, free: false, still: 0 });
        }
      }
    }
    const { geometry, material } = this.boxes;
    this.boxes = new THREE.InstancedMesh(geometry, material, this.loose.length);
    this.boxes.castShadow = this.boxes.receiveShadow = true;
    this.boxes.frustumCulled = false;
  }

  start() {
    const [first] = this.w.route.stops;
    this.at.set(first.look.x - 1, 0, first.look.z + 13);
    this.v.set(0, 0);
    this.yaw = this.view = 0;
    this.steer = this.up = this.took = this.began = this.time = this.hits = 0;
    this.over = false;
    this.commits.reset();
    for (const b of this.loose) {
      b.p.copy(b.home);
      b.q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), b.turn);
      b.v.set(0, 0, 0);
      b.w.set(0, 0, 0);
      b.free = false;
      b.still = 0;
    }
  }

  update(dt: number) {
    const { controls: c, camera, ground, sound } = this.w;
    this.time += dt;
    if (!this.began && (c.x || c.y)) this.began = this.time;
    this.steer = damp(this.steer, c.x, 8, dt);
    const fx = Math.sin(this.yaw);
    const fz = -Math.cos(this.yaw);
    let along = this.v.x * fx + this.v.y * fz;
    let across = -this.v.x * fz + this.v.y * fx;
    const brake = c.has('Space');
    // Touch has no pedals: a push to the side still drives on.
    const gas = c.touch && c.down ? clamp(c.y > -0.35 ? Math.hypot(c.x, c.y) : c.y, -1, 1) : c.y;
    along += gas * (gas * along < 0 ? 34 : 17) * dt;
    along *= Math.exp(-dt * (0.75 + (gas ? 0 : 0.7)));
    // Tyres hold sideways, less at speed and hardly at all with the handbrake on.
    across *= Math.exp(-dt * (brake ? 1.1 : 5.5));
    if (brake) along *= Math.exp(-dt * 0.9);
    this.yaw += this.steer * clamp(along / 7, -1, 1) * (brake ? 3 : 2.15) * dt;
    const nx = Math.sin(this.yaw);
    const nz = -Math.cos(this.yaw);
    this.v.set(nx * along - nz * across, nz * along + nx * across);
    this.at.x += this.v.x * dt;
    this.at.z += this.v.y * dt;
    const was = this.at.clone();
    if (ground.push(this.at, 1.15, 0.45, 1.6)) {
      const out = new THREE.Vector2(this.at.x - was.x, this.at.z - was.z).normalize();
      const into = this.v.dot(out);
      if (into < 0) {
        this.v.addScaledVector(out, -into * 1.45);
        if (into < -5) {
          sound.thud();
          this.jolt = 1;
          this.dust.at(this.at.clone().addScaledVector(new THREE.Vector3(out.x, 0, out.y), -1).setY(0.6), 10, 4);
        }
      }
    }
    const floor = ground.heightAt(this.at.x, this.at.z, 0.3, this.at.y + 0.5);
    this.up -= 26 * dt;
    this.at.y += this.up * dt;
    if (this.at.y < floor) {
      this.at.y = damp(this.at.y, floor, 26, dt);
      this.up = 0;
    }

    this.blocks(dt);
    this.car.position.copy(this.at);
    this.car.rotation.y = -this.yaw;
    this.jolt = damp(this.jolt, 0, 7, dt);
    this.shell.rotation.z = damp(this.shell.rotation.z, this.steer * clamp(along / 14, -1, 1) * 0.09, 8, dt);
    this.shell.rotation.x = damp(this.shell.rotation.x, gas * 0.035 - this.jolt * 0.1, 8, dt);
    for (const w of this.wheels) {
      if (w.front) w.hub.rotation.y = -this.steer * 0.5;
      w.tyre.rotation.x -= (along * dt) / 0.36;
    }
    if (Math.abs(across) > 3.2 && Math.random() < dt * 40) this.dust.at(this.at.clone().setY(0.15), 1, 2);

    this.view = damp(this.view, this.yaw + across * 0.02, 3.4, dt);
    const tall = camera.aspect < 0.85;
    const back = (tall ? 11.5 : 9.2) + clamp(along / 18, 0, 1) * 1.6;
    camera.position.set(this.at.x - Math.sin(this.view) * back, this.at.y + (tall ? 6.4 : 4.6), this.at.z + Math.cos(this.view) * back);
    // Never inside a roof.
    camera.position.y = Math.max(camera.position.y, ground.heightAt(camera.position.x, camera.position.z, 0.5) + 0.8);
    camera.lookAt(this.at.x + Math.sin(this.view) * 3, this.at.y + 1.1, this.at.z - Math.cos(this.view) * 3);
    this.focus.set(this.at.x + nx * 8, 0, this.at.z + nz * 8);
    this.lamp.position.set(this.at.x + nx * 1.5, this.at.y + 1, this.at.z + nz * 1.5);
    this.lamp.target.position.set(this.at.x + nx * 12, 0, this.at.z + nz * 12);

    if (this.began && !this.over) this.took = this.time - this.began;
    for (const p of this.commits.take(this.at.clone().setY(this.at.y + 1), 2, 2.4)) {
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
    this.dust.update(dt);
    const { taken, at } = this.commits;
    this.say({
      goal: 'Collect the commits, crash through the blocks',
      score: `${taken}/${at.length}  ${clock(this.took)}`,
      done: this.over ? `All ${at.length} in ${clock(this.took)}, ${this.hits} blocks knocked over` : undefined
    });
  }

  private blocks(dt: number) {
    const spin = new THREE.Quaternion();
    let knocked = false;
    const quick = this.v.length();
    for (const b of this.loose) {
      const dx = b.p.x - this.at.x;
      const dz = b.p.z - this.at.z;
      const far = Math.hypot(dx, dz);
      if (far < 1.65 && b.p.y - this.at.y < 1.7 && quick > 0.6) {
        if (!b.free) {
          this.hits++;
          knocked = true;
        }
        b.free = true;
        b.still = 0;
        const k = far || 1;
        b.v.x = this.v.x * 0.95 + (dx / k) * (1 + quick * 0.22);
        b.v.z = this.v.y * 0.95 + (dz / k) * (1 + quick * 0.22);
        b.v.y = Math.max(b.v.y, 1.5 + quick * (0.16 + Math.random() * 0.22));
        b.w.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(quick * 1.1);
        this.v.multiplyScalar(0.985);
      }
      // A block with nothing left under it falls.
      if (!b.free && b.home.y > SIZE) {
        const held = this.loose.filter((o) => !o.free && Math.abs(o.home.y - (b.home.y - SIZE)) < 0.05 && Math.hypot(o.home.x - b.home.x, o.home.z - b.home.z) < SIZE);
        if (held.length < 2) {
          b.free = true;
          b.w.set(Math.random() - 0.5, 0, Math.random() - 0.5);
        }
      }
      if (!b.free || b.still > 0.4) continue;
      b.v.y -= 24 * dt;
      b.p.addScaledVector(b.v, dt);
      const probe = b.p.clone().setY(b.p.y - SIZE / 2);
      if (this.w.ground.push(probe, SIZE / 2, 0.3, SIZE)) {
        b.p.x = probe.x;
        b.p.z = probe.z;
        b.v.x *= -0.3;
        b.v.z *= -0.3;
      }
      const floor = this.w.ground.heightAt(b.p.x, b.p.z, 0, b.p.y + 0.2) + SIZE / 2;
      if (b.p.y < floor) {
        b.p.y = floor;
        b.v.y = b.v.y < -2 ? -b.v.y * 0.32 : 0;
        const grip = Math.exp(-dt * 7);
        b.v.x *= grip;
        b.v.z *= grip;
        b.w.multiplyScalar(Math.exp(-dt * 9));
        // Comes to rest flat on whichever side is lowest.
        if (b.v.length() < 1.4) {
          b.q.slerp(flat(b.q), 1 - Math.exp(-dt * 14));
          b.still += b.v.length() < 0.25 ? dt : 0;
        }
      }
      const turn = b.w.length();
      if (turn > 0.01) b.q.premultiply(spin.setFromAxisAngle(b.w.clone().divideScalar(turn), turn * dt)).normalize();
    }
    if (knocked) this.w.sound.note(90 + Math.random() * 40, 0.25, 0.12, 'square');
    this.loose.forEach((b, i) => this.boxes.setMatrixAt(i, this.m.compose(b.p, b.q, this.one)));
    this.boxes.instanceMatrix.needsUpdate = true;
  }
}

/** The nearest way of lying flat for a cube turned by `q`. */
function flat(q: THREE.Quaternion) {
  const up = new THREE.Vector3(0, 1, 0);
  let best = new THREE.Vector3();
  let most = -1;
  for (const axis of [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)]) {
    const world = axis.applyQuaternion(q);
    if (Math.abs(world.y) > most) {
      most = Math.abs(world.y);
      best = world.y < 0 ? world.negate() : world;
    }
  }
  return new THREE.Quaternion().setFromUnitVectors(best, up).multiply(q);
}
