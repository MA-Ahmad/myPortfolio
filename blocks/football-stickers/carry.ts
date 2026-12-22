import { BOX, type Detached, type Vec } from './peel';

/**
 * The sticker in hand, from the moment it comes free: it turns face up, trails the pointer, and
 * when let go lands on the board or goes back to the sheet. One loop moves it, outside React.
 */

/** A sticker on the board: its centre as a share of the board's size, so it keeps its place when that changes. */
export type Placed = { key: number; club: string; x: number; y: number; tilt: number };

/** The sticker in hand. `from` is the placed one it was, or null for one off the sheet. */
export type Held = { club: string; from: Placed | null };

/** Where a stuck sticker is on screen, and how many px one of its units takes. */
export type Spot = { center: Vec; unit: number };

/** Where a sticker was when it came free. */
export type Release = Detached & Spot;

type Flight = {
  held: Held;
  /** How many px one of its units takes. */
  unit: number;
  /** Its centre on screen, and where that is heading. */
  at: Vec;
  to: Vec;
  /** The way it folded over; it turns face up around the line square to it. */
  n: Vec;
  /** When it started turning; null for one that was face up all along. */
  since: number | null;
  last: number;
  /** From the pointer to its centre. */
  grip: Vec;
  tilt: number;
  /** Extra tilt from being swung about. */
  sway: number;
  /** 1 in the air, 0 stuck down. */
  lift: number;
  /** Set once it is let go. No `place` means it is going back to the sheet. */
  landing: { place: Placed | null; since: number; from: Vec } | null;
  /** Nobody holds it: it flies to `to` by itself. */
  auto: boolean;
};

export type CarryHost = {
  stage: HTMLElement;
  board: HTMLElement;
  /** The element drawn as the sticker in hand; there once `onHold` returns. */
  loose(): HTMLElement | null;
  /** A club's place on the sheet. */
  cell(club: string): HTMLElement | undefined;
  placed(): Placed[];
  still(): boolean;
  onHold(held: Held): void;
  onLand(held: Held, place: Placed | null): void;
};

const FLIP_MS = 190;
const LAND_MS = 150;
/** Going back to the sheet is a longer way. */
const HOME_MS = 320;
/** A new sticker lands at up to this many degrees off straight. */
const TILT = 9;
/** How far above a finger the sticker is held, so it can be seen. */
const FINGER = 44;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (1 - Math.cos(Math.PI * t)) / 2;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const middle = (box: DOMRect): Vec => ({ x: box.left + box.width / 2, y: box.top + box.height / 2 });

/** The nearest spot, in screen px, that keeps a sticker whole on the board. */
export function fitOnBoard(board: DOMRect, at: Vec, unit: number): Vec {
  const half = (BOX / 2 - 2) * unit;
  return {
    x: clamp(at.x, board.left + half, board.right - half),
    y: clamp(at.y, board.top + half, board.bottom - half)
  };
}

export class Carry {
  private flight: Flight | null = null;
  private raf = 0;
  private nextKey = 1;
  private unlisten = () => {};

  constructor(private host: CarryHost) {}

  /** Takes over a sticker that has just come off the sheet. With no `pointer` it flies to a free spot. */
  take(club: string, { n, hi, center, unit }: Release, pointer: PointerEvent | null) {
    this.start(
      {
        held: { club, from: null },
        unit,
        at: { x: center.x + 2 * hi * unit * n.x, y: center.y + 2 * hi * unit * n.y },
        n,
        since: performance.now(),
        grip: { x: 0, y: pointer?.pointerType === 'touch' ? -FINGER : 0 },
        // It is stuck on at whatever angle the hand has it.
        tilt: Math.round((Math.random() * 2 - 1) * TILT * 10) / 10
      },
      pointer
    );
  }

  /** Picks up one that is on the board: it just lifts, held where it was pressed. */
  pick(placed: Placed, { center, unit }: Spot, pointer: PointerEvent) {
    this.start(
      {
        held: { club: placed.club, from: placed },
        unit,
        at: center,
        n: { x: 1, y: 0 },
        since: null,
        grip: { x: center.x - pointer.clientX, y: center.y - pointer.clientY },
        tilt: placed.tilt
      },
      pointer
    );
  }

  private start(
    from: Pick<Flight, 'held' | 'unit' | 'at' | 'n' | 'since' | 'grip' | 'tilt'>,
    pointer: PointerEvent | null
  ) {
    // One still landing is as good as down.
    if (this.flight) {
      if (!this.flight.landing) this.drop(true);
      this.land();
    }
    const flight: Flight = { ...from, to: from.at, last: performance.now(), sway: 0, lift: 1, landing: null, auto: !pointer };
    this.flight = flight;
    this.host.onHold(flight.held);
    if (pointer) this.follow(flight, pointer);
    else flight.to = this.freeSpot(flight.unit);
    this.draw(flight, this.turned(flight, flight.last));
    this.raf = requestAnimationFrame(this.frame);
  }

  /** How far it has turned face up: 0 to 1. */
  private turned({ since }: Flight, time: number) {
    return since === null || this.host.still() ? 1 : clamp((time - since) / FLIP_MS, 0, 1);
  }

  destroy() {
    this.unlisten();
    cancelAnimationFrame(this.raf);
    this.flight = null;
  }

