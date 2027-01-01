/** The shaders of the product card's picture (`scene.ts`). Colours are light, above 1 where it is hot. */

/** The cloth is a grid: rows along its path, columns across it, and sheets lying on one another. */
export const ROWS = 260;
export const COLS = 22;
export const SHEETS = 3;

/** The logo's own colours. `a`, `b` and `c` run along the cloth, `hot` is its glowing fold, `air` and `rim` the light it throws. */
export const COLOURS = {
  uA: [0.2, 0.6, 2.2],
  uB: [1.45, 0.22, 2.3],
  uC: [2.5, 0.62, 0.16],
  uHot: [1.02, 0.84, 0.92],
  uDark: [0.01, 0.01, 0.03],
  uPale: [0.14, 0.1, 0.21],
  uAir: [0.42, 0.085, 1],
  uRim: [1.3, 0.45, 2.4]
} as const;

/**
 * Where a point of the cloth is. `tPath` holds the path, a column for each of the cloth's rows: where
 * it is, which way is across, which way is out.
 */
export const clothShape = /* glsl */ `
uniform sampler2D tPath;
uniform float uTime, uWide, uLength, uTail;
in vec3 position;
out vec4 at;
out vec3 world;
out float sheet;
vec3 clothPoint() {
  int row = int(position.x + .5);
  float v = position.y;
  sheet = position.z;
  vec3 p = texelFetch(tPath, ivec2(row, 0), 0).xyz;
  vec3 across = texelFetch(tPath, ivec2(row, 1), 0).xyz;
  vec3 outward = texelFetch(tPath, ivec2(row, 2), 0).xyz;
  float f = float(row) / ${ROWS}., u = f * uLength, t = uTime;
  // How loose it is: nothing where it wraps the logo, all of it at the tail's end.
  float w = clamp(1. - f / uTail, 0., 1.), loose = w * w * (3. - 2. * w), ph = u * 2.1 + t * 1.25;
  p.y += loose * (.13 * sin(ph) + .06 * sin(ph * 2.3 + 1.));
  p.z += loose * .16 * sin(ph * .8 + 2.);
  p.x += loose * .06 * sin(t * .8);
  float wave = (.030 * sin(u * 4.2 + t * 1.5 + v * 1.3) + .018 * sin(u * 8.3 + t * 2.1 - v * 2.4 + sheet) + .012 * sin(v * 7. + u * 2. + t * .7)) * mix(1., 3.2, loose);
  float wide = uWide * (1. + .07 * sin(u * 3.1 + t * .9 + sheet * 2.) + .05 * sheet) * mix(1., 1.9 + .3 * sin(u * 2.4 + t), loose);
  at = vec4(u, v, w, uLength - u);
  return p + across * (v * wide) + outward * (wave + (sheet - 1.) * .022 + .1 * uWide * (1. - v * v));
}`;

export const clothVertex = /* glsl */ `
precision highp float;
precision highp int;
uniform mat4 projectionMatrix, viewMatrix, modelMatrix;
${clothShape}
void main() {
  vec4 q = modelMatrix * vec4(clothPoint(), 1.);
  world = q.xyz;
  gl_Position = projectionMatrix * viewMatrix * q;
}`;

/** The film curve, and from light to the screen's own numbers. */
export const FILM = /* glsl */ `
vec3 film(vec3 c) {
  c *= .85;
  c = clamp(c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14), 0., 1.);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c));
}`;

