import { AddEquation, type BufferGeometry, CustomBlending, type DataTexture, type IUniform, type Object3D, OneFactor, OneMinusSrcAlphaFactor, Vector2, Vector3 } from 'three';
import { SEED, START, TAIL, TILE, WIDE, buildCloth, buildSparks, frameOf } from 'components/portfolio/nuqty-cloth/cloth';
import { COLOURS, FILM, ROWS, clothPaint, clothShape, sparkShape } from 'components/portfolio/nuqty-cloth/shaders';
import { strip } from './build';
import { COMMON, FALLOFF } from './shaders';
import type { Path } from './path';
import type { Solid } from './scan';

/**
 * The product card's cloth on the curved page: the flat card's own, as a solid thing that stands over
 * the card and runs round the logo on it, with the light it throws on the card under it.
 */

/** How high the logo's middle is over its card, and how flat the cloth is pressed in front of the logo and behind it. All in the cloth's own units. */
const LIFT = 0.15;
const FRONT = 0.4;
const BEHIND = 0.17;

/** Standing over the card, it looks further up it than it is: this much lower it clears the logo's squares, and its loose end the name. */
const DROP = /* glsl */ `
float drop(float x) { return .16 + .26 * smoothstep(-1.1, -2.1, x); }`;

type Uniforms = Record<string, IUniform>;

/** Laid over what is there, its light already counted in. */
export const LAID_OVER = { transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor };

export class Cloth {
  readonly uniforms: Uniforms;
  private readonly track: DataTexture;
  readonly shape: BufferGeometry;
  readonly sparks: BufferGeometry;
  private meshes: Object3D[] = [];
  private card: Solid | null = null;

  constructor() {
    const { geometry, path, length } = buildCloth();
    this.shape = geometry;
    this.sparks = buildSparks(46);
    this.track = path;
    this.uniforms = {
      tPath: { value: path },
      /** Where the logo's middle is: x from the sheet's middle, y down the page, height; and how many of the page's pixels one of its units is. */
      uAt: { value: new Vector3() },
      uUnit: { value: 1 },
      uBox: { value: new Vector3() },
      uMiddle: { value: new Vector2() },
      uCy: { value: 0 },
      /** Where the card's left edge is, for the cloth's loose end to be gone by. */
      uEdge: { value: 0 },
      uTime: { value: START },
      uWide: { value: WIDE },
      uLength: { value: length },
      uTail: { value: TAIL },
      uSeed: { value: SEED },
      uScale: { value: 1 }
    };
    for (const [name, value] of Object.entries(COLOURS)) this.uniforms[name] = { value: new Vector3(...value) };
  }

  /** Puts it on its card, as the flat page frames it there. Returns where the logo goes. */
  set(card: Solid, half: number, narrow: boolean) {
    const [fx, fy, reach] = frameOf(card.w / card.h, narrow);
    const unit = card.h / (2 * reach);
    const [x, y] = [card.x - half + card.w / 2, card.y + card.h / 2];
    const at = { x: x - fx * unit, y: y + fy * unit, z: card.top + LIFT * unit, cy: card.cy, size: TILE * unit, unit };
    const { uAt, uUnit, uBox, uMiddle, uCy, uEdge } = this.uniforms;
    uAt.value.set(at.x, at.y, at.z);
    uUnit.value = unit;
    uBox.value.set(card.w / 2, card.h / 2, card.r);
    uMiddle.value.set(x, y);
    uCy.value = card.cy;
    uEdge.value = (x - card.w / 2 - at.x) / unit;
    this.card = card;
    return at;
  }

  /** The pool of light on the card, a grid fine enough to follow the bend. */
  glow() {
    const { w, y, h, top } = this.card!;
    const geometry = strip(w / 2, y, y + h);
    const position = geometry.getAttribute('position');
    for (let i = 0; i < position.count; i++) position.setXYZ(i, position.getX(i) + this.uniforms.uMiddle.value.x, position.getY(i), top + 0.3);
    return geometry;
  }

  keep(meshes: Object3D[]) {
    this.meshes = meshes;
  }

  /** `seconds` since the page began to bend, `sharp` the screen's pixels to one of the page's, times how far away that is. Drawn only in view, or while the logo is `held`. */
  update(seconds: number, middle: number, path: Path, sharp: number, held: boolean) {
    if (!this.card) return;
    const { y, h } = this.card;
    const seen = held || (y + h - middle > path.top - 80 && y - middle < path.bottom + 80);
    for (const mesh of this.meshes) mesh.visible = seen;
    this.uniforms.uTime.value = START + seconds;
    this.uniforms.uScale.value = this.uniforms.uUnit.value * sharp;
  }