  private follow(flight: Flight, pointer: PointerEvent) {
    const head = (event: PointerEvent) => {
      flight.to = { x: event.clientX + flight.grip.x, y: event.clientY + flight.grip.y };
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId === pointer.pointerId) head(event);
    };
    const up = (event: PointerEvent) => {
      if (event.pointerId !== pointer.pointerId) return;
      if (event.type === 'pointerup') head(event);
      this.drop(event.type === 'pointercancel');
    };
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') this.drop(true);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('keydown', key);
    this.unlisten = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('keydown', key);
    };
    head(pointer);
    // Let go while the last of it was coming off.
    if (pointer.type === 'pointerup' || pointer.type === 'pointercancel') up(pointer);
  }

  /** Lets it go where it is heading, or with `back`, sends it back to where it came from. */
  private drop(back: boolean) {
    const flight = this.flight;
    if (!flight || flight.landing) return;
    this.unlisten();
    const board = this.host.board.getBoundingClientRect();
    const { held, to, unit } = flight;
    const inside = to.x > board.left && to.x < board.right && to.y > board.top && to.y < board.bottom;
    let place: Placed | null = null;
    if (back && held.from) {
      place = held.from;
      flight.to = { x: board.left + place.x * board.width, y: board.top + place.y * board.height };
    } else if (inside && !back) {
      flight.to = fitOnBoard(board, to, unit);
      place = {
        key: held.from?.key ?? this.nextKey++,
        club: held.club,
        x: (flight.to.x - board.left) / board.width,
        y: (flight.to.y - board.top) / board.height,
        tilt: flight.tilt
      };
    } else {
      const cell = this.host.cell(held.club);
      if (cell) flight.to = middle(cell.getBoundingClientRect());
      flight.tilt = 0;
    }
    flight.landing = { place, since: performance.now(), from: flight.at };
  }

  private land() {
    const flight = this.flight;
    if (!flight) return;
    this.unlisten();
    cancelAnimationFrame(this.raf);
    this.flight = null;
    this.host.onLand(flight.held, flight.landing?.place ?? null);
  }

  private frame = (time: number) => {
    const flight = this.flight;
    if (!flight) return;
    const dt = clamp((time - flight.last) / 1000, 0.001, 0.032);
    flight.last = time;
    const flip = this.turned(flight, time);
    const { at, to, landing } = flight;

    if (landing) {
      const home = !landing.place;
      const t = clamp((time - landing.since) / (home ? HOME_MS : LAND_MS), 0, 1);
      const k = home ? easeInOut(t) : easeOut(t);
      flight.at = { x: landing.from.x + (to.x - landing.from.x) * k, y: landing.from.y + (to.y - landing.from.y) * k };
      flight.lift = home ? 1 - Math.pow(t, 4) : 1 - k;
      flight.sway *= 1 - k;
      if (t >= 1 && flip >= 1) {
        this.land();
        return;
      }
    } else {
      const share = 1 - Math.exp(-dt * (flight.auto ? 11 : 26));
      flight.at = { x: at.x + (to.x - at.x) * share, y: at.y + (to.y - at.y) * share };
      const speed = (flight.at.x - at.x) / dt;
      const swing = this.host.still() ? 0 : clamp(speed * 0.009, -12, 12);
      flight.sway += (swing - flight.sway) * (1 - Math.exp(-dt * 12));
      if (flight.auto && Math.hypot(to.x - flight.at.x, to.y - flight.at.y) < 3) this.drop(false);
    }
    this.draw(flight, flip);
    this.raf = requestAnimationFrame(this.frame);
  };

  /** Puts the sticker where it is: `flip` runs from face down (0), as it came off, to face up (1). */
  private draw(flight: Flight, flip: number) {
    const el = this.host.loose();
    if (!el) return;
    const { at, n, unit, tilt, sway, lift } = flight;
    const origin = this.host.stage.getBoundingClientRect();
    const size = unit * BOX;
    const turned = easeOut(flip);
    const k = -Math.cos(Math.PI * turned);
    // Squeezed along `n`: −1 is the mirroring the fold ended on, 1 is flat and face up.
    const a = 1 + (k - 1) * n.x * n.x;
    const b = (k - 1) * n.x * n.y;
    const d = 1 + (k - 1) * n.y * n.y;
    el.style.width = el.style.height = `${size}px`;
    el.style.transform =
      `translate(${at.x - origin.left - size / 2}px, ${at.y - origin.top - size / 2}px) ` +
      `matrix(${a}, ${b}, ${b}, ${d}, 0, 0) rotate(${tilt * turned + sway}deg) scale(${1 + 0.07 * lift * flip})`;
    el.style.setProperty('--lift', String(lift));
    el.dataset.side = k < 0 ? 'back' : 'face';
  }

  /** The emptiest of a few spots on the board. */
  private freeSpot(unit: number): Vec {
    const board = this.host.board.getBoundingClientRect();
    const placed = this.host.placed();
    let best = middle(board);
    let room = -1;
    for (let i = 0; i < 40; i++) {
      const any = { x: board.left + Math.random() * board.width, y: board.top + Math.random() * board.height };
      const spot = fitOnBoard(board, any, unit);
      const nearest = Math.min(
        board.width,
        ...placed.map(({ x, y }) =>
          Math.hypot(board.left + x * board.width - spot.x, board.top + y * board.height - spot.y)
        )
      );
      if (nearest > room) {
        room = nearest;
        best = spot;
      }
    }
    return best;
  }
}
