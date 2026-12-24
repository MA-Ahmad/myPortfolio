import * as THREE from 'three';
import { bend, bendAt } from './bend';
import { damp, smooth } from '../motion';
import { Mode } from './mode';

/** The walk as it was, in a city whose streets roll up over your head. */
export class Fold extends Mode {
  static bent = true;
  scrolls = true;
  fog: [number, number] = [70, 270];
  reach = 18;
  private look = new THREE.Vector3();
  private lean = { x: 0, y: 0 };
  private lift = 0;

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    this.fov = this.w.view.fov + (this.w.view.portrait ? 9 : 17);
  }

  start() {
    this.time = 0;
    this.w.progress.jump(0);
    const far = this.w.route.stops[0].eye.distanceTo(this.w.route.stops[0].look);
    bend.value.set(0, this.w.view.portrait ? 30 : 28, 1, far + 5);
  }

  update(dt: number) {
    const { camera, route, progress, controls: c, view } = this.w;
    this.time += dt;
    route.read(progress.value, camera.position, this.look);
    // The street comes up as the view opens, then breathes a little.
    bend.value.x = this.w.reduced ? 1 : 0.01 + 0.99 * smooth((this.time - 0.5) / 3.6) + Math.sin(this.time * 0.35) * 0.025;
    bend.value.w = damp(bend.value.w, camera.position.distanceTo(this.look) + 5, 3, dt);
    this.lean.x = damp(this.lean.x, c.at.inside ? c.at.x : 0, 3, dt);
    this.lean.y = damp(this.lean.y, c.at.inside ? c.at.y : 0, 3, dt);
    bendAt(camera.position);
    camera.lookAt(this.look);
    camera.rotateY(-this.lean.x * 0.08);
    // Looks up at the city overhead between stops.
    const between = Math.abs(progress.value - Math.round(progress.value)) * 2;
    this.lift = damp(this.lift, (view.portrait ? 0.12 : 0.15) + between * 0.22, 3, dt);
    camera.rotateX(this.lift - this.lean.y * 0.12);
    this.focus.copy(this.look);
    this.say({ goal: 'Scroll, and the city rolls over you', score: `${Math.round(progress.value) + 1}/3` });
  }
}
