import * as THREE from 'three';

/**
 * Bends the whole world round the camera in the vertex shaders, so everything keeps its real place
 * for steering and collisions. x: how much (0-1); y: radius; z: 0 a planet under the camera, 1 the
 * ground ahead rolled up overhead; w: how far away the rolling starts.
 */
export const bend = { value: new THREE.Vector4(0, 30, 0, 0) };
const centre = { value: new THREE.Vector3() };

const plain = { project: THREE.ShaderChunk.project_vertex, common: THREE.ShaderChunk.common };

const PROJECT = `${plain.project}
#ifdef WALK_BEND
{
  vec4 bAt=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    bAt=instanceMatrix*bAt;
  #endif
  bAt=modelMatrix*bAt;
  float bR=uBend.y/max(uBend.x,1e-3);
  vec3 bOff=bAt.xyz-uBendAt;
  vec3 bDir;float bGo;float bTurn;
  if(uBend.z<.5){
    bGo=length(bOff.xz);bDir=bGo>1e-4?vec3(bOff.x,0.,bOff.z)/bGo:vec3(1.,0.,0.);
    bTurn=min(bGo/bR,3.1);
    bAt.xyz=vec3(uBendAt.x,-bR,uBendAt.z)+(bDir*sin(bTurn)+vec3(0.,cos(bTurn),0.))*(bR+bAt.y);
  }else{
    bDir=normalize(vec3(-viewMatrix[0][2],0.,-viewMatrix[2][2]));
    bGo=max(0.,dot(bOff,bDir)-uBend.w);
    bTurn=-min(bGo/bR,3.1);
    float bY=bAt.y;
    bAt.xyz+=bDir*(-sin(bTurn)*(bR-bY)-bGo);
    bAt.y=bR-cos(bTurn)*(bR-bY);
  }
  mvPosition=viewMatrix*bAt;
  gl_Position=projectionMatrix*mvPosition;
  #if defined(STANDARD)||defined(LAMBERT)
    vec3 bN=inverseTransformDirection(vNormal,viewMatrix);
    float bF=dot(bN,bDir);float bU=bN.y;
    bN+=bDir*(bF*(cos(bTurn)-1.)+bU*sin(bTurn))+vec3(0.,bU*(cos(bTurn)-1.)-bF*sin(bTurn),0.);
    vNormal=normalize((viewMatrix*vec4(bN,0.)).xyz);
  #endif
}
#endif`;

/** Call before anything is compiled; undo when the view is left. */
export function bendable(scene: THREE.Object3D) {
  THREE.ShaderChunk.project_vertex = PROJECT;
  THREE.ShaderChunk.common = `${plain.common}
#ifdef WALK_BEND
uniform vec4 uBend;uniform vec3 uBendAt;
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
        shader.uniforms.uBend = bend;
        shader.uniforms.uBendAt = centre;
      };
      material.needsUpdate = true;
    }
  });
}
export function straighten() {
  THREE.ShaderChunk.project_vertex = plain.project;
  THREE.ShaderChunk.common = plain.common;
  bend.value.x = 0;
}
export const bendAt = (at: THREE.Vector3) => centre.value.copy(at);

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