/** `shown` turns its light, already laid out for blending, into what is drawn; `head` is what that needs. */
export const clothPaint = (head = '', shown = 'lit') => /* glsl */ `
precision highp float;
precision highp int;
${head}
in vec4 at;
in vec3 world;
in float sheet;
out vec4 o;
uniform vec3 cameraPosition;
uniform float uTime, uWide, uSeed, uLength;
uniform vec3 uA, uB, uC, uHot, uDark, uPale;
float hash(ivec2 i) {
  uint n = uint(i.x + 4096) * 1597334677u ^ uint(i.y + 4096) * 3812015801u;
  n = (n ^ (n >> 15u)) * 2654435769u;
  return float(n >> 8u) / 16777216.;
}
float noise(vec2 p) {
  vec2 i = floor(p), f = p - i;
  f = f * f * f * (f * (f * 6. - 15.) + 10.);
  ivec2 b = ivec2(i);
  return mix(mix(hash(b), hash(b + ivec2(1, 0)), f.x), mix(hash(b + ivec2(0, 1)), hash(b + ivec2(1, 1)), f.x), f.y);
}
const mat2 R = mat2(.8, .6, -.6, .8);
float fbm(vec2 p) {
  float s = 0., q = .5;
  for (int i = 0; i < 6; i++) { s += q * noise(p); p = R * p * 2.03 + 7.3; q *= .5; }
  return s / .98;
}
float line(float d, float w) { float f = fwidth(d) + w; return w / f * exp(-d * d / (f * f)); }
void main() {
  float u = at.x, v = at.y, w = at.z, t = uTime;
  vec2 s = vec2(uSeed * 13.7 + sheet * 41.3, sheet * 9.1);
  float run = u + t * .24, Y = v * min(uWide / .1, 2.6), far = smoothstep(.05, .75, w);
  float big = fbm(vec2(run * 1.5, Y * .55) + s);
  float fine = fbm(vec2(run * 3.6, Y * 1.8 + big * 2.) + s * 1.7);
  float wisp = fbm(vec2(run * 2.4 + big * 1.5, Y * 1.2 - t * .12) + s + 70.);
  float edge = .93 - mix(.10, .95, far) * (fine - .32) - .05 * sheet - .06 * w;
  float inside = smoothstep(0., mix(.07, .22, far), edge - abs(v));

  // Thick where it wraps. Further out it thins, tears into wisps and is gone, its edge glowing to the last.
  float gone = smoothstep(.62, 1., w + (fine - .5) * .5);
  float thin = mix(1., smoothstep(.40, .78, wisp + (1. - w) * .30), far) * mix(1., .30, far);
  float end = smoothstep(0., .5, at.w - (fine - .3) * .4);
  float A = inside * (1. - gone) * end;
  if (A < .002) discard;

  // Long soft folds: each has a lit side and a dark side.
  vec3 n = normalize(cross(dFdx(world), dFdy(world))), e = normalize(cameraPosition - world);
  float sheen = pow(1. - abs(dot(n, e)), 2.);
  float lay = Y * 1.7 + (big - .5) * 7.5 + run * .9 + .9 * sin(run * 1.1 + sheet * 2.);
  float f1 = .5 + .5 * sin(lay * 2.1), f2 = .5 + .5 * sin(lay * 4.7 + fine * 3. + 1.), fold = f1 * .65 + f2 * .35;
  float crest = pow(f1, 12.) * smoothstep(.4, .7, fine) + .4 * pow(f2, 18.) * smoothstep(.5, .3, big);
  float silk = .86 + .28 * noise(vec2(run * 2.2 + big * 2., Y * 17.));
  float m = clamp(.5 + .5 * sin(u * 1.15 - t * .22 + v * .6), 0., 1.);
  vec3 colour = m < .5 ? mix(uA, uB, m * 2.) : mix(uB, uC, m * 2. - 1.);
  vec3 c = mix(uDark, uPale, fold * fold) * silk + colour * (.17 * smoothstep(.42, .72, fine) * (1.2 - fold) + .16 * sheen) + uPale * crest * 1.3;

  // Light soaks through it from the hot fold.
  float hot = mix(.55, 1.1, smoothstep(.25, .7, fbm(vec2(run * 1.3, 3.) + s)));
  float mid = v + (big - .5) * .42 - .12 * sin(run * 2.3) + .10 - (sheet - 1.) * .26;
  float core = exp(-mid * mid * 24.) * hot * (sheet < .5 ? .3 : sheet < 1.5 ? .25 : 1.) * (1. - far * .75);
  float soak = exp(-mid * mid * 5.) * hot * (1. - far * .6);
  float flare = exp(-pow((u / uLength - .71) * 7.5, 2.)) * (1. - far);
  core *= 1. + .16 * flare;
  c += uHot * flare * soak * .55 + colour * .36 * soak * (.55 + .6 * fold) + mix(colour, uHot, .5) * .9 * pow(core, 2.5) * (.7 + .6 * fold) + uHot * 4.6 * pow(core, 7.);

  // Glowing threads, and the edge.
  float web = fbm(vec2(run * 1.7, Y * 1.5 + big) + s * 2.3 + 50.), thread = line(web - .5, .008) + .6 * line(web - .60, .006);
  c += mix(colour, uHot, .35) * .42 * thread * (.15 + hot * .5);
  float under = mix(1., v > 0. ? .30 : 1.9, far);
  float rim = exp(-pow((edge - abs(v) - mix(.035, .07, w)) / mix(.022, .035, w), 2.)) * under;
  c += mix(colour, uHot, .18) * rim * (.25 + 1.1 * fine) * (sheet > .5 && sheet < 1.5 ? 1. : .30);

  float cover = clamp(mix(.90, .99, fold) * thin + sheen * .1 + core * .4, 0., 1.);
  vec4 lit = vec4(c * (cover + rim * .4 * (1. - gone)) * A, cover * A * mix(.98, .5, far));
  o = ${shown};
}`;
export const clothFragment = clothPaint();

