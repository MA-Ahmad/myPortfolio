import * as THREE from 'three';
import { type City, PITCH } from '../city';
import { Contributions } from '../stops/contributions';
import type { StopSet } from '../stops/set';

type Box = { x: number; z: number; w: number; d: number; low: number; top: number };
type Lot = { x: number; z: number; cos: number; sin: number; reach: number; boxes: Box[] };

/** What stands where, for anything that rolls, drives or flies: every object of the walk as a box. */
export class Ground {
  private lots: Lot[] = [];
  private roofs = new Map<string, number>();

  constructor(sets: StopSet[], city: City) {
    const box = new THREE.Box3();
    for (const set of sets) {
      set.group.updateMatrixWorld(true);
      const inverse = set.group.matrixWorld.clone().invert();
      const boxes: Box[] = [];
      set.group.traverse((o) => {
        const m = o as THREE.InstancedMesh;
        if (!m.geometry || m.isInstancedMesh || 'sync' in m || m.userData.unframed) return;
        m.geometry.computeBoundingBox();
        box.copy(m.geometry.boundingBox!);
        if (box.isEmpty()) return;
        box.applyMatrix4(inverse.clone().multiply(m.matrixWorld));
        const { min, max } = box;
        boxes.push({ x: (min.x + max.x) / 2, z: (min.z + max.z) / 2, w: (max.x - min.x) / 2, d: (max.z - min.z) / 2, low: min.y, top: max.y });
      });
      if (set instanceof Contributions) boxes.push(...set.boxes());
      const yaw = set.group.rotation.y;
      const { x, z } = set.group.position;
      const reach = Math.max(...boxes.map((b) => Math.hypot(Math.abs(b.x) + b.w, Math.abs(b.z) + b.d))) + 4;
      this.lots.push({ x, z, cos: Math.cos(yaw), sin: Math.sin(yaw), reach, boxes });
    }
    for (const b of city.blocks) this.roofs.set(key(b.x, b.z), b.h);
  }

  /** The highest thing under a circle, looking only at what is lower than `below`. */
  heightAt(x: number, z: number, r = 0, below = Infinity) {
    let top = 0;
    this.near(x, z, r, (b, lx, lz) => {
      if (Math.abs(lx - b.x) < b.w + r && Math.abs(lz - b.z) < b.d + r && b.low < 2.2 && b.top <= below) top = Math.max(top, b.top);
    });
    const half = PITCH * 0.4 + r;
    this.around(x, z, (bx, bz, h) => {
      if (Math.abs(x - bx) < half && Math.abs(z - bz) < half && h <= below) top = Math.max(top, h);
    });
    return top;
  }

  /** Moves a circle at height `y` out of anything taller than it can step on. Returns whether it hit something. */
  push(at: THREE.Vector3, r: number, step = 0.5, tall = 1.5) {
    let hit = false;
    this.near(at.x, at.z, r, (b, lx, lz, lot) => {
      if (b.top < at.y + step || b.low > at.y + tall) return;
      const out = outOf(lx - b.x, lz - b.z, b.w, b.d, r);
      if (!out) return;
      hit = true;
      at.x += out.x * lot.cos + out.z * lot.sin;
      at.z += -out.x * lot.sin + out.z * lot.cos;
    });
    const half = PITCH * 0.4;
    this.around(at.x, at.z, (bx, bz, h) => {
      if (h < at.y + step) return;
      const out = outOf(at.x - bx, at.z - bz, half, half, r);
      if (!out) return;
      hit = true;
      at.x += out.x;
      at.z += out.z;
    });
    return hit;
  }

  private near(x: number, z: number, r: number, visit: (b: Box, lx: number, lz: number, lot: Lot) => void) {
    for (const lot of this.lots) {
      const dx = x - lot.x;
      const dz = z - lot.z;
      if (Math.hypot(dx, dz) > lot.reach + r) continue;
      const lx = dx * lot.cos - dz * lot.sin;
      const lz = dx * lot.sin + dz * lot.cos;
      for (const b of lot.boxes) visit(b, lx, lz, lot);
    }
  }
  private around(x: number, z: number, visit: (x: number, z: number, h: number) => void) {
    const ix = Math.round(x / PITCH);
    const iz = Math.round(z / PITCH);
    for (let i = ix - 1; i <= ix + 1; i++) {
      for (let k = iz - 1; k <= iz + 1; k++) {
        const h = this.roofs.get(`${i},${k}`);
        if (h !== undefined) visit(i * PITCH, k * PITCH, h);
      }
    }
  }
}

const key = (x: number, z: number) => `${Math.round(x / PITCH)},${Math.round(z / PITCH)}`;

function outOf(dx: number, dz: number, w: number, d: number, r: number) {
  const cx = Math.max(-w, Math.min(w, dx));
  const cz = Math.max(-d, Math.min(d, dz));
  const ox = dx - cx;
  const oz = dz - cz;
  const far = Math.hypot(ox, oz);
  if (far >= r) return null;
  if (far > 1e-5) return { x: (ox / far) * (r - far), z: (oz / far) * (r - far) };
  // Inside: out by the nearest side.
  const sx = w - Math.abs(dx) + r;
  const sz = d - Math.abs(dz) + r;
  return sx < sz ? { x: Math.sign(dx || 1) * sx, z: 0 } : { x: 0, z: Math.sign(dz || 1) * sz };
}
