import * as THREE from 'three';
import { block, extrude, label, lettering, mesh, stroke, svgShapes } from '../kit';
import { type Layout, StopSet } from './set';

export type AboutContent = {
  title: string;
  items: { id: string; shape: 'code' | 'nuqty' | 'mail'; line: string }[];
  keys: { id: string; path: string }[];
};

/** The Nuqty mark, from its own icon. */
export const NUQTY = [
  'M200 150L200 50A50 50 0 0 1 250 0L350 0A50 50 0 0 1 400 50L400 150A50 50 0 0 1 350 200L250 200A50 50 0 0 1 200 150Z',
  'M0 650L0 350A50 50 0 0 1 50 300A50 50 0 0 1 100 350L100 550A50 50 0 0 0 150 600L450 600A50 50 0 0 0 500 550L500 450A50 50 0 0 1 550 400A50 50 0 0 1 600 450L600 650A50 50 0 0 1 550 700L50 700A50 50 0 0 1 0 650Z'
];

/** What I do, what I make and how to reach me, on three plinths, with the social links as keys. */
export class About extends StopSet {
  pitch: number;

  constructor(content: AboutContent, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.58 : 0.33;
    const wide = portrait ? 6.8 : 5.2;
    const high = 1.15;

    const stands: THREE.Object3D[] = [];
    content.items.forEach((item, i) => {
      const x = portrait ? 0 : (i - 1) * 6.1;
      const z = portrait ? [-10, 0, 7.4][i] : Math.abs(i - 1) * 0.7;
      const piece = this.piece(i, x, z, high - 0.06);
      const plinth = mesh(block(wide, high, 3), this.solid());
      const line = label(item.line, { size: portrait ? 0.46 : 0.37 });
      line.position.set(0, high / 2, 1.51);
      const body = new THREE.Group();
      body.position.y = high;
      if (portrait) body.scale.setScalar(0.8);
      body.rotation.y = portrait ? 0 : (1 - i) * 0.16;
      const solids = this.build(item.shape);
      body.add(...solids);
      piece.add(plinth, line, body);
      this.thing(item.id, body, [...solids, plinth]);
      stands.push(piece.parent!);
    });
    if (portrait) stands.forEach((stand, i) => this.door(i % 2 ? 1 : -1, stand));
    else {
      this.door(-1, stands[0], stands[1]);
      this.door(1, stands[2]);
    }

    // Keycaps on a tilted tray.
    const gap = portrait ? 1.36 : 1.42;
    const count = content.keys.length;
    const tray = this.piece(3, portrait ? 0 : 4.55, portrait ? 12 : 6.7);
    const tilt = new THREE.Group();
    tilt.rotation.x = 0.42;
    tilt.position.y = 0.55;
    const board = mesh(block(gap * count + 0.35, 0.4, 1.75, 0.1), this.solid());
    board.position.y = -0.2;
    tilt.add(board);
    const back = mesh(block(gap * count + 0.1, 0.8, 0.5), this.solid());
    back.position.z = -0.4;
    tray.add(tilt, back);
    content.keys.forEach((key, i) => {
      const cap = this.keycap(key.path);
      cap.position.set((i - (count - 1) / 2) * gap, 0.22, 0.02);
      tilt.add(cap);
      this.thing(key.id, cap, cap.children as THREE.Mesh[], true);
    });

    const title = this.piece(4, portrait ? 0 : -8.65, portrait ? -23.5 : 6.7);
    const word = lettering(content.title, portrait ? 1.7 : 1.35, 0.5);
    const letters = mesh(word.geometry, this.solid({ color: '#dcdce0', edge: '#ffffff', rough: 0.45, metal: 0 }));
    if (portrait) letters.position.x = -word.width / 2;
    title.add(letters);
  }

  private build(shape: AboutContent['items'][number]['shape']): THREE.Mesh[] {
    if (shape === 'code') {
      // The site's own `</>` icon, on its 24-unit grid.
      const k = 0.2;
      const at = (x: number, y: number): [number, number] => [(x - 12) * k, (20.4 - y) * k];
      const lines: [number, number][][] = [
        [at(18, 17), at(22.6, 12), at(18, 7)],
        [at(6, 7), at(1.4, 12), at(6, 17)],
        [at(14.4, 3.6), at(9.6, 20.4)]
      ];
      const material = this.solid({ color: '#26262c', metal: 0.5, rough: 0.38 });
      return lines.map((line) => {
        const m = mesh(extrude(stroke(line, 0.52), 0.8, 0.06), material);
        m.position.z = -0.4;
        return m;
      });
    }
    if (shape === 'nuqty') {
      const material = this.solid({ color: '#d8d3c8', edge: '#fffaf0', metal: 0.15, rough: 0.42 });
      return svgShapes(NUQTY, 3.1).shapes.map((s) => {
        const m = mesh(extrude(s, 0.9, 0.07, 10), material);
        m.position.z = -0.45;
        return m;
      });
    }
    const material = this.solid({ color: '#26262c', metal: 0.5, rough: 0.38 });
    const sheet = mesh(block(3.7, 2.5, 0.55, 0.09), material);
    sheet.position.y = 0.05;
    const flap = mesh(
      extrude(new THREE.Shape([new THREE.Vector2(-1.72, 2.42), new THREE.Vector2(0, 0.95), new THREE.Vector2(1.72, 2.42)]), 0.2, 0.05),
      material
    );
    flap.position.set(0, 0.03, 0.2);
    const folds = [-1, 1].map((side) => {
      const fold = mesh(extrude(stroke([[side * 1.72, 0.18], [side * 0.6, 1.5]], 0.09), 0.09, 0.025), material);
      fold.position.z = 0.24;
      return fold;
    });
    return [sheet, flap, ...folds];
  }

  private keycap(path: string) {
    const group = new THREE.Group();
    const metal = this.solid({ color: '#2a2a31', metal: 0.85, rough: 0.3 });
    const geometry = block(1.16, 0.56, 1.16, 0.12);
    const p = geometry.getAttribute('position');
    for (let i = 0; i < p.count; i++) {
      const k = 1 - 0.2 * (p.getY(i) / 0.56);
      p.setX(i, p.getX(i) * k);
      p.setZ(i, p.getZ(i) * k);
    }
    const icon = svgShapes([path], 0.5);
    const sign = mesh(
      extrude(icon.shapes, 0.06, 0.008, 6),
      this.solid({ color: '#f2f2f5', edge: '#ffffff', metal: 0.1, rough: 0.4 })
    );
    sign.rotation.x = -Math.PI / 2;
    sign.position.set(0, 0.54, 0.25);
    group.add(mesh(geometry, metal), sign);
    return group;
  }
}
