import * as THREE from 'three';
import { COLS, ROWS, SHEETS } from './shaders';

/** The shapes of the product's picture: the logo's tile and the cloth round it. The card's own scene and the curved page both build from them. */

/** The moment the picture begins at, and the one the posters in `public/nuqty/` show. */
export const START = 5.3;
export const SEED = 1.3;
/** How wide the cloth is, either side of its middle, and how much of its length is loose. */
export const WIDE = 0.17;
export const TAIL = 0.46;

/** The logo's squares: column, row, colour. */
export const SQUARES: [number, number, string][] = [
  [2, 0, '#3f9fd0'],
  [3, 0, '#8b6cf5'],
  [2, 1, '#9a50e8'],
  [3, 1, '#5a5fdc'],
  [0, 3, '#3f92d8'],
  [0, 4, '#4488dc'],
  [0, 5, '#5f5fd8'],
  [0, 6, '#3a8fb4'],
  [1, 6, '#b455e0'],
  [2, 6, '#ff70e0'],
  [3, 6, '#ffa848'],
  [4, 6, '#ff9a5a'],
  [5, 6, '#efcf48'],
  [5, 5, '#efcf58'],
  [5, 4, '#ffcf8c']
];
export const TILE = 1.06;
export const STEP = TILE * 0.109;
/** How far its face is from its middle. */
export const FACE = TILE * 0.063;

/** The cloth's path, its loose end first: over the words, down, then once round the tile. */
const PATH = [
  [-2.75, 0.95, -0.6],
  [-2.85, 0.62, -0.4],
  [-2.5, 0.36, -0.1],
  [-1.95, 0.42, 0.1],
  [-1.42, 0.3, 0.25],
  [-1.08, -0.2, 0.4],
  ...Array.from({ length: 12 }, (_, i) => {
    const a = 2.4 - (3.9 * i) / 11;
    return [Math.cos(a) * 0.8, -0.29 - Math.sin(a) * 0.3, Math.sin(a) * 0.6];
  })
].map(([x, y, z]) => new THREE.Vector3(x, y, z));

function rounded(size: number, radius: number) {
  const shape = new THREE.Shape();
  const [a, b] = [size / 2, size / 2 - radius];
  shape.moveTo(-b, -a);
  shape.lineTo(b, -a);
  shape.absarc(b, -b, radius, -Math.PI / 2, 0);
  shape.lineTo(a, b);
  shape.absarc(b, b, radius, 0, Math.PI / 2);
  shape.lineTo(-b, a);
  shape.absarc(-b, b, radius, Math.PI / 2, Math.PI);
  shape.lineTo(-a, -b);
  shape.absarc(-b, -b, radius, Math.PI, Math.PI * 1.5);
  return shape;
}

function slab(size: number, radius: number, depth: number, bevel: number, curveSegments: number) {
  const geometry = new THREE.ExtrudeGeometry(rounded(size, radius), { depth, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 6, curveSegments });
  return geometry.translate(0, 0, -depth / 2);
}

/** The tile the logo is on, and one of its squares, each about its own middle. */
export const tileSlab = () => slab(TILE, TILE * 0.225, TILE * 0.09, TILE * 0.018, 24);
export const squareSlab = () => slab(STEP * 0.9, STEP * 0.14, STEP * 0.34, STEP * 0.07, 6);
/** Where a square stands on the tile. */
export const squareAt = (column: number, row: number) => [(column - 2.5) * STEP, (3.15 - row) * STEP, FACE + STEP * 0.25] as const;

/**
 * What the picture shows on a card of this shape: the middle of it, and how far it reaches up and
 * down from there. `narrow`: the words are under the picture rather than beside it.
 */
export const frameOf = (aspect: number, narrow: boolean) => (narrow ? ([0.06, -0.42, Math.max(1.12 / aspect, 1.3)] as const) : ([-0.8, 0, 0.95] as const));

/** The path as a texture: where each row is, which way is across it and which way is out, carried along without twisting. */
function buildPath(points: THREE.Vector3[]) {
  const n = points.length;
  const data = new Float32Array(n * 3 * 4);
  const along = points.map((_, i) => points[Math.min(n - 1, i + 1)].clone().sub(points[Math.max(0, i - 1)]).normalize());
  const square = (v: THREE.Vector3, to: THREE.Vector3) => v.addScaledVector(to, -v.dot(to)).normalize();
  const from = Math.round(0.66 * ROWS);
  const across: THREE.Vector3[] = [];
  across[from] = square(new THREE.Vector3(0, 1, 0.2), along[from]);
  for (let i = from + 1; i < n; i++) across[i] = square(across[i - 1].clone(), along[i]);
  for (let i = from - 1; i >= 0; i--) across[i] = square(across[i + 1].clone(), along[i]);
  const out = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    points[i].toArray(data, i * 4);
    across[i].toArray(data, (n + i) * 4);
    out.crossVectors(along[i], across[i]).toArray(data, (2 * n + i) * 4);
  }
  const texture = new THREE.DataTexture(data, n, 3, THREE.RGBAFormat, THREE.FloatType);
  texture.needsUpdate = true;
  return texture;
}

/** The cloth's grid. What runs behind the tile is drawn first, then what runs in front, each stretch whole and in order. */
function buildGrid(points: THREE.Vector3[]) {
  const stretches: number[][] = [];
  for (const front of [false, true]) {
    let stretch: number[] | null = null;
    for (let i = 0; i < ROWS; i++) {
      if (points[i].z > 0 !== front) {
        stretch = null;
        continue;
      }
      if (!stretch) stretches.push((stretch = []));
      stretch.push(i);
    }
  }
  const position: number[] = [];
  const index: number[] = [];
  const row = COLS + 1;
  for (let k = 0; k < SHEETS; k++) for (let i = 0; i <= ROWS; i++) for (let j = 0; j <= COLS; j++) position.push(i, (j / COLS) * 2 - 1, k);
  for (const stretch of stretches) {
    for (let k = 0; k < SHEETS; k++) {
      for (const i of stretch) {
        for (let j = 0; j < COLS; j++) {
          const q = (k * (ROWS + 1) + i) * row + j;
          index.push(q, q + 1, q + row + 1, q, q + row + 1, q + row);
        }
      }
    }
  }
  const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  geometry.setIndex(index);
  return geometry;
}

export function buildSparks(count: number) {
  let state = 7;
  const random = () => (state = (state * 16807) % 2147483647) / 2147483647;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
  geometry.setAttribute('seed', new THREE.BufferAttribute(new Float32Array(count * 4).map(random), 4));
  return geometry;
}

/** The cloth's grid, its path as a texture, and how long that is. */
export function buildCloth() {
  const curve = new THREE.CatmullRomCurve3(PATH, false, 'centripetal');
  curve.arcLengthDivisions = 3000;
  const points = curve.getSpacedPoints(ROWS);
  return { geometry: buildGrid(points), path: buildPath(points), length: curve.getLength() };
}
