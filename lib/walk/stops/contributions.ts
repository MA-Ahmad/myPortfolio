import * as THREE from 'three';
import type { Activity } from 'lib/github-contributions';
import { MONTHS, formatDay, weekdayOf } from 'lib/dates';
import { COLORS, block, extrude, label, lettering, mesh } from '../kit';
import { type Layout, StopSet, risen } from './set';

const LEVELS = ['#1b1b1f', '#34343a', '#5d5d66', '#9a9aa4', '#f4f4f7'].map((c) => new THREE.Color(c));
const HOT = new THREE.Color('#ffffff').multiplyScalar(2.4);
const TINT = new THREE.Color();
const HIGH = 5.6;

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

/** The last year of GitHub contributions: one bar a day, a week per column, as tall as its count. */
export class Contributions extends StopSet {
  pitch: number;
  private bars: THREE.InstancedMesh;
  private cells: { x: number; z: number; h: number; order: number }[] = [];
  private dates: Activity[];
  private tip: ReturnType<typeof label>;
  private hovered = -1;
  private known: boolean;
  private m = new THREE.Matrix4();
  private size: { x: number; z: number };

  constructor(known: Activity[], { portrait }: Layout) {
    super();
    // GitHub's numbers can be missing for a while: then the field lies flat and claims nothing.
    this.known = known.length > 0;
    const days = this.known ? known : blankYear();
    this.pitch = portrait ? 0.62 : 0.42;
    this.dates = days;
    const first = days.length ? weekdayOf(days[0].date) : 0;
    const weeks = Math.ceil((first + days.length) / 7);
    // A year in one row on a wide screen, in four on a tall one.
    const perRow = portrait ? Math.ceil(weeks / 4) : weeks;
    const step = portrait ? { x: 0.62, z: 0.52 } : { x: 0.46, z: 0.8 };
    const rowGap = 7 * step.z + 3.6;
    const rows = Math.ceil(weeks / perRow);
    this.size = { x: step.x * 0.72, z: step.z * 0.72 };
    const most = Math.max(1, ...days.map((d) => d.count));
    const place = (week: number, day: number) => {
      const row = Math.floor(week / perRow);
      return {
        x: ((week % perRow) - (perRow - 1) / 2) * step.x,
        z: (row - (rows - 1) / 2) * rowGap + (day - 3) * step.z,
        row
      };
    };

    const geometry = block(this.size.x, 1, this.size.z, 0.035, 2);
    const material = new THREE.MeshStandardMaterial({ metalness: 0.25, roughness: 0.42 });
    material.customProgramCacheKey = () => 'walk-bar';
    material.onBeforeCompile = barShader;
    this.bars = new THREE.InstancedMesh(geometry, material, Math.max(1, days.length));
    this.bars.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
    this.bars.customDepthMaterial.customProgramCacheKey = () => 'walk-bar-depth';
    this.bars.customDepthMaterial.onBeforeCompile = keepBevel;
    this.bars.castShadow = this.bars.receiveShadow = true;
    this.bars.frustumCulled = false;
    this.group.add(this.bars);
    days.forEach((d, i) => {
      const week = Math.floor((first + i) / 7);
      const at = place(week, (first + i) % 7);
      const h = d.count ? 0.22 + (HIGH - 0.22) * (portrait ? 0.34 : 1) * Math.sqrt(d.count / most) : 0.1;
      this.cells.push({ x: at.x, z: at.z, h, order: (week % perRow) / perRow });
      this.bars.setColorAt(i, LEVELS[d.level]);
    });

    // Month names on a sloped kerb along the front of each row.
    const kerb = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(0.95, 0), new THREE.Vector2(0.1, 0.5), new THREE.Vector2(0, 0.5)]);
    const slope = Math.atan2(0.85, 0.5);
    const long = perRow * step.x;
    for (let row = 0; row < rows; row++) {
      const piece = this.piece(row, 0, (row - (rows - 1) / 2) * rowGap + 3.5 * step.z + 0.25);
      const m = mesh(extrude(kerb, long, 0.03), this.solid());
      m.rotation.y = -Math.PI / 2;
      m.position.x = long / 2;
      piece.add(m);
      let last = '';
      for (let week = row * perRow; week < Math.min(weeks, (row + 1) * perRow); week++) {
        const day = days[Math.max(0, week * 7 - first)];
        const month = MONTHS[Number(day.date.slice(5, 7)) - 1];
        // A month starting at the very end of a row has no room for its name.
        if (month === last || (row + 1) * perRow - week < 2) continue;
        // The first column may hold the last days of a month that is named again next to it.
        const next = days[Math.min(days.length - 1, (week + 2) * 7 - first)];
        if (!last && next.date.slice(5, 7) !== day.date.slice(5, 7)) continue;
        last = month;
        const text = label(month, { size: portrait ? 0.62 : 0.52, color: COLORS.soft, align: 'left' });
        text.position.set(place(week, 0).x - step.x / 2 + 0.16, 0.26, 0.53);
        text.rotation.x = -slope;
        piece.add(text);
      }
    }

    // No comma: its tail would be sunk in the plate the number stands on.
    const total = this.known ? String(days.reduce((sum, d) => sum + d.count, 0)) : 'GitHub';
    const sign = this.piece(rows, portrait ? 0 : -long / 2, (rows / 2) * rowGap + (portrait ? 2.6 : 4.6));
    const number = lettering(total, portrait ? 1.35 : 1.3, 0.42);
    const plate = mesh(block(portrait ? long : 7.4, 0.72, 1), this.solid());
    const left = portrait ? -long / 2 : 0;
    plate.position.x = left + (portrait ? long / 2 : 3.7);
    const letters = mesh(number.geometry, this.solid({ color: '#dcdce0', edge: '#ffffff', rough: 0.45, metal: 0 }));
    letters.position.set(left + 0.4, 0.72, -0.2);
    const line = label(this.known ? 'GitHub contributions in a year' : 'Not loading right now', { size: portrait ? 0.48 : 0.42, color: COLORS.soft, align: 'left' });
    line.position.set(left + 0.4, 0.36, 0.51);
    sign.add(plate, letters, line);
    this.thing('contributions', letters, [letters, plate]);

    this.tip = label(' ', { size: portrait ? 0.62 : 0.5 });
    // Set before the outline, so both are drawn over the bars in front.
    this.tip.material = new THREE.MeshBasicMaterial({ depthTest: false, depthWrite: false, fog: false });
    this.tip.outlineWidth = '16%';
    this.tip.outlineColor = COLORS.background;
    this.tip.userData.unframed = true;
    this.tip.visible = false;
    this.tip.renderOrder = 5;
    this.group.add(this.tip);
  }

  get picks() {
    return this.bars;
  }

  /** The bars as boxes, for what drives and rolls through the field. */
  boxes() {
    return this.cells.map((c) => ({ x: c.x, z: c.z, w: this.size.x / 2, d: this.size.z / 2, low: 0, top: c.h }));
  }
  /** Which days stand in each week, first to last. */
  weeks() {
    const first = this.dates.length ? weekdayOf(this.dates[0].date) : 0;
    const weeks: { index: number; day: number; count: number; level: number }[][] = [];
    this.dates.forEach((d, i) => {
      (weeks[Math.floor((first + i) / 7)] ??= []).push({ index: i, day: (first + i) % 7, count: d.count, level: d.level });
    });
    return weeks;
  }
  placeOf(index: number) {
    return this.cells[index];
  }
  /** Lifts a bar and lights it in `color`, by how much (0-1). For the views that play on the field. */
  strike(index: number, k: number, color: THREE.Color) {
    const c = this.cells[index];
    this.bars.setMatrixAt(index, this.m.makeScale(1, c.h * (1 + k * 0.25) + k * 0.7, 1).setPosition(c.x, 0, c.z));
    this.bars.setColorAt(index, TINT.copy(LEVELS[this.dates[index].level]).lerp(color, Math.min(1, k * 1.2)));
    this.bars.instanceMatrix.needsUpdate = true;
    if (this.bars.instanceColor) this.bars.instanceColor.needsUpdate = true;
  }

  protected extraPoints() {
    return this.cells.flatMap((c) => [new THREE.Vector3(c.x, 0, c.z), new THREE.Vector3(c.x, c.h, c.z)]);
  }

  protected onAway(away: number) {
    this.cells.forEach((c, i) => {
      // The field comes up in one sweep, inside the same time as any other set.
      const k = risen(away, c.order * 5, 6, 0.4);
      this.m.makeScale(1, Math.max(0.02, c.h * k), 1).setPosition(c.x, 0, c.z);
      this.bars.setMatrixAt(i, this.m);
    });
    this.bars.instanceMatrix.needsUpdate = true;
    this.bars.boundingSphere = null;
  }

  /** Lights a day's bar and says what it was. `-1` for none. */
  hover(index: number, camera: THREE.Camera) {
    if (index === this.hovered || !this.known) return;
    if (this.hovered >= 0) this.bars.setColorAt(this.hovered, LEVELS[this.dates[this.hovered].level]);
    this.hovered = index;
    this.tip.visible = index >= 0;
    if (index >= 0) {
      this.bars.setColorAt(index, HOT);
      const { count, date } = this.dates[index];
      this.tip.text = `${count || 'No'} contribution${count === 1 ? '' : 's'}, ${formatDay(date)}`;
      const c = this.cells[index];
      // Held inside the field's width, so the words never leave the frame.
      const reach = Math.max(0, Math.abs(this.cells[0].x) - 2.6);
      this.tip.position.set(Math.max(-reach, Math.min(reach, c.x)), c.h + 0.6, c.z);
      this.tip.quaternion.copy(this.group.quaternion).invert().multiply(camera.quaternion);
      this.tip.sync();
    }
    if (this.bars.instanceColor) this.bars.instanceColor.needsUpdate = true;
  }
}
