import * as THREE from 'three';
import { block, extrude, mesh, solid } from '../kit';
import { damp } from '../motion';

/** The one colour in the walk: GitHub's green, for commits. */
export const GREEN = '#39d353';
const UP = new THREE.Vector3(0, 1, 0);

const glow = (color: string, opacity: number) =>
  new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: opacity } },
    vertexShader: `varying vec2 at;
      #include <common>
      void main(){at=uv*2.-1.;vec3 transformed=position;
      #include <project_vertex>
      }`,
    fragmentShader: `uniform vec3 uColor;uniform float uOpacity;varying vec2 at;
      void main(){float k=max(0.,1.-length(at));gl_FragColor=vec4(uColor,k*k*uOpacity);}`
  });

/** Commits to pick up: small green cubes that turn slowly over a pool of their own light. */
export class Commits {
  group = new THREE.Group();
  left: number;
  private cubes: THREE.InstancedMesh;
  private pools: THREE.InstancedMesh;
  private gone: number[];
  private m = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private s = new THREE.Vector3();
  private p = new THREE.Vector3();

  constructor(
    public at: THREE.Vector3[],
    private size = 0.6
  ) {
    const material = solid({ color: '#1f9d3d', edge: '#9dffb0', metal: 0.1, rough: 0.35 });
    material.emissive.set(GREEN);
    material.emissiveIntensity = 0.55;
    this.cubes = new THREE.InstancedMesh(block(1, 1, 1, 0.12).translate(0, -0.5, 0), material, at.length);
    this.pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), glow(GREEN, 0.55), at.length);
    this.cubes.castShadow = true;
    this.cubes.frustumCulled = this.pools.frustumCulled = false;
    this.group.add(this.cubes, this.pools);
    this.gone = at.map(() => 0);
    this.left = at.length;
  }
  reset() {
    this.gone.fill(0);
    this.left = this.at.length;
  }
  get taken() {
    return this.at.length - this.left;
  }
  nearest(from: THREE.Vector3) {
    let best: THREE.Vector3 | null = null;
    let least = Infinity;
    this.at.forEach((p, i) => {
      const far = Math.hypot(p.x - from.x, p.z - from.z);
      if (this.gone[i] || far >= least) return;
      least = far;
      best = p;
    });
    return best as THREE.Vector3 | null;
  }
  /** Takes everything within `r` of a point; says where each was. */
  take(from: THREE.Vector3, r: number, high = r) {
    const got: THREE.Vector3[] = [];
    this.at.forEach((p, i) => {
      if (this.gone[i] || Math.abs(p.y - from.y) > high || Math.hypot(p.x - from.x, p.z - from.z) > r) return;
      this.gone[i] = 1e-3;
      this.left--;
      got.push(p);
    });
    return got;
  }
  update(dt: number, time: number) {
    this.at.forEach((p, i) => {
      if (this.gone[i]) this.gone[i] = Math.min(1, this.gone[i] + dt * 5);
      const g = this.gone[i];
      const k = this.size * (g >= 1 ? 0 : 1 + g * 0.9 - g * g * 1.9);
      this.q.setFromAxisAngle(UP, time * 1.4 + i);
      this.p.set(p.x, p.y + Math.sin(time * 2 + i * 1.7) * 0.12, p.z);
      this.cubes.setMatrixAt(i, this.m.compose(this.p, this.q, this.s.setScalar(Math.max(0, k))));
      this.p.y = p.y - this.size * 0.5 - 0.42;
      this.pools.setMatrixAt(i, this.m.compose(this.p, this.q, this.s.setScalar(g ? 0 : this.size * 5)));
    });
    this.cubes.instanceMatrix.needsUpdate = this.pools.instanceMatrix.needsUpdate = true;
  }
}

/** Bits that fly up and fall when something is picked up or run into. */
export class Burst {
  mesh: THREE.InstancedMesh;
  private bits: { p: THREE.Vector3; v: THREE.Vector3; life: number; size: number }[] = [];
  private next = 0;
  private m = new THREE.Matrix4();

