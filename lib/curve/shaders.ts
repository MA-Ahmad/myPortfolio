import { SAMPLES } from './path';

/** Shared by everything on the sheet: bends page coordinates, and raises a piece off it. */
export const COMMON = /* glsl */ `
  #define HOVER 4.0
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${SAMPLES}];
  uniform float uStart;
  uniform float uStep;
  uniform float uScroll;
  uniform float uOpen;
  uniform vec2 uRange;
  uniform vec4 uHover;

  float leanAt(float s) {
    float at = clamp((s - uStart) / uStep, 0.0, ${(SAMPLES - 1).toFixed(1)});
    int i = min(int(at), ${SAMPLES - 2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(SAMPLES - 2).toFixed(1)}));
    float f = at - float(i);
    vec3 p = mix(uPath[i], uPath[i + 1], f);
    float lean = mix(uPath[i].z, uPath[i + 1].z, clamp(f, 0.0, 1.0));
    return vec3(x, p.x + sin(lean) * h, p.y + cos(lean) * h);
  }

  float backOut(float t) {
    float u = t - 1.0;
    return 1.0 + 2.1 * u * u * u + 1.1 * u * u;
  }

  // How far a piece has come up: the far ones first as the page opens, then each as it scrolls in.
  float rise(float cy, float delay) {
    float s = cy - uScroll;
    float along = clamp((s - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0);
    float opened = clamp((uOpen - 0.18 - 0.3 * along - 0.14 * delay) / 0.38, 0.0, 1.0);
    float entered = clamp((uRange.y * (1.0 - 0.12 * delay) - s) / (uRange.y * 0.55), 0.0, 1.0);
    return backOut(opened) * backOut(entered);
  }

  float hovered(float id) {
    return (id == uHover.x ? uHover.y : 0.0) + (id == uHover.z ? uHover.w : 0.0);
  }
`;

/** Things beside the sheet that turn or ride, and go out as they pass behind the section list. */
const BESIDE = /* glsl */ `
  uniform float uTime;
  uniform vec2 uScreen;
  uniform float uClear;
  uniform float uEdge;

  // Round and round, or to and fro where the reach is negative.
  float turnOf(vec4 spin) {
    return spin.w > 0.0 ? uTime * spin.z : 0.38 * sin(uTime * spin.z);
  }

  vec2 turned(vec2 p, float turn) {
    return vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn));
  }

  // A reach this large means it rides up and down instead, by spin.z.
  float ride(vec4 spin) {
    return spin.w > 500000.0 ? spin.z * (0.5 - 0.5 * cos(uTime * spin.x)) : 0.0;
  }

  // Judged by where the middle of the drawing is, so it goes out whole.
  float clearOf(float x, float cy) {
    if (cy < -9000.0 || uClear < 1.0 || x > -uEdge) return 1.0;
    vec4 mid = projectionMatrix * modelViewMatrix * vec4(bend(-uEdge - 190.0, cy - uScroll, 80.0), 1.0);
    vec2 at = mid.xy / mid.w * 0.5;
    float near = 1.0 - smoothstep(1.3, 1.65, (at.x + 0.5) * uScreen.x / uClear);
    // Under the list it is clear sooner: nothing there reaches up to it.
    float away = at.y < 0.0 ? smoothstep(0.17, 0.21, -at.y) : smoothstep(0.24, 0.33, at.y);
    return 1.0 - near * (1.0 - away);
  }
`;

export const solidVertex = /* glsl */ `${COMMON}
  in vec3 position;
  in vec2 uv;
  in vec2 shade;
  in vec3 seed;
  uniform vec3 uTile;
  uniform float uShadow;
  uniform vec2 uSkew;
  out vec2 vPage;
  out vec2 vUv;
  out vec2 vShade;
  out float vGlow;
  out float vUp;
  void main() {
    float up = rise(seed.x, seed.y);
    float over = hovered(seed.z);
    float h = position.z * up + min(position.z, 1.0) * over * HOVER;
    vec2 p = position.xy;
    vPage = p;
    p.y -= uSkew.x * (p.x - uSkew.y) * uOpen;
    p += vec2(0.62, 0.2) * h * uShadow;
    h = mix(h, 0.25, uShadow);
    vec3 at = bend(p.x, p.y - uScroll, h);
    vUv = vec2(uv.x / uTile.x + 0.5, (uv.y - uTile.y) / uTile.z);
    vShade = shade;
    vGlow = over;
    vUp = clamp(up, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
  }
`;

export const FALLOFF = /* glsl */ `
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`;

