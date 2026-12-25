import * as THREE from 'three';
import { Text, preloadFont } from 'troika-three-text';
import { Font, type FontData } from 'three/addons/loaders/FontLoader.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/** Matches the site's dark theme; everything far away ends up in `haze`. */
export const COLORS = { background: '#09090b', haze: '#121216', body: '#151518', edge: '#c9c9d2', ink: '#fafafa', soft: '#a1a1aa' };

const FONTS = '/assets/fonts/walk';
export const TEXT_FONT = `${FONTS}/inter-500.woff`;

let solidFont: Font | null = null;
export async function loadFonts() {
  const [response] = await Promise.all([
    solidFont ? null : fetch(`${FONTS}/inter-600.typeface.json`),
    new Promise<void>((done) => preloadFont({ font: TEXT_FONT, characters: GLYPHS, sdfGlyphSize: 128 }, () => done()))
  ]);
  if (response) solidFont = new Font((await response.json()) as FontData);
}
const GLYPHS = Array.from({ length: 95 }, (_, i) => String.fromCharCode(32 + i)).join('');

export type SolidOptions = { color?: string; edge?: string; rough?: number; metal?: number; hatch?: number };
export type SolidMaterial = THREE.MeshStandardMaterial & { lit: { value: number } };

/**
 * The walk's one material: a dark body whose bevels are bright polished metal. `hatch` draws the
 * mark's diagonal lines on front faces, that many units apart. `lit` brightens it when pointed at.
 */