  clear() {
    this.meshes = [];
    this.card = null;
  }

  dispose() {
    this.shape.dispose();
    this.sparks.dispose();
    this.track.dispose();
  }
}

/** From the cloth's own space onto the sheet. */
const PLACE = /* glsl */ `${DROP}
uniform vec3 uAt;
uniform float uUnit;
uniform float uCy;
vec4 place(vec3 p) {
  float h = uAt.z + uUnit * p.z * mix(${BEHIND}, ${FRONT}, smoothstep(-.12, .12, p.z));
  return modelViewMatrix * vec4(bend(uAt.x + uUnit * p.x, uAt.y - uUnit * (p.y - drop(p.x)) - uScroll, h * rise(uCy, .5)), 1.);
}`;

export const clothVertex = /* glsl */ `${COMMON}
precision highp int;
${clothShape}
${PLACE}
void main() {
  world = clothPoint();
  gl_Position = projectionMatrix * place(world);
}`;

/** It comes and goes with the bend, as it isn't there on the flat sheet. */
const SHOWN = /* glsl */ `smoothstep(.25, .8, uOpen)`;

export const clothFragment = clothPaint(`uniform float uEdge;${FALLOFF}${FILM}`, `vec4(film(lit.rgb) * falloff(), lit.a) * ${SHOWN} * smoothstep(.02, .6, world.x - uEdge)`);

export const clothSparkVertex = /* glsl */ `${COMMON}
precision highp int;
${sparkShape}
${PLACE}
uniform float uEdge;
void main() {
  vec3 p = sparkPoint();
  vec4 v = place(p);
  gl_Position = projectionMatrix * v;
  sparkSize(-v.z);
  bright *= smoothstep(-.1, .4, p.x - uEdge);
}`;

export const clothSparkFragment = /* glsl */ `
precision highp float;
in float bright;
out vec4 o;
uniform vec3 uHot, uB;
${FALLOFF}${FILM}
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  o = vec4(film(mix(uB, uHot, .6) * 3.2 * bright * smoothstep(1., .6, r)) * falloff() * ${SHOWN}, 0.);
}`;

export const glowVertex = /* glsl */ `${COMMON}
in vec3 position;
uniform vec3 uAt;
uniform float uUnit;
uniform float uCy;
uniform vec2 uMiddle;
out vec2 vAt;
out vec2 vOn;
void main() {
  vAt = vec2(position.x - uAt.x, uAt.y - position.y) / uUnit;
  vOn = position.xy - uMiddle;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, position.z * rise(uCy, 0.)), 1.);
}`;

/** The glow behind the logo, and the light round the cloth: how close the cloth is, summed along its path. */
export const glowFragment = /* glsl */ `
precision highp float;
precision highp int;
in vec2 vAt;
in vec2 vOn;
out vec4 o;
uniform sampler2D tPath;
uniform float uLength, uUnit;
uniform vec3 uAir, uB, uBox;
${FALLOFF}${FILM}${DROP}
void main() {
  vec2 b = abs(vOn) - uBox.xy + uBox.z;
  float edge = length(max(b, 0.)) + min(max(b.x, b.y), 0.) - uBox.z;
  if (edge > 0.) discard;
  const int N = 52;
  float tight = 0., wide = 0., gap = uLength / float(N);
  for (int i = 0; i < N; i++) {
    float f = (float(i) + .5) / float(N);
    vec2 p = texelFetch(tPath, ivec2(int(f * ${ROWS}.), 0), 0).xy, d = p - vec2(0., drop(p.x)) - vAt;
    float r2 = dot(d, d), there = smoothstep(.1, .5, f);
    tight += there * exp(-r2 / .05);
    wide += there * exp(-r2 / .30);
  }
  tight = 1. - exp(-tight * gap / .55);
  wide = 1. - exp(-wide * gap / 1.3);
  vec3 c = uB * .032 * exp(-dot(vAt, vAt) * 1.1) + uAir * (wide * wide * .02 + tight * tight * .05);
  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  o = vec4((film(c) + (grain - .5) / 255.) * falloff() * ${SHOWN} * smoothstep(0., -1.5, edge), 0.);
}`;
