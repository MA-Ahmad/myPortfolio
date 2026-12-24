import * as THREE from 'three';
import { clamp, smooth } from './motion';
import type { Route } from './route';

export type Clearing = { x: number; z: number; radius: number };

export const PITCH = 1.9;
const REACH = 70;
export const SHADES = ['#0f0f12', '#131316', '#1a1a1e', '#28282d', '#414148'].map((c) => new THREE.Color(c));

const hash = (x: number, z: number) => {
  const s = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** The Commits setting: a city of blocks, as tall as the days in `levels`, that keeps the route clear. */
export class City {
  mesh: THREE.InstancedMesh;
  /** Where each block stands, in the order they are drawn. */
  blocks: { x: number; z: number; h: number; level: number }[] = [];
  private calm = { value: 0 };
  /** A ring of blocks jumping up: where it started (x, z), how far out it is, and how strong. */
  wave = { value: new THREE.Vector4() };
  private all: number;

  constructor(levels: number[], route: Route, clearings: Clearing[], calmAt: Clearing) {
    const eye = new THREE.Vector3();
    const look = new THREE.Vector3();
    const last = route.stops.length - 1;
    // What must stay open: the camera's path, and the view from each stop to its own set and the next.
    const lines: { a: THREE.Vector2; b: THREE.Vector2; r: number }[] = [];
    let before: THREE.Vector2 | null = null;
    for (let i = -10; i <= last * 10; i++) {
      route.read(i / 10, eye, look);
      const at = new THREE.Vector2(eye.x, eye.z);
      if (before) lines.push({ a: before, b: at, r: 13 });
      if (i % 5 === 0) lines.push({ a: at, b: new THREE.Vector2(look.x, look.z), r: 7 });
      before = at;
    }
    // After the last stop nothing covers the ground beside the camera, so no lone roof may poke into the picture.
    if (before) lines.push({ a: before, b: before, r: 22 });
    route.stops.forEach((s, i) => {
      const next = route.stops[i + 1];
      if (next) lines.push({ a: new THREE.Vector2(s.eye.x, s.eye.z), b: new THREE.Vector2(next.position.x, next.position.z), r: 7 });
    });
    const bounds = new THREE.Box2();
    for (const l of lines) bounds.expandByPoint(l.a).expandByPoint(l.b);
    for (const c of clearings) bounds.expandByPoint(new THREE.Vector2(c.x, c.z));
    bounds.expandByScalar(REACH);

    const blocks: { x: number; z: number; w: number; h: number; level: number; calm: number }[] = [];
    let n = 0;
    for (let ix = Math.floor(bounds.min.x / PITCH); ix * PITCH < bounds.max.x; ix++) {
      for (let iz = Math.floor(bounds.min.y / PITCH); iz * PITCH < bounds.max.y; iz++) {
        const x = ix * PITCH;
        const z = iz * PITCH;
        let open = Infinity;
        for (const l of lines) open = Math.min(open, distance(x, z, l.a, l.b) - l.r);
        for (const c of clearings) open = Math.min(open, Math.hypot(x - c.x, z - c.z) - c.radius);
        if (open < 0 || open > REACH) continue;
        const level = levels.length ? levels[n++ % levels.length] : Math.floor(hash(ix, iz) * 5);
        const district = 0.5 + 0.5 * Math.sin(ix * 0.21 + 1.3) * Math.cos(iz * 0.17);
        const h = Math.min(6.4, 0.12 + (level * (0.55 + hash(ix, iz) * 0.75) * (0.35 + district))  * (0.25 + 0.75 * smooth(open / 16)) + 0.05);
        const away = Math.hypot(x - calmAt.x, z - calmAt.z) - calmAt.radius;
        blocks.push({ x, z, w: PITCH * 0.8, h: h * 1.25, level, calm: 1 - smooth(clamp(away / 45)) });
      }
    }
    dropStrays(blocks);
    // Shuffled, so drawing fewer of them thins the city evenly.
    blocks.sort((a, b) => hash(a.x, a.z) - hash(b.x, b.z));

    const geometry = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
    geometry.setAttribute('calm', new THREE.InstancedBufferAttribute(new Float32Array(blocks.map((b) => b.calm)), 1));
    const material = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0.5 });
    material.onBeforeCompile = (shader) => {
      shader.uniforms.uCalm = this.calm;
      shader.uniforms.uWave = this.wave;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float calm;uniform float uCalm;uniform vec4 uWave;varying vec2 vTop;varying float vUp;')
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vTop=position.xz;vUp=normal.y;transformed.y*=1.-uCalm*calm*.94;
          float wOff=distance(instanceMatrix[3].xz,uWave.xy)-uWave.z;
          transformed.y+=uWave.w*exp(-wOff*wOff*.05)/length(instanceMatrix[1].xyz)*position.y;`
        );
      // A thin bright line round each roof.
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nvarying vec2 vTop;varying float vUp;')
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          vec2 rim=abs(vTop);float side=max(rim.x,rim.y);float w=max(fwidth(side),1e-4);
          diffuseColor.rgb*=1.+step(.5,vUp)*(smoothstep(.47-w,.47,side)*1.5*min(1.,.03/w));`
        );
    };
    this.mesh = new THREE.InstancedMesh(geometry, material, blocks.length);
    this.mesh.frustumCulled = false;
    const m = new THREE.Matrix4();
    blocks.forEach((b, i) => {
      this.mesh.setMatrixAt(i, m.makeScale(b.w, b.h, b.w).setPosition(b.x, 0, b.z));
      this.mesh.setColorAt(i, SHADES[b.level]);
    });
    this.all = blocks.length;
    this.blocks = blocks;
  }

  /** 1 when the contributions field has the ground to itself. */
  setCalm(k: number) {
    this.calm.value = k;
  }
  thin(share: number) {
    this.mesh.count = Math.round(this.all * share);
  }
}

/** Takes out the few blocks left standing alone between two cleared stretches. */
function dropStrays(blocks: { x: number; z: number }[]) {
  const key = (x: number, z: number) => `${Math.round(x / PITCH)},${Math.round(z / PITCH)}`;
  const left = new Set(blocks.map((b) => key(b.x, b.z)));
  const stray = new Set<string>();
  for (const b of blocks) {
    const from = key(b.x, b.z);
    if (!left.delete(from)) continue;
    const island = [from];
    for (const at of island) {
      const [x, z] = at.split(',').map(Number);
      for (const next of [`${x + 1},${z}`, `${x - 1},${z}`, `${x},${z + 1}`, `${x},${z - 1}`]) {
        if (left.delete(next)) island.push(next);
      }
    }
    if (island.length < 60) for (const at of island) stray.add(at);
  }
  for (let i = blocks.length - 1; i >= 0; i--) if (stray.has(key(blocks[i].x, blocks[i].z))) blocks.splice(i, 1);
}

function distance(x: number, z: number, a: THREE.Vector2, b: THREE.Vector2) {
  const dx = b.x - a.x;
  const dz = b.y - a.y;
  const k = clamp(((x - a.x) * dx + (z - a.y) * dz) / (dx * dx + dz * dz || 1));
  return Math.hypot(x - a.x - dx * k, z - a.y - dz * k);
}