export function solid({ color = COLORS.body, edge = COLORS.edge, rough = 0.46, metal = 0.35, hatch = 0 }: SolidOptions = {}) {
  const material = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal }) as SolidMaterial;
  material.lit = { value: 0 };
  const uniforms = { uEdge: { value: new THREE.Color(edge) }, uHatch: { value: hatch }, uLit: material.lit };
  material.customProgramCacheKey = () => 'walk-solid';
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float edge;varying float vEdge;varying vec3 vAt;varying float vFront;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvEdge=edge;vAt=position;vFront=step(.99,normal.z);');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        '#include <common>\nuniform vec3 uEdge;uniform float uHatch;uniform float uLit;varying float vEdge;varying vec3 vAt;varying float vFront;'
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // A bevel seen from the side is thinner than a pixel and would break up into dots.
        float walkEdge=vEdge*smoothstep(.1,.35,abs(dot(normalize(vNormal),normalize(vViewPosition))));
        float walkHatch=0.;
        if(uHatch>0.){
          float c=(vAt.x-vAt.y)/uHatch;
          float w=max(fwidth(c),1e-4);
          float d=abs(fract(c)-.5);
          // Thinner than a pixel, a line keeps its share of light instead of flickering.
          float thick=.06;
          walkHatch=vFront*(1.-vEdge)*smoothstep(.5-thick-w,.5-thick+w,d)*min(1.,thick*2.5/w);
        }
        diffuseColor.rgb=mix(diffuseColor.rgb,uEdge*.55,walkHatch*.6);
        diffuseColor.rgb=mix(diffuseColor.rgb,uEdge,walkEdge);`
      )
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.26,walkEdge);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor=mix(metalnessFactor,.75,walkEdge);')
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=uEdge*(walkEdge*(.10+uLit*.5)+uLit*.035);'
      );
  };
  return material;
}

function setEdges(geometry: THREE.BufferGeometry, isEdge: (x: number, y: number, z: number) => number) {
  const n = geometry.getAttribute('normal');
  const edge = new Float32Array(n.count);
  for (let i = 0; i < n.count; i++) edge[i] = isEdge(Math.abs(n.getX(i)), Math.abs(n.getY(i)), Math.abs(n.getZ(i)));
  geometry.setAttribute('edge', new THREE.BufferAttribute(edge, 1));
}

/** A flat shape made solid: front face at z = depth, back at 0, with a small bright bevel. */
export function extrude(shapes: THREE.Shape | THREE.Shape[], depth: number, bevel = 0.05, curve = 8) {
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelOffset: -bevel,
    bevelSegments: 2,
    curveSegments: curve
  });
  geometry.translate(0, 0, bevel);
  // Bevel faces are the only ones that point neither straight out nor sideways.
  setEdges(geometry, (_x, _y, z) => (z > 0.05 && z < 0.98 ? 1 : 0));
  soften(geometry);
  return geometry;
}

/** Rounds the shading along curved sides and bevels. Faces and corners stay crisp. */
export function soften(geometry: THREE.BufferGeometry) {
  const at = geometry.getAttribute('position');
  const normals = geometry.getAttribute('normal');
  const flat = normals.clone();
  const near = new Map<string, number[]>();
  const face = (i: number) => Math.abs(flat.getZ(i)) > 0.98;
  const key = (i: number) => `${Math.round(at.getX(i) * 1e4)},${Math.round(at.getY(i) * 1e4)},${Math.round(at.getZ(i) * 1e4)}`;
  for (let i = 0; i < at.count; i++) {
    // The faces' many triangles would pull their neighbours' shading about.
    if (face(i)) continue;
    const list = near.get(key(i));
    if (list) list.push(i);
    else near.set(key(i), [i]);
  }
  const own = new THREE.Vector3();
  const other = new THREE.Vector3();
  const sum = new THREE.Vector3();
  near.forEach((list) => {
    for (const i of list) {
      own.fromBufferAttribute(flat, i);
      sum.set(0, 0, 0);
      const seen: THREE.Vector3[] = [];
      for (const j of list) {
        other.fromBufferAttribute(flat, j);
        // Each flat piece counts once, however many triangles it is made of.
        if (own.dot(other) < 0.8 || seen.some((v) => v.dot(other) > 0.9995)) continue;
        seen.push(other.clone());
        sum.add(other);
      }
      sum.normalize();
      normals.setXYZ(i, sum.x, sum.y, sum.z);
    }
  });
}

export function block(w: number, h: number, d: number, radius = 0.06, segments = 3) {
  const geometry = new RoundedBoxGeometry(w, h, d, segments, radius);
  setEdges(geometry, (x, y, z) => (Math.max(x, y, z) > 0.985 ? 0 : 1));
  geometry.translate(0, h / 2, 0);
  // Sides are made one by one and meet a hair apart; on exactly the same points no light gets through.
  const at = geometry.getAttribute('position');
  for (let i = 0; i < at.array.length; i++) at.array[i] = Math.round(at.array[i] * 8192) / 8192;
  return geometry;
}

/** Solid lettering standing on y = 0, starting at x = 0. `size` is the height of a capital. */
export function lettering(text: string, size: number, depth: number, bevel = size * 0.03) {
  const shapes = solidFont!.generateShapes(text, size / 0.727);
  const geometry = extrude(shapes, depth, bevel, 6);
  geometry.computeBoundingBox();
  const { min, max } = geometry.boundingBox!;
  geometry.translate(-min.x, 0, 0);
  return { geometry, width: max.x - min.x };
}

/** How far one letter stands from the next in `lettering` of that size. */
export function advance(letter: string, size: number) {
  const { glyphs, resolution } = solidFont!.data;
  return ((glyphs[letter]?.ha ?? 0) * size) / 0.727 / resolution;
}

/** Shapes from SVG path data, y up, fitted to `height` and centred on x with the foot at y = 0. */
export function svgShapes(paths: string[], height: number, unskew?: (p: THREE.Vector2) => void) {
  const markup = `<svg xmlns="http://www.w3.org/2000/svg">${paths.map((d) => `<path d="${d}"/>`).join('')}</svg>`;
  const shapes = new SVGLoader().parse(markup).paths.flatMap((path) => path.toShapes());
  const flat = shapes.map((shape) => {
    const { shape: outline, holes } = shape.extractPoints(10);
    for (const p of [...outline, ...holes.flat()]) {
      unskew?.(p);
      p.y = -p.y;
    }
    return { outline, holes };
  });
  const box = new THREE.Box2().setFromPoints(flat.flatMap((f) => f.outline));
  const k = height / (box.max.y - box.min.y);
  const cx = (box.min.x + box.max.x) / 2;
  const fit = (p: THREE.Vector2) => p.set((p.x - cx) * k, (p.y - box.min.y) * k);
  return {
    width: (box.max.x - box.min.x) * k,
    shapes: flat.map(({ outline, holes }) => {
      const shape = new THREE.Shape(outline.map(fit));
      shape.holes.push(...holes.map((h) => new THREE.Path(h.map(fit))));
      return shape;
    })
  };
}

/** A line of two or three points drawn with a pen `width` thick, as a closed shape. */
export function stroke(points: [number, number][], width: number) {
  const p = points.map(([x, y]) => new THREE.Vector2(x, y));
  const normal = (a: THREE.Vector2, b: THREE.Vector2) => new THREE.Vector2(a.y - b.y, b.x - a.x).normalize();
  const left: THREE.Vector2[] = [];
  const right: THREE.Vector2[] = [];
  p.forEach((at, i) => {
    const before = i > 0 ? normal(p[i - 1], at) : null;
    const after = i < p.length - 1 ? normal(at, p[i + 1]) : null;
    const n = (before ?? after)!.clone();
    if (before && after) n.add(after).normalize().divideScalar(n.dot(after));
    left.push(at.clone().addScaledVector(n, width / 2));
    right.push(at.clone().addScaledVector(n, -width / 2));
  });
  return new THREE.Shape([...left, ...right.reverse()]);
}

export type LabelOptions = { size: number; color?: string; align?: 'left' | 'center' | 'right'; width?: number };

/** Distance-field text, sharp at any size. Its centre line is at y = 0. */
export function label(text: string, { size, color = COLORS.ink, align = 'center', width }: LabelOptions) {
  const mesh = new Text();
  mesh.font = TEXT_FONT;
  mesh.text = text;
  mesh.fontSize = size;
  mesh.color = color;
  mesh.anchorX = align;
  mesh.anchorY = 'middle';
  mesh.textAlign = align;
  mesh.sdfGlyphSize = 128;
  if (width) mesh.maxWidth = width;
  // Just off the surface it is printed on.
  mesh.depthOffset = -1;
  return mesh as THREE.Mesh & Text;
}

export const mesh = (geometry: THREE.BufferGeometry, material: THREE.Material) => {
  const m = new THREE.Mesh(geometry, material);
  m.castShadow = m.receiveShadow = true;
  return m;
};

/** The dark room the metal reflects: a few soft lamps, so black shapes get bright edges. */
export function studio(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  const room = new THREE.Mesh(
    new THREE.SphereGeometry(50, 24, 16),
    new THREE.MeshBasicMaterial({ color: '#0b0b0e', side: THREE.BackSide })
  );
  scene.add(room);
  const lamp = (w: number, h: number, power: number, x: number, y: number, z: number, tint = '#ffffff') => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(tint).multiplyScalar(power), side: THREE.DoubleSide })
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  lamp(26, 9, 7, -14, 22, 12);
  lamp(5, 26, 5, 27, 9, -6, '#ffffff');
  lamp(34, 3, 6, 0, 11, -28, '#ffffff');
  lamp(5, 18, 2.4, -28, 6, 8);
  // Wide and dim, straight ahead: what flat black fronts reflect, so they read as black and not as holes.
  lamp(46, 22, 0.32, -8, 14, 34);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const target = pmrem.fromScene(scene, 0.03);
  pmrem.dispose();
  release(scene);
  return target;
}

export function release(root: THREE.Object3D) {
  root.traverse((o) => {
    if (o instanceof Text) return void o.dispose();
    const m = o as THREE.InstancedMesh;
    m.geometry?.dispose();
    for (const material of [m.material ?? []].flat()) {
      (material as THREE.MeshStandardMaterial).map?.dispose();
      material.dispose();
    }
    if (m.isInstancedMesh) m.dispose();
  });
  root.clear();
}
