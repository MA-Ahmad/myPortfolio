import * as THREE from 'three';
import { COLORS, block, extrude, label, lettering, mesh, solid } from '../kit';
import { LEVELS, barShader, keepBevel } from '../stops/contributions';

export const ink = () => solid({ color: '#dcdce0', edge: '#ffffff', rough: 0.45, metal: 0 });
export const cream = () => solid({ color: '#d8d3c8', edge: '#fffaf0', metal: 0.15, rough: 0.42 });
/** Polished, for thin things: wires, rods and rings. */
export const chrome = () => new THREE.MeshStandardMaterial({ color: '#b4b4be', metalness: 0.95, roughness: 0.22 });

/** Things that move by themselves stand still for whoever asked for less motion. */
export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const disc = (r: number, depth: number, bevel = 0.07) =>
  extrude(new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false), depth, bevel, 72);

/** The avatar on a thin round of metal facing +z, its middle at the origin. */
export function portrait(r: number, picture: THREE.Texture, depth = 0.3) {
  const back = mesh(disc(r, depth, 0.06), solid({ color: '#222228', metal: 0.8, rough: 0.32 }));
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(r - 0.07, 96),
    new THREE.MeshStandardMaterial({ map: picture, roughness: 0.6, metalness: 0 })
  );
  face.position.z = depth + 0.01;
  const group = new THREE.Group();
  group.add(back, face);
  return { group, parts: [back, face] as THREE.Mesh[] };
}

/** Solid lettering standing on y = 0, its middle at x = 0. */
export function words(text: string, size: number, depth = size * 0.32, material: THREE.Material = ink()) {
  const { geometry, width } = lettering(text, size, depth);
  geometry.translate(-width / 2, 0, -depth / 2);
  return { word: mesh(geometry, material), width };
}

/** A line of text with nothing behind it: upright, or lying on the ground. */
export function line(text: string, size: number, { lying = false, color = COLORS.soft, align = 'center' as 'left' | 'center' | 'right' } = {}) {
  const m = label(text, { size, color, align });
  if (lying) m.rotation.x = -Math.PI / 2;
  m.position.y = lying ? 0.03 : size * 0.6;
  return m;
}

/** A round wire along a curve. */
export const wire = (curve: THREE.Curve<THREE.Vector3>, r: number, material: THREE.Material, pieces = 96) =>
  mesh(new THREE.TubeGeometry(curve, pieces, r, 12), material);
export const rod = (from: THREE.Vector3, to: THREE.Vector3, r: number, material: THREE.Material) => wire(new THREE.LineCurve3(from, to), r, material, 1);
/** A ring lying flat, or the piece of one from `from` on, `arc` long. */
export const hoop = (r: number, thick: number, material: THREE.Material, from = 0, arc = Math.PI * 2) => {
  const m = mesh(new THREE.TorusGeometry(r, thick, 14, Math.ceil(arc * 32), arc).rotateZ(from), material);
  m.rotation.x = Math.PI / 2;
  return m;
};

export type Bar = { x: number; y?: number; z: number; h: number; level: number; turn?: number; out?: boolean; along?: THREE.Vector3 };

/** Many bars in one mesh. They cast shadows on the ground but not on each other, which would cut them into black pieces. */
export function bars(list: Bar[], w: number, d: number) {
  const material = new THREE.MeshStandardMaterial({ metalness: 0.25, roughness: 0.42 });
  material.customProgramCacheKey = () => 'walk-bar';
  material.onBeforeCompile = barShader;
  const all = new THREE.InstancedMesh(block(w, 1, d, Math.min(0.035, w * 0.08), 2), material, list.length);
  all.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  all.customDepthMaterial.customProgramCacheKey = () => 'walk-bar-depth';
  all.customDepthMaterial.onBeforeCompile = keepBevel;
  all.castShadow = true;
  all.frustumCulled = false;
  all.userData.unframed = true;
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const at = new THREE.Vector3();
  const size = new THREE.Vector3();
  list.forEach((b, i) => {
    // `out`: it comes out of a wall towards +z instead of up from the ground. `along`: any way at all.
    if (b.along) q.setFromRotationMatrix(m.makeBasis(SIDE.crossVectors(UP, b.along).lengthSq() < 1e-6 ? SIDE.set(0, 0, 1) : SIDE.normalize(), b.along, OVER.crossVectors(SIDE, b.along)));
    else q.setFromEuler(e.set(b.out ? Math.PI / 2 : 0, 0, 0));
    if (b.turn) q.premultiply(TURN.setFromAxisAngle(UP, b.turn));
    all.setMatrixAt(i, m.compose(at.set(b.x, b.y ?? 0, b.z), q, size.set(1, Math.max(0.05, b.h), 1)));
    all.setColorAt(i, LEVELS[b.level]);
  });
  return all;
}
const UP = new THREE.Vector3(0, 1, 0);
const TURN = new THREE.Quaternion();
const SIDE = new THREE.Vector3();
const OVER = new THREE.Vector3();
