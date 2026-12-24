import * as THREE from 'three';
import { MONTHS } from 'lib/dates';
import { damp } from '../motion';
import { Contributions } from '../stops/contributions';
import { Mode } from './mode';
import { GREEN } from './parts';

const BEAT = 0.2;

/** The year as a music box: weeks pass under a line of light, and each day rings as high as it is busy. */
export class Music extends Mode {
  fov = 38;
  reach = 20;
  fog: [number, number] = [50, 150];
  private field = this.w.sets[2] as Contributions;
  private weeks = this.field.weeks();
  private hot = new Map<number, number>();
  private green = new THREE.Color(GREEN).multiplyScalar(1.25);
  private line: THREE.Mesh;
  private week = -4;
  private spin = 0;
  private turn = 0;
  private wave = 0;
  private strong = 0;
  private last = -1;
  private ray2 = new THREE.Raycaster();
  private played = 0;

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    this.line = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 9, 1, 1).translate(0, 4.5, 0),
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        blending: THREE.AdditiveBlending,
        uniforms: { uColor: { value: new THREE.Color(GREEN) } },
        vertexShader: 'varying vec2 at;void main(){at=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: 'uniform vec3 uColor;varying vec2 at;void main(){gl_FragColor=vec4(uColor,pow(1.-at.y,2.5)*.4);}'
      })
    );
    this.line.rotation.y = Math.PI / 2;
    this.line.scale.x = 6.6;
    const holder = new THREE.Group();
    holder.position.copy(this.field.group.position);
    holder.rotation.copy(this.field.group.rotation);
    holder.add(this.line);
    this.group.add(holder);
  }

  start() {
    this.time = this.played = 0;
    this.week = -4;
    this.over = false;
    this.w.city.wave.value.set(this.field.group.position.x, this.field.group.position.z, 0, 0);
  }

  private hit(index: number, k: number) {
    this.hot.set(index, Math.max(this.hot.get(index) ?? 0, k));
  }

  /** The bar under the pointer, to strum it. */
  private strum() {
    const { at } = this.w.controls;
    if (!at.inside) return (this.last = -1);
    this.ray2.setFromCamera(new THREE.Vector2(at.x, -at.y), this.w.camera);
    const hit = this.ray2.intersectObject(this.field.picks, false)[0];
    const index = hit?.instanceId ?? -1;
    if (index >= 0 && index !== this.last) {
      this.hit(index, 1);
      this.played++;
      const week = this.weeks.findIndex((w) => w.some((d) => d.index === index));
      const day = this.weeks[week]?.find((d) => d.index === index);
      if (day) this.w.sound.step(5 + (6 - day.day) + day.level, 0.2, 0.7);
    }
    return (this.last = index);
  }

  update(dt: number) {
    const { controls: c, camera, city, sound } = this.w;
    this.time += dt;
    const before = Math.floor(this.week);
    this.week += dt / BEAT;
    if (this.week > this.weeks.length + 4) this.week = -3;
    const now = Math.floor(this.week);
    if (now !== before && this.weeks[now]) {
      const days = this.weeks[now];
      const top = [...days].sort((a, b) => b.count - a.count).filter((d) => d.count > 0);
      // The three busiest days sing; the rest only light up.
      top.slice(0, now % 2 ? 1 : 3).forEach((d, i) => sound.step(3 + (6 - d.day) + d.level, 0.17 - i * 0.04, 0.9));
      const sum = days.reduce((s, d) => s + d.count, 0);
      if (now % 4 === 0) {
        sound.note([65.4, 82.4, 73.4, 98][Math.floor(now / 4) % 4], 0.4, 1.1, 'sine');
        this.wave = 0;
        this.strong = 0.8 + Math.min(1.6, sum / 60);
      }
      for (const d of days) if (d.count) this.hit(d.index, 0.35 + d.level * 0.16);
    }
    this.strum();
    this.hot.forEach((k, i) => {
      const next = k - dt * 2.1;
      this.field.strike(i, Math.max(0, next), this.green);
      if (next <= 0) this.hot.delete(i);
      else this.hot.set(i, next);
    });
    const { x: at } = this.place();
    this.line.position.x = damp(this.line.position.x, at, 24, dt);
    this.line.visible = this.week > -0.5 && this.week < this.weeks.length + 0.5;

    // Every fourth week the city jumps in a ring.
    this.wave += dt * 34;
    this.strong = damp(this.strong, 0, 1.1, dt);
    const { position, rotation } = this.field.group;
    city.wave.value.set(position.x, position.z, 14 + this.wave, this.strong);

    const drag = c.takeDrag();
    this.turn += (c.touch ? 0 : drag.x * 0.004) + c.x * dt * 0.8;
    this.spin = damp(this.spin, this.turn + (this.w.reduced ? 0 : Math.sin(this.time * 0.13) * 0.55), 4, dt);
    const a = rotation.y + this.spin;
    const tall = camera.aspect < 0.85;
    const far = tall ? 66 : 31;
    const high = tall ? 35 : 13.5 + Math.sin(this.time * 0.17) * 2.5;
    camera.position.set(position.x + Math.sin(a) * far, high, position.z + Math.cos(a) * far);
    camera.lookAt(position.x, 1.4, position.z);
    this.focus.copy(position);
    const day = this.w.days[this.weeks[Math.max(0, Math.min(this.weeks.length - 1, now))][0].index];
    this.say({
      goal: sound.on ? 'Your year, played. Strum the bars yourself' : 'Turn the sound on, then strum the bars',
      score: day ? `${MONTHS[Number(day.date.slice(5, 7)) - 1]} ${day.date.slice(0, 4)}` : undefined
    });
  }

  private place() {
    const first = this.field.placeOf(this.weeks[1]?.[0].index ?? 0);
    const next = this.field.placeOf(this.weeks[2]?.[0].index ?? 0);
    return { x: first.x + (next.x - first.x) * (this.week - 1) };
  }

  leave() {
    this.hot.forEach((_, i) => this.field.strike(i, 0, this.green));
    this.w.city.wave.value.set(0, 0, 0, 0);
  }
}
