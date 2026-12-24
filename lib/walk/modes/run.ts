import * as THREE from 'three';
import { MONTHS } from 'lib/dates';
import { COLORS, block, label, lettering, mesh, solid } from '../kit';
import { clamp, damp } from '../motion';
import { Mode } from './mode';
import { Burst, Commits, Roller } from './parts';

const DAY = 2.5;
const PACE = 12.5;
const LEVELS = ['#1b1b20', '#26262c', '#3a3a42', '#5a5a64', '#85858f'].map((c) => new THREE.Color(c));

/** Your year of commits as a side-scroller: one column a day, gaps where there were none. */
export class Run extends Mode {
  /** The walk's own places are put away; the letters stand at the start line. */
  fov = 34;
  fog: [number, number] = [40, 120];
  reach = 26;
  private me = new Roller(this.w.avatar, 0.8);
  private tops: number[] = [];
  private at = new THREE.Vector3();
  private speed = 0;
  private up = 0;
  private jumps = 0;
  private late = 0;
  private wish = -1;
  private falls = 0;
  private safe = 0;
  private best = 0;
  private commits: Commits;
  private burst = new Burst();
  private dust = new Burst('#8a8a94', 40);
  private cam = new THREE.Vector3();
  private going = false;

  constructor(...args: ConstructorParameters<typeof Mode>) {
    super(...args);
    const { w } = this;
    w.city.mesh.visible = false;
    w.sets.forEach((s) => (s.group.visible = false));
    const days = w.days.length ? w.days : Array.from({ length: 365 }, (_, i) => ({ date: `2026-${String(Math.floor(i / 30.5) + 1).padStart(2, '0')}-01`, count: i % 5, level: i % 5 }));

    // Heights follow the days but only ever ask for jumps that can be made.
    let last = 1.5;
    let gap = 0;
    let placed = 0;
    const spots: THREE.Vector3[] = [];
    days.forEach((d, i) => {
      const around = (days[Math.max(0, i - 1)].level + d.level * 2 + (days[i + 1]?.level ?? d.level)) / 4;
      let h = 1 + Math.round(around * 1.25) * 0.9;
      // Two days at one height, then a step.
      if (i % 3 !== 0 && gap === 0) h = last;
      h = clamp(h, last - 2.7, last + 1.8);
      const hole = i > 8 && i < days.length - 6 && d.count <= 1 && gap < 2 && i % 4 !== 0 && this.tops.slice(-3).every((t) => t > 0);
      if (hole) {
        gap++;
        this.tops.push(-1);
      } else {
        gap = 0;
        this.tops.push(h);
        last = h;
      }
      // Every few days one of them can be picked up; a busy day's hangs higher.
      if (d.count > 0 && i > 4 && i - placed >= 4 - Math.min(2, d.level)) {
        placed = i;
        spots.push(new THREE.Vector3(i * DAY, last + (d.level >= 3 || hole ? 2.9 : 1), 0));
      }
    });
    const columns = new THREE.InstancedMesh(block(DAY - 0.14, 1, 4, 0.05), solid({ color: '#ffffff', metal: 0.25 }), days.length);
    const m = new THREE.Matrix4();
    this.tops.forEach((h, i) => {
      // Cubes of a day's column reach well below the picture's edge.
      columns.setMatrixAt(i, m.makeTranslation(i * DAY, h > 0 ? h - 1 : -60, 0));
      columns.setColorAt(i, LEVELS[days[i].level]);
    });
    const stems = new THREE.InstancedMesh(new THREE.BoxGeometry(DAY - 0.2, 14, 3.9).translate(0, -7.03, 0), new THREE.MeshStandardMaterial({ color: '#0e0e11', roughness: 0.7 }), days.length);
    this.tops.forEach((h, i) => stems.setMatrixAt(i, m.makeTranslation(i * DAY, h > 0 ? h - 0.9 : -60, 0)));
    columns.castShadow = columns.receiveShadow = stems.receiveShadow = true;
    columns.frustumCulled = stems.frustumCulled = false;
    this.group.add(columns, stems);

    // Months stand behind the track; the skyline behind them is the same year again.
    let month = '';
    days.forEach((d, i) => {
      if (d.date.slice(0, 7) === month) return;
      month = d.date.slice(0, 7);
      if (i > days.length - 12) return;
      const word = lettering(MONTHS[Number(d.date.slice(5, 7)) - 1], 3.4, 0.7);
      const sign = mesh(word.geometry, solid({ color: '#26262c', metal: 0.4 }));
      sign.position.set(i * DAY + 1, 0.5, -11);
      this.group.add(sign);
    });
    const many = 900;
    const towers = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new THREE.MeshStandardMaterial({ color: '#17171b', roughness: 0.5, metalness: 0.4 }), many);
    for (let i = 0; i < many; i++) {
      const row = i % 3;
      const day = days[(i * 7) % days.length];
      towers.setMatrixAt(i, m.makeScale(2.6, 1.5 + day.level * (1.5 + row * 1.2), 2.6).setPosition((i / 3) * 3.6 - 60, -2, -20 - row * 9));
    }
    towers.frustumCulled = false;
    this.group.add(towers);