export const solidFragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uShadow;
  uniform vec3 uInk;
  uniform vec3 uInkFlat;
  uniform float uHatch;
  in vec2 vPage;
  in vec2 vUv;
  in vec2 vShade;
  in float vGlow;
  in float vUp;
  out vec4 color;
  ${FALLOFF}
  void main() {
    if (uShadow > 0.5) {
      color = vec4(0.0, 0.0, 0.0, 0.5 * vUp * uOpen);
      return;
    }
    // A wall takes the colour of the piece's own edge, never quite black, so its form still reads.
    float wall = 1.0 - step(0.999, vShade.x);
    vec3 page = mix(texture(uMap, vUv).rgb, textureLod(uMap, vUv, 4.0).rgb, wall);
    page = mix(page + 0.045 * vUp * uOpen, max(page, vec3(0.13)) * vShade.x + 0.02, wall);
    vec3 ink = mix(uInkFlat, uInk, vUp) * vShade.x;
    // The mark keeps the hatching it is drawn with on the page.
    float across = mod((vPage.x + vPage.y) * 0.70710678, 7.0710678) - 3.5355339;
    float soft = max(fwidth((vPage.x + vPage.y) * 0.70710678), 0.0001);
    ink += uHatch * (1.0 - wall) * 0.075 * vUp * clamp((0.5 - abs(across)) / soft + 0.5, 0.0, 1.0) * min(1.0, 1.0 / soft);
    vec3 c = mix(ink, page, vShade.y) * (1.0 + 0.16 * vGlow);
    color = vec4(c * falloff(), 1.0);
  }
`;

export const groundVertex = /* glsl */ `${COMMON}
  in vec3 position;
  uniform vec3 uTile;
  out vec2 vPage;
  out vec2 vUv;
  out float vLean;
  void main() {
    float s = position.y - uScroll;
    vPage = position.xy;
    vLean = leanAt(s);
    vUv = vec2(position.x / uTile.x + 0.5, (position.y - uTile.y) / uTile.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, s, position.z), 1.0);
  }
`;

export const groundFragment = /* glsl */ `
  precision highp float;
  uniform sampler2D uMap;
  uniform float uMapped;
  uniform float uHalf;
  uniform float uGutter;
  uniform vec3 uGround;
  uniform vec3 uLine;
  in vec2 vPage;
  in vec2 vUv;
  in float vLean;
  out vec4 color;
  ${FALLOFF}
  float hair(float at, float width) {
    float w = max(fwidth(at), 0.0001);
    return clamp((width * 0.5 - abs(at)) / w + 0.5, 0.0, 1.0) * min(1.0, 1.0 / w);
  }
  void main() {
    vec3 page = uGround;
    float side = abs(vPage.x);
    float inside = step(side, uHalf);
    if (uMapped > 0.5 && inside > 0.5) page = texture(uMap, vUv).rgb;
    // The gutters' hatching, the column's own side lines, and the bright cut edge of the sheet.
    float d = (vPage.x + vPage.y) * 0.70710678;
    float hatch = hair(mod(d, 7.0710678) - 3.5355339, 1.0);
    page = mix(page, uLine, (1.0 - inside) * hatch * 0.56);
    page = mix(page, uLine, hair(side - uHalf + 0.5, 1.0) * (1.0 - uMapped * 0.0));
    float edge = hair(side - (uHalf + uGutter) + 0.75, 1.5);
    page = mix(page, mix(uLine, vec3(0.62), uOpen), edge);
    // Light from above and behind: it pools where the sheet turns up towards it.
    float light = exp(-pow((vLean - 0.52) / 0.36, 2.0));
    page += uOpen * (vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light);
    color = vec4(page * falloff(), 1.0);
  }
`;

export const lineVertex = /* glsl */ `${COMMON}${BESIDE}
  in vec3 position;
  in float alpha;
  in vec3 seed;
  in vec4 spin;
  uniform vec2 uSkew;
  out float vAlpha;
  out float vFloor;
  void main() {
    float up = seed.x < -9000.0 ? 1.0 : rise(seed.x, seed.y);
    float over = hovered(seed.z);
    float h = (position.z + ride(spin)) * up + min(position.z, 1.0) * over * HOVER + 0.4;
    vAlpha = alpha * smoothstep(0.0, 0.35, up) * (1.0 + over);
    vec2 p = position.xy;
    if (spin.w != 0.0 && spin.w < 500000.0) {
      p = turned(p - spin.xy, turnOf(spin));
      // The far side falls back, which is what gives a bundle of lines its form.
      vAlpha *= mix(0.22, 1.15, smoothstep(-1.0, 0.9, p.y / abs(spin.w)));
      p += spin.xy;
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(p.x, p.y - uSkew.x * (p.x - uSkew.y) * uOpen - uScroll, h), 1.0);
    vFloor = step(seed.x, -9000.0);
    vAlpha *= clearOf(position.x, seed.x);
    gl_Position.z -= 0.00004 * gl_Position.w;
  }
