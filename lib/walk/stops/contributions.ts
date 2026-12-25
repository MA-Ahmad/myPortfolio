import * as THREE from 'three';
import type { Activity } from 'lib/github-contributions';
import { MONTHS, formatDay, weekdayOf } from 'lib/dates';
import { COLORS, block, extrude, label, lettering, mesh, solid } from '../kit';
import { disc, ink, line, words } from './parts';
import { type Layout, StopSet } from './set';

const LEVELS = ['#1b1b1f', '#34343a', '#5d5d66', '#9a9aa4', '#f4f4f7'].map((c) => new THREE.Color(c));
const HOT = new THREE.Color('#ffffff').multiplyScalar(2.4);

/**
 * A bar is one shape stretched to its height. Its top and foot are put back to their own size here,
 * so a tall bar's bevel is as fine as a short one's.
 */
const keepBevel = (shader: { vertexShader: string }) => {
  shader.vertexShader = shader.vertexShader.replace(
    '#include <begin_vertex>',
    `#include <begin_vertex>
    float tall=length(instanceMatrix[1].xyz);float unstretch=min(1./tall,10.);
    transformed.y=position.y>.5?1.-(1.-position.y)*unstretch:position.y*unstretch;`
  );
};

const barShader: THREE.Material['onBeforeCompile'] = (shader) => {
  keepBevel(shader);
  shader.vertexShader = shader.vertexShader
    .replace('#include <common>', '#include <common>\nattribute float edge;varying float vEdge;varying float vHigh;varying float vRoof;')
    .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal.y*=length(instanceMatrix[1].xyz);')
    .replace('transformed.y=position.y>', 'vEdge=edge;vRoof=step(.9,normal.y);transformed.y=position.y>')
    .replace('#include <project_vertex>', 'vHigh=transformed.y*tall;\n#include <project_vertex>');
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', '#include <common>\nvarying float vEdge;varying float vHigh;varying float vRoof;')
    .replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      // Darker towards the foot, where bars stand close, and lighter on the roof and along the edges.
      diffuseColor.rgb*=mix(.42,1.,smoothstep(0.,1.6,vHigh));
      float line=vEdge*smoothstep(.1,.35,abs(dot(normalize(vNormal),normalize(vViewPosition))));
      diffuseColor.rgb=diffuseColor.rgb*(1.+.35*vRoof)+(diffuseColor.rgb*.9+.05)*line;
      // Reflections go wrong for a surface brighter than white, so what a lit bar has above that glows.
      vec3 glow=max(diffuseColor.rgb-1.,0.)*step(1.6,vColor.r)*.5;
      diffuseColor.rgb=min(diffuseColor.rgb,1.);`
    )
    .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=glow;');
};

const blankYear = (): Activity[] =>
  Array.from({ length: 365 }, (_, i) => ({
    date: new Date(Date.now() - (364 - i) * 86400000).toISOString().slice(0, 10),
    count: 0,
    level: 0
  }));

/** The last year of GitHub contributions, one bar a day. Pointing at a bar says what day it was. */
export abstract class Contributions extends StopSet {
  picks!: THREE.InstancedMesh;
  /** The free end of every day's bar. */
  private tops: THREE.Vector3[] = [];
  private feet: THREE.Vector3[] = [];
  protected days: Activity[];
  protected known: boolean;
  /** Which weekday the year begins on (0-6), so how many days its first week is short of. */
  protected first: number;
  protected weeks: number;
  /** How far to the side the words over a bar may stand, so they never leave the frame. */
  protected abstract reach: number;
  private tip: ReturnType<typeof label>;
  private hovered = -1;

  constructor(known: Activity[], { portrait }: Layout) {
    super();
    // GitHub's numbers can be missing for a while: then the bars lie flat and claim nothing.
    this.known = known.length > 0;
    this.days = this.known ? known : blankYear();
    this.first = weekdayOf(this.days[0].date);
    this.weeks = Math.ceil((this.first + this.days.length) / 7);
    this.tip = label(' ', { size: portrait ? 1 : 0.6 });
    // Set before the outline, so both are drawn over the bars in front.
    this.tip.material = new THREE.MeshBasicMaterial({ depthTest: false, depthWrite: false, fog: false });
    this.tip.outlineWidth = '16%';
    this.tip.outlineColor = COLORS.background;
    this.tip.userData.unframed = true;
    this.tip.visible = false;
    this.tip.renderOrder = 5;
    this.group.add(this.tip);
  }


  /** Puts a bar down for every day. `at` gives its foot and which way it is turned, for a week and a weekday. */
  protected plant(size: [number, number], long: number, flat: number, at: (week: number, day: number) => { foot: THREE.Vector3; turn: THREE.Quaternion }) {
    const most = Math.max(1, ...this.days.map((d) => d.count));
    const m = new THREE.Matrix4();
    this.picks = dayBars(this.days.length, ...size);
    this.days.forEach((d, i) => {
      const { foot, turn } = at(Math.floor((this.first + i) / 7), (this.first + i) % 7);
      const h = d.count ? 0.25 + long * Math.sqrt(d.count / most) : flat;
      this.picks.setMatrixAt(i, m.compose(foot, turn, new THREE.Vector3(1, h, 1)));
      this.picks.setColorAt(i, LEVELS[d.level]);
      this.feet.push(foot);
      this.tops.push(new THREE.Vector3(0, h, 0).applyQuaternion(turn).add(foot));
    });
    return this.picks;
  }

  /** The day whose place a point between the bars is nearest to, or -1. Without this the words would blink in every gap. */
  near(point: THREE.Vector3) {
    this.group.worldToLocal(point);
    let [day, best] = [-1, STEP * 0.75];
    this.feet.forEach((foot, i) => {
      const far = foot.distanceTo(point);
      if (far < best) [day, best] = [i, far];
    });
    return day;
  }

  /** The weeks from `from` to `to` where a month's name goes. */
  protected months(from: number, to: number) {
    const { days, first } = this;
    const monthAt = (day: number) => MONTHS[Number(days[Math.max(0, Math.min(days.length - 1, day))].date.slice(5, 7)) - 1];
    const out: { month: string; week: number }[] = [];
    // The last two weeks have no room for a name.
    for (let week = from; week < Math.min(to, this.weeks) - 2; week++) {
      const month = monthAt(week * 7 - first);
      // The first week may hold the last days of a month that is named again next to it.
      if (month === out.at(-1)?.month || (!out.length && monthAt((week + 2) * 7 - first) !== month)) continue;
      out.push({ month, week });
    }
    return out;
  }

  protected get total() {
    return this.known ? String(this.days.reduce((sum, d) => sum + d.count, 0)) : 'GitHub';
  }
  protected get says() {
    return this.known ? 'GitHub contributions in a year' : 'Not loading right now';
  }

  protected extraPoints() {
    return this.tops.map((p) => p.clone());
  }

  /** Lights a day's bar and says what it was. `-1` for none. */
  hover(index: number, camera: THREE.Camera) {
    if (index === this.hovered || !this.known) return;
    if (this.hovered >= 0) this.picks.setColorAt(this.hovered, LEVELS[this.days[this.hovered].level]);
    this.hovered = index;
    this.tip.visible = index >= 0;
    if (index >= 0) {
      this.picks.setColorAt(index, HOT);
      const { count, date } = this.days[index];
      this.tip.text = `${count || 'No'} contribution${count === 1 ? '' : 's'}, ${formatDay(date)}`;
      const { x, y, z } = this.tops[index];
      // Held in, so the words never leave the frame.
      this.tip.position.set(Math.max(-this.reach, Math.min(this.reach, x)), y + 0.7, z);
      this.tip.quaternion.copy(this.group.quaternion).invert().multiply(camera.quaternion);
      this.tip.sync();
    }
    if (this.picks.instanceColor) this.picks.instanceColor.needsUpdate = true;
  }
}

/** How far round the ring is left open, towards the camera, so the middle can be seen. */
const OPEN = 1.05;
/** The first day of a week stands this far from the middle, and every next one a step further out. */
const NEAR = 5.4;
const STEP = 0.72;

/** The year as a stadium: weeks go round, the days of a week rise outward, the total stands in the middle. */
export class Ring extends Contributions {
  pitch: number;
  eye: number;
  protected reach = 5.6;

  constructor(known: Activity[], layout: Layout) {
    super(known, layout);
    const { portrait } = layout;
    this.pitch = portrait ? 0.95 : 0.62;
    this.eye = portrait ? 40 : 15;
    const angle = (week: number) => -Math.PI / 2 - OPEN / 2 - ((week + 0.5) / this.weeks) * (Math.PI * 2 - OPEN);
    const on = (a: number, r: number, y: number) => new THREE.Vector3(Math.cos(a) * r, y, -Math.sin(a) * r);
    this.piece(1, 0, 0, 4.4).add(
      this.plant([0.5, STEP * 0.8], 3.9, 0.12, (week, day) => ({
        foot: on(angle(week), NEAR + day * STEP, 0),
        turn: new THREE.Quaternion().setFromAxisAngle(UP, angle(week) + Math.PI / 2)
      }))
    );

    // The ground it stands on, and month names along the inside.
    const far = NEAR + 6 * STEP + 0.4;
    const inside = NEAR - 1.95;
    const [from, to] = [-Math.PI / 2 + OPEN / 2 - 0.03, Math.PI * 1.5 - OPEN / 2 + 0.03];
    const track = new THREE.Shape().absarc(0, 0, far + 0.25, from, to, false);
    for (let i = 0; i <= 96; i++) {
      const a = to - (i / 96) * (to - from);
      track.lineTo(Math.cos(a) * inside, Math.sin(a) * inside);
    }
    const floor = mesh(extrude(track, 0.16, 0.03, 96), solid({ color: '#141417' }));
    floor.rotation.x = -Math.PI / 2;
    const ground = this.piece(0);
    ground.add(floor);
    for (const { month, week } of this.months(0, this.weeks)) {
      const name = label(month, { size: portrait ? 0.62 : 0.5, color: COLORS.soft });
      name.position.copy(on(angle(week + 0.6), NEAR - 1.3, 0.17));
      name.rotation.x = -Math.PI / 2;
      ground.add(name);
    }

    const middle = this.piece(2);
    const drum = mesh(disc(2.75, 0.9, 0.08), solid());
    drum.rotation.x = -Math.PI / 2;
    const { geometry, width } = lettering(this.total, this.known ? 1.5 : 1.05, 0.55);
    const word = mesh(geometry, ink());
    word.position.set(-width / 2, 0.9, -0.27);
    middle.add(drum, word);
    this.thing('contributions', word, [word, drum, floor]);
    const under = line(this.says, portrait ? 0.86 : 0.62, { lying: true });
    // Raised towards the camera a little, or it would look squashed.
    under.rotation.x += portrait ? 0.7 : 0.35;
    under.position.y = portrait ? 0.4 : 0.2;
    this.piece(3, 0, far + 0.5).add(under);
  }
}

/** The calendar as GitHub draws it, stood up as a wall that bends round you, whose days push out as far as they were busy. */
export class Wall extends Contributions {
  pitch: number;
  eye: number;
  protected reach: number;

  constructor(known: Activity[], layout: Layout) {
    super(known, layout);
    const { portrait } = layout;
    this.pitch = portrait ? 0.14 : 0.16;
    this.eye = portrait ? 22 : 11;
    const rows = portrait ? 4 : 2;
    const perRow = Math.ceil(this.weeks / rows);
    const high = 7 * STEP + 1.05;
    const base = 0.7;
    const round = portrait ? 26 : 22;
    const at = (column: number, out: number) => {
      const a = ((column - (perRow - 1) / 2) * STEP) / round;
      return { x: Math.sin(a) * (round - out), z: round - Math.cos(a) * (round - out), turn: -a };
    };
    const foot = (week: number) => base + (rows - 1 - Math.floor(week / perRow)) * high;
    this.reach = Math.max(0, (perRow * STEP) / 2 - (portrait ? 5 : 3.4));
    const tall = base + rows * high + 0.15;
    const wall = this.piece(0, 0, 0, tall + 1);
    const out = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2);
    wall.add(
      this.plant([STEP * 0.84, STEP * 0.84], 1.9, 0.14, (week, day) => {
        const { x, z, turn } = at(week % perRow, 0);
        return { foot: new THREE.Vector3(x, foot(week) + (6.5 - day) * STEP + 0.2, z), turn: new THREE.Quaternion().setFromAxisAngle(UP, turn).multiply(out) };
      })
    );

    const edge = perRow / 2 + 0.35;
    const side = (deep: number) =>
      Array.from({ length: 49 }, (_, i) => {
        const p = at((perRow - 1) / 2 - edge + (i / 48) * edge * 2, deep);
        return new THREE.Vector2(p.x, -p.z);
      });
    const slab = mesh(extrude(new THREE.Shape([...side(-0.7), ...side(0.02).reverse()]), tall, 0.05), solid({ color: '#111114', rough: 0.6 }));
    slab.rotation.x = -Math.PI / 2;
    wall.add(slab);
    for (let row = 0; row < rows; row++) {
      for (const { month, week } of this.months(row * perRow, (row + 1) * perRow)) {
        const p = at((week % perRow) + 0.45, 0.05);
        const name = label(month, { size: portrait ? 0.62 : 0.5, color: COLORS.soft });
        name.position.set(p.x, foot(week) + 7 * STEP + 0.62, p.z);
        name.rotation.y = p.turn;
        wall.add(name);
      }
    }

    const size = portrait ? 1.65 : 1.45;
    const { word, width } = words(this.total, size);
    const under = line(this.says, size * 0.33, { align: portrait ? 'center' : 'left' });
    word.position.set(portrait ? 0 : width / 2, size * 0.62, 0);
    under.position.y = size * 0.26;
    const sign = this.piece(1, portrait ? 0 : -(perRow * STEP) / 2, portrait ? 6.6 : 8.4);
    sign.add(word, under);
    this.thing('contributions', word, [word, slab]);
  }
}

const UP = new THREE.Vector3(0, 1, 0);

/** They cast shadows on the ground but not on each other: a tall bar's hard shadow cuts its neighbours into black pieces. */
function dayBars(count: number, w: number, d: number) {
  const material = new THREE.MeshStandardMaterial({ metalness: 0.25, roughness: 0.42 });
  material.customProgramCacheKey = () => 'walk-bar';
  material.onBeforeCompile = barShader;
  const all = new THREE.InstancedMesh(block(w, 1, d, 0.035, 2), material, count);
  all.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  all.customDepthMaterial.customProgramCacheKey = () => 'walk-bar-depth';
  all.customDepthMaterial.onBeforeCompile = keepBevel;
  all.castShadow = true;
  all.frustumCulled = false;
  all.userData.unframed = true;
  return all;
}