  constructor(color = GREEN, count = 90) {
    const material = new THREE.MeshBasicMaterial({ color });
    this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), material, count);
    this.mesh.frustumCulled = false;
    for (let i = 0; i < count; i++) this.bits.push({ p: new THREE.Vector3(), v: new THREE.Vector3(), life: 0, size: 0 });
  }
  at(p: THREE.Vector3, many = 12, force = 5) {
    for (let i = 0; i < many; i++) {
      const b = this.bits[(this.next = (this.next + 1) % this.bits.length)];
      const a = Math.random() * Math.PI * 2;
      b.p.copy(p);
      b.v.set(Math.cos(a), 0.6 + Math.random(), Math.sin(a)).multiplyScalar(force * (0.4 + Math.random() * 0.6));
      b.life = 1;
      b.size = 0.08 + Math.random() * 0.14;
    }
  }
  update(dt: number) {
    this.bits.forEach((b, i) => {
      if (b.life > 0) {
        b.life -= dt * 1.5;
        b.v.y -= 16 * dt;
        b.p.addScaledVector(b.v, dt);
        if (b.p.y < 0.06) {
          b.p.y = 0.06;
          b.v.y *= -0.35;
        }
      }
      this.m.makeScale(1, 1, 1).multiplyScalar(Math.max(0, b.life) * b.size);
      this.m.elements[15] = 1;
      this.mesh.setMatrixAt(i, this.m.setPosition(b.p));
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/** A small arrow on the ground beside the player, pointing to the nearest commit left. */
export class Arrow {
  mesh: THREE.Mesh;
  private yaw = 0;

  constructor(private far = 2.6) {
    const shape = new THREE.Shape([[0, 0.62], [0.46, -0.34], [0, -0.1], [-0.46, -0.34]].map(([x, y]) => new THREE.Vector2(x, y)));
    this.mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: GREEN, transparent: true, opacity: 0.85, side: THREE.DoubleSide }));
  }
  update(from: THREE.Vector3, commits: Commits, dt: number) {
    const to = commits.nearest(from);
    this.mesh.visible = !!to && Math.hypot(to.x - from.x, to.z - from.z) > 5;
    if (!to) return;
    this.yaw += angleTo(this.yaw, Math.atan2(to.x - from.x, -(to.z - from.z))) * (1 - Math.exp(-9 * dt));
    this.mesh.position.set(from.x + Math.sin(this.yaw) * this.far, from.y + 0.12, from.z - Math.cos(this.yaw) * this.far);
    this.mesh.rotation.y = -this.yaw;
  }
}

/** A tall soft column of light over a place still to be reached. */
export class Beacon {
  mesh: THREE.Mesh;
  private material: THREE.ShaderMaterial;
  private strength = 1;
  on = true;

  constructor(x: number, z: number, radius = 1.1, color = GREEN, height = 26) {
    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: { uColor: { value: new THREE.Color(color) }, uOpacity: { value: 1 } },
      vertexShader: `varying float up;varying vec3 n;varying vec3 v;
        #include <common>
        void main(){up=uv.y;vec3 transformed=position;n=normalMatrix*normal;
        #include <project_vertex>
        v=-mvPosition.xyz;}`,
      fragmentShader: `uniform vec3 uColor;uniform float uOpacity;varying float up;varying vec3 n;varying vec3 v;
        void main(){float edge=abs(dot(normalize(n),normalize(v)));float k=pow(1.-up,2.2)*edge*edge;gl_FragColor=vec4(uColor,k*.3*uOpacity);}`
    });
    this.mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 40, 8, true).translate(0, height / 2, 0), this.material);
    this.mesh.position.set(x, 0, z);
    this.mesh.renderOrder = 3;
  }
  update(dt: number) {
    this.strength = damp(this.strength, this.on ? 1 : 0, 4, dt);
    this.material.uniforms.uOpacity.value = this.strength;
    this.mesh.visible = this.strength > 0.01;
  }
}

/** The avatar as a coin on its edge: rolls as far as it moves and leans into turns. */
export class Roller {
  group = new THREE.Group();
  private lean = new THREE.Group();
  private spin = new THREE.Group();
  private tilt = 0;

  constructor(
    picture: THREE.Texture,
    public r = 0.9
  ) {
    const metal = solid({ color: '#2a2a31', metal: 0.8, rough: 0.3 });
    const rim = new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false);
    const thick = r * 0.36;
    const body = mesh(extrude(rim, thick, r * 0.05, 56), metal);
    body.position.z = -thick / 2;
    this.spin.add(body);
    for (const side of [1, -1]) {
      const face = new THREE.Mesh(
        new THREE.CircleGeometry(r * 0.88, 56),
        new THREE.MeshStandardMaterial({ map: picture, roughness: 0.6, metalness: 0, emissive: '#ffffff', emissiveMap: picture, emissiveIntensity: 0.25 })
      );
      face.position.z = side * (thick / 2 + 0.01);
      if (side < 0) face.rotation.y = Math.PI;
      this.spin.add(face);
    }
    // Rolls along its own -z, so the disc stands in the plane of travel.
    this.spin.rotation.order = 'YXZ';
    const across = new THREE.Group();
    across.rotation.y = Math.PI / 2;
    across.add(this.spin);
    this.lean.add(across);
    this.lean.position.y = 0;
    this.group.add(this.lean);
    across.position.y = r;
  }
  /** `travelled` units forwards, turning at `turn` radians a second. */
  update(dt: number, travelled: number, turn: number) {
    this.spin.rotation.z -= travelled / this.r;
    this.tilt = damp(this.tilt, Math.max(-0.45, Math.min(0.45, turn * 0.16)), 8, dt);
    this.lean.rotation.z = this.tilt;
  }
}

export const angleTo = (from: number, to: number) => Math.atan2(Math.sin(to - from), Math.cos(to - from));
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
