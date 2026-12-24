import * as THREE from 'three';
import type { Activity } from 'lib/github-contributions';
import type { City } from '../city';
import type { Follow } from '../motion';
import type { Route, View } from '../route';
import type { StopSet } from '../stops/set';
import type { Controls } from './controls';
import type { Ground } from './ground';
import type { Sound } from './sound';

/** The score line: what to do, how it is going, and what happened at the end. */
export type Hud = { goal: string; score?: string; done?: string };

export type World = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  sets: StopSet[];
  route: Route;
  city: City;
  floor: THREE.Mesh;
  sky: THREE.Mesh;
  key: THREE.DirectionalLight;
  rim: THREE.DirectionalLight;
  view: View;
  days: Activity[];
  avatar: THREE.Texture;
  /** 0 at the first stop; only the views that keep the walk's own scrolling use it. */
  progress: Follow;
  controls: Controls;
  ground: Ground;
  sound: Sound;
  reduced: boolean;
  say: (hud: Hud) => void;
  select: (id: string) => void;
};

/** One way of going through the walk. It places the camera itself, every frame. */
export abstract class Mode {
  /** Everything the view adds to the scene. */
  group = new THREE.Group();
  /** What the lights and the shadows are centred on. */
  focus = new THREE.Vector3();
  /** Half the width of the ground that gets shadows. */
  reach = 22;
  fov = 50;
  near = 0.3;
  fog: [number, number] = [30, 130];
  /** Keeps the walk's scrolling between stops instead of steering. */
  scrolls = false;
  /** On touch, a drag points instead of moving on to the next stop. */
  points = false;
  protected time = 0;
  protected over = false;
  private said = '';

  constructor(protected w: World) {}

  /** Puts everything back to the beginning. */
  abstract start(): void;
  abstract update(dt: number): void;
  tap(x: number, y: number) {
    void x;
    void y;
  }
  press() {}

  /** Only tells the page when the words have changed. */
  protected say(hud: Hud) {
    const now = JSON.stringify(hud);
    if (now === this.said) return;
    this.said = now;
    this.w.say(hud);
  }
  /** Undo anything done to the walk's own objects. */
  leave() {}

  private ray = new THREE.Raycaster();
  /** The object of a stop under a point of the picture. */
  protected pick(x: number, y: number) {
    this.ray.setFromCamera(new THREE.Vector2(x, -y), this.w.camera);
    const owners = this.w.sets.flatMap((s) => s.things.flatMap((t) => t.meshes.map((m) => [m, t.id] as const)));
    const hit = this.ray.intersectObjects(owners.map(([m]) => m), false)[0];
    return hit ? owners.find(([m]) => m === hit.object)![1] : null;
  }
  /** Where a point of the picture meets the ground. */
  protected floorAt(x: number, y: number) {
    this.ray.setFromCamera(new THREE.Vector2(x, -y), this.w.camera);
    return this.ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
  }
}
