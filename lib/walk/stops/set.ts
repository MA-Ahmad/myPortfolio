import * as THREE from 'three';
import { clamp, damp, smooth } from '../motion';
import { type SolidMaterial, solid, type SolidOptions } from '../kit';

export type Layout = { portrait: boolean };

/** Something in a stop that can be pointed at and selected. */
export type Thing = {
  id: string;
  /** Moves a little when lit or pressed. */
  body: THREE.Object3D;
  meshes: THREE.Object3D[];
  materials: SolidMaterial[];
  /** Keycaps go down when pressed; everything else lifts slightly when lit. */
  key?: boolean;
  lit: number;
  pressed: number;
};

/** Objects that move aside together, to let the camera through between them and what is on the other side. */
type Door = { side: -1 | 1; parts: { object: THREE.Object3D; x: number }[]; inner: number; front: number };

type Piece = { group: THREE.Group; height: number; order: number; rise?: number };

/** Stops' worth of camera travel between two pieces starting to rise, and for all of them. */
const STAGGER = 0.03;
const STAGGER_ALL = 0.15;

/** How far out of the ground (0-1) a piece is, when the camera is at `away` stops from its set. */
export function risen(away: number, order: number, count: number, early = 0) {
  if (away <= 0) return 1;
  if (away >= 1) return early;
  const travelled = 1 - away;
  const start = 0.12 + (count > 1 ? (order / (count - 1)) * Math.min(STAGGER_ALL, STAGGER * (count - 1)) : 0);
  return early + (1 - early) * smooth((travelled - start) / (0.8 - 0.12 - STAGGER_ALL));
}

/** One stop: objects standing on the ground, which rise out of it as the camera arrives. */
export abstract class StopSet {
  group = new THREE.Group();
  things: Thing[] = [];
  /** Corners of everything that has to be in the frame. */
  points: THREE.Vector3[] = [];
  abstract pitch: number;
  protected pieces: Piece[] = [];
  private away = NaN;
  private doors: Door[] = [];

  /**
   * A part that rises as one. Build it standing on y = 0. It waits under the ground, or only `rise`
   * lower, so what stands on it can be seen whole from the stop before. Never leave a part half
   * sunk while the camera is at rest: it reads as broken.
   */
  protected piece(order: number, x = 0, z = 0, rise?: number) {
    const group = new THREE.Group();
    const holder = new THREE.Group();
    holder.position.set(x, 0, z);
    holder.add(group);
    this.group.add(holder);
    this.pieces.push({ group, height: 0, order, rise });
    return group;
  }

  protected door(side: -1 | 1, ...objects: THREE.Object3D[]) {
    this.doors.push({ side, parts: objects.map((object) => ({ object, x: object.position.x })), inner: 0, front: 0 });
  }

  /** Moves everything aside that is in the way of a camera at `z` (in the set's own space). `rest` is where it stands at this stop. */
  part(z: number, rest: number, lane: number) {
    for (const door of this.doors) {
      const clear = door.front + 3;
      const begin = Math.min(clear + 15, rest - 1);
      const shift = Math.max(0, lane + door.inner) * door.side * smooth(clamp((begin - z) / (begin - clear)));
      for (const { object, x } of door.parts) object.position.x = x + shift;
    }
  }

  protected thing(id: string, body: THREE.Object3D, meshes: THREE.Mesh[], key = false) {
    // Whatever moves it, moves it from where it was built.
    body.userData.y ??= body.position.y;
    const materials = meshes.map((m) => m.material as SolidMaterial).filter((m) => m.lit);
    this.things.push({ id, body, meshes, materials: Array.from(new Set(materials)), key, lit: 0, pressed: 0 });
  }

  protected solid = (options?: SolidOptions) => solid(options);

  /** Call once everything is built and its text is laid out. */
  measure() {
    for (const door of this.doors) for (const { object, x } of door.parts) object.position.x = x;
    this.group.updateMatrixWorld(true);
    const inverse = this.group.matrixWorld.clone().invert();
    const box = new THREE.Box3();
    this.points = this.extraPoints();
    for (const piece of this.pieces) {
      piece.height = 0;
      piece.group.traverse((o) => {
        const m = o as THREE.Mesh;
        if (!m.geometry || !m.visible || m.userData.unframed) return;
        m.geometry.computeBoundingBox();
        box.copy(m.geometry.boundingBox!);
        if (box.isEmpty()) return;
        const toSet = inverse.clone().multiply(m.matrixWorld);
        for (let i = 0; i < 8; i++) {
          const p = new THREE.Vector3(
            i & 1 ? box.max.x : box.min.x,
            i & 2 ? box.max.y : box.min.y,
            i & 4 ? box.max.z : box.min.z
          ).applyMatrix4(toSet);
          this.points.push(p);
          piece.height = Math.max(piece.height, p.y);
        }
      });
    }
    // How far each door reaches over the middle, and where it stands.
    for (const door of this.doors) {
      const all = new THREE.Box3();
      for (const { object } of door.parts) all.union(box.setFromObject(object));
      all.applyMatrix4(inverse);
      door.inner = door.side < 0 ? all.max.x : -all.min.x;
      door.front = all.max.z;
    }
  }
  protected extraPoints(): THREE.Vector3[] {
    return [];
  }

  /** `away` is how many stops ahead of the camera this set is; negative once passed. */
  update(away: number, dt: number, lit: string | null, pressed: string | null) {
    if (away !== this.away) {
      this.away = away;
      for (const p of this.pieces) {
        const k = risen(away, p.order, this.pieces.length);
        p.group.position.y = -(p.rise ?? p.height + 0.2) * (1 - k);
      }
      this.onAway(clamp(away, -1, 2));
    }
    for (const t of this.things) {
      t.lit = damp(t.lit, t.id === lit ? 1 : 0, 12, dt);
      t.pressed = damp(t.pressed, t.id === pressed ? 1 : 0, 30, dt);
      for (const m of t.materials) m.lit.value = t.lit;
      t.body.position.y = (t.body.userData.y) + (t.key ? t.lit * 0.04 - t.pressed * 0.24 : t.lit * 0.12);
    }
  }
  protected onAway(away: number) {
    void away;
  }
}
