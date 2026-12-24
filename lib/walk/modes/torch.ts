import * as THREE from 'three';
import { clamp, damp, smooth } from '../motion';
import { solid, block, mesh } from '../kit';
import { Mode } from './mode';
import { Burst, GREEN } from './parts';

type Lost = { mesh: THREE.Mesh; stop: number; at: THREE.Vector3; found: number; seen: number };

/** The walk with the power out. Your pointer is a torch; find what is hidden and the lights come back. */
export class Torch extends Mode {
  scrolls = true;
  points = true;
  fog: [number, number] = [34, 140];
  reach = 18;
  private look = new THREE.Vector3();
  private lamp = new THREE.SpotLight('#fff3dc', 0, 120, 0.2, 0.55, 1.1);
  private aim = new THREE.Vector2(0.25, 0.1);
  private lost: Lost[] = [];
  private lights = [0, 0, 0];
  private burst = new Burst();
  private aimed = false;
  private wait = 0;
  private spill = new THREE.PointLight(GREEN, 0, 9, 1.6);
  private tip = new THREE.Vector3();

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    this.fov = this.w.view.fov;
    this.lamp.castShadow = true;
    this.lamp.shadow.mapSize.setScalar(1024);
    this.lamp.shadow.bias = -0.0006;
    this.lamp.shadow.normalBias = 0.04;
    this.lamp.shadow.camera.near = 2;
    const { stops } = this.w.route;
    const { portrait } = this.w.view;
    // Beside, behind and on top of things, but always somewhere the camera can see.
    const places: [number, number, number][][] = portrait
      ? [
          [[-3.4, 5.9, 0], [3.9, 0.5, 6], [-3.3, 0.5, 9]],
          [[2.6, 1.55, -9.2], [-2.6, 1.55, 0.6], [2.7, 1.55, 8]],
          [[-3.6, 0.6, -13.5], [3.6, 0.6, 2.4], [2.6, 0.6, 14]]
        ]
      : [
          [[-5.4, 5.85, 0], [9.6, 0.5, 0.4], [6.6, 0.5, 4.6]],
          [[-8, 1.6, 1.5], [2.1, 1.6, 0.9], [-1.6, 0.5, 4.2]],
          [[-13.3, 0.5, 1.5], [3.3, 0.5, 4.8], [13.6, 0.5, -1]]
        ];
    places.forEach((list, stop) =>
      list.forEach(([x, y, z]) => {
        const material = solid({ color: '#0b3316', edge: '#0e4a1e', metal: 0, rough: 0.6 });
        material.emissive.set(GREEN);
        const cube = mesh(block(0.7, 0.7, 0.7, 0.08).translate(0, -0.35, 0), material);
        const at = new THREE.Vector3(x, y, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), stops[stop].yaw).add(stops[stop].position).setY(y);
        cube.position.copy(at);
        this.lost.push({ mesh: cube, stop, at, found: 0, seen: 0 });
        this.group.add(cube);
      })
    );
    this.group.add(this.lamp, this.lamp.target, this.burst.mesh, this.spill);
  }

  start() {
    this.time = 0;
    this.over = false;
    this.lights = [0, 0, 0];
    this.w.progress.jump(0);
    for (const l of this.lost) l.found = l.seen = 0;
  }

  tap(x: number, y: number) {
    const { camera, renderer, sound } = this.w;
    const el = renderer.domElement;
    let best: Lost | null = null;
    let near = this.w.controls.touch ? 46 : 34;
    for (const l of this.lost) {
      if (l.found || l.stop !== Math.round(this.w.progress.value)) continue;
      const p = l.at.clone().project(camera);
      const far = Math.hypot(((p.x - x) / 2) * el.clientWidth, ((p.y + y) / 2) * el.clientHeight);
      if (far < near) {
        near = far;
        best = l;
      }
    }
    if (best) {
      best.found = 1e-3;
      this.burst.at(best.at, 24, 6);
      const here = this.lost.filter((l) => l.stop === best.stop && l.found).length;
      sound.got(here * 2);
      if (here === 3) sound.win();
      return;
    }
    const id = this.pick(x, y);
    if (id && this.lights[Math.round(this.w.progress.value)] > 0.5) this.w.select(id);
  }

  update(dt: number) {
    const { camera, route, progress, controls: c, scene, key, rim } = this.w;
    this.time += dt;
    route.read(progress.value, camera.position, this.look);
    camera.lookAt(this.look);
    this.focus.copy(this.look);

    const here = clamp(Math.round(progress.value), 0, 2);
    this.lights.forEach((v, i) => {
      const all = this.lost.every((l) => l.stop !== i || l.found);
      this.lights[i] = damp(v, all ? 1 : 0, 2.2, dt);
    });
    const i = clamp(Math.floor(progress.value), 0, 1);
    const t = smooth(progress.value - i);
    const power = this.lights[i] * (1 - t) + this.lights[i + 1] * t;
    // Lamps come on with a flicker.
    const flicker = power > 0.02 && power < 0.6 ? 0.65 + 0.35 * Math.sin(this.time * 41) * Math.sin(this.time * 17) : 1;
    key.intensity = 0.015 + 2.6 * power * flicker;
    rim.intensity = 0.12 + 1.1 * power * flicker;
    scene.environmentIntensity = 0.05 + 0.8 * power * flicker;

    this.aimed ||= c.at.inside;
    // On touch the torch stays where the finger left it.
    const wander = c.touch ? !this.aimed : !c.at.inside;
    const tx = wander ? Math.sin(this.time * 0.6) * 0.45 : c.at.x;
    const ty = wander ? Math.sin(this.time * 0.9) * 0.22 : c.at.y;
    this.aim.x = damp(this.aim.x, tx, 14, dt);
    this.aim.y = damp(this.aim.y, ty, 14, dt);
    this.tip.set(this.aim.x, -this.aim.y, 0.5).unproject(camera).sub(camera.position).normalize();
    this.lamp.position.copy(camera.position).add(new THREE.Vector3(2.4, 1.6, 0).applyQuaternion(camera.quaternion));
    const far = camera.position.distanceTo(this.look);
    this.lamp.target.position.copy(camera.position).addScaledVector(this.tip, far);
    this.lamp.angle = this.w.view.portrait ? 0.105 : 0.15;
    this.lamp.intensity = (1 - power * 0.8) * 46 * Math.pow(far, 0.75);

    let glow = 0;
    for (const l of this.lost) {
      const to = l.at.clone().sub(camera.position).normalize();
      const lit = smooth((Math.cos(0.03) - (1 - to.dot(this.tip)) * 1 - Math.cos(0.17)) / (Math.cos(0.03) - Math.cos(0.17)));
      l.seen = damp(l.seen, l.found ? 0 : lit, 10, dt);
      if (l.found) l.found = Math.min(1, l.found + dt * 2.4);
      const k = l.found ? 1 + Math.sin(l.found * Math.PI) * 0.8 - l.found : 1;
      l.mesh.scale.setScalar(Math.max(0.0001, k));
      l.mesh.rotation.y += dt * (0.7 + l.found * 14);
      l.mesh.position.y = l.at.y + l.found * 2.2;
      // A breath of its own light, so a patient eye can spot it in the dark.
      const breath = 0.006 + 0.035 * Math.max(0, Math.sin(this.time * 1.3 + l.at.x));
      (l.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = breath + l.seen * 1.3 + l.found;
      if (l.stop === here && l.seen > glow) {
        glow = l.seen;
        this.spill.position.copy(l.at);
      }
    }
    this.spill.intensity = damp(this.spill.intensity, glow * 22, 12, dt);
    this.w.renderer.domElement.style.cursor = glow > 0.6 ? 'pointer' : '';
    this.burst.update(dt);

    const found = this.lost.filter((l) => l.found).length;
    const left = this.lost.filter((l) => l.stop === here && !l.found).length;
    if (found === this.lost.length) this.over = true;
    // With no wheel to scroll, it goes on by itself once the lights are up.
    this.wait = c.touch && !left && here < 2 ? this.wait + dt : 0;
    if (this.wait > 1.8 && progress.target === here) progress.to(here + 1, 2.2);
    this.say({
      goal: left ? `Find ${left} green ${left === 1 ? 'cube' : 'cubes'} in the dark` : here < 2 ? 'Lights on. Scroll to the next stop' : 'Lights on. Go back for the rest',
      score: `${found}/${this.lost.length}`,
      done: this.over ? 'Every light is back on' : undefined
    });
  }

  leave() {
    this.w.key.intensity = 2.6;
    this.w.rim.intensity = 1.2;
    this.w.scene.environmentIntensity = 0.85;
  }
}
