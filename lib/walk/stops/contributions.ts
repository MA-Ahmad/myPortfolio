import * as THREE from 'three';
import type { Activity } from 'lib/github-contributions';
import { MONTHS, formatDay, weekdayOf } from 'lib/dates';
import { COLORS, block, extrude, label, lettering, mesh, solid } from '../kit';
import { disc, ink, line } from './parts';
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

/** How far round the ring is left open, towards the camera, so the middle can be seen. */
const OPEN = 1.05;
/** The first day of a week stands this far from the middle, and every next one a step further out. */
const NEAR = 5.4;
const STEP = 0.72;

/** The last year of GitHub contributions as a stadium: weeks go round, the days of a week rise outward, the total stands in the middle. */
export class Contributions extends StopSet {
  pitch: number;
  /** One bar a day. */
  readonly picks: THREE.InstancedMesh;
  private spots: THREE.Vector3[];
  private days: Activity[];
  private known: boolean;
  private tip: ReturnType<typeof label>;
  private hovered = -1;

  constructor(known: Activity[], { portrait }: Layout) {
    super();
    // GitHub's numbers can be missing for a while: then the ring lies flat and claims nothing.
    this.known = known.length > 0;
    const days = (this.days = this.known ? known : blankYear());
    this.pitch = portrait ? 0.95 : 0.62;
    const first = weekdayOf(days[0].date);
    const weeks = Math.ceil((first + days.length) / 7);
    const most = Math.max(1, ...days.map((d) => d.count));
    const angle = (week: number) => -Math.PI / 2 - OPEN / 2 - ((week + 0.5) / weeks) * (Math.PI * 2 - OPEN);
    const on = (a: number, r: number, y: number) => new THREE.Vector3(Math.cos(a) * r, y, -Math.sin(a) * r);

    this.picks = dayBars(days.length, 0.5, STEP * 0.8);
    const turn = new THREE.Quaternion();
    const m = new THREE.Matrix4();
    this.spots = days.map((d, i) => {
      const a = angle(Math.floor((first + i) / 7));
      const h = d.count ? 0.25 + 3.9 * Math.sqrt(d.count / most) : 0.12;
      const top = on(a, NEAR + ((first + i) % 7) * STEP, h);
      turn.setFromAxisAngle(UP, a + Math.PI / 2);
      this.picks.setMatrixAt(i, m.compose(new THREE.Vector3(top.x, 0, top.z), turn, new THREE.Vector3(1, h, 1)));
      this.picks.setColorAt(i, LEVELS[d.level]);
      return top;
    });
    this.piece(1, 0, 0, 4.4).add(this.picks);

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
    const monthAt = (day: number) => MONTHS[Number(days[Math.max(0, Math.min(days.length - 1, day))].date.slice(5, 7)) - 1];
    let last = '';
    for (let week = 0; week < weeks - 2; week++) {
      const month = monthAt(week * 7 - first);
      // The first week may hold the last days of a month that is named again next to it.
      if (month === last || (!last && monthAt((week + 2) * 7 - first) !== month)) continue;
      last = month;
      const name = label(month, { size: portrait ? 0.62 : 0.5, color: COLORS.soft });
      name.position.copy(on(angle(week + 0.6), NEAR - 1.3, 0.17));
      name.rotation.x = -Math.PI / 2;
      ground.add(name);
    }

    const middle = this.piece(2);
    const drum = mesh(disc(2.75, 0.9, 0.08), solid());
    drum.rotation.x = -Math.PI / 2;
    const total = this.known ? String(days.reduce((sum, d) => sum + d.count, 0)) : 'GitHub';
    const { geometry, width } = lettering(total, this.known ? 1.5 : 1.05, 0.55);
    const word = mesh(geometry, ink());
    word.position.set(-width / 2, 0.9, -0.27);
    middle.add(drum, word);
    this.thing('contributions', word, [word, drum]);
    const says = this.known ? 'GitHub contributions in a year' : 'Not loading right now';
    const under = line(says, portrait ? 0.86 : 0.62, { lying: true });
    // Raised towards the camera a little, or it would look squashed.
    under.rotation.x += portrait ? 0.7 : 0.35;
    under.position.y = portrait ? 0.4 : 0.2;
    this.piece(3, 0, far + 0.5).add(under);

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

  protected extraPoints() {
    return this.spots.map((p) => p.clone());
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
      const { x, y, z } = this.spots[index];
      // Held inside the ring's width, so the words never leave the frame.
      this.tip.position.set(Math.max(-REACH, Math.min(REACH, x)), y + 0.7, z);
      this.tip.quaternion.copy(this.group.quaternion).invert().multiply(camera.quaternion);
      this.tip.sync();
    }
    if (this.picks.instanceColor) this.picks.instanceColor.needsUpdate = true;
  }
}
const UP = new THREE.Vector3(0, 1, 0);
const REACH = 5.6;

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
