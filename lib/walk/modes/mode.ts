import * as THREE from 'three';
import type { Follow } from '../motion';
import type { Route, View } from '../route';
import type { StopSet } from '../stops/set';

export type World = {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  sets: StopSet[];
  route: Route;
  floor: THREE.Mesh;
  /** 0 at the first stop, 1 at the second …: the same number that drives the plain walk. */
  progress: Follow;
  reduced: boolean;
  view: View;
  /** Where the pointer is, -1 to 1 across the picture (y down). */
  pointer: { x: number; y: number };
};

/** Another way of showing the walk between the same stops. It places the camera itself, every frame. */
export abstract class Mode {
  /** Everything the view adds to the scene. */
  group = new THREE.Group();
  /** What the shadows are centred on, on the flat ground. */
  focus = new THREE.Vector3();
  /** Half the width of the ground that gets shadows. */
  reach = 18;
  fov = 50;
  near = 0.5;
  fog: [number, number] = [70, 270];
  /** The camera as it would stand if nothing were bent, for finding what is under the pointer. */
  seer?: THREE.PerspectiveCamera;
  /** How far the ground at the camera is turned, when the light should turn with it. */
  tilt?: THREE.Quaternion;
  protected time = 0;

  constructor(protected w: World) {}

  /** Puts everything back to the beginning. */
  abstract start(): void;
  abstract update(dt: number): void;
  /** Turns how many stops away a set is into how far it has risen (see `risen`). */
  away(stops: number) {
    return Math.max(0, stops);
  }
}
