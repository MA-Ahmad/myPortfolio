// Everything that is drawn: the rendered place, the projector's light, the sparks, and the film look.

/** How high the middle of the number stands. */
export const CENTRE = 1.76;

/** One triangle over the whole screen. */
export const full = `out vec2 v; void main(){ v = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(v * 2. - 1., 0., 1.); }`;

/** The rendered place: its own light, and the light the number throws on it. A sharper picture sits round the projector. */
export const place = `precision highp float; in vec2 v; out vec4 o; uniform sampler2D tRoom, tGlow, tRoomNear, tGlowNear; uniform vec2 uView; uniform float uUpBy, uGlow, uFlash;
vec3 dec(vec3 s){ s *= s; return s / max(1. - s, .004); }
vec3 get(sampler2D f, sampler2D n, vec2 p){ vec2 q = (p - vec2(.42,.22)) / vec2(.16,.22), e = smoothstep(vec2(0.), vec2(.1), q) * smoothstep(vec2(0.), vec2(.1), 1. - q); float k = e.x * e.y; vec3 c = k < 1. ? dec(texture(f, p).rgb) : vec3(0.); return k > 0. ? mix(c, dec(texture(n, q).rgb), k) : c; }
void main(){ vec2 p = .5 + (v - .5 - vec2(0., uUpBy)) * uView;
  // The far lights are held back behind the number, so they do not show through it.
  float ground = mix(.22, 1., smoothstep(.12, .27, p.y)), behind = 1. - smoothstep(.55, 1.15, length((p - vec2(.5, .53)) / vec2(.20, .15)));
  vec3 c = get(tRoom, tRoomNear, p); c /= 1. + behind * 14. * max(c.r, max(c.g, c.b));
  o = vec4(c * (1. + uFlash) + get(tGlow, tGlowNear, p) * uGlow * ground, 1.); }`;

