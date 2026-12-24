import * as THREE from 'three';

/** Bends the whole world in the vertex shaders along a curve (`lay`), so everything keeps its real place on flat ground. */

/** Places along the ground, evenly spaced. Each has a point, how tall things stand there, and two directions. */
export const PLACES = 256;
const places = new Float32Array(PLACES * 3 * 4);
const sheet = { value: null as THREE.DataTexture | null };
/** Where along the ground (-z) the first and last places are. */
const span = { value: new THREE.Vector2(0, 1) };

/** How far out the ground's sides start to roll up, and how tightly. */
const sides = { value: new THREE.Vector2(1e4, 1e4) };
export const roll = (from: number, radius: number) => sides.value.set(from, radius);

const plain = { project: THREE.ShaderChunk.project_vertex, common: THREE.ShaderChunk.common };

const PROJECT = `${plain.project}
#ifdef WALK_BEND
{
  vec4 bAt=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    bAt=instanceMatrix*bAt;
  #endif
  bAt=modelMatrix*bAt;
  #if defined(STANDARD)||defined(LAMBERT)
    vec3 bN=inverseTransformDirection(vNormal,viewMatrix);
  #endif
  float bK=clamp((-bAt.z-uSpan.x)/(uSpan.y-uSpan.x),0.,.99999)*${(PLACES - 1).toFixed(1)};
  int bI=int(bK);float t=bK-float(bI);
  float bStep=(uSpan.y-uSpan.x)/${(PLACES - 1).toFixed(1)};
  vec4 bA=texelFetch(uSheet,ivec2(bI,0),0),bB=texelFetch(uSheet,ivec2(bI+1,0),0);
  vec3 bTA=texelFetch(uSheet,ivec2(bI,1),0).xyz,bTB=texelFetch(uSheet,ivec2(bI+1,1),0).xyz;
  vec3 bUp=normalize(mix(texelFetch(uSheet,ivec2(bI,2),0).xyz,texelFetch(uSheet,ivec2(bI+1,2),0).xyz,t));
  vec3 bAlong=normalize(mix(bTA,bTB,t));
  vec3 bSide=normalize(cross(bAlong,bUp));
  float t2=t*t,t3=t2*t;
  vec3 bP=(2.*t3-3.*t2+1.)*bA.xyz+(t3-2.*t2+t)*bStep*bTA+(3.*t2-2.*t3)*bB.xyz+(t3-t2)*bStep*bTB;
  float bTall=bAt.y>0.?mix(bA.w,bB.w,t):1.;
  float bGone=max(0.,abs(bAt.x)-uSides.x);
  float bRoll=min(bGone/uSides.y,3.);
  float bWay=sign(bAt.x);
  if(bGone>0.){
    float bLow=uSides.y-bAt.y;
    bAt.x=bWay*(uSides.x+sin(bRoll)*bLow);
    bAt.y=uSides.y-cos(bRoll)*bLow;
    bTall=1.;
  }
  bAt.xyz=bP+bSide*bAt.x+bUp*bAt.y*bTall;
  #if defined(STANDARD)||defined(LAMBERT)
    bN=vec3(bN.x*cos(bRoll)-bWay*bN.y*sin(bRoll),bN.y*cos(bRoll)+bWay*bN.x*sin(bRoll),bN.z);
    bN=bSide*bN.x+bUp*bN.y-bAlong*bN.z;
  #endif
  mvPosition=viewMatrix*bAt;
  gl_Position=projectionMatrix*mvPosition;
  #if defined(STANDARD)||defined(LAMBERT)
    vNormal=normalize((viewMatrix*vec4(bN,0.)).xyz);
  #endif
}
#endif`;

/** One place on the sheet: where it is, which way the sheet runs on from there, and which way is up on it. */
export class Place {
  at = new THREE.Vector3();
  along = new THREE.Vector3(0, 0, -1);
  up = new THREE.Vector3(0, 1, 0);
  tall = 1;
}

/** Hands the curve's shape to the shaders. */
export function lay(shape: Place[], from: number, to: number) {
  shape.forEach((p, i) => {
    places.set([p.at.x, p.at.y, p.at.z, p.tall], i * 4);
    places.set([p.along.x, p.along.y, p.along.z, 0], (PLACES + i) * 4);
    places.set([p.up.x, p.up.y, p.up.z, 0], (PLACES * 2 + i) * 4);
  });
  span.value.set(from, to);
  sheet.value ??= new THREE.DataTexture(places, PLACES, 3, THREE.RGBAFormat, THREE.FloatType);
  sheet.value.needsUpdate = true;
}

