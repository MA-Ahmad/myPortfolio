import * as THREE from 'three';
import { COLORS, type SolidMaterial, extrude, label, lettering, mesh, soften, solid } from '../kit';

export const ink = () => solid({ color: '#dcdce0', edge: '#ffffff', rough: 0.45, metal: 0 });

export const disc = (r: number, depth: number, bevel = 0.07) =>
  extrude(new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false), depth, bevel, 72);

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

/**
 * Bare metal. The dark room around the walk would leave a flat metal face black, so this one
 * mirrors a studio of its own, worked out in the shader: soft light above, a dark line at the
 * horizon, a dim floor. Faces are shaded as if they swelled a little over `size`, so the light
 * runs across them as the camera moves.
 */
export function metal(size: number, color = '#85858f', rough = 0.2) {
  const material = new THREE.MeshStandardMaterial({ color, metalness: 1, roughness: rough, envMapIntensity: 0.5 }) as SolidMaterial;
  material.lit = { value: 0 };
  const uniforms = { uSwell: { value: 0.62 / size }, uLit: material.lit };
  material.customProgramCacheKey = () => 'walk-metal';
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uSwell;')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal=normalize(objectNormal+vec3(position.xy*uSwell*step(.98,normal.z),0.));');
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uLit;
        float studio(vec3 r,float soft){
          float t=r.y+r.x*.28;
          float light=mix(.07+soft*.5,.92,smoothstep(-.3-soft,.24+soft,t));
          light=mix(light,.16,smoothstep(.3-soft,.42+soft,t)*(1.-smoothstep(.5-soft,.66+soft,t))*(1.-soft));
          light+=.5*smoothstep(.55,.85+soft,t);
          return light+.22*smoothstep(-.45,-.95,t);
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        totalEmissiveRadiance+=diffuseColor.rgb*(studio(reflect(-normalize(vViewPosition),normal),roughnessFactor*.6)+uLit*.16);`
      );
  };
  return material;
}

/** A flat shape cast in metal: well rounded edges, its middle at z = 0. */
export function cast(shapes: THREE.Shape[], depth: number, round: number, material: THREE.Material) {
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: depth - round * 2, bevelEnabled: true, bevelThickness: round, bevelSize: round, bevelOffset: -round, bevelSegments: 6, curveSegments: 14
  });
  geometry.translate(0, 0, round - depth / 2);
  soften(geometry);
  return mesh(geometry, material);
}