`;

export const lineFragment = /* glsl */ `
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${FALLOFF}
  void main() {
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`;

/** The most sections the progress line marks, and how far its glow reaches to either side. */
export const STOPS = 12;
export const TRACK_REACH = 26;

export const trackVertex = /* glsl */ `${COMMON}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`;

/** The progress line: a faint thread down the page, lit as far as the visitor has come. */
export const trackFragment = /* glsl */ `
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform float uLength;
  uniform float uStops[${STOPS}];
  in vec2 vAt;
  out vec4 color;
  void main() {
    float px = max(fwidth(vAt.x), 0.0001);
    float py = max(fwidth(vAt.y), 0.0001);
    float x = abs(vAt.x);
    float behind = uDone - vAt.y;
    float lit = clamp(behind / py + 0.5, 0.0, 1.0);
    // Never thinner than a pixel and a half, however far off.
    float wide = max(1.1, px * 0.85);
    float core = clamp((wide - x) / px + 0.5, 0.0, 1.0);
    float thread = clamp((max(0.5, px * 0.5) - x) / px + 0.5, 0.0, 1.0);
    // Brightest at its head, settling to an even light behind it.
    float tail = exp(-max(behind, 0.0) / 210.0);
    float a = thread * 0.2 * (1.0 - lit) + core * lit * (0.5 + 0.5 * tail);
    a += lit * exp(-x * x / 34.0) * (0.05 + 0.3 * tail);
    a *= step(0.0, vAt.y) * step(vAt.y, uLength);
    float off = length(vAt - vec2(0.0, uDone));
    a += exp(-off * off / 90.0) * 0.55;
    a = max(a, clamp((3.6 - off) / py + 0.5, 0.0, 1.0));
    // A ring where each section begins, filled in once it is reached.
    for (int i = 0; i < ${STOPS}; i++) {
      float d = length(vAt - vec2(0.0, uStops[i]));
      if (d > 9.0 || uStops[i] < -9000.0) continue;
      float disc = clamp((4.2 - d) / py + 0.5, 0.0, 1.0);
      float ring = disc * clamp((d - 2.9) / py + 0.5, 0.0, 1.0);
      float on = smoothstep(-2.0, 14.0, uDone - uStops[i]);
      a = mix(a, mix(0.42, 0.95, on) * max(ring, disc * on), disc);
    }
    float up = gl_FragCoord.y / uScreen.y;
    a *= smoothstep(-0.04, 0.09, up) * mix(1.0, 0.7, smoothstep(0.75, 1.02, up));
    color = vec4(vec3(1.0), clamp(a, 0.0, 1.0) * smoothstep(0.35, 0.95, uOpen));
  }
`;

/** The machines beside the sheet (`anatomy.ts`): near-black faces told apart by the way they look. */
export const machineVertex = /* glsl */ `${COMMON}${BESIDE}
  in vec3 position;
  in vec3 normal;
  in vec2 look;
  in vec3 seed;
  in vec4 spin;
  out vec3 vFacing;
  out vec3 vNormal;
  out vec3 vToward;
  out vec2 vLook;
  out float vShown;
  void main() {
    float up = rise(seed.x, seed.y);
    vec2 p = position.xy;
    vec3 n = normal;
    if (spin.w != 0.0 && spin.w < 500000.0) {
      float turn = turnOf(spin);
      p = turned(p - spin.xy, turn) + spin.xy;
      n.xy = turned(n.xy, turn);
    }
    float s = p.y - uScroll;
    float lean = leanAt(s);
    vec3 at = bend(p.x, s, (position.z + ride(spin)) * up);
    vec4 seen = modelViewMatrix * vec4(at, 1.0);
    vFacing = n;
    vNormal = mat3(modelViewMatrix) * vec3(n.x, -cos(lean) * n.y + sin(lean) * n.z, sin(lean) * n.y + cos(lean) * n.z);
    vToward = -seen.xyz;
    vLook = look;
    vShown = smoothstep(0.0, 0.35, up) * clearOf(position.x, seed.x);
    gl_Position = projectionMatrix * seen;
  }
`;

export const machineFragment = /* glsl */ `
  precision highp float;
  in vec3 vFacing;
  in vec3 vNormal;
  in vec3 vToward;
  in vec2 vLook;
  in float vShown;
  out vec4 color;
  ${FALLOFF}
  void main() {
    // Gone altogether once faded, rather than left as a black shape.
    if (vShown < 0.02) discard;
    vec3 n = normalize(vFacing);
    // Lit from above and the left: tops lightest, the right-hand sides nearly black.
    float light = 0.03 + 0.052 * max(n.z, 0.0) + 0.02 * max(-n.x, 0.0) + 0.012 * max(n.y, 0.0);
    // Outside its outline a curved face turns out of sight; that is where its line is drawn.
    float seen = abs(dot(normalize(vNormal), normalize(vToward)));
    float line = vLook.y * (1.0 - smoothstep(0.5, 1.5, seen / max(fwidth(seen), 0.0001)));
    light += vLook.y > 0.0 ? 0.05 * pow(max(dot(n, normalize(vec3(-0.55, 0.65, 0.35))), 0.0), 5.0) : 0.0;
    light += vLook.x;
    vec3 c = mix(vec3(light, light, light * 1.06), vec3(1.0), clamp(line * 0.72, 0.0, 1.0));
    // It fades to the colour of the dark behind it (.void in curve.module.css).
    color = vec4(mix(vec3(0.012, 0.012, 0.016), c, vShown * falloff() * smoothstep(0.1, 0.6, uOpen)), 1.0);
  }
`;
