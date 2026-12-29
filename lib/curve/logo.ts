import { BufferAttribute, BufferGeometry, EdgesGeometry, Euler, Matrix4, Quaternion, Vector3, Vector4 } from 'three';
import { COMMON, FALLOFF } from './shaders';
import type { ModelParts } from './build';
import type { Path, View } from './path';

/**
 * The product's logo, picked up off its card: it rises to the middle of the screen, where it can be
 * turned round, and goes back. It is one rigid thing all the way. Its pose is a place, a turn and a
 * size, blended from how it lies (which follows the sheet as that scrolls) to how it is held; the
 * shader only adds the slight bend it has on the card, which is gone as it leaves.
 */

const RISE_MS = 1300;
const FALL_MS = 1050;
/** How it is held before anyone turns it, in radians: a little from above, and from its left. */
const REST = { yaw: -0.5, pitch: 0.3 };
/** How near the camera it is held, as a part of the camera's distance. */
const NEAR = 0.36;
/** Turned this much for each pixel dragged, and never quite over its top. */
const DRAG = 0.0095;
const STEEP = 1.25;
/** The card's own hover id for it. */
export const LOGO_ID = 2000;

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const glide = (t: number) => {
  const x = clamp(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
const backOut = (t: number) => 1 + 2.1 * (t - 1) ** 3 + 1.1 * (t - 1) ** 2;

export class Logo {
  /** From lying on its card (0) to held in the middle (1), at an even pace. */
  up = 0;
  held = false;
  /** Whether anyone has turned it since it was picked up. */
  turned = false;
  /** Where it is held on the screen, and how wide it is there. `beside`: what is said of it stands at its right. */
  spot = { x: 0, y: 0, width: 0, beside: false };

  readonly uniforms = {
    uPose: { value: new Matrix4() },
    uLaid: { value: new Matrix4() },
    /** The middle of it on the page: x from the sheet's middle, y, and height; and the middle of its card. */
    uCard: { value: new Vector4() },
    /** 0 on the card, 1 held. */
    uHeld: { value: 0 },
    uDeep: { value: 1 },
    uSize: { value: 1 }
  };
  /** How much of its shadow is left on the card. */
  readonly shadow = { value: 1 };

  private size = 1;
  private yaw = 0;
  private pitch = 0;
  private speed = { yaw: 0, pitch: 0 };
  private grip: { x: number; y: number; at: number } | null = null;
  private follow = 1;
  private from = 0;
  private time = 0;
  private place = new Vector3();
  private to = new Vector3();
  private turn = new Quaternion();
  private laid = new Quaternion();
  private scale = new Vector3();

  set({ x, y, z, cy, size }: ModelParts) {
    this.uniforms.uCard.value.set(x, y, z, cy);
    this.size = this.uniforms.uSize.value = size;
  }

  geometry({ position, normal, light }: ModelParts) {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(position, 3));
    geometry.setAttribute('normal', new BufferAttribute(normal, 3));
    geometry.setAttribute('light', new BufferAttribute(light, 1));
    return geometry;
  }

  edges({ position }: ModelParts) {
    const solid = new BufferGeometry();
    solid.setAttribute('position', new BufferAttribute(position, 3));
    const edges = new EdgesGeometry(solid, 40);
    solid.dispose();
    return edges;
  }

  pickUp(on: boolean) {
    if (on === this.held) return;
    this.held = on;
    this.grip = null;
    this.speed.yaw = this.speed.pitch = 0;
    if (on) {
      this.from = window.scrollY;
      this.turned = false;
      this.follow = 1;
      this.yaw = REST.yaw;
      this.pitch = REST.pitch;
    } else {
      // Back the short way round, however often it was turned.
      this.yaw = Math.atan2(Math.sin(this.yaw), Math.cos(this.yaw));
    }
  }

  /** How far it has been turned, either way. */
  get angle() {
    return this.yaw + this.pitch;
  }

  grab(point: { x: number; y: number }) {
    this.grip = { ...point, at: performance.now() };
    this.speed.yaw = this.speed.pitch = 0;
  }

  drag(point: { x: number; y: number }) {
    if (!this.grip || !this.held) return;
    const now = performance.now();
    const gone = Math.max(8, now - this.grip.at);
    const [yaw, pitch] = [(point.x - this.grip.x) * DRAG, (point.y - this.grip.y) * DRAG];
    this.rotate(yaw, pitch);
    this.speed.yaw = mix(this.speed.yaw, yaw / gone, 0.5);
    this.speed.pitch = mix(this.speed.pitch, pitch / gone, 0.5);
    this.grip = { ...point, at: now };
  }

  release() {
    // Held still before letting go, it stays as it was left.
    if (this.grip && performance.now() - this.grip.at > 90) this.speed.yaw = this.speed.pitch = 0;
    this.grip = null;
  }

  rotate(yaw: number, pitch: number) {
    this.turned = true;
    this.yaw += yaw;
    this.pitch = clamp(this.pitch + pitch, -STEEP, STEEP);
  }

  update(path: Path, middle: number, view: View, dt: number, reduced: boolean, lean: { x: number; y: number }) {
    const aim = this.held ? 1 : 0;
    this.up = reduced ? aim : clamp(this.up + (this.held ? dt / RISE_MS : -dt / FALL_MS));
    this.shadow.value = 1 - clamp(this.up / 0.3);
    if (!this.up) return;
    // Scrolling on puts it back.
    if (this.held && Math.abs(window.scrollY - this.from) > view.height * 0.22) this.pickUp(false);

    if (this.held && !this.grip) {
      this.yaw += this.speed.yaw * dt;
      this.pitch = clamp(this.pitch + this.speed.pitch * dt, -STEEP, STEEP);
      const slow = Math.exp(-dt / 420);
      this.speed.yaw *= slow;
      this.speed.pitch *= slow;
    }
    // It leans after the mouse until it is turned by hand, and is never quite still.
    this.follow += ((this.turned ? 0 : 1) - this.follow) * (1 - Math.exp(-dt / 300));
    if (!this.grip) this.time += dt;
    const sway = reduced ? 0 : Math.sin(this.time / 1700) * 0.09;

    const { uPose, uLaid, uCard, uHeld, uDeep } = this.uniforms;
    const { x, y, z, w } = uCard.value;
    const [moved, spun] = [glide(this.up), glide((this.up - 0.06) / 0.94)];

    // As it lies; `rise` in the shaders is the same sum.
    const s = y - middle;
    const rise = backOut(clamp((path.bottom * 0.94 - (w - middle)) / (path.bottom * 0.55)));
    path.point(x, s, z * rise, this.place);
    const near = path.point(x, s + 1, z * rise, this.to);
    const lying = Math.atan2(near.z - this.place.z, this.place.y - near.y);
    this.laid.setFromEuler(new Euler(-lying, 0, 0));
    uLaid.value.compose(this.place, this.laid, this.scale.set(1, 1, 1));

    // As it is held.
    const { spot } = this;
    spot.beside = view.height < 480 && view.width > view.height;
    spot.width = Math.min(view.width * 0.6, view.height * (spot.beside ? 0.52 : 0.4), 440);
    spot.x = view.width * (spot.beside ? 0.3 : 0.5);
    spot.y = view.height * (spot.beside ? 0.46 : 0.37);
    const close = path.distance * NEAR;
    const shrink = 1 / (1 - NEAR);
    this.to.set((spot.x - view.width / 2) / shrink, (view.height / 2 - spot.y) / shrink, close);
    this.place.lerp(this.to, moved);
    this.turn.setFromEuler(
      new Euler(
        mix(-lying, this.pitch + lean.y * 0.5 * this.follow, spun),
        mix(0, this.yaw + lean.x * 0.9 * this.follow + sway, spun),
        0
      )
    );
    const big = mix(1, spot.width / shrink / this.size, moved);
    uPose.value.compose(this.place, this.turn, this.scale.set(big, big, big));
    uHeld.value = moved;
    uDeep.value = mix(rise, 1, moved);
  }
}

export const logoVertex = /* glsl */ `${COMMON}
  in vec3 position;
  in vec3 normal;
  in float light;
  uniform mat4 uPose;
  uniform mat4 uLaid;
  uniform vec4 uCard;
  uniform float uHeld;
  uniform float uDeep;
  out vec3 vNormal;
  out vec3 vSeen;
  out float vLight;
  uniform float uSize;
  out vec3 vOff;
  void main() {
    float up = rise(uCard.w, 0.5);
    float over = hovered(${LOGO_ID.toFixed(1)});
    vec3 lies = bend(uCard.x + position.x, uCard.y - position.y - uScroll, (uCard.z + position.z) * up + over * HOVER);
    vec3 flat_ = (uLaid * vec4(position.xy, position.z * up, 1.0)).xyz;
    vec3 at = (uPose * vec4(position.xy, position.z * uDeep, 1.0)).xyz + (lies - flat_) * (1.0 - uHeld);
    vec4 seen = modelViewMatrix * vec4(at, 1.0);
    vSeen = seen.xyz;
    vNormal = mat3(modelViewMatrix) * mat3(uPose) * normal;
    vOff = mat3(modelViewMatrix) * normalize(mat3(uPose)[0]) * position.x / uSize + mat3(modelViewMatrix) * normalize(mat3(uPose)[1]) * position.y / uSize;
    vLight = light * (1.0 + 0.16 * over);
    gl_Position = projectionMatrix * seen;
  }
`;

/** On the card it is the plain dark piece it was; held up it is metal, in a room with a few soft lamps. */
export const logoFragment = /* glsl */ `
  precision highp float;
  uniform float uHeld;
  in vec3 vNormal;
  in vec3 vSeen;
  in float vLight;
  in vec3 vOff;
  out vec4 color;
  ${FALLOFF}
  float lamps(vec3 r) {
    float above = smoothstep(0.3, 0.95, r.y);
    float left = exp(-pow((r.x + 0.62) / 0.3, 2.0)) * smoothstep(-1.0, 0.1, r.y);
    float right = exp(-pow((r.x - 0.7) / 0.24, 2.0)) * smoothstep(-0.9, 0.3, r.y);
    float front = exp(-dot(r.xy - vec2(0.1, 0.25), r.xy - vec2(0.1, 0.25)) / 0.12);
    return 0.95 * above + 0.62 * left + 0.45 * right + 0.3 * front;
  }
  void main() {
    vec3 n = normalize(vNormal);
    vec3 toward = normalize(-vSeen);
    float facing = max(dot(n, toward), 0.0);
    // The lamps stand close, so their light runs across a flat face too.
    vec3 from = normalize(reflect(-toward, n) + vOff * 0.95);
    float metal = 0.075 + 0.72 * lamps(from) + 0.035 * n.y + 0.22 * pow(1.0 - facing, 4.0);
    float held = smoothstep(0.05, 0.75, uHeld);
    float grey = mix(0.985 * vLight * falloff(), metal, held);
    color = vec4(vec3(grey, grey, grey * mix(1.0, 1.05, held)), 1.0);
  }
`;

export const logoEdgeFragment = /* glsl */ `
  precision highp float;
  uniform float uHeld;
  out vec4 color;
  void main() {
    color = vec4(vec3(1.0), 0.3 * smoothstep(0.25, 0.9, uHeld));
  }
`;