/** Where the cloth is, for the light round it. */
export const maskFragment = /* glsl */ `
precision highp float;
in vec4 at;
in vec3 world;
in float sheet;
out vec4 o;
void main() {
  float v = smoothstep(1., .6, abs(at.y)) * smoothstep(1., .25, at.z) * smoothstep(0., .4, at.w) * step(sheet, .5);
  o = vec4(0., v, 0., v);
}`;

/** Sparks that leave the cloth and drift off. Each one's whole flight follows from its seed and the time. */
export const sparkShape = /* glsl */ `
uniform sampler2D tPath;
uniform float uTime, uScale, uWide;
in vec4 seed;
in vec3 position;
out float bright;
vec3 sparkPoint() {
  float c = uTime / mix(2.5, 6., seed.x) + seed.y, t = fract(c), r = fract(seed.z + floor(c) * .618);
  int row = int(r * r * ${ROWS - 20}.);
  vec3 p = texelFetch(tPath, ivec2(row, 0), 0).xyz + texelFetch(tPath, ivec2(row, 1), 0).xyz * uWide * (seed.w * 2. - 1.) * 1.1;
  p += vec3(-.75, .10 + (seed.w - .6) * .7, (seed.x - .5) * .5) * t * (1. + seed.w);
  p.y += .06 * sin(uTime * 1.5 + seed.y * 40.);
  return p;
}
void sparkSize(float away) {
  float t = fract(uTime / mix(2.5, 6., seed.x) + seed.y), s = mix(.004, .011, seed.w * seed.z);
  gl_PointSize = max(1.5, s * uScale / away);
  bright = smoothstep(0., .1, t) * smoothstep(1., .4, t) * (.5 + .5 * sin(uTime * (3. + seed.x * 6.) + seed.y * 50.)) * .010 / s;
}`;
export const sparkVertex = /* glsl */ `
precision highp float;
precision highp int;
uniform mat4 projectionMatrix, viewMatrix, modelMatrix;
${sparkShape}
void main() {
  vec4 v = viewMatrix * modelMatrix * vec4(sparkPoint(), 1.);
  gl_Position = projectionMatrix * v;
  sparkSize(-v.z);
}`;

export const sparkFragment = /* glsl */ `
precision highp float;
in float bright;
out vec4 o;
uniform vec3 uHot, uB;
void main() {
  float r = length(gl_PointCoord - .5) * 2.;
  o = vec4(mix(uB, uHot, .6) * 3.2 * bright * smoothstep(1., .6, r), 0.);
}`;

