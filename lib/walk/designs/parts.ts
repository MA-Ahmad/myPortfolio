import * as THREE from 'three';
import { MARK_FACES } from 'lib/mark';
import { block, extrude, mesh, solid, svgShapes } from '../kit';
import { LEVELS, barShader, keepBevel } from '../stops/contributions';

export const ink = () => solid({ color: '#dcdce0', edge: '#ffffff', rough: 0.45, metal: 0 });
export const steel = () => solid({ color: '#26262c', metal: 0.5, rough: 0.38 });

/** The M and the A of the mark, `height` tall, each standing on y = 0 around x = 0. */
export function markLetters(height: number, depth: number, hatch = 0.34) {
  const { shapes } = svgShapes(MARK_FACES, height, (p) => (p.y -= (p.x - 53.5) * 0.14));
  const material = solid({ hatch, color: '#17171b' });
  const split = (parts: THREE.Shape[]) => {
    const group = new THREE.Group();
    const box = new THREE.Box3();
    for (const shape of parts) {
      const m = mesh(extrude(shape, depth, Math.min(0.07, depth * 0.1)), material);
      m.geometry.computeBoundingBox();
      box.union(m.geometry.boundingBox!);
      m.position.z = -depth / 2;
      group.add(m);
    }
    for (const m of group.children) m.position.x = -(box.min.x + box.max.x) / 2;
    return { group, width: box.max.x - box.min.x };
  };
  return { m: split(shapes.slice(0, 1)), a: split(shapes.slice(1)) };
}

const ring = (outer: number, inner: number) => {
  const shape = new THREE.Shape().absarc(0, 0, outer, 0, Math.PI * 2, false);
  shape.holes.push(new THREE.Path().absarc(0, 0, inner, 0, Math.PI * 2, true));
  return shape;
};
export const disc = (r: number, depth: number, bevel = 0.07) =>
  extrude(new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false), depth, bevel, 72);

/** A coin facing +z, its middle at the origin, with a raised rim. `inner` is how far out its face goes. */
export function coin(r: number, depth: number, rim = 0.2, picture?: THREE.Texture, inner = r - rim) {
  const metal = solid({ color: '#222228', metal: 0.8, rough: 0.32 });
  const parts: THREE.Mesh[] = [mesh(disc(r, depth), metal), mesh(extrude(ring(r - 0.09, r - rim), 0.12, 0.03, 72), metal)];
  parts[1].position.z = depth - 0.01;
  if (picture) {
    const face = new THREE.Mesh(
      new THREE.CircleGeometry(inner, 72),
      new THREE.MeshStandardMaterial({ map: picture, roughness: 0.6, metalness: 0 })
    );
    face.position.z = depth + 0.02;
    parts.push(face);
    if (inner < r - rim) {
      const lip = mesh(extrude(ring(inner + 0.14, inner - 0.02), 0.1, 0.03, 72), metal);
      lip.position.z = depth - 0.01;
      parts.push(lip);
    }
  }
  const group = new THREE.Group();
  group.add(...parts);
  return { group, parts };
}

export type Bar = { x: number; y?: number; z: number; h: number; level: number; turn?: number; out?: boolean };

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
    // `out`: it comes out of a wall towards +z instead of up from the ground.
    q.setFromEuler(e.set(b.out ? Math.PI / 2 : 0, 0, 0));
    if (b.turn) q.premultiply(TURN.setFromAxisAngle(UP, b.turn));
    all.setMatrixAt(i, m.compose(at.set(b.x, b.y ?? 0, b.z), q, size.set(1, Math.max(0.05, b.h), 1)));
    all.setColorAt(i, LEVELS[b.level]);
  });
  return all;
}
const UP = new THREE.Vector3(0, 1, 0);
const TURN = new THREE.Quaternion();