    const start = lettering('Go', 2.2, 0.6);
    const go = mesh(start.geometry, solid({ color: '#dcdce0', edge: '#ffffff', metal: 0, rough: 0.45 }));
    go.position.set(-9, 1.5, -3.4);
    const deck = mesh(block(26, 1.5, 4), solid());
    deck.position.set(-DAY / 2 - 13.05, 0, 0);
    const end = days.length * DAY;
    const total = lettering(String(days.reduce((s, d) => s + d.count, 0)), 3.4, 0.7);
    const sum = mesh(total.geometry, solid({ color: '#dcdce0', edge: '#ffffff', metal: 0, rough: 0.45 }));
    sum.position.set(end + 5, last, -3);
    const line = label('contributions in a year', { size: 0.9, color: COLORS.soft, align: 'left' });
    line.position.set(end + 5.1, last + 4.6, -3);
    const finish = mesh(block(46, last, 4), solid());
    finish.position.set(end - DAY / 2 + 23, 0, 0);
    const wide = mesh(block(total.width + 3, last, 3), solid());
    wide.position.set(end + 5 + total.width / 2, 0, -3.4);
    this.group.add(go, deck, sum, line, finish, wide);
    this.end = end;
    this.last = last;

    this.commits = new Commits(spots, 0.62);
    // The pools of light would hang in the air here.
    this.commits.group.children[1].visible = false;
    this.group.add(this.me.group, this.commits.group, this.burst.mesh, this.dust.mesh);
    this.me.group.rotation.y = -Math.PI / 2;
    w.floor.visible = false;
  }
  private end = 0;
  private last = 1;

  private topAt(x: number) {
    const i = Math.round(x / DAY);
    if (i < 0) return 1.5;
    if (i >= this.tops.length) return this.last;
    return this.tops[i];
  }

  start() {
    this.at.set(-7, 1.5, 0);
    this.speed = this.up = this.jumps = this.late = this.falls = this.time = this.best = 0;
    this.safe = -7;
    this.wish = -1;
    this.over = this.going = false;
    this.commits.reset();
    this.cam.set(this.at.x + 5, 4, 0);
  }
  press() {
    this.going = true;
    // Remembered for a moment, so a press just before landing still counts.
    this.wish = 0.14;
  }

  update(dt: number) {
    const { camera, sound, controls: c } = this.w;
    this.time += dt;
    if (c.y > 0.5 && this.wish < 0 && this.jumps === 0) this.press();
    const done = this.at.x > this.end + 7;
    this.speed = damp(this.speed, this.going && !done ? PACE + Math.min(3.5, this.at.x * 0.006) : 0, done ? 3 : 2.4, dt);
    const x = this.at.x + this.speed * dt;
    const front = this.topAt(x + 0.55);
    if (front > this.at.y + 0.55) {
      // Hops up low steps by itself; a tall one stops it until it jumps.
      if (front > this.at.y + 1.05 && this.up <= 0) {
        this.speed *= Math.exp(-dt * 30);
        if (this.speed < 1.2 && this.jumps === 0) {
          this.up = 11.5;
          this.jumps = 1;
        }
      } else if (this.up <= 0 && this.jumps === 0) this.up = 7.4;
    } else this.at.x = x;
    const floor = this.topAt(this.at.x);
    this.wish -= dt;
    this.late = this.jumps === 0 && this.at.y <= floor + 0.02 ? 0.1 : this.late - dt;
    if (this.wish > 0 && (this.late > 0 || this.jumps < 2)) {
      this.up = this.late > 0 ? 12.6 : 11.4;
      this.jumps = this.late > 0 ? 1 : 2;
      this.wish = this.late = -1;
      sound.step(8 + this.jumps * 2, 0.08, 0.2, 'sine');
      this.dust.at(this.at.clone().setY(this.at.y + 0.1), 5, 2.5);
    }
    // Holding on jumps higher.
    const held = c.down || c.has('Space') || c.y > 0.5;
    this.up -= (this.up > 0 && held ? 25 : 42) * dt;
    this.at.y += this.up * dt;
    if (floor > 0 && this.at.y <= floor && this.up <= 0) {
      if (this.at.y > floor - 1.2) {
        if (this.up < -9) this.dust.at(this.at.clone().setY(floor + 0.1), 4, 2);
        this.at.y = floor;
        this.up = this.jumps = 0;
        this.safe = this.at.x;
      }
    }
    if (this.at.y < -7) {
      this.falls++;
      sound.thud();
      this.speed = 0;
      let back = Math.round(this.safe / DAY);
      // Back to where there is room for a run-up.
      while (back > 0 && [0, 1, 2].some((n) => this.topAt((back + n) * DAY) < 0)) back--;
      this.at.set(Math.min(this.safe, back * DAY), Math.max(1.5, this.topAt(back * DAY)) + 4, 0);
      this.up = 0;
      this.jumps = 1;
    }
    this.me.group.position.copy(this.at);
    this.me.update(dt, this.speed * dt, 0);

    const tall = camera.aspect < 0.85;
    this.cam.x = damp(this.cam.x, this.at.x + (tall ? 5 : 7), 5, dt);
    this.cam.y = damp(this.cam.y, Math.max(1.5, this.at.y) * 0.75 + 1.6, 3, dt);
    const far = tall ? 46 : 27;
    camera.position.set(this.cam.x - 2.5, this.cam.y + 5.5, far);
    camera.lookAt(this.cam.x, this.cam.y + (tall ? 0.4 : 1), 0);
    this.focus.set(this.cam.x, 0, 0);

    for (const p of this.commits.take(this.at.clone().setY(this.at.y + 0.8), 1.25, 1.5)) {
      this.burst.at(p, 8, 4);
      this.best++;
      sound.got(this.best);
    }
    this.commits.update(dt, this.time);
    this.burst.update(dt);
    this.dust.update(dt);
    if (done) {
      if (!this.over) sound.win();
      this.over = true;
    }
    const day = clamp(Math.round(this.at.x / DAY) + 1, 0, this.tops.length);
    this.say({
      goal: this.going ? 'Space or tap to jump, twice for a double' : 'Press Space or tap to start',
      score: `Day ${day}  ${this.commits.taken}/${this.commits.at.length}`,
      done: this.over ? `A whole year: ${this.commits.taken} of ${this.commits.at.length} commits, ${this.falls} ${this.falls === 1 ? 'fall' : 'falls'}` : undefined
    });
  }

  leave() {
    this.w.city.mesh.visible = this.w.floor.visible = true;
    this.w.sets.forEach((s) => (s.group.visible = true));
  }
}