/** What the logo's own materials gain: the cloth's light on them, and a glow on the edges near it. */
export const litVertex = {
  head: /* glsl */ `
uniform mat4 uInverse;
varying vec3 vAt;
varying vec3 vFacing;`,
  body: /* glsl */ `
vAt = (uInverse * modelMatrix * vec4(transformed, 1.)).xyz;
vFacing = mat3(uInverse) * mat3(modelMatrix) * objectNormal;`
};
export const litFragment = {
  head: /* glsl */ `
varying vec3 vAt;
varying vec3 vFacing;
uniform sampler2D tPath, tNear, tWide;
uniform vec2 uSize;
uniform float uLength, uTime;
uniform vec3 uA, uB, uC, uRim;`,
  body: /* glsl */ `
{
  vec3 facing = normalize(vFacing), sum = vec3(0.);
  float closest = 9.;
  for (int i = 0; i < 26; i++) {
    float f = .28 + float(i) * .027;
    vec3 d = texelFetch(tPath, ivec2(int(f * ${ROWS}.), 0), 0).xyz - vAt;
    float r2 = dot(d, d), m = .5 + .5 * sin(f * uLength * 1.15 - uTime * .22);
    closest = min(closest, r2);
    sum += (m < .5 ? mix(uA, uB, m * 2.) : mix(uB, uC, m * 2. - 1.)) * (.25 + .75 * max(0., dot(facing, d) / sqrt(r2))) / (r2 * 16. + .9);
  }
  // Never a line: an edge's glow starts wide, dies away inwards, and is only there where the cloth is close.
  vec2 here = gl_FragCoord.xy / uSize;
  float tight = smoothstep(1., .42, texture2D(tNear, here).r), wide = smoothstep(1., .40, texture2D(tWide, here).r);
  float drift = .72 + .28 * sin(vAt.x * 3.1 + vAt.y * 2.3 - uTime * .5) * sin(vAt.y * 4.3 - vAt.x * 1.7 + uTime * .37);
  float glow = (pow(wide, 3.) + pow(tight, 3.)) * .34 * exp(-closest * 5.5) * drift;
  totalEmissiveRadiance += sum * .0085 + mix(uB, uRim, smoothstep(0., .22, glow)) * glow;
}`
};

/** One triangle over the whole picture. */
export const coverVertex = /* glsl */ `
precision highp float;
out vec2 v;
void main() {
  v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(v * 2. - 1., 0., 1.);
}`;

/** Black, a glow behind the logo, and the light that hangs round the cloth. The masks hold the logo in red and the cloth in green. */
export const backFragment = /* glsl */ `
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D tMask0, tMask1, tMask2;
uniform vec3 uAir, uB;
uniform vec4 uGlow;
uniform float uAspect;
float near(sampler2D t, float logo) { vec2 m = texture(t, v).rg; return min(1., m.r * logo + m.g * .8); }
void main() {
  vec2 d = (v - uGlow.xy) * vec2(uAspect, 1.) / uGlow.z;
  float by = smoothstep(0., .45, texture(tMask2, v).g);
  float a = near(tMask0, 0.), b = near(tMask1, .30 * by), c = near(tMask2, .7 * by);
  o = vec4(uB * uGlow.w * exp(-dot(d, d) * 1.6) + uAir * (c * c * .035 + b * b * .07 + a * a * .20) + uAir * uAir.x * vec3(.9, .28, .1) * pow(a, 3.) * .25, 1.);
}`;

/** Halves a picture. With `uBright`, only what is brighter than that goes on. */
export const halveFragment = /* glsl */ `
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D tMap;
uniform vec2 uStep;
uniform float uBright;
void main() {
  vec3 c = vec3(0.);
  for (int i = 0; i < 4; i++) {
    vec3 a = texture(tMap, v + (vec2(i & 1, i >> 1) - .5) * uStep).rgb;
    c += uBright > 0. ? min(max(a - uBright, 0.), 5.) : a;
  }
  o = vec4(c * .25, 1.);
}`;

export const blurFragment = /* glsl */ `
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D tMap;
uniform vec2 uStep;
void main() {
  vec3 c = texture(tMap, v).rgb * .1964;
  c += (texture(tMap, v + uStep * 1.4118).rgb + texture(tMap, v - uStep * 1.4118).rgb) * .2969;
  c += (texture(tMap, v + uStep * 3.2941).rgb + texture(tMap, v - uStep * 3.2941).rgb) * .0945;
  c += (texture(tMap, v + uStep * 5.1765).rgb + texture(tMap, v - uStep * 5.1765).rgb) * .0104;
  o = vec4(c, 1.);
}`;

/** Bloom, a film curve and a grain. The card's own colour shows wherever nothing glows, so the picture has no edge. */
export const filmFragment = /* glsl */ `
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D tMap, tBloom0, tBloom1, tBloom2;
uniform vec3 uCard;
uniform float uTime;
${FILM}
void main() {
  vec3 c = texture(tMap, v).rgb + texture(tBloom0, v).rgb * .11 + texture(tBloom1, v).rgb * .09 + texture(tBloom2, v).rgb * .11;
  c = film(c);
  float grain = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61., vec2(12.9898, 78.233))) * 43758.5453);
  o = vec4(sqrt(uCard * uCard + c * c * (1. - uCard * uCard)) + (grain - .5) / 255., 1.);
}`;
