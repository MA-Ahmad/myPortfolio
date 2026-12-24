import * as THREE from 'three';
import { MARK_FACES } from 'lib/mark';
import { COLORS, block, extrude, label, lettering, mesh, svgShapes } from '../kit';
import { type Layout, StopSet } from './set';

export type IntroContent = { name: string; role: string; avatar: string };

/** The mark standing on the ground, the avatar as a coin beside it, and the name in front. */
export class Intro extends StopSet {
  pitch: number;

  constructor(content: IntroContent, avatar: THREE.Texture, { portrait }: Layout) {
    super();
    this.pitch = portrait ? 0.36 : 0.25;

    // The drawing leans 8° (8.4 down for every 60 across); stood up straight, it is the real letter.
    const mark = svgShapes(MARK_FACES, 5.4, (p) => (p.y -= (p.x - 53.5) * 0.14));
    const letters = this.piece(0, portrait ? 0 : -2.1, 0);
    const material = this.solid({ hatch: 0.34, color: '#17171b' });
    const solids = mark.shapes.map((shape) => mesh(extrude(shape, 1.7, 0.07), material));
    const body = new THREE.Group();
    for (const s of solids) {
      s.position.z = -0.85;
      body.add(s);
    }
    letters.add(body);
    this.thing('intro', body, solids);

    const [first, last] = content.name.split(' ');
    const coin = this.piece(1, portrait ? 0 : 7.2, portrait ? 0 : 0.9);
    if (portrait) {
      // A tall screen has room above the letters: there the coin rests in the valley of the M.
      const r = 2.2;
      coin.add(this.buildCoin(avatar, r, -2.93, 2.39 + (r + 0.07) / 0.693));
    } else {
      coin.add(this.buildCoin(avatar, 1.6, 0, 1.6 + 0.07));
    }

    // The M and the A move apart to let the camera through between them.
    const across = solids.map(({ geometry }) => {
      geometry.computeBoundingBox();
      return (geometry.boundingBox!.min.x + geometry.boundingBox!.max.x) / 2;
    });
    const split = (Math.min(...across) + Math.max(...across)) / 2;
    const beside = coin.parent!;
    this.door(-1, ...solids.filter((_, i) => across[i] < split), ...(portrait ? [beside] : []));
    this.door(1, ...solids.filter((_, i) => across[i] >= split), ...(portrait ? [] : [beside]));

    const size = portrait ? 1.6 : 1.02;
    const lines = portrait ? [last, first] : [content.name];
    const base = this.piece(2, 0, portrait ? 15 : 6.6);
    const words = lines.map((line) => lettering(line, size, 0.42));
    const wide = Math.max(...words.map((w) => w.width));
    const high = portrait ? 1.05 : 0.62;
    const plate = mesh(block(wide + 1, high, 1.15), this.solid());
    base.add(plate);
    const role = label(content.role, { size: portrait ? 0.62 : 0.36, color: COLORS.soft, align: 'left' });
    role.position.set(-wide / 2, high / 2, 0.58);
    base.add(role);
    const ink = this.solid({ color: '#dcdce0', edge: '#ffffff', rough: 0.45, metal: 0 });
    const named = new THREE.Group();
    words.forEach((word, i) => {
      const m = mesh(word.geometry, ink);
      m.position.set(-wide / 2, high + i * size * 1.42, -0.21);
      named.add(m);
    });
    base.add(named);
    this.thing('name', named, [...(named.children as THREE.Mesh[]), plate]);
  }

  private buildCoin(picture: THREE.Texture, r: number, x: number, y: number) {
    const rim = new THREE.Shape().absarc(0, 0, r, 0, Math.PI * 2, false);
    const metal = this.solid({ color: '#222228', metal: 0.8, rough: 0.32 });
    const coin = mesh(extrude(rim, 0.5, 0.07, 72), metal);
    // The picture sits in a shallow well inside a raised ring.
    const ring = new THREE.Shape().absarc(0, 0, r - 0.09, 0, Math.PI * 2, false);
    ring.holes.push(new THREE.Path().absarc(0, 0, r - 0.26, 0, Math.PI * 2, false));
    const lip = mesh(extrude(ring, 0.12, 0.03, 72), metal);
    lip.position.z = 0.49;
    const face = new THREE.Mesh(
      new THREE.CircleGeometry(r - 0.25, 72),
      new THREE.MeshStandardMaterial({ map: picture, roughness: 0.6, metalness: 0 })
    );
    face.position.z = 0.51;
    const body = new THREE.Group();
    body.add(coin, lip, face);
    body.position.set(x, y, 0);
    body.rotation.y = -0.2;
    this.thing('avatar', body, [coin, lip, face]);
    return body;
  }
}