/** The projector's light: open cones of soft streaks. */
export const beamV = `uniform mat4 projectionMatrix, viewMatrix; uniform vec3 cameraPosition; in vec3 position; in vec3 way; in vec3 side; out vec3 w; out float e; void main(){ w = way; e = dot(normalize(side), normalize(cameraPosition - position)); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
export const beam = `precision highp float; precision highp int; in vec3 w; in float e; out vec4 o; uniform vec3 uColor; uniform float uK, uTime;
float h1(ivec2 i){ uint n = uint(i.x + 4096) * 1597334677u ^ uint(i.y + 4096) * 3812015801u; n = (n ^ (n >> 15u)) * 2654435769u; return float(n >> 8u) / 16777216.; }
float n1(vec2 p){ vec2 i = floor(p), f = p - i; f = f*f*(3.-2.*f); ivec2 a = ivec2(i); return mix(mix(h1(a), h1(a+ivec2(1,0)), f.x), mix(h1(a+ivec2(0,1)), h1(a+ivec2(1,1)), f.x), f.y); }
void main(){ vec2 d = normalize(w.xy); float s = w.z, l = floor(length(w.xy) * 4. + .5), t = uTime * (.05 + l * .016); vec2 q = d * 7. + l * 17.;
  float n = n1(q + t) * .62 + n1(q * 2.3 - t * 1.4) * .38; n = smoothstep(.40, .78, n) * smoothstep(.03, .24, abs(e));
  o = vec4(uColor * uK * n * pow(1. - s, 1.7) * smoothstep(0., .05, s), 0.); }`;

/** Bits of light that drift up out of the projector. */
export const emberV = `uniform mat4 projectionMatrix, viewMatrix; uniform float uTime, uH, uUp; in vec4 seed; out float k; out float s; void main(){ float l = mix(5., 11., seed.x), t = fract(uTime / l + seed.y), z = .3 + t * 2.5, r = .32 + z * .38; vec3 p = vec3((seed.z - .5) * 2. * r, (seed.w - .5) * r + .35 * step(1.1, z), z); p.x += sin(uTime * (.5 + seed.x) + seed.w * 40.) * .05; vec4 c = viewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * c; s = mix(.007, .022, seed.w * seed.w); gl_PointSize = max(1.5, s * uH / -c.z); k = smoothstep(0., .08, t) * smoothstep(1., .6, t) * uUp * (.55 + .45 * sin(uTime * (3. + seed.x * 6.) + seed.y * 50.)) * .010 / s; }`;
export const ember = `precision highp float; in float k; in float s; out vec4 o; uniform vec3 uColor; void main(){ float r = length(gl_PointCoord - .5) * 2.; o = vec4(uColor * k * smoothstep(1., .72, r), 0.); }`;

/** Sparks. Nothing is kept between frames: each one's whole flight follows from its number and the time. */
export const sparkV = `precision highp float; precision highp int; uniform mat4 projectionMatrix, viewMatrix; uniform sampler2D tSeeds; uniform vec2 uTurn, uSize; uniform float uTime, uFront; uniform vec2 uLife; uniform vec4 uSet; uniform vec4 uBurst; uniform int uKind; in vec2 position; out vec2 q; out vec4 heat;
// uSet: speed, trail (s), width, gravity
uint pcg(uint v){ uint s = v * 747796405u + 2891336453u, w = ((s >> ((s >> 28u) + 4u)) ^ s) * 277803737u; return (w >> 22u) ^ w; }
float r(inout uint s){ s = pcg(s); return float(s >> 8u) / 16777216.; }
vec3 ball(inout uint s){ float z = r(s) * 2. - 1., a = r(s) * 6.28318, k = sqrt(1. - z*z); return vec3(k * cos(a), k * sin(a), z); }
vec3 fly(vec3 p0, vec3 v0, float t, float g){ const float c = 1.7; float e = (1. - exp(-c * t)) / c; vec3 p = p0 + v0 * e; p.z -= g * (t - e) / c; if (p.z < .012 && length(p.xy) < 1.) p.z = .012 + (.012 - p.z) * .32 * exp(-t); return p; }
void main(){ uint s = pcg(uint(gl_InstanceID) * 31u + uint(uKind) * 7919u); float h = r(s), life = mix(uLife.x, uLife.y, h * h), ph = uTime / life + r(s); bool star = uKind == 3; int id = gl_InstanceID;
  float age, k = 1.; vec3 p0, v0; float trail = uSet.y, wide = uSet.z, g = uSet.w, front = 1.;
  if (uKind == 4) { // thrown from where it was pressed
    age = uTime - uBurst.w; life = mix(.5, 1.5, h); if (age < 0. || age > life) { gl_Position = vec4(2.); return; } p0 = uBurst.xyz; v0 = ball(s) * uSet.x * (.25 + r(s)); v0.z += .5; }
  else { uint cyc = uint(floor(ph)); age = fract(ph) * life; uint c = pcg(uint(gl_InstanceID) ^ (cyc * 2654435u + uint(uKind) * 101u)); ivec2 w = ivec2(int(c % 64u), int((c / 64u) % 64u)); vec4 o = texelFetch(tSeeds, w, 0); p0 = vec3(o.xy, o.z); s = c; v0 = ball(s) * uSet.x * (.35 + .9 * r(s)); v0.y -= .2 * uSet.x; v0.z += .25 * uSet.x;
    float d = uFront - p0.x; front = smoothstep(0., .04, d) * (1. + 3. * exp(-max(d, 0.) * 7.) * step(uFront, 1.9)); p0.z += ${CENTRE.toFixed(3)}; }
  if (uKind != 4) { p0.xy = mat2(uTurn.x, uTurn.y, -uTurn.y, uTurn.x) * p0.xy; }
  float u = position.x, t = max(0., age - trail * (1. - u)), dt = max(trail * .06, .002);
  if (star) { // the spark bursts into a small star where it dies
    int arm = gl_InstanceID % 6; float end = life * .9; vec3 e = fly(p0, v0, end, g); if (age < end) { gl_Position = vec4(2.); return; } float q_ = (age - end) / (life - end); uint z = pcg(uint(arm) * 97u + uint(gl_InstanceID)); vec3 dir = ball(z); p0 = e; v0 = dir * .9; g = .2; t = max(0., (q_ * u) * .11); k = 1. - q_; dt = .004; }
  vec3 a = fly(p0, v0, t, g), b = fly(p0, v0, t + dt, g); vec4 ca = projectionMatrix * viewMatrix * vec4(a, 1.), cb = projectionMatrix * viewMatrix * vec4(b, 1.); vec2 dir = (cb.xy / cb.w - ca.xy / ca.w) * uSize; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(0., 1.); vec2 nrm = vec2(-dir.y, dir.x);
  float px = wide * uSize.y * projectionMatrix[1][1] * .5 / ca.w, thin = min(1., px / .8); px = max(px, .8); float x = age / life; ca.xy += (nrm * position.y * px * 1.6 + dir * (u - .5) * px * 1.5) / uSize * 2. * ca.w; gl_Position = ca; q = vec2(u, position.y); heat = vec4(x, k * thin * front * (1. - smoothstep(.75, 1., x) * float(!star)), h, 0.); }`;
export const spark = `precision highp float; in vec2 q; in vec4 heat; out vec4 o; uniform vec3 uHead, uTail; void main(){ float w = 1. - smoothstep(.25, 1., abs(q.y)), l = pow(q.x, 1.4); vec3 c = mix(uTail, uHead, l * (1. - heat.x * .75)); o = vec4(c * w * (l * 1.1 + .02) * heat.y, 0.); }`;

// The film look: light bleeds out of what is bright, then a film's curve and a little grain.
export const pick = `precision highp float; in vec2 v; out vec4 o; uniform sampler2D tMap; uniform vec2 uStep; uniform float uFirst; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++) { vec3 a = texture(tMap, v + (vec2(i & 1, i >> 1) - .5) * uStep).rgb; c += uFirst > .5 ? min(max(a - .7, 0.), 6.) : a; } o = vec4(c * .25, 1.); }`;
export const spread = `precision highp float; in vec2 v; out vec4 o; uniform sampler2D tMap; uniform vec2 uStep; void main(){ vec3 c = texture(tMap, v).rgb * .1964; c += (texture(tMap, v + uStep * 1.4118).rgb + texture(tMap, v - uStep * 1.4118).rgb) * .2969 + (texture(tMap, v + uStep * 3.2941).rgb + texture(tMap, v - uStep * 3.2941).rgb) * .0945 + (texture(tMap, v + uStep * 5.1765).rgb + texture(tMap, v - uStep * 5.1765).rgb) * .0104; o = vec4(c, 1.); }`;
export const film = `precision highp float; in vec2 v; out vec4 o; uniform sampler2D tMap, tA, tB, tC; uniform float uTime; void main(){ vec3 c = texture(tMap, v).rgb + texture(tA, v).rgb * .10 + texture(tB, v).rgb * .08 + texture(tC, v).rgb * .09; c *= .85; c = clamp(c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14), 0., 1.); c = mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); float n = fract(sin(dot(gl_FragCoord.xy + fract(uTime) * 61., vec2(12.9898, 78.233))) * 43758.5453); o = vec4(c + (n - .5) / 255., 1.); }`;
