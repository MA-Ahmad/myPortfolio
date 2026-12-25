import { DataTexture, LinearFilter, RedFormat, UnsignedByteType } from 'three';
import type { Box } from './scan';
import { COMMON, FALLOFF } from './shaders';

/**
 * Pixels on the empty length of sheet above the page, behind the MA mark: the same grid, ordered
 * dither and white-hot cells as the Pixel progress and Blossom picker blocks. On trial in six
 * designs, asked for with `/?curve=1&top=1` to `top=6`.
 */

/** How far from the letters their outline is still known, in page pixels. */
export const REACH = 110;

/** How far each point is from the edge of the letters: over a half inside them, under it outside. */
export function letterField(faces: string[], view: { x: number; y: number; w: number }, box: Box) {
  const k = box.w / view.w;
  const shapes = faces.map((face) => {
    const n = face.match(/-?[\d.]+/g)!.map(Number);
    const points: [number, number][] = [];
    for (let i = 0; i < n.length; i += 2) points.push([(n[i] - view.x) * k + REACH, (n[i + 1] - view.y) * k + REACH]);
    return points;
  });
  const step = 2;
  const w = Math.ceil((box.w + REACH * 2) / step);
  const h = Math.ceil((box.h + REACH * 2) / step);
  const data = new Uint8Array(w * h);
  for (let row = 0; row < h; row++) {
    for (let col = 0; col < w; col++) {
      const x = ((col + 0.5) / w) * (box.w + REACH * 2);
      const y = ((row + 0.5) / h) * (box.h + REACH * 2);
      let near = Infinity;
      let inside = false;
      for (const points of shapes) {
        let within = false;
        for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
          const [ax, ay] = points[j];
          const [bx, by] = points[i];
          const [dx, dy] = [bx - ax, by - ay];
          const t = Math.min(1, Math.max(0, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
          near = Math.min(near, Math.hypot(x - ax - dx * t, y - ay - dy * t));
          if (ay > y !== by > y && x < (dx * (y - ay)) / dy + ax) within = !within;
        }
        inside ||= within;
      }
      const signed = inside ? near : -near;
      data[row * w + col] = Math.round(Math.min(1, Math.max(0, signed / REACH / 2 + 0.5)) * 255);
    }
  }
  const texture = new DataTexture(data, w, h, RedFormat, UnsignedByteType);
  texture.unpackAlignment = 1;
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

export const pixelVertex = /* glsl */ `${COMMON}
  in vec3 position;
  uniform vec2 uSkew;
  uniform float uLift;
  out vec2 vAt;
  void main() {
    vec2 p = position.xy;
    // On the letters it squares up with them.
    if (uLift > 0.0) p.y -= uSkew.x * (p.x - uSkew.y) * uOpen;
    vAt = p;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(p.x, p.y - uScroll, uLift), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`;

export const pixelFragment = /* glsl */ `
  precision highp float;
  precision highp int;
  uniform sampler2D uLetters;
  uniform vec4 uBox;
  uniform vec2 uSkew;
  uniform float uLift;
  uniform float uDesign;
  uniform float uSince;
  uniform float uTime;
  uniform float uPitch;
  uniform float uWide;
  uniform float uTop;
  uniform float uEnd;
  uniform vec3 uTouch;
  in vec2 vAt;
  out vec4 color;
  ${FALLOFF}

  const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);

  float hash(ivec3 p) {
    uvec3 q = uvec3(p + 4096) * uvec3(374761393u, 668265263u, 2246822519u);
    uint h = q.x ^ q.y ^ q.z;
    h = (h ^ (h >> 13)) * 1274126177u;
    h = (h ^ (h >> 16)) * 2654435769u;
    return float((h ^ (h >> 15)) >> 8) / 16777216.0;
  }

  float noise(vec3 p) {
    ivec3 i = ivec3(floor(p));
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    vec4 near = vec4(hash(i), hash(i + ivec3(1, 0, 0)), hash(i + ivec3(0, 1, 0)), hash(i + ivec3(1, 1, 0)));
    vec4 far = vec4(hash(i + ivec3(0, 0, 1)), hash(i + ivec3(1, 0, 1)), hash(i + ivec3(0, 1, 1)), hash(i + ivec3(1, 1, 1)));
    vec4 a = mix(near, far, f.z);
    vec2 b = mix(a.xz, a.yw, f.x);
    return mix(b.x, b.y, f.y);
  }

  vec3 sunset(float t) {
    t = clamp(t, 0.0, 1.0) * 4.0;
    vec3 c = mix(vec3(0.965, 0.827, 0.396), vec3(0.941, 0.541, 0.294), clamp(t, 0.0, 1.0));
    c = mix(c, vec3(0.898, 0.282, 0.302), clamp(t - 1.0, 0.0, 1.0));
    c = mix(c, vec3(0.839, 0.251, 0.624), clamp(t - 2.0, 0.0, 1.0));
    return mix(c, vec3(0.557, 0.306, 0.776), clamp(t - 3.0, 0.0, 1.0));
  }

  vec3 petal(float turn) {
    vec3 c = 0.5 + 0.5 * cos(6.2831853 * (turn + vec3(0.0, 0.667, 0.333)));
    return mix(vec3(0.24, 0.24, 0.3), vec3(1.0), c * 0.82 + 0.1);
  }

  // Distance out from the letters, negative inside them, for a point as the page draws it.
  float outside(vec2 p) {
    vec2 at = (p - uBox.xy) / uBox.zw;
    return (0.5 - texture(uLetters, at).r) * ${(REACH * 2).toFixed(1)};
  }

  const vec3 BARS[9] = vec3[9](
    vec3(0.29, 0.596, 0.941), vec3(0.31, 0.827, 0.451), vec3(0.925, 0.353, 0.647),
    vec3(0.616, 0.424, 0.941), vec3(0.165, 0.796, 0.91), vec3(0.961, 0.788, 0.22),
    vec3(0.69, 0.706, 0.753), vec3(0.949, 0.522, 0.188), vec3(0.91, 0.282, 0.275));
  const float ENDS[9] = float[9](0.15, 0.25, 0.41, 0.53, 0.645, 0.69, 0.78, 0.91, 1.0);

  void main() {
    int design = int(uDesign + 0.5);
    ivec2 cell = ivec2(floor(vAt / uPitch));
    vec2 mid = (vec2(cell) + 0.5) * uPitch;
    float across = mid.x / uWide * 0.5 + 0.5;
    // 0 at the top of the screen, 1 at the foot of the letters.
    float down = (mid.y - uTop) / (uEnd - uTop);
    float t = uTime;
    vec2 q = vec2(cell);
    float height = uEnd - uTop;

    vec3 tone = vec3(1.0);
    float level = 0.0;
    float heat = 0.0;
    float dim = 0.16;
    float tint = 0.0;
    float flares = 0.006;
    bool dots = false;

    if (uLift > 0.0) {
      // The faces of the letters themselves, in the design that lights them.
      if (design != 5) discard;
      float inward = -outside(vec2(mid.x, mid.y + uSkew.x * (mid.x - uSkew.y) * uOpen));
      if (-outside(vec2(vAt.x, vAt.y + uSkew.x * (vAt.x - uSkew.y) * uOpen)) < 1.2) discard;
      float n = noise(vec3(q / 7.0, t * 0.35));
      float sweep = fract(t * 0.11) * 1.7 - 0.35;
      float glint = exp(-pow((across - sweep - 0.12 * down) / 0.045, 2.0));
      tone = mix(vec3(0.231, 0.51, 0.965), vec3(0.557, 0.757, 1.0), clamp(n * 1.8 - 0.4, 0.0, 1.0));
      level = 0.42 + 0.5 * n + 0.4 * (1.0 - smoothstep(0.0, uPitch * 1.5, inward));
      heat = glint * 0.9;
      dim = 0.4;
      tint = 0.3;
      flares = 0.02;
    } else if (design == 1) {
      // Colour thick at the top that breaks up as it comes down to the letters.
      float n = noise(vec3(q / 6.0, t * 0.22));
      float broad = noise(vec3(q / 21.0 + 40.0, t * 0.09));
      tone = sunset(across * 0.86 + 0.07 + (broad - 0.5) * 0.3);
      float full = pow(clamp(1.02 - down * (0.85 + 0.55 * broad), 0.0, 1.0), 1.25);
      level = full * (0.38 + 0.85 * n);
      dim = 0.26 * full;
      tint = 0.24 * full * full;
      heat = 0.0;
    } else if (design == 2) {
      // White on black: drifts of faint cells, a few of them burning.
      float n = noise(vec3(q / 9.0 + vec2(t * 0.05, 0.0), t * 0.1));
      float fine = noise(vec3(q / 3.2, t * 0.3 + 9.0));
      float cloud = smoothstep(0.34, 0.92, n + 0.16 * (1.0 - down));
      level = cloud * (0.16 + 0.75 * fine) * (1.0 - smoothstep(0.62, 1.05, down));
      tone = mix(vec3(0.62, 0.64, 0.7), vec3(0.93), cloud);
      dim = 0.09 * (1.0 - smoothstep(0.5, 1.0, down));
      flares = 0.022 * (0.25 + cloud) * (1.0 - smoothstep(0.6, 1.0, down));
    } else if (design == 3) {
      // The bar's segments hung from the top, each filling down to a white-hot edge.
      int i = 0;
      for (int j = 0; j < 9; j++) if (across > ENDS[j]) i = min(j + 1, 8);
      tone = BARS[i];
      float reach = 0.24 + 0.34 * noise(vec3(float(i) * 7.3, 3.0, t * 0.2));
      float edge = uTop + height * reach * smoothstep(0.0, 1.0, clamp(uSince / 1.5 - float(i) * 0.06, 0.0, 1.0));
      float above = edge - mid.y;
      if (above > 0.0) {
        heat = clamp(1.0 - above / (uPitch * 9.0), 0.0, 1.0);
        level = min(0.5, max(0.0, 1.5 * noise(vec3(q / 5.0, t * 0.3)) - 0.3));
        dim = 0.2;
        tint = 0.24 + 0.2 * heat;
      } else {
        tone = vec3(0.8);
        dim = 0.09 * (1.0 - smoothstep(0.8, 1.0, down));
        flares = 0.0;
      }
      int here = 0;
      float cut = (mid.x + uPitch) / uWide * 0.5 + 0.5;
      for (int j = 0; j < 9; j++) if (cut > ENDS[j]) here = min(j + 1, 8);
      if (here != i) { level = 0.0; dim = 0.0; tint = 0.0; heat = 0.0; flares = 0.0; }
    } else if (design == 4) {
      // A flower opening behind the letters: two rings of petals, its glow thinning outwards.
      vec2 from = mid - vec2(0.0, uEnd - 0.2 * height);
      float r = length(from);
      float turn = atan(from.x, -from.y) / 6.2831853 + t * 0.008;
      float big = min(height * 0.66, uWide * 0.8) * smoothstep(0.0, 1.0, clamp(uSince / 1.4, 0.0, 1.0));
      float n = noise(vec3(q / 4.0, t * 0.35));
      float petals = turn * 12.0;
      float outer = big * (0.76 + 0.24 * sqrt(max(0.0, 1.0 - pow(2.0 * abs(fract(petals) - 0.5), 2.0))));
      float inner = big * 0.62 * (0.74 + 0.26 * sqrt(max(0.0, 1.0 - pow(2.0 * abs(fract(petals + 0.5) - 0.5), 2.0))));
      if (r > outer) {
        float fall = clamp(1.0 - (r - outer) / (big * 0.42), 0.0, 1.0);
        tone = petal(turn * 2.0 + 0.1);
        level = pow(fall, 2.2) * (0.1 + 0.5 * n);
        dim = 0.14 * fall * fall;
      } else {
        // Each petal is one colour, bright along its rim and dark towards the ring in front of it.
        bool front = r < inner;
        float which = floor(front ? petals + 0.5 : petals) / 12.0;
        tone = petal(which * 2.0 + 0.14);
        if (front) tone = mix(tone, vec3(1.0), 0.3);
        float deep = clamp(((front ? inner : outer) - r) / (big * 0.36), 0.0, 1.0);
        float side = 1.0 - 2.0 * abs(fract(front ? petals + 0.5 : petals) - 0.5);
        float seam = smoothstep(0.04, 0.22, side);
        level = pow(1.0 - deep, 1.3) * seam * (0.7 + 0.6 * n);
        heat = 0.5 * seam * (1.0 - smoothstep(0.0, 0.1, deep));
        dim = 0.24 * (1.0 - deep) * seam;
        tint = 0.2 * (1.0 - deep) * seam;
      }
      flares *= step(0.12, level) * 1.6;
    } else if (design == 5) {
      // Light thrown on the sheet round the letters.
      float far = max(0.0, outside(vec2(mid.x, mid.y + uSkew.x * (mid.x - uSkew.y) * uOpen)));
      vec2 at = (vec2(mid.x, mid.y + uSkew.x * (mid.x - uSkew.y) * uOpen) - uBox.xy) / uBox.zw;
      vec2 over = max(max(-at, at - 1.0), 0.0) * uBox.zw;
      far = max(far, 0.0) + length(over);
      float n = noise(vec3(q / 5.0, t * 0.3));
      float fall = clamp(1.0 - far / 105.0, 0.0, 1.0);
      tone = mix(vec3(0.114, 0.306, 0.847), vec3(0.376, 0.647, 0.98), fall * fall);
      level = pow(fall, 1.7) * (0.5 + 0.7 * n);
      dim = 0.16 * fall + 0.035 * (1.0 - smoothstep(0.7, 1.0, down));
      tint = 0.16 * fall * fall;
      flares *= fall * 2.0;
      // Sparks of it drift up the sheet and thin out.
      float spark = noise(vec3(q.x * 1.7, q.y / 2.6 + t * 1.6, 5.0 + t * 0.05));
      level = max(level, 0.9 * smoothstep(0.93 - 0.24 * clamp(down, 0.0, 1.0), 0.97 - 0.2 * clamp(down, 0.0, 1.0), spark));
    } else {
      // Cells running down the columns, white at the head and fading behind it.
      dots = true;
      float run = height / uPitch;
      for (int k = 0; k < 2; k++) {
        float pace = 5.0 + 9.0 * hash(ivec3(cell.x, 11, k));
        float span = run * (1.0 + 0.9 * hash(ivec3(cell.x, 23, k)));
        float at = (t + 40.0) * pace + hash(ivec3(cell.x, 37, k)) * span;
        float lap = floor(at / span);
        float stop = 0.42 + 0.5 * hash(ivec3(cell.x, int(lap), 51 + k));
        float row = (mid.y - uTop) / uPitch;
        float behind = at - lap * span - row;
        float tail = 8.0 + 14.0 * hash(ivec3(cell.x, int(lap), 71 + k));
        if (behind < 0.0 || behind > tail) continue;
        float fade = 1.0 - smoothstep(stop - 0.22, stop, down);
        level = max(level, (1.0 - behind / tail) * fade);
        heat = max(heat, (1.0 - smoothstep(0.0, 2.2, behind)) * fade);
      }
      tone = mix(vec3(0.059, 0.427, 0.192), vec3(0.224, 0.827, 0.325), smoothstep(0.1, 0.7, level));
      tone = mix(tone, vec3(0.608, 0.914, 0.659), smoothstep(0.7, 1.0, level));
      dim = 0.09 * (1.0 - smoothstep(0.55, 1.0, down));
      flares = 0.0;
    }

    // The mouse warms the cells about it.
    float touch = uTouch.z * exp(-dot(mid - uTouch.xy, mid - uTouch.xy) / 3200.0);
    if (dim > 0.002 || level > 0.01) {
      level = max(level, touch * 0.72);
      heat = max(heat, touch * 0.5);
    }

    // Filled in from the top as the sheet comes up, its front edge hot.
    float front = uSince / 1.15 * 1.35 - down;
    if (design != 3 && design != 4 && uLift == 0.0) {
      if (front < 0.0) discard;
      heat = max(heat, (1.0 - smoothstep(0.0, 0.16, front)) * step(0.02, level + dim * 0.3) * 0.8);
    }
    float arrive = uLift > 0.0 ? smoothstep(0.9, 1.7, uSince) : 1.0;

    // A few cells flare white for a moment.
    float life = 0.5 + 1.3 * hash(ivec3(cell, 5));
    float clock = (t + 60.0) / life + hash(ivec3(cell, 7));
    float flare = step(hash(ivec3(cell, 100 + int(clock))), flares) * sqrt(sin(3.14159 * fract(clock)));

    level += (1.0 - level) * smoothstep(0.0, 1.0, clamp(heat * 1.35, 0.0, 1.0));
    bool lit = BAYER[(cell.y & 3) * 4 + (cell.x & 3)] / 16.0 + 0.03125 < level;
    // Dots thin out by dimming, so a run stays a run.
    if (dots) lit = level > 0.04;
    tone = mix(tone, vec3(1.0), clamp(heat * 1.5, 0.0, 1.0));
    float shown = lit ? (dots ? 0.25 + 0.75 * level : 1.0) : dim + 0.5 * heat * step(0.01, dim);
    float size = lit ? 0.335 : 0.14;
    if (flare > 0.02) { tone = mix(tone, vec3(1.0), 0.85); shown = max(shown, flare); size = max(size, 0.335 * step(0.3, flare)); }

    // One cell, its edges softened to the screen's own pixels; far off it keeps its share of light.
    vec2 off = abs(vAt / uPitch - vec2(cell) - 0.5);
    vec2 soft = max(fwidth(vAt / uPitch), vec2(0.0001));
    float body;
    if (dots) body = clamp((size * 1.1 - length(off)) / max(soft.x, soft.y) + 0.5, 0.0, 1.0);
    else {
      vec2 b = clamp((size - off) / soft + 0.5, 0.0, 1.0) * min(vec2(1.0), size * 2.0 / soft);
      body = b.x * b.y;
    }
    float a = max(body * clamp(shown, 0.0, 1.0), tint) * arrive;
    // It goes out before the column's side lines, and at the foot of the letters.
    a *= step(abs(mid.x), uWide - uPitch * 0.4) * (uLift > 0.0 ? 1.0 : 1.0 - smoothstep(0.96, 1.0, down));
    color = vec4(mix(tone * mix(0.8, 1.0, body), tone, body) * mix(1.0, falloff(), 0.6), a * smoothstep(0.2, 0.6, uOpen));
    if (color.a < 0.003) discard;
  }
`;