/** Call before anything is compiled; undo when the view is left. */
export function bendable(scene: THREE.Object3D) {
  THREE.ShaderChunk.project_vertex = PROJECT;
  THREE.ShaderChunk.common = `${plain.common}
#ifdef WALK_BEND
uniform vec2 uSpan;uniform vec2 uSides;uniform highp sampler2D uSheet;
#endif`;
  scene.traverse((o) => {
    o.frustumCulled = false;
    const m = o as THREE.InstancedMesh;
    // Long flat sides need points along them, or they cut through the ground they stand on.
    if (m.isMesh && !m.isInstancedMesh && 'edge' in m.geometry.attributes) m.geometry = divided(m.geometry);
    for (const material of [(o as THREE.Mesh).material ?? []].flat()) {
      if (material.defines?.WALK_BEND !== undefined || material.userData.straight) continue;
      material.defines = { ...material.defines, WALK_BEND: '' };
      // The text's own material keeps its step and runs ours before it.
      const text = 'isDerivedMaterial' in material;
      const compile = material.onBeforeCompile;
      if (!text) {
        const key = material.customProgramCacheKey();
        material.customProgramCacheKey = () => `${key}-bend`;
      }
      material.onBeforeCompile = function (this: THREE.Material, shader, renderer) {
        if (!text) compile.call(this, shader, renderer);
        shader.uniforms.uSheet = sheet;
        shader.uniforms.uSpan = span;
        shader.uniforms.uSides = sides;
      };
      material.needsUpdate = true;
    }
  });
}
export function straighten() {
  THREE.ShaderChunk.project_vertex = plain.project;
  THREE.ShaderChunk.common = plain.common;
  sheet.value?.dispose();
  sheet.value = null;
}

/** The same geometry with no triangle side longer than `most`. */
function divided(geometry: THREE.BufferGeometry, most = 1.4) {
  geometry.computeBoundingBox();
  const size = geometry.boundingBox!.getSize(new THREE.Vector3());
  if (Math.max(size.x, size.z) < 3) return geometry;
  const flat = geometry.index ? geometry.toNonIndexed() : geometry;
  const names = Object.keys(flat.attributes);
  const sizes = names.map((n) => flat.getAttribute(n).itemSize);
  const wide = sizes.reduce((a, b) => a + b, 0);
  const first = sizes.slice(0, names.indexOf('position')).reduce((a, b) => a + b, 0);
  const corner = (i: number) => names.flatMap((n, k) => Array.from({ length: sizes[k] }, (_, c) => flat.getAttribute(n).getComponent(i, c)));
  const out: number[] = [];
  const todo: number[][][] = [];
  for (let i = 0; i < flat.getAttribute('position').count; i += 3) todo.push([corner(i), corner(i + 1), corner(i + 2)]);
  const long = (a: number[], b: number[]) => Math.hypot(a[first] - b[first], a[first + 1] - b[first + 1], a[first + 2] - b[first + 2]);
  while (todo.length) {
    const [a, b, c] = todo.pop()!;
    const sides = [long(a, b), long(b, c), long(c, a)];
    const worst = Math.max(...sides);
    if (worst <= most) {
      out.push(...a, ...b, ...c);
      continue;
    }
    const middle = (p: number[], q: number[]) => p.map((v, i) => (v + q[i]) / 2);
    if (worst === sides[0]) todo.push([a, middle(a, b), c], [middle(a, b), b, c]);
    else if (worst === sides[1]) todo.push([a, b, middle(b, c)], [a, middle(b, c), c]);
    else todo.push([a, b, middle(c, a)], [middle(c, a), b, c]);
  }
  const next = new THREE.BufferGeometry();
  let from = 0;
  names.forEach((n, k) => {
    const list = new Float32Array((out.length / wide) * sizes[k]);
    for (let i = 0; i < out.length / wide; i++) for (let c = 0; c < sizes[k]; c++) list[i * sizes[k] + c] = out[i * wide + from + c];
    next.setAttribute(n, new THREE.BufferAttribute(list, sizes[k]));
    from += sizes[k];
  });
  geometry.dispose();
  return next;
}
