import { folded, holdOf, ran, type Hold } from './holds';
import { keep } from './kept';
import { borrowed } from './borrow';
import { kept } from './live';
import { look, zoomOf } from './look';
import { canLift, heldBy, isLifted } from './panes';
import { type Row, carouselOf, restOf, straighten } from './carousels';
import { MOVERS, type Mover, pagesOf, slideOf, sliding } from './movers';
import { written } from './written';
import { acting, leaving } from './acts';
import { sizeOf } from './films';
import { touched } from './hovers';
import { early, isPatch, prune, scaleOf } from './patches';
import { type Kind, Pieces } from './pieces';
import { type Pictures, clean } from './paint';
import type { Scroller } from './scroller';
import type { Settings } from './settings';

/**
 * Reads the live page into a display list: what to paint and where, in page coordinates, plus which
 * parts stand up off the sheet, what can be clicked and where the sections are. Nothing is cloned.
 *
 * This is the one step that knows about HTML. Anything else that yields a `Scan` can take its place.
 */

export type Box = { x: number; y: number; w: number; h: number };
/** The linear part of a CSS transform. A turned piece is its own size, drawn turned about its middle. */
export type Turn = readonly [number, number, number, number];
export type Radii = readonly [number, number, number, number];
export type Clip = Box & { r: Radii; turn: Turn | null; path?: string };
export type Fit = { size: string; position: string; repeat: string };
/** What a CSS mask lets through: a picture or a gradient, or all but a hole in the middle. */
export type Mask = Box & { /** Others that show what this one hides. */ more?: Mask[]; r: Radii; turn: Turn | null; src?: string; paint?: Paint; fit: Fit; hole?: { t: number; r: number; b: number; l: number } };
type Common = Box & { clips: readonly Clip[]; masks?: readonly Mask[]; alpha: number; turn: Turn | null; filter: string; blend: string; /** Of a part that is blended into the page as one: all of it is painted by itself first. */ group?: { blend: string }; /** Stands for a part that slides, which is drawn apart. */ mover?: Mover; /** Always a little different, such as a glow that drifts: no reason to read the page again. */ idle?: boolean; /** The element it was read from. */ element?: Element };
type Side = { width: number; color: string; style: string };
/** A CSS gradient, or a plain colour. */
export type Paint = string;

export type Op =
  | (Common & { kind: 'fill'; paint: Paint; r: Radii; fit?: Fit; /** A frame of another site, laid here as it is. */ pane?: HTMLIFrameElement })
  | (Common & { kind: 'shadow'; color: string; r: Radii; dx: number; dy: number; blur: number; spread: number; inset: boolean })
  | (Common & { kind: 'ring'; color: string; r: Radii; width: number })
  | (Common & { kind: 'sides'; sides: [Side, Side, Side, Side]; /** Its corners, and how wide each side is whether it is seen or not. */ round?: { r: Radii; by: [number, number, number, number] } })
  | (Common & { kind: 'image'; src: string; fit: Fit; r: Radii; live?: HTMLCanvasElement | HTMLVideoElement; /** A canvas's own size as it was read, and that of what holds it. */ size?: number[] })
  | (Common & {
      kind: 'text';
      text: string;
      font: string;
      paint: Paint;
      /** The box a gradient runs over, when the text is filled with one. */
      over: Box | null;
      /** An outline round the letters. */
      stroke?: { color: string; width: number };
      spacing: string;
      baseline: number;
      /** How far in each letter stands, where the page sets them otherwise than a canvas does, such as figures all of one width. */
      places?: number[];
      /** Lines under or through it, on to the next word where there is one. */
      lines: { y: number; h: number; w?: number; color: string }[];
      rtl: boolean;
    });

export type Solid = Box & {
  r: number;
  lift: number;
  /** Height of its top above the sheet, and of the surface it stands on. */
  top: number;
  base: number;
  /** The middle of the outermost piece it stands on, and its delay, so a stack rises as one. */
  cy: number;
  delay: number;
  kind: Kind;
  link: number;
  on: Solid | null;
  element: Element;
  /** The slide it stands on (`carousels.ts`). */
  ride?: Mover;
};

/** Words and see-through pictures: they stand up as their own outline rather than as a box. */
export type Cut = { /** Only its print stands up, over a soft shadow. */ low: boolean; /** Laid over the edge of a piece, so nothing of it is printed on the sheet itself. */ over?: boolean; op: Op; /** The room it takes, where that isn't its own box because it is turned. */ box?: Box; lift: number; on: Solid | null; cy: number; delay: number; link: number; ride?: Mover };
export type Link = Box & { element: HTMLElement; field: boolean; mover?: Mover };
/** Where a line ends, and whether what it runs over there is light. */
export type Target = { x: number; y: number; h: number; pale: boolean };
export type Section = Box & { name: string; /** Where its lines from the list end: one for each of its items. */ targets: Target[] };
export type Note = { text: string; x: number; y: number; h: number; side: -1 | 1; link: number };
export type Rgb = [number, number, number];

export type Scan = {
  /** The sheet's left edge on screen, and its size. */
  left: number;
  width: number;
  height: number;
  gutter: number;
  background: string;
  ground: Rgb;
  ops: Op[];
  solids: Solid[];
  cuts: Cut[];
  links: Link[];
  sections: Section[];
  notes: Note[];
  /** The pages joined on it: where each begins and ends, and how far it moved down from its own top. */
  parts: { from: number; to: number; background: string; doc: Document; shift: number }[];
  /** Finds an element's place on the sheet. */
  find: (selector: string) => Box | null;
  /** Things worth telling whoever sets the site up. */
  remarks: string[];
  /** Whether a part of it lies where the window is, and so can't be read while the page is taken elsewhere. */
  scene: boolean;
  /** The scenes that hold still in the window for a while, in the order they come. */
  holds: Hold[];
  /** On a page so long that only a stretch of it was read, that stretch. */
  known: { from: number; to: number } | null;
};

/** How many screens long a page is that is read a stretch at a time. */
const LONG = 60;

const FLAT: Radii = [0, 0, 0, 0];
/** What a page lays over itself to be answered or put away. */
/** Set in the opposite of what lies under it, as a bar at the top often is that has to be read over light and dark alike. */
export const inverse = (one: { blend: string; group?: { blend: string } | null }) => /^(difference|exclusion)$/.test(one.blend || one.group?.blend || '');
const OVER = 'dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]';
const NONE = 'script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]';
const FIELD = 'input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]';
const PRESS = 'a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label';

/** Whether a colour has no strength at all. The last of three plain numbers is its blue, not its strength. */
/** Whether a gradient has run out by one of its ends. */
const fades = (paint: string) => {
  const colors = /gradient\(/.test(paint) ? (paint.match(/(?:rgba?|hsla?|oklab|oklch|lab|lch|color)\([^()]*\)|\btransparent\b/g) ?? []) : [];
  return colors.length > 1 && (isClear(colors[0]) || isClear(colors[colors.length - 1]));
};
export const isClear = (color: string) => !color || color === 'transparent' || /(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(color);

/** Splits a CSS list on its top-level commas. */
export function splitList(value: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let from = 0;
  let quote = '';
  for (let i = 0; i < value.length; i++) {
    const c = value[i];
    if (c === '\\') i++;
    else if (quote) quote = c === quote ? '' : quote;
    else if (c === '"' || c === "'") quote = c;
    else if (c === '(') depth++;
    else if (c === ')') depth--;
    else if (c === ',' && !depth) {
      out.push(value.slice(from, i).trim());
      from = i + 1;
    }
  }
  out.push(value.slice(from).trim());
  return out;
}

const COLOR = /(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i;
const urlOf = (value: string) => {
  const inside = /^url\((["']?)(.*)\1\)$/s.exec(value)?.[2];
  // A drawing written into the style has its quotes escaped there.
  return inside?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi, (_, code, as) => (code ? String.fromCodePoint(parseInt(code, 16)) : as)) ?? null;
};

/** Reads the page in its dark colours, without a frame of it showing. */
function inDark<T>(dark: Settings['dark'], read: () => T): T {
  const on = dark && (dark.on ? realm.doc.querySelector<HTMLElement>(dark.on) : realm.doc.documentElement);
  if (!dark || !on) return read();
  const was = { cls: on.getAttribute('class'), attr: dark.attribute && on.getAttribute(dark.attribute[0]) };
  const still = new CSSStyleSheet();
  still.replaceSync('*,*::before,*::after{transition:none!important}');
  realm.doc.adoptedStyleSheets = [...realm.doc.adoptedStyleSheets, still];
  if (dark.remove) on.classList.remove(...dark.remove.split(/\s+/));
  if (dark.add) on.classList.add(...dark.add.split(/\s+/));
  if (dark.attribute) on.setAttribute(...dark.attribute);
  try {
    return read();
  } finally {
    if (was.cls === null) on.removeAttribute('class');
    else on.setAttribute('class', was.cls);
    if (dark.attribute) {
      if (was.attr == null) on.removeAttribute(dark.attribute[0]);
      else on.setAttribute(dark.attribute[0], was.attr);
    }
    void look(on).color;
    realm.doc.adoptedStyleSheets = realm.doc.adoptedStyleSheets.filter((sheet) => sheet !== still);
  }
}

/** One page of the site: the one the visitor is on, or another joined on below it. */
export type Source = {
  doc: Document;
  scroller: Scroller;
  settings: Settings;
  /** Joined pages lose their menus, and every page but the last its footer. */
  first: boolean;
  last: boolean;
  /** What its first section is called in the list, when it has sections of no other name. */
  name?: string;
};

/** The strip of the screen that goes on the sheet: as wide as the widest page's content, with a margin. */
/** How wide the sheet was for the page before this one: another page of the same site doesn't make it jump. */
export const held: { at: { left: number; width: number; view: number; loose?: boolean } | null } = { at: null };

function span(readers: Reader[], view: number, asked?: number) {
  const from = Math.min(...readers.map((reader) => reader.reach.from));
  const to = Math.max(...readers.map((reader) => reader.reach.to));
  const parts = readers.some((reader) => reader.anchor());
  const near = Math.abs(from + to - view) / 2;
  // A column in the middle of the screen stays in the middle of the sheet, however short its lines.
  const middle = !parts && near < view * 0.12 ? view / 2 : (from + to) / 2;
  if (asked) return { left: Math.round(middle - Math.min(view, asked) / 2), width: Math.min(view, asked) };
  if (view < 768) return { left: parts ? Math.round(middle - view / 2) : 0, width: view };
  const width = Math.min(view, Math.max(360, Math.ceil(Math.max(middle - from, to - middle) + 40) * 2));
  const left = Math.round(parts ? middle - width / 2 : Math.min(view - width, Math.max(0, middle - width / 2)));
  if (parts || held.at?.view !== view) return { left, width };
  // Once the new page has arrived, one that is clearly narrower gets a sheet of its own size.
  // A page with next to nothing on it is still waiting for what it has to say.
  if (held.at.loose && width < held.at.width * 0.94 && readers.some((reader) => !reader.slight())) return { left, width };
  // A column in the middle stays there, though the page before had more on one side.
  if (!parts && near < view * 0.12) {
    const half = Math.max(width / 2, view / 2 - held.at.left, held.at.left + held.at.width - view / 2);
    return { left: Math.round(view / 2 - half), width: Math.round(half * 2) };
  }
  const first = Math.min(left, held.at.left);
  return { left: first, width: Math.max(left + width, held.at.left + held.at.width) - first };
}

/** How wide the sheet lies now, and since when. */
export const steady: { at: { left: number; width: number; view: number; path: string; tall: number; since: number } | null; /** Since when the mouse is on what it is on now; 0 where it is on nothing, or has pressed since. */ touched: number; refused: string } = { at: null, touched: 0, refused: '' };

/**
 * Once the sheet has lain still for a while it stays as wide as it is: a label that drifts past its edge, or one that
 * is gone, is no reason for the whole page to change size. Only a page that has clearly got wider or longer is.
 */
function keepSteady(found: { left: number; width: number }, readers: Reader[], { scroller, settings }: Source) {
  const now = performance.now();
  const { at } = steady;
  const tall = scroller.most + scroller.view;
  const path = location.pathname + location.search;
  if (settings.width || readers.some((reader) => reader.anchor())) return found;
  const same = at && at.view === scroller.width && at.path === path && Math.abs(at.tall - tall) < tall * 0.03;
  if (same && at.left === found.left && at.width === found.width) return found;
  // What only comes up beside the page while the mouse is on something is gone with it.
  const size = `${found.left} ${found.width}`;
  if (same && found.width > at.width && steady.touched && (now - steady.touched < 2500 || steady.refused === size)) {
    steady.refused = size;
    return { left: at.left, width: at.width };
  }
  steady.refused = '';
  if (same && now - at.since > 3000 && (!held.at || held.at.loose) && readers.every((reader) => reader.beyond(at.left, at.left + at.width) < 0.06)) return { left: at.left, width: at.width };
  steady.at = { ...found, view: scroller.width, path, tall, since: now };
  return found;
}

/** Reads each page and sets them one below the other on a single sheet. */
export function readPages(sources: Source[], pictures: Pictures): Scan | null {
  const readers: Reader[] = [];
  const loose = new Map<Reader, Element[]>();
  prune();
  for (const source of sources) {
    enter(source.doc);
    const { dark } = source.settings;
    const moving = sliding(source.doc);
    const reader = inDark(dark, () => {
      const across = source.first ? sideways(source.scroller) : null;
      const stuck = sticking(source.scroller).filter((element) => element !== across?.hung);
      const letGo = loosen(stuck, across, source.scroller);
      try {
        const made = new Reader(source, pictures, moving);
        loose.set(made, stuck);
        made.lane = across;
        if (source.first && !across) made.holds = holding(source.scroller);
        return made.collect() ? made : null;
      } finally {
        letGo();
      }
    });
    if (reader) readers.push(reader);
    else if (source.first) return null;
  }
  const view = sources[0].scroller.width;
  const { left, width } = keepSteady(span(readers, view, sources[0].settings.width), readers, sources[0]);
  if (steady.refused) for (const reader of readers) reader.tuck(left, left + width);
  let y = 0;
  const parts = readers.map((reader) => {
    enter(reader.source.doc);
    // The sections and what they list are looked up where they belong too.
    const letGo = loosen(loose.get(reader)!, reader.lane, reader.source.scroller);
    try {
      const part = reader.finish(width, left, y);
      y = part.to;
      return part;
    } finally {
      letGo();
    }
  });
  const all = <K extends keyof Page>(key: K) => parts.flatMap((part) => part[key] as unknown[]) as Page[K];
  const links: Link[] = [];
  for (const part of parts) {
    // Each page counted its links from nought.
    const by = links.length;
    links.push(...part.links);
    const riding = part.ops.flatMap(({ mover }) => (mover?.ride ? [...mover.ride.solids, ...mover.ride.cuts] : []));
    for (const item of [...part.solids, ...part.cuts, ...part.notes, ...riding]) if (item.link >= 0) item.link += by;
  }
  const drawn = { ops: all('ops'), solids: all('solids'), cuts: all('cuts') };
  keep(drawn);
  let sections = all('sections');
  while (sections.length > 16) sections = sections.filter((_, i) => i % 3 !== 2);
  return {
    left: left + readers[0].anchor(),
    width,
    height: y,
    gutter: view >= 768 ? 24 : 8,
    parts: parts.map(({ from, to, background, doc, shift }) => ({ from, to, background, doc, shift })),
    background: parts[0].background,
    ground: parts[0].ground,
    ...drawn,
    links,
    sections,
    notes: all('notes'),
    find: (selector) => {
      for (const part of parts) {
        const found = part.find(selector);
        if (found) return found;
      }
      return null;
    },
    remarks: all('remarks'),
    scene: parts.some((part) => part.scene),
    known: parts[0].known,
    holds: parts[0].holds
  };
}

type Page = Omit<Scan, 'left' | 'width' | 'height' | 'gutter' | 'parts'> & { from: number; to: number; doc: Document; shift: number };

/** What a page holds to the window, or may. One with many thousands of parts isn't gone through again each time. */
const hung = new WeakMap<Element, { of: number; at: number; took: number; found: HTMLElement[] }>();
function hanging({ root }: Scroller): HTMLElement[] {
  const all = root.getElementsByTagName('*');
  const had = hung.get(root);
  if (had && had.of === all.length && performance.now() - had.at < (had.of > 6000 ? Math.max(8000, had.took * 12) : 40)) return had.found;
  const { defaultView } = root.ownerDocument;
  const from = performance.now();
  const found = [...all].filter((element) => /sticky|fixed/.test(defaultView!.getComputedStyle(element).position)) as HTMLElement[];
  hung.set(root, { of: all.length, at: performance.now(), took: performance.now() - from, found });
  return found;
}

/** The pieces that stick to the window now. */
let scenes: Element[] = [];
function sticking(scroller: Scroller) {
  scenes = [];
  const atTop = scroller.top < 1;
  return hanging(scroller).filter((element) => {
    const style = look(element);
    // At the very top only what sticks to the bottom of the window is out of its place.
    return style.position === 'sticky' && !(atTop && style.bottom === 'auto') && !(pinned(element, scroller) && scenes.push(element));
  });
}

/**
 * A scene that holds still while a long empty stretch goes by, and plays as it does. Put back at the
 * start of its stretch it would leave the rest of it bare, so it stays where the window has it.
 */
function pinned(element: Element, scroller: Scroller) {
  const box = element.getBoundingClientRect();
  if (box.height < scroller.view * 0.7 || box.width < scroller.width * 0.6) return false;
  const stretch = element.parentElement!.getBoundingClientRect().height;
  if (stretch < box.height + scroller.view * 1.2) return false;
  if (holdOf(element as HTMLElement, scroller.top, scroller.view)) return true;
  const beside = [...element.parentElement!.children].filter((one) => one !== element && !/absolute|fixed/.test(look(one).position));
  return beside.reduce((sum, one) => sum + one.getBoundingClientRect().height, box.height) < stretch * 0.6;
}

/** Those of them whose stretch the sheet leaves out. */
function holding(scroller: Scroller): Hold[] {
  if (scroller.height > scroller.view * LONG) return [];
  // At the top of the page nothing has been asked yet.
  const all = hanging(scroller).filter((element) => look(element).position === 'sticky' && (scenes.includes(element) || pinned(element, scroller)));
  const found = all.flatMap((element) => holdOf(element, scroller.top, scroller.view) ?? []).sort((a, b) => a.start - b.start);
  // One within another moves with that.
  return found.filter((one, i) => !found.slice(0, i).some((other) => one.start < other.start + other.by || other.element.contains(one.element)));
}

const loosened = new Set<Element>();
/** What was last seen in full while the window had it. */
const seen = new WeakMap<Element, number>();
let sights = 0;
/** What was too faint to be read. */
const faint = new Set<Element>();
/** Since when something has been in the window without coming in. */
const still = new WeakMap<Element, number>();

/** A page that goes sideways: its panels, and what they hang in. */
type Lane = { hung: HTMLElement; panels: HTMLElement[]; to: number };
let lane: Lane | null = null;
const lanes = new WeakMap<Element, Lane>();
/** How far apart the panels are set on the sheet. */
const APART = 72;

/**
 * Some pages scroll down only to move a row of panels sideways, held in a layer that stays in the window. On the
 * sheet the panels lie one below the other. Told by three or more of one size in a row that goes on past the window.
 */
function sideways(scroller: Scroller): Lane | null {
  const { width, view } = scroller;
  if (scroller.inner) return null;
  // Or the window itself scrolls across, and hardly down.
  const { documentElement: html, body } = scroller.root.ownerDocument;
  const wide = scroller.most < view * 0.3 && html.scrollWidth > width * 1.8 && ![html, body].some((one) => /hidden|clip/.test(look(one).overflowX));
  if (!wide && scroller.most < view * 1.2) return null;
  // Once known it stays one, wherever its row has been moved to.
  const had = lanes.get(scroller.root);
  if (had && had.hung.isConnected && had.panels.every((one) => one.isConnected)) return had;
  for (const hung of wide ? [body] : hanging(scroller)) {
    const { position } = look(hung);
    if (!wide && position !== 'fixed' && position !== 'sticky') continue;
    const boxes = [...hung.querySelectorAll<HTMLElement>('div,section,article,li,a,main,figure')].flatMap((one) => {
      const box = one.getBoundingClientRect();
      return box.width < width * 0.3 || box.height < view * (wide ? 0.15 : 0.4) || box.width > width * 1.02 || box.height > view * 1.02 || isSvg(one) ? [] : [{ one, box, left: Math.round(box.left) }];
    });
    // The size most of them have: what holds them may be of another.
    const like = (a: DOMRect, b: DOMRect) => Math.abs(a.width - b.width) <= b.width * 0.1 && Math.abs(a.height - b.height) <= b.height * 0.1 && Math.abs(a.top - b.top) <= 4;
    const places = (size: DOMRect) => new Set(boxes.filter(({ box }) => like(box, size)).map(({ left }) => left)).size;
    let [size, most] = [null as DOMRect | null, 0];
    for (const { box } of boxes.slice(0, 40)) if (places(box) > most) [size, most] = [box, places(box)];
    if (!size || most < 3) continue;
    const all = boxes.filter(({ box }) => like(box, size!));
    // The outermost at each place that holds none of its neighbours.
    const row = new Map<number, HTMLElement>();
    for (const { one, left } of all) if (!row.has(left) && !all.some((other) => other.left !== left && one.contains(other.one))) row.set(left, one);
    const panels = [...row].sort(([a], [b]) => a - b).map(([, one]) => one);
    if (panels.length < 3) continue;
    const steps = panels.slice(1).map((one, i) => one.getBoundingClientRect().left - panels[i].getBoundingClientRect().left);
    if (steps.some((step) => step < size!.width * 0.9 || step > size!.width * 1.6) || Math.max(...steps) * panels.length < width * 1.8) continue;
    // Told by what is outside it too: a page with much else is an ordinary one with such a part in it.
    const said = (scroller.root.textContent ?? '').length - (hung.textContent ?? '').length;
    if (position === 'fixed' && said > (hung.textContent ?? '').length + 400) continue;
    if (position === 'sticky' && (hung.parentElement?.getBoundingClientRect().height ?? 0) < scroller.height * 0.7) continue;
    const found = { hung, panels, to: 0 };
    lanes.set(scroller.root, found);
    return found;
  }
  return null;
}

/** Sets the panels one below the other for as long as it takes to read them. */
function stack(row: Lane, scroller: Scroller) {
  const back: (() => void)[] = [];
  // Many draw the whole row smaller while it moves.
  const small = row.panels[0].getBoundingClientRect().width / (row.panels[0].offsetWidth * zoomOf(row.panels[0]) || 1);
  // Unless that is how they fit the window at all, as on a phone.
  const fits = row.panels[0].offsetWidth * zoomOf(row.panels[0]) <= scroller.width * 1.02;
  const by = fits ? 1 : small || 1;
  if (fits && Math.abs(small - 1) > 0.002 && small > 0.05) {
    const was = row.hung.getAttribute('style');
    row.hung.style.setProperty('scale', String(1 / small), 'important');
    back.push(() => (was === null ? row.hung.removeAttribute('style') : row.hung.setAttribute('style', was)));
  }
  const first = row.panels[0].getBoundingClientRect();
  let y = Math.max(APART, Math.min(first.top, 160));
  row.panels.forEach((panel) => {
    const was = panel.getAttribute('style');
    // It says where it is before anything is added to that.
    panel.style.setProperty('translate', 'none', 'important');
    const box = panel.getBoundingClientRect();
    // A name hung above a panel needs its own room.
    const above = Math.max(0, ...[...panel.children].map((one) => one.getBoundingClientRect()).filter((one) => one.width).map((one) => box.top - one.top));
    y += above;
    panel.style.setProperty('translate', `${((scroller.width - box.width) / 2 - box.left) / by}px ${(y - scroller.top - box.top) / by}px`, 'important');
    y += box.height + APART;
    back.push(() => (was === null ? panel.removeAttribute('style') : panel.setAttribute('style', was)));
  });
  row.to = y;
  return () => back.forEach((put) => put());
}

/** Puts them back where they belong in the page, for as long as it takes to read it. */
function unstick(stuck: Element[]) {
  const back: (() => void)[] = [];
  for (const element of stuck as HTMLElement[]) {
    loosened.add(element);
    const was = element.getAttribute('style');
    element.style.setProperty('position', 'relative', 'important');
    element.style.setProperty('inset', 'auto', 'important');
    back.push(() => (was === null ? element.removeAttribute('style') : element.setAttribute('style', was)));
  }
  return () => {
    loosened.clear();
    back.forEach((put) => put());
  };
}

const styles = new WeakMap<Element, Map<Element, string | null>>();
/**
 * An opening that stands still is often taken apart by the page as it scrolls: its title fades, sinks or shrinks.
 * On the sheet nobody scrolls it away, so it is read as it stood at the top.
 */
function settled(scroller: Scroller) {
  const layer = openings.get(scroller.root.ownerDocument);
  if (!layer?.isConnected) return null;
  const parts = [layer, ...layer.querySelectorAll('*')].slice(0, 600);
  // Many only note on the page itself how far it has come, and the opening goes by that.
  for (let at = layer.parentElement; at; at = at.parentElement) parts.push(at);
  if (scroller.top < 8) return void styles.set(layer, new Map(parts.map((part) => [part, part.getAttribute('style')])));
  const had = styles.get(layer);
  if (!had) return null;
  const set = (part: Element, to: string | null) => (to === null ? part.removeAttribute('style') : part.setAttribute('style', to));
  const now = parts.flatMap((part) => {
    const style = part.getAttribute('style');
    return had.has(part) && had.get(part) !== style ? [[part, style] as const] : [];
  });
  for (const [part] of now) set(part, had.get(part)!);
  return () => now.forEach(([part, style]) => set(part, style));
}

/** Notes what is seen in full in the window now: once out of it, pages that move with the scrolling let much of it fade. */
export function sight(scroller: Scroller) {
  for (const element of faint) if (!element.isConnected) faint.delete(element);
  // Those that go by the scrolling in the style sheet, too.
  const led = scroller.root.ownerDocument.getAnimations().flatMap(({ timeline, effect }) => (timeline && !(timeline instanceof DocumentTimeline) && (effect as KeyframeEffect)?.target) || []);
  for (const element of new Set([...faint, ...led, ...scroller.root.querySelectorAll('[style*="opacity"]')])) {
    const { top, bottom, height } = element.getBoundingClientRect();
    // What stays away though it is in the window waits for something else. What sets off, however late, was only waiting to be reached.
    const { opacity, position } = getComputedStyle(element);
    if (still.has(element)) {
      if (parseFloat(opacity) > 0.001) still.set(element, Infinity);
    } else if (position === 'absolute' && parseFloat(opacity) < 0.001 && height > 1 && top >= 0 && bottom <= scroller.view) still.set(element, performance.now());
    if (height > 4 && bottom > 0 && top < scroller.view && parseFloat(getComputedStyle(element).opacity) >= 0.95) seen.set(element, ++sights);
  }
  for (const element of new Set([...led, ...scroller.root.querySelectorAll('[style*="translate"],[style*="matrix"]')])) {
    const box = element.getBoundingClientRect();
    if (box.height < 40 || box.width < 40 || box.bottom < -scroller.view || box.top > scroller.view * 2) continue;
    const shown = uncovered(element, box);
    if (shown !== null && shown >= (stood.get(element)?.shown ?? 0.6)) stood.set(element, { shown, x: box.left, y: box.top + scroller.top - parked(element, scroller) });
  }
}

/** How far the scene it is part of has come along with the window. */
const parked = (element: Element, scroller: Scroller) => {
  for (const scene of scenes) {
    const hold = scene.contains(element) && holdOf(scene as HTMLElement, scroller.top, scroller.view);
    if (hold) return ran(hold, scroller.top);
  }
  return 0;
};

/** Where parts stood that a page moves out of the box that cuts them off, when most of them could be seen. */
const stood = new WeakMap<Element, { shown: number; x: number; y: number }>();
/** How much of an element is left by the first box round it that cuts off what sticks out. Null if none does. */
function uncovered(element: Element, box: DOMRect) {
  for (let at = element.parentElement, i = 0; at && i < 5 && at !== at.ownerDocument.body; at = at.parentElement, i++) {
    if (!/hidden|clip/.test(look(at).overflowY)) continue;
    const edge = at.getBoundingClientRect();
    if (edge.height < 40) return null;
    return Math.max(0, Math.min(box.bottom, edge.bottom) - Math.max(box.top, edge.top)) / Math.min(box.height, edge.height);
  }
  return null;
}

/** Both of these, for as long as it takes to read. */
function loosen(stuck: Element[], across: Lane | null, scroller: Scroller) {
  const letGo = unstick(stuck);
  const leave = across && stack(across, scroller);
  const back = settled(scroller);
  const down = brought(scroller);
  const small = tiny(scroller);
  lane = across;
  return () => {
    lane = null;
    small();
    down?.();
    back?.();
    leave?.();
    letGo();
  };
}

/** What has been read without the mouse on it, and what has stood up. */
const plain = new WeakSet<Element>();
const risen = new WeakSet<Element>();
/** Frames that cut off the pictures in them that stand up, and those pictures. */
const frames = new WeakMap<Element, { of: Element; lift: number }>();
export const framed = new WeakMap<Element, Element>();

/** How far beside or below its place something waits. */
const slid = (part: HTMLElement) => {
  const [, x, y] = /translate\((-?[\d.]+)px(?:, *(-?[\d.]+)px)?/.exec(had.get(part) ?? '') ?? [];
  return Math.hypot(parseFloat(x ?? '0'), parseFloat(y ?? '0'));
};
/** How a part was moved when it was first found waiting. */
const had = new WeakMap<Element, string>();

/** Something small that gives way, as the page is scrolled, to larger words that come in in its place: on the sheet, where those lie from the start, there is no room for both. */
const beaten = (element: Element) => {
  if (!early.size || !/scale\(/.test((element as HTMLElement).style?.transform ?? '') || early.has(element as HTMLElement)) return false;
  const own = element.getBoundingClientRect();
  return [...early].some((part) => {
    if (slid(part) < 40 || !part.textContent!.trim() || part.contains(element) || element.contains(part)) return false;
    const box = part.getBoundingClientRect();
    return own.height < box.height * 0.6 && own.left < box.right && own.right > box.left - box.height && own.top < box.bottom && own.bottom > box.top;
  });
};

/** What waits drawn very small and out of sight, mostly below the window, to grow as it is scrolled to, is read as large as it will be. */
function tiny(scroller: Scroller) {
  const back: (() => void)[] = [];
  for (const part of scroller.root.querySelectorAll<HTMLElement>('[style*="scale("]')) {
    const { transform, opacity } = part.style;
    // Words as small as a third of themselves can't be meant to be read, seen or not.
    const scale = scaleOf(part);
    // Once shown at its full size it stays so until it has grown that far.
    if (early.has(part) ? scale >= 0.98 : !(parseFloat(opacity) <= 0.02 ? scale < 0.7 : scale < 0.35 && part.textContent!.trim()) || part.getBoundingClientRect().top < scroller.view * 0.2) continue;
    // A slide in a stack of them, or the other of two icons in one place, is small because its turn hasn't come.
    if (/rotate/.test(transform) || part.style.zIndex || part.offsetHeight < (part.querySelector('svg') && !part.textContent!.trim() ? 16 : 40) || /absolute|fixed/.test(look(part).position) || part.closest('nav,button')) continue;
    let up: Element | null = part.parentElement;
    while (up && look(up).position !== 'fixed') up = up.parentElement;
    if (up) continue;
    if (!early.has(part)) had.set(part, transform);
    early.add(part);
    const was = part.getAttribute('style')!;
    part.style.setProperty('transition', 'none', 'important');
    part.style.setProperty('transform', 'none', 'important');
    back.push(() => part.setAttribute('style', was));
  }
  return () => back.forEach((put) => put());
}

/** How far a menu from a side or the bottom of the window stands from the page. */
const BESIDE = 40;

/** The bars held to the top of the window that have been read. */
const bars = new WeakSet<Element>();
/** Those that were in full sight while the page was at its top. */
const always = new Set<HTMLElement>();

/** Many fade such a bar out on the way down the page. On the sheet it lies at the top, where nobody has scrolled. */
function brought(scroller: Scroller) {
  if (scroller.top < 8) return null;
  const gone = (bar: Element) => getComputedStyle(bar).visibility === 'hidden' || parseFloat(getComputedStyle(bar).opacity) < 0.95;
  const here = [...always].filter((bar) => (bar.isConnected && scroller.root.ownerDocument === bar.ownerDocument) || (always.delete(bar), false));
  const back = here.filter(gone).map((bar) => {
    const was = bar.getAttribute('style');
    bar.style.setProperty('transition', 'none', 'important');
    const still = bar.getAttribute('style')!;
    bar.style.setProperty('opacity', '1', 'important');
    bar.style.setProperty('visibility', 'visible', 'important');
    return () => {
      bar.setAttribute('style', still);
      // Or it would fade once more, and be taken for something new.
      void getComputedStyle(bar).opacity;
      if (was === null) bar.removeAttribute('style');
      else bar.setAttribute('style', was);
    };
  });
  return () => back.forEach((put) => put());
}

/** Where the bars at the top of the window are while the page is at its top. */
const tops = new WeakMap<Element, number>();

/** What is painted in order: an element that makes a stacking context holds what is inside it. */
class Layer {
  own: Op[] = [];
  flow: Op[] = [];
  under: Layer[] = [];
  over: Layer[] = [];
  constructor(readonly z: number) {}

  flat(into: Op[]) {
    into.push(...this.own);
    const sorted = (layers: Layer[]) => layers.map((l, i) => [l, i] as const).sort((a, b) => a[0].z - b[0].z || a[1] - b[1]);
    for (const [layer] of sorted(this.under)) layer.flat(into);
    into.push(...this.flow);
    for (const [layer] of sorted(this.over)) layer.flat(into);
    return into;
  }
}

type State = {
  clips: readonly Clip[];
  /** Clips that hold for positioned descendants too: those of the nearest positioned ancestor. */
  held: readonly Clip[];
  masks?: readonly Mask[];
  alpha: number;
  turn: Turn | null;
  filter: string;
  blend: string;
  group?: { blend: string };
  idle?: boolean;
  element?: Element;
  /** How it is turned in space, for what is held in the same space. */
  space?: DOMMatrix;
  context: Layer;
  layer: Layer;
  link: number;
  solid: Solid | null;
  title: number;
  behind: string;
  /** Whose underline runs under the text inside. */
  deco: CSSStyleDeclaration | null;
  /** A gradient the text inside is cut from. */
  ink: { paint: Paint; box: Box } | null;
};

/** The most small things drawn apart for never resting. */
const BEATS = 6;

/** The longest empty stretch left on a joined page, and what a longer one is cut down to; less under a title. */
const GAPS = { most: 110, kept: 84, titleMost: 52, titleKept: 36 };

/** The layer each page opens with (`Reader.opening`). */
const carriers = new WeakMap<Document, Element | null>();
/**
 * Pages that smooth the scrolling hang all they say in a layer held to the window, and move what is in it as the
 * window scrolls. That layer is the page itself then, and no part that floats over it.
 */
function carrierOf(scroller: Scroller): Element | null {
  const doc = scroller.root.ownerDocument;
  const known = carriers.get(doc);
  if (known !== undefined && (!known || known.isConnected)) return known;
  let found: Element | null = null;
  if (!scroller.inner && scroller.most > 200) {
    const said = (element: Element): number => (element.matches('script,style,template,noscript') ? 0 : element.childElementCount ? [...element.children].reduce((sum, child) => sum + said(child), 0) : element.textContent!.trim().length);
    const all = said(doc.body);
    let level = [...doc.body.children];
    for (let depth = 0; depth < 6 && all > 80 && !found && level.length; depth++) {
      level = level.filter((element) => said(element) > all * 0.7);
      found = level.find((element) => {
        const { width, height, top } = element.getBoundingClientRect();
        return look(element).position === 'fixed' && width > scroller.width * 0.95 && height > scroller.view * 0.9 && Math.abs(top) < 8 && !element.matches(OVER);
      }) ?? null;
      level = level.flatMap((element) => [...element.children]);
    }
    // One whose rest is only out of sight, such as a menu that is folded away, does not move along.
    if (found && ![...found.querySelectorAll('*')].slice(0, 800).some((one) => one.getBoundingClientRect().top > scroller.view * 1.2)) found = null;
  }
  carriers.set(doc, found);
  return found;
}

const openings = new WeakMap<Document, Element>();
/** What a scene that plays in the window is called in the list. */
const plays = new WeakMap<Element, string>();

class Reader {
  private left = 0;
  private links: Link[] = [];
  private solids: Solid[] = [];
  private cuts: Cut[] = [];
  private solidOf = new Map<Element, Solid>();
  private remarks: string[] = [];
  /** The first word of each block of text, for a page with little on it that stands up. */
  private pieces: Pieces;
  private offset: { x: number; y: number };

  private settings: Settings;
  private scroller: Scroller;
  private scope: Element;
  private page = new Layer(0);
  private raw: Op[] = [];
  private background = '';
  /** How far across its content goes. */
  reach = { from: 0, to: 0 };

  constructor(
    readonly source: Source,
    private pictures: Pictures,
    private moving: ReturnType<typeof sliding>
  ) {
    this.settings = source.settings;
    this.scroller = source.scroller;
    this.offset = { x: 0, y: this.scroller.top };
    this.pieces = new Pieces(this.settings, this.scroller.width, source.doc);
    this.scope = (this.settings.content && source.doc.querySelector(this.settings.content)) || this.scroller.root;
  }

  private boxOf(rect: { left: number; top: number; width: number; height: number }): Box {
    const top = rect.top - this.slid.y + this.offset.y;
    const y = this.folded(top);
    return { x: rect.left - this.slid.x - this.left, y, w: rect.width, h: this.folded(top + rect.height) - y };
  }

  /** The sliding part being read, and how far it is from its own place right now. */
  private mover: Mover | null = null;
  private slid = { x: 0, y: 0 };
  private movers = 0;

  /** Reads a part that slides, as it would lie with no slide at all. False when it is better read as it stands. */
  private slide(element: Element, style: CSSStyleDeclaration, from: State, pages: ReturnType<typeof pagesOf> = null) {
    if (this.mover || from.turn || this.movers >= MOVERS || style.position === 'fixed') return false;
    const by = slideOf(element);
    const own = element.getBoundingClientRect();
    if (!by || own.width < 24 || own.height < 8) return false;
    const clips = (style.position === 'absolute' ? from.held : from.clips).filter((c) => !c.turn);
    const [x, y] = [Math.max(-1e4, ...clips.map((c) => c.x)), Math.max(-1e4, ...clips.map((c) => c.y))];
    const box = { x, y, w: Math.min(1e6, ...clips.map((c) => c.x + c.w)) - x, h: Math.min(1e6, ...clips.map((c) => c.y + c.h)) - y };
    if (box.w < 8 || box.h < 8) return false;
    const mover: Mover = { element, box, masks: cornered(from.masks, clips, box), ops: [], on: from.solid };
    if (pages) {
      mover.slides = pages.slides;
      this.paged.push(mover);
      if (!this.plates.has(pages.window)) this.plates.set(pages.window, this.plate(pages.slides, box, from));
      mover.on = this.plates.get(pages.window) ?? from.solid;
    }
    const layer = new Layer(0);
    this.mover = mover;
    this.slid = by;
    this.place(element, style, this.boxOf(own), { ...from, clips: [], held: [], masks: undefined, context: layer, layer }, { ...from, context: layer, layer }, style.position !== 'static', false);
    this.mover = null;
    this.slid = { x: 0, y: 0 };
    mover.ops = layer.flat([]).filter((op) => op.alpha > 0.02);
    this.tidy(mover.ops);
    if (!mover.ops.length) return true;
    // One with no window of its own near it is seen wherever it goes, which is not far.
    if (box.h > this.scroller.view * 1.6) {
      const [t, b] = [Math.min(...mover.ops.map((op) => op.y)), Math.max(...mover.ops.map((op) => op.y + op.h))];
      const top = Math.max(box.y, t + by.y - 160);
      [box.h, box.y] = [Math.min(box.y + box.h, b + by.y + 160) - top, top];
    }
    this.movers++;
    const z = parseInt(style.zIndex);
    const marker = new Layer(Number.isNaN(z) ? 0 : z);
    (marker.z < 0 ? from.context.under : from.context.over).push(marker);
    marker.flow.push({ ...this.common(box, { ...from, clips: [], masks: undefined, alpha: 1 }), kind: 'fill', paint: 'rgba(0, 0, 0, 0)', r: FLAT, mover });
    return true;
  }

  /** Taking a slide back off leaves a trace of itself, which would make every reading look new. */
  private tidy(ops: Op[]) {
    const tidy = (v: number) => Math.round(v * 64) / 64;
    const done = new Set<object>();
    for (const op of ops) for (const one of [op, ...op.clips, ...(op.masks ?? []), ...(op.kind === 'text' ? [...op.lines, op.over] : [])]) {
      if (!one || done.has(one)) continue;
      done.add(one);
      for (const key of ['x', 'y', 'w', 'h', 'baseline'] as const) if (typeof (one as Record<string, unknown>)[key] === 'number') (one as Record<string, number>)[key] = tidy((one as Record<string, number>)[key]);
    }
  }

  /** The rows found to be carousels, and the slide being read that moves by itself. */
  private rows = new Map<Element, Row>();
  private alone: Element | null = null;

  /** Reads a carousel (`carousels.ts`): its row in one piece, or each slide where they move by themselves. */
  private ride(element: Element, style: CSSStyleDeclaration, from: State, found: Row) {
    const clips = from.clips.filter((c) => !c.turn);
    const own = this.boxOf(found.window.getBoundingClientRect());
    const [x, y] = [Math.max(own.x, ...clips.map((c) => c.x)), Math.max(own.y, ...clips.map((c) => c.y))];
    const box = { x, y, w: Math.min(own.x + own.w, ...clips.map((c) => c.x + c.w)) - x, h: Math.min(own.y + own.h, ...clips.map((c) => c.y + c.h)) - y };
    if (this.mover || from.turn || this.movers >= MOVERS || box.w < 40 || box.h < 24) return false;
    this.movers++;
    const { window, slides, alone } = found;
    const slot = this.slot(slides, box);
    const read = (ref: Element, all: Element[], walk: (state: State) => void) => {
      const back = alone ? straighten(ref) : () => {};
      const [room, at] = [window.getBoundingClientRect(), ref.getBoundingClientRect()];
      const rest = restOf(found, ref);
      const layer = new Layer(0);
      const mover: Mover = { element: alone ? ref : element, box: { ...box }, masks: cornered(from.masks, clips, box), ops: [], on: from.solid, slides: all };
      this.mover = mover;
      this.slid = { x: at.left - room.left - rest.x, y: at.top - room.top - rest.y };
      mover.ride = {
        window, ref, rest, alone, size: { w: at.width, h: at.height }, slides: all.map((slide) => this.boxOf(slide.getBoundingClientRect())),
        solids: [], cuts: [], ground: from.behind, moved: -1e4, began: -1e4, live: { at: -1e4, x: 0, y: 0, sx: 1, sy: 1, alpha: 1 }
      };
      const [solids, cuts, count] = [this.solids.length, this.cuts.length, this.links.length];
      walk({ ...from, clips: [], held: [], masks: undefined, context: layer, layer });
      this.mover = null;
      this.slid = { x: 0, y: 0 };
      back();
      for (const one of [...this.solids.slice(solids), ...this.cuts.slice(cuts)]) one.ride = mover;
      mover.ops = layer.flat([]).filter((op) => op.alpha > 0.02);
      const last = new Set<Box>([...mover.ride.slides, ...this.solids.slice(solids), ...this.links.slice(count)]);
      for (const one of last) for (const key of ['x', 'y', 'w', 'h'] as const) one[key] = Math.round(one[key] * 64) / 64;
      this.tidy(mover.ops);
      if (!mover.ops.length) return null;
      this.paged.push({ ...mover, element, slides, box: alone ? slot : mover.ride.slides[0] });
      return mover;
    };
    const lay = (mover: Mover | null) => {
      if (mover) from.layer.flow.push({ ...this.common(mover.box, { ...from, clips: [], masks: undefined, alpha: 1 }), kind: 'fill', paint: 'rgba(0, 0, 0, 0)', r: FLAT, mover });
    };
    if (!alone) lay(read(slides[0], slides, (state) => this.inside(element, style, state)));
    else {
      const read1 = slides.map((slide) => {
        const mover = read(slide, [slide], (state) => {
          this.alone = slide;
          this.walk(slide, state);
          this.alone = null;
        });
        return { mover, z: parseInt(look(slide).zIndex) || 0 };
      });
      // What lies in front is laid down last.
      for (const { mover } of read1.sort((a, b) => a.z - b.z)) lay(mover);
    }
    return true;
  }

  /** Where in its window the slide lies that shows best now, the first of several. */
  private slot(slides: Element[], room: Box): Box {
    const all = slides.map((slide) => {
      const box = this.boxOf(slide.getBoundingClientRect());
      const [x, y] = [Math.max(box.x, room.x), Math.max(box.y, room.y)];
      const seen = { x, y, w: Math.max(0, Math.min(box.x + box.w, room.x + room.w) - x), h: Math.max(0, Math.min(box.y + box.h, room.y + room.h) - y) };
      return { seen, much: seen.w * seen.h * parseFloat(look(slide).opacity) };
    });
    const most = Math.max(...all.map((one) => one.much));
    const { x, y, w, h } = (all.find((one) => one.much > most * 0.9) ?? all[0]).seen;
    return { x: Math.round(x), y: Math.round(y), w, h };
  }

  /** The carousels that show one slide at a time, and what each one's slides pass over. */
  private paged: Mover[] = [];
  private plates = new Map<Element, Solid | null>();
  /** The cards of slides that are all alike: painted once, on what stands under them. */
  private faces = new Set<Element>();

  /**
   * Where each slide is a card, the card itself stands up and stays, and what is on it slides over it: one that
   * rose and sank with every slide would never be still.
   */
  private plate(slides: Element[], room: Box, from: State): Solid | null {
    const first = slides[0].getBoundingClientRect();
    const faceOf = (slide: Element) => {
      for (let at: Element | undefined = slide; at; ) {
        const [box, own] = [at.getBoundingClientRect(), look(at)];
        if (box.width < first.width * 0.85 || box.height < room.h * 0.8) return null;
        const has = this.surface(own, from.behind);
        if (has.filled || has.lined || has.shadow) return at;
        const inner: Element[] = [...at.children].filter((child) => child.getClientRects().length);
        at = inner.length === 1 ? inner[0] : undefined;
      }
      return null;
    };
    const faces = slides.map(faceOf);
    if (!faces[0]) return null;
    const shown = (face: Element | null) => {
      if (!face) return '';
      const own = look(face);
      const { width, height } = face.getBoundingClientRect();
      return [Math.round(width), Math.round(height), own.backgroundColor, own.backgroundImage, own.border, own.borderRadius, own.boxShadow, own.opacity].join('|');
    };
    if (faces.some((face) => shown(face) !== shown(faces[0]))) return null;
    const [style, at] = [look(faces[0]), faces[0].getBoundingClientRect()];
    const box = { x: room.x + at.left - first.left, y: room.y + at.top - first.top, w: at.width, h: at.height };
    const [state, radii] = [{ ...from }, radiiOf(style, box)];
    this.raise(faces[0], style, box, radii, state, this.surface(style, from.behind));
    this.paintBox(from.layer.flow, style, box, radii, state, faces[0]);
    for (const face of faces) this.faces.add(face!);
    return state.solid === from.solid ? null : state.solid;
  }

  /** Where something is on the sheet. What is on a slide is where that slide has it when it is the one shown. */
  private lies(element: Element): Box {
    const box = this.amid(element, () => this.boxOf(element.getBoundingClientRect()));
    if (this.opening()?.contains(element)) box.y -= this.scroller.top;
    const mover = this.paged.find((one) => one.element.contains(element));
    const slide = mover?.slides!.find((one) => one.contains(element));
    if (!mover || !slide) return box;
    const own = this.boxOf(slide.getBoundingClientRect());
    if (mover.ride?.alone && own.w) [box.w, box.h] = [(box.w / own.w) * mover.box.w, (box.h / own.h) * mover.box.h];
    return { ...box, x: mover.box.x + box.x - own.x, y: mover.box.y + box.y - own.y };
  }

  /** A small thing that never rests, such as a dot that beats or a cursor that blinks. */
  private beats(element: Element) {
    if (this.mover || this.movers >= BEATS || !this.moving.idle.has(element) || element.querySelector('svg *,canvas,video')?.getAnimations?.().length) return false;
    const { width, height } = element.getBoundingClientRect();
    return width * height > 3 && width * height < 40_000;
  }

  /** Reads a part that changes by itself where it stands, which can be read again on its own (`patches.ts`). */
  private patch(element: Element, style: CSSStyleDeclaration, from: State) {
    if (this.mover || from.turn || this.movers >= MOVERS || style.position === 'fixed') return false;
    const at = this.boxOf(element.getBoundingClientRect());
    if (at.w < 2 || at.h < 2) return false;
    // Room for what grows or glows a little past its edges.
    const room = Math.min(40, 10 + at.h * 0.5);
    const clips = [...(style.position === 'absolute' ? from.held : from.clips)].filter((c) => !c.turn);
    const [x, y] = [Math.max(at.x - room, ...clips.map((c) => c.x)), Math.max(at.y - room, ...clips.map((c) => c.y))];
    const box = { x, y, w: Math.min(at.x + at.w + room, ...clips.map((c) => c.x + c.w)) - x, h: Math.min(at.y + at.h + room, ...clips.map((c) => c.y + c.h)) - y };
    if (box.w < 4 || box.h < 4) return false;
    const { source, pictures, moving, holds } = this;
    const apart = { ...from, clips: [], held: [], masks: undefined, link: -1, solid: null };
    let own: Reader | null = null;
    const start = { x: at.x + this.left, y: at.y };
    const mover: Mover = {
      element, box, at: { ...at }, masks: undefined, ops: [], on: from.solid,
      again: () => {
        enter(source.doc);
        if (!own) (own = new Reader(source, pictures, moving)).holds = holds;
        const now = inDark(source.settings.dark, () => own!.part(element, apart));
        return { ...now, dx: now.x + own.left - start.x, dy: now.y - start.y };
      }
    };
    const layer = new Layer(0);
    this.mover = mover;
    this.place(element, style, { ...at }, { ...from, clips: [], held: [], masks: undefined, context: layer, layer }, { ...from, context: layer, layer }, style.position !== 'static', style.position === 'absolute');
    this.mover = null;
    mover.ops = layer.flat([]);
    // What hangs out of it, such as a figure that stands on a point which has no size, needs room as well.
    const far = 240;
    const out = mover.ops.flatMap((op) => (op.alpha > 0.02 ? [cutTo(op)] : [])).filter((one) => one.w > 0 && one.h > 0 && one.x > box.x - far && one.y > box.y - far && one.x + one.w < box.x + box.w + far && one.y + one.h < box.y + box.h + far);
    const [left, top] = [Math.max(Math.min(box.x, ...out.map((one) => one.x - 8)), ...clips.map((c) => c.x)), Math.max(Math.min(box.y, ...out.map((one) => one.y - 8)), ...clips.map((c) => c.y))];
    const [right, bottom] = [Math.min(Math.max(box.x + box.w, ...out.map((one) => one.x + one.w + 8)), ...clips.map((c) => c.x + c.w)), Math.min(Math.max(box.y + box.h, ...out.map((one) => one.y + one.h + 8)), ...clips.map((c) => c.y + c.h))];
    Object.assign(box, { x: left, y: top, w: right - left, h: bottom - top });
    mover.masks = cornered(from.masks, clips, box);
    this.movers++;
    const z = parseInt(style.zIndex);
    const marker = new Layer(Number.isNaN(z) ? 0 : z);
    (marker.z < 0 ? from.context.under : from.context.over).push(marker);
    marker.flow.push({ ...this.common(box, { ...from, clips: [], masks: undefined, alpha: 1 }), kind: 'fill', paint: 'rgba(0, 0, 0, 0)', r: FLAT, mover });
    return true;
  }

  /** A drawing as a picture. Read over and over in a part that changes, it is only written out anew when it differs. */
  private drawing(svg: SVGSVGElement, area: Box) {
    if (!this.drawn) return serialize(svg, area);
    const as = `${look(svg).color} ${Math.round(area.w)} ${Math.round(area.h)} ${svg.outerHTML}`;
    const had = this.drawn.get(svg);
    if (had?.as === as) return had.src;
    const src = serialize(svg, area);
    this.drawn.set(svg, { as, src });
    return src;
  }
  private drawn: WeakMap<Element, { as: string; src: string }> | null = null;

  private part(element: Element, from: State) {
    this.offset.y = this.scroller.top;
    return this.amid(element, () => this.apart(element, from));
  }
  private apart(element: Element, from: State) {
    this.links = [];
    this.drawn ??= new WeakMap();
    const style = look(element);
    const box = this.boxOf(element.getBoundingClientRect());
    const layer = new Layer(0);
    this.mover = { element, box, ops: [], on: null, again: () => ({ ops: [], x: 0, y: 0, dx: 0, dy: 0 }) };
    this.place(element, style, { ...box }, { ...from, context: layer, layer }, { ...from, context: layer, layer }, style.position !== 'static', style.position === 'absolute');
    return { ops: layer.flat([]).filter((op) => op.alpha > 0.004), x: box.x, y: box.y };
  }

  /** Reads the page as it stands on the screen. */
  collect() {
    this.background = this.ground(this.scope);
    const { view } = this.scroller;
    if (this.scroller.height > view * LONG && this.source.first && this.source.last) this.span = { from: -view * LONG * 0.3, to: view * LONG * 0.5 };
    const state: State = {
      clips: [], held: [], alpha: 1, turn: null, filter: '', blend: '', context: this.page, layer: this.page,
      link: -1, solid: null, title: 0, behind: this.background, deco: null, ink: null
    };
    this.walk(this.scope, state);
    if (this.scroller.inner && this.scope === this.scroller.root && this.source.first) this.around(state);
    this.raw = this.page.flat([]);
    this.reach = this.across();
    if (this.menus.length) this.lay();
    if (this.hangs.length) this.hang();
    // A wrapper that fills the page is its ground, whatever colour lies under it.
    const { width, height } = this.scroller;
    for (const op of this.raw) {
      if (op.kind !== 'fill' || op.paint.includes('gradient(') || op.masks || op.alpha < 1 || op.turn || (op.element && (acting.has(op.element) || look(op.element).position === 'fixed')) || op.w < width * 0.97 || op.h < height * 0.92 || op.clips.some((c) => c.h < height * 0.92)) continue;
      this.background = over(op.paint, this.background);
    }
    // So are panels side by side that share a colour and leave none of it free.
    const panels = this.raw.filter((op): op is Extract<Op, { kind: 'fill' }> => op.kind === 'fill' && !op.paint.includes('gradient(') && opaque(op.paint) && !op.masks && op.alpha === 1 && !op.turn && !op.mover && op.h > height * 0.92 && op.w > 120 && op.w < width * 0.97);
    for (const { paint } of panels) if (panels.filter((op) => op.paint === paint).reduce((sum, op) => sum + op.w, 0) > width * 0.96) this.background = paint;
    return this.raw.length > 0;
  }

  /** On a page that scrolls in a box of its own, the bars at the top of the window lie outside that box. */
  private around(state: State) {
    const y = this.offset.y;
    this.offset.y = 0;
    for (let at: Element = this.scope; at.parentElement && at !== realm.doc.body; at = at.parentElement)
      for (const beside of at.parentElement.children) {
        const box = beside.getBoundingClientRect();
        if (beside === at || box.height < 8) continue;
        // A panel at the side may begin below the bar at the top.
        const tall = box.height > this.scroller.view * 0.7 && box.bottom > this.scroller.view * 0.95;
        if (box.top >= (tall ? this.scroller.view * 0.25 : 60)) continue;
        if (box.height < 180 && box.width > 200) {
          this.offset.y = this.tucked(beside, box);
          this.walk(beside, state);
          this.offset.y = 0;
        } else if (tall) this.behind(beside, box, state);
      }
    this.offset.y = y;
  }

  /**
   * What stands as high as the window outside that box: a panel at its side, which lies at the top of the sheet with its
   * ground all the way down, and a picture behind the box, seen where the page leaves its first screen free.
   */
  private behind(element: Element, box: DOMRect, state: State) {
    const { scroller } = this;
    const panel = box.width > 120 && box.width < scroller.width * 0.4;
    const whole = box.width > scroller.width * 0.97;
    if (!panel && !(whole && !element.matches(OVER) && this.free())) return;
    const own = new Layer(whole ? -1 : 0);
    (whole ? state.context.under : state.context.over).push(own);
    this.pinned = true;
    const before = this.solids.length;
    this.walk(element, { ...state, context: own, layer: own });
    this.pinned = false;
    for (const one of [...own.flat([]), ...this.solids.slice(before)]) this.outside.add(one);
    if (whole) {
      // Further down it would be behind the page still. On the sheet it gives way to the ground of the page.
      const fade = Math.round(scroller.view * 0.3);
      const last = own.flat([]).at(-1);
      const clear = toRgb(this.background).map((v) => Math.round(v * 255)).join(' ');
      if (last) own.over.push(Object.assign(new Layer(1e9), { flow: [{ ...last, kind: 'fill', x: 0, y: scroller.view - fade, w: scroller.width, h: fade + 1, clips: [], masks: undefined, alpha: 1, turn: null, filter: '', blend: '', r: FLAT, mover: undefined, paint: `linear-gradient(rgb(${clear} / 0), rgb(${clear}))` }] }));
    }
    const flows = !/fixed|absolute/.test(look(element).position);
    if (panel && flows) for (const op of own.flat([])) if (op.kind === 'fill' && op.h > box.height * 0.97 && op.x < box.left + 2 && op.w > box.width - 2) op.h = Math.max(op.h, scroller.height - op.y);
  }

  /** The bars held to the top of the window. */
  private held: Element[] = [];
  /** What stands outside the box the page scrolls in, and is no part of any section. */
  private outside = new Set<object>();

  /** Whether the page leaves most of its first screen free for what is behind it. */
  private free() {
    const { scroller } = this;
    const layers = this.page.flat([]);
    return !layers.some((op) => op.alpha > 0.2 && op.y < scroller.view * 0.6 && op.y + op.h > 100 && op.w > 40 && op.h > 8 && op.kind !== 'shadow' && !(op.kind === 'fill' && (isClear(op.paint) || /gradient\(.*[, /]0\)/.test(op.paint))));
  }

  /** Of a page that is longer than anyone sees at once, the stretch about the window that is read. */
  private span: { from: number; to: number } | null = null;
  lane: Lane | null = null;
  private banner: Extract<Op, { kind: 'image' }>[] = [];
  private row = new Set<Op>();

  /**
   * The ends of the bar at the top, such as the logo and the menu, stand far out on a wide screen. On a sheet
   * as narrow as the page's text they are moved in to its edges rather than left off.
   */
  private bar(width: number, from: number) {
    const inside = 28;
    const seen = this.raw.filter((op) => op.kind !== 'shadow' && op.alpha > 0.1 && op.y >= from && op.y + op.h < from + 130 && op.w < this.scroller.width * 0.5);
    const said = seen.filter((op) => op.kind === 'text' || op.kind === 'image' || op.kind === 'ring');
    const ends = [said.filter((op) => op.x < 8), said.filter((op) => op.x + op.w > width - 8)].map((end, i) => {
      if (!end.some((op) => (i ? op.x + op.w > width + 2 : op.x < -2))) return null;
      // With whatever stands next to it on its line.
      const group = new Set(end);
      for (const op of group) for (const other of said) if (Math.max(op.x - other.x - other.w, other.x - op.x - op.w) < 48 && other.y < op.y + op.h && other.y + other.h > op.y) group.add(other);
      const all = [...group];
      const box = { x: Math.min(...all.map((op) => op.x)), y: Math.min(...all.map((op) => op.y)), w: 0, h: 0 };
      box.w = Math.max(...all.map((op) => op.x + op.w)) - box.x;
      box.h = Math.max(...all.map((op) => op.y + op.h)) - box.y;
      return { box, by: i ? width - inside - box.x - box.w : inside - box.x, group };
    });
    const [low, high] = ends;
    if (!low && !high) return;
    const taken = said.filter((op) => !low?.group.has(op) && !high?.group.has(op) && op.x < width && op.x + op.w > 0);
    const rows = ends.filter((end) => end !== null);
    const [left, right] = [low ? inside + low.box.w + 20 : 0, high ? width - inside - high.box.w - 20 : width];
    // Only where there is room for both, and nothing else in the way.
    if (left > right || taken.some((op) => rows.some(({ box }) => op.y < box.y + box.h && op.y + op.h > box.y) && (op.x < left - 20 || op.x + op.w > right + 20))) return;
    // Everything in the box of an end goes along: the ground of a button, its link, what it is cut to.
    for (const { box, by } of rows) {
      const goes = new Set<Box>();
      const near = (one: Box) => one.x > box.x - 26 && one.x + one.w < box.x + box.w + 26 && one.y > box.y - 26 && one.y + one.h < box.y + box.h + 26;
      this.each(this.raw, (one) => void (near(one) && goes.add(one)), (y) => y);
      for (const one of goes) one.x += by;
    }
  }

  /** Sets it on a sheet this wide, from `from` down. */
  finish(width: number, left: number, from: number): Page {
    const { settings, scroller, scope, source } = this;
    const scopeBox = this.boxOf(scope.getBoundingClientRect());
    let height = Math.round(scope === scroller.root ? (this.lane?.to ?? this.tall) : scopeBox.y + scopeBox.h);
    let top = source.first || scope === scroller.root ? 0 : scopeBox.y;
    // A first page that never scrolls needn't line up with the sheet, so it may be tidied like the rest.
    const apart = source.first && !source.last && scroller.most < 4;
    for (const op of this.raw) {
      if (!op.element || op.mover || !this.backdrops.some((one) => one.contains(op.element!))) continue;
      if (op.kind === 'fill' && op.w > scroller.width * 0.95 && op.h > scroller.view * 0.85) {
        [op.y, op.h] = [0, Math.max(height, op.h)];
        op.clips = op.clips.filter((c) => c.w < scroller.width * 0.9 || c.h < scroller.view * 0.85);
      } else if (op.kind === 'image' && op.h > scroller.view * 0.6 && height > op.y + op.h + 40 && !op.masks && op.src && /svg/.test(op.src.slice(0, 40))) {
        // Lines drawn for the window run out softly further down.
        op.masks = [{ x: op.x, y: op.y, w: op.w, h: op.h, r: FLAT, turn: null, paint: 'linear-gradient(#000 70%, transparent)', fit: { size: 'auto', position: '0% 0%', repeat: 'repeat' } }];
      }
    }
    // Pages joined to others give up the empty room above and below what is on them.
    if (!source.first || !source.last) {
      const seen = this.raw.filter((op) => op.alpha > 0.1 && (op.kind === 'text' || op.kind === 'ring' || (op.kind === 'image' && op.h < scroller.view * 0.9)));
      const [low, high] = [Math.min(...seen.map((op) => op.y)), Math.max(...seen.map((op) => op.y + op.h))];
      if ((!source.first || apart) && Number.isFinite(low)) top = Math.max(top, low - 72);
      if (Number.isFinite(high)) height = Math.min(height, Math.round(high + (source.last ? 48 : 72)));
    }
    const shift = from - Math.round(top);
    this.shift(this.raw, Math.round(left + this.anchor()), shift);
    height += this.extra;
    let to = source.first && !apart ? height + shift : this.fold(from, height + shift);
    // What lies on one another there goes together.
    const views = this.banner.filter((op) => op.w > width && this.scenery(op)).map((op) => ({ ...op }));
    for (const op of this.banner) {
      if (op.w <= width) continue;
      const k = (width - 24) / op.w;
      if (views.some((view) => Math.abs(view.y - op.y) < 40 && Math.abs(view.h - op.h) < 80)) {
        op.x = (width - op.w) / 2;
        continue;
      }
      const end = op.y + op.h;
      Object.assign(op, { x: 12, w: op.w * k, h: op.h * k });
      // The page ends where it does now.
      if (source.last && end > to - 40 && !this.raw.some((one) => one !== op && one.alpha > 0.1 && (one.kind === 'text' || one.kind === 'image') && one.y + one.h > op.y + op.h)) to = Math.round(Math.max(op.y + op.h + 24, to - (end - op.y - op.h)));
    }
    if (source.first && scroller.width >= 768) this.bar(width, from);
    // A small note beside the column that the edge of the sheet would cut through is left off.
    const [first, end] = [this.reach.from + this.anchor() - this.left, this.reach.to + this.anchor() - this.left];
    const small = this.raw.filter((op) => scroller.width >= 768 && op.kind !== 'fill' && op.w < 220 && op.h < 220 && !this.row.has(op) && (op.x + op.w <= first + 1 || op.x >= end - 1));
    const aside = new Set(small.filter((op) => op.x < -2 || op.x + op.w > width + 2));
    // And with it the rest of the same note, unless most of that is on the sheet.
    const cut = [...aside];
    for (const op of aside) for (const other of small) if (Math.max(op.x - other.x - other.w, other.x - op.x - op.w) < 30 && Math.max(op.y - other.y - other.h, other.y - op.y - op.h) < 24) aside.add(other);
    if (aside.size > cut.length * 2) for (const op of [...aside]) if (!cut.includes(op)) aside.delete(op);
    const ops = this.raw.filter((op) => op.x < width && op.x + op.w > 0 && op.y < to && op.y + op.h > from && !aside.has(op));
    this.cuts = this.cuts.filter((cut) => !aside.has(cut.op));
    // Nothing on one page runs over onto the next.
    if (!source.first || !source.last) {
      const only: Clip = { x: -10, y: from, w: width + 20, h: to - from, r: FLAT, turn: null };
      for (const op of ops) if (op.y < from || op.y + op.h > to) op.clips = [...op.clips, only];
    }
    this.under();
    this.level(width, from, to);
    this.laid(ops);
    return {
      from,
      to,
      shift,
      doc: source.doc,
      background: this.background,
      ground: toRgb(this.background),
      ops,
      solids: this.solids,
      cuts: this.cuts,
      links: this.links,
      sections: this.sections(scope, width, from, to),
      notes: settings.names === false ? [] : this.notes(scope, width),
      find: (selector) => {
        const element = source.doc.querySelector(selector);
        const box = element && this.boxOf(element.getBoundingClientRect());
        return box && box.w > 0 ? box : null;
      },
      remarks: this.remarks,
      scene: this.staged || scenes.length > 0,
      holds: this.holds,
      known: this.span && { from: scroller.top + this.span.from, to: scroller.top + this.span.to }
    };
  }

  /** How much of what is on it lies outside a stretch of its width. */
  beyond(from: number, to: number) {
    let [all, out] = [0, 0];
    for (const op of this.raw) {
      if ((op.kind !== 'text' && op.kind !== 'image') || op.alpha < 0.5 || op.w > this.scroller.width * 0.9) continue;
      const much = Math.min(op.h, 400) * op.w;
      all += much;
      if (op.x + op.w > to + 4 || op.x < from - 4) out += much;
    }
    return all ? out / all : 0;
  }

  /** Moves in what has come up under the mouse beside the page, such as a preview, for the sheet doesn't get wider for that. */
  tuck(from: number, to: number) {
    for (const op of this.raw) {
      const { mover } = op;
      if (!mover?.again || !mover.at || mover.masks || op.w > (to - from) * 0.6) continue;
      const by = Math.min(0, to - 12 - op.x - op.w) || Math.max(0, from + 12 - op.x);
      if (!by) continue;
      op.x += by;
      for (const one of new Set([mover.box, mover.at])) one.x += by;
    }
  }

  /** Whether there is hardly anything on it, as on one that only says that it is loading. */
  slight() {
    return this.scroller.most < 4 && this.raw.filter((op) => op.kind === 'text' || op.kind === 'image' || op.kind === 'ring').length < 6;
  }

  /** Whether a picture fills its box as a view does, rather than being drawn on an empty ground as large letters are. */
  private scenery(op: Extract<Op, { kind: 'image' }>) {
    const from = op.live && clean(op.live) ? op.live : this.pictures.get(op.src);
    if (!from) return !op.live && !!op.src && !/svg/.test(op.src.slice(0, 60)) && !/\.svg/.test(op.src);
    const n = 24;
    const g = Object.assign(document.createElement('canvas'), { width: n, height: n }).getContext('2d', { willReadFrequently: true })!;
    try {
      g.drawImage(from, 0, 0, n, n);
      const { data } = g.getImageData(0, 0, n, n);
      let full = 0;
      for (let i = 3; i < data.length; i += 4) if (data[i] > 90) full++;
      const sides = Array.from({ length: n }, (_, y) => [y * n, y * n + n - 1]).flat().filter((i) => data[i * 4 + 3] > 90).length;
      return full > n * n * 0.55 || (full > n * n * 0.4 && sides > n);
    } catch {
      return false;
    }
  }

  private ground(scope: Element) {
    for (let at: Element | null = scope; at; at = at.parentElement) {
      const color = look(at).backgroundColor;
      if (isClear(color)) continue;
      // One without a size of its own shows nothing of its colour.
      const { width, height } = at.getBoundingClientRect();
      if ((width > 2 && height > 2) || at === realm.doc.body || at === realm.doc.documentElement) return color;
    }
    const body = look(realm.doc.body).backgroundColor;
    if (!isClear(body)) return body;
    const dark = look(realm.doc.documentElement).colorScheme.includes('dark') && matchMedia('(prefers-color-scheme: dark)').matches;
    return dark ? 'rgb(18, 18, 18)' : 'rgb(255, 255, 255)';
  }

  /**
   * How far across the page what is on it goes, from the left of its own part, so a wide screen's empty
   * margins stay off the sheet.
   */
  private across() {
    const view = this.scroller.width;
    if ((this.scroller.most < 4 && this.onScreen) || this.staged) return { from: 0, to: view };
    let spans: { from: number; to: number; y: number; much: number; text: boolean; op: Op; off: boolean }[] = [];
    for (const op of this.raw) {
      if (op.alpha < 0.25 || op.y + op.h <= 0) continue;
      if (op.mover?.again && op.w > view * 0.9) {
        // A part as wide as the window that is drawn apart is as wide as what is in it.
        const { box } = op.mover;
        const inner = op.mover.ops.filter((one) => one.alpha > 0.25 && one.kind !== 'shadow' && (one.kind !== 'fill' || !isClear(one.paint)) && one.w < view * 0.9).map(cutTo).filter((one) => one.w > 1 && one.h > 1);
        const [from, to] = [Math.max(box.x, Math.min(...inner.map((one) => one.x))), Math.min(box.x + box.w, Math.max(...inner.map((one) => one.x + one.w)))];
        if (to - from > 2) spans.push({ from, to, y: op.y, much: Math.min(op.h, 400) * (to - from), text: false, op, off: false });
        continue;
      }
      if (op.w > view * 0.9 && !op.mover?.ride) continue;
      // A canvas nobody gave a size was never drawn on.
      if (op.kind === 'image' && op.live?.tagName === 'CANVAS' && !op.live.hasAttribute('width') && op.live.width === 300 && op.live.height === 150) continue;
      if (op.kind !== 'text' && op.kind !== 'image' && op.kind !== 'ring' && !op.mover) continue;
      const wide = op.turn ? covered(op, op.turn) : op;
      let [from, to] = [wide.x, wide.x + wide.w];
      for (const c of op.clips.map((c) => (c.turn ? covered(c, c.turn) : c))) [from, to] = [Math.max(from, c.x), Math.min(to, c.x + c.w)];
      if (to - from < 2) continue;
      const much = op.kind === 'ring' || op.clips.some((c) => this.frames.has(c)) ? 0 : Math.min(op.h, 400) * (to - from);
      spans.push({ from, to, y: op.y, much, text: op.kind === 'text', op, off: op.h > 24 && (op.mover?.ride ? op.mover.ride.slides.some((s) => s.x + s.w > view + 8) : !op.mover && op.x + op.w > view + 8) && to > view - 2 });
    }
    if (!spans.length) return { from: 0, to: view };
    // A page of one screen is laid out to its corners.
    if (this.scroller.most < 4 && this.source.last && this.raw.some((op) => (op.kind === 'image' || op.mover) && op.alpha > 0.4 && op.w > view * 0.6 && op.h > this.scroller.view * 0.6)) return { from: 0, to: view };
    const seen = spans.filter((span) => span.op.alpha > 0.4 && span.op.h > 6);
    if (this.scroller.most < 4 && this.source.last && seen.some((span) => span.from < view * 0.12) && seen.some((span) => span.to > view * 0.88)) return { from: 0, to: view };
    // A stray mark far out at the side doesn't make the whole sheet wide: it has to hold a little of the page.
    type Reach = (typeof spans)[number];
    // On a page of little more than one screen nothing is a stray.
    const strays = this.source.last && this.source.first && this.scroller.most < this.scroller.view * 0.3 ? 0 : 0.02;
    const edge = (of: Reach[], at: (span: Reach) => number) => {
      let sum = 0;
      const all = of.reduce((total, span) => total + span.much, 0);
      const sorted = [...of].sort((a, b) => at(a) - at(b));
      return at(sorted.find((span) => (sum += span.much) > all * strays) ?? sorted[0]);
    };
    // A row that runs on past the side of the screen, such as cards to swipe through, is cut by the edge of the sheet as it is by the screen's.
    const past = spans.filter((span) => span.off);
    let row: [number, number] | null = null;
    if (past.length) {
      const inRow = (span: Reach) => past.some((one) => span.y + span.op.h > one.y - 4 && span.y < one.y + one.op.h + 4);
      const rest = spans.filter((span) => !inRow(span));
      // The first card of a carousel is whole at rest, however close to the side of the screen it lies; a row that comes in from beyond that is cut there as well.
      const first = (one: Reach) => one.op.mover?.ride?.slides[0]?.x ?? -1;
      const begins = past.some((one) => first(one) >= 0);
      const said = rest.filter((span) => span.text && (begins || span.from < Math.min(...past.map((one) => one.from)) - 110));
      const [low, high] = said.length ? [edge(said, (s) => s.from), -edge(said, (s) => -s.to)] : [0, view];
      if (said.length > 3 && Math.abs(low + high - view) / 2 < view * 0.1) {
        // What stands under one of them, such as its name, goes with the row.
        const under = (span: Reach) => (span.from > high || span.to < low) && past.some((one) => span.y > one.y && span.y < one.y + one.op.h + 260);
        this.row = new Set(spans.filter((span) => inRow(span) || under(span)).map((span) => span.op));
        spans = rest.filter((span) => !under(span));
        // Where it begins before the rest of the page does, the sheet does too, by as much on both sides.
        const start = Math.min(...past.map((one) => (first(one) >= 0 ? first(one) : one.from)));
        const by = low - start;
        if ((start > 40 || begins) && by > 60) row = [start - 24, high + by + 24];
      }
    }
    // Nor does one drawn right across the foot of the page: that is fitted to the sheet instead.
    const read = spans.filter((span) => span.text);
    const column = read.length ? -edge(read, (s) => -s.to) - edge(read, (s) => s.from) : view;
    this.banner = this.raw.filter((op): op is Extract<Op, { kind: 'image' }> => op.kind === 'image' && op.y > this.tall - this.scroller.view && op.w > column * 1.35 && Math.abs(op.x + op.w / 2 - view / 2) < 20);
    for (const op of this.banner) {
      const at = spans.findIndex((span) => !span.text && span.y === op.y && span.to - span.from > column);
      if (at >= 0) spans.splice(at, 1);
    }
    let [from, to] = [edge(spans, (s) => s.from), -edge(spans, (s) => -s.to)];
    // Small pictures hung well beside the column, such as stickers, would leave it narrow on a wide sheet, even a handful of them.
    const all = spans.reduce((sum, span) => sum + span.much, 0);
    for (const left of [true, false]) {
      const sorted = spans.filter((span) => span.much).sort((a, b) => (left ? a.from - b.from : b.to - a.to));
      let [sum, reach] = [0, left ? -Infinity : Infinity];
      const end = sorted.findIndex((span) => {
        if (isFinite(reach) && (left ? span.from - reach : reach - span.to) > 120) return true;
        if (span.text || span.to - span.from > view * 0.12) return true;
        sum += span.much;
        reach = left ? Math.max(reach, span.to) : Math.min(reach, span.from);
        return false;
      });
      if (end < 1 || sum > all * 0.06 || this.scroller.most < this.scroller.view) continue;
      const next = sorted[end];
      if ((left ? next.from - reach : reach - next.to) > 120) [from, to] = left ? [Math.max(from, next.from), to] : [from, Math.min(to, next.to)];
    }
    // Nor does its edge go through the middle of a piece, or between the words of a line.
    const pieces: { from: number; to: number; y?: number; h?: number }[] = [];
    let line: { from: number; to: number; y: number; h: number } | null = null;
    for (const span of [...spans].sort((a, b) => a.y - b.y || a.from - b.from)) {
      if (!span.text) pieces.push(span);
      else if (line && Math.abs(span.y - line.y) < 2 && span.from >= line.to - 4 && span.from - line.to < line.h * 0.6) line.to = Math.max(line.to, span.to);
      else pieces.push((line = { from: span.from, to: span.to, y: span.y, h: span.op.h }));
    }
    for (let i = 0; i < 3; i++)
      for (const span of pieces) {
        if (span.from < from && span.to > from + 20) from = span.from;
        if (span.to > to && span.from < to - 20) to = span.to;
      }
    // The largest words of a page belong on it, however few they are.
    for (const span of spans) if (span.text && span.op.h > 90 && span.op.alpha > 0.5 && span.to < view + 2 && span.from > -2) [from, to] = [Math.min(from, span.from - 24), Math.max(to, span.to + 24)];
    if (row) [from, to] = [Math.min(from, row[0]), Math.max(to, row[1])];
    // A scene that opens the page from one side of the window to the other is seen whole where things of its own stand near its sides.
    const window = this.scroller.view;
    const scene = this.raw.find((op) => (op.kind === 'image' || (op.kind === 'fill' && /url\(/.test(op.paint))) && !op.mover && op.alpha > 0.5 && op.y < window * 0.3 && op.w > view * 0.97 && op.h > window * 0.5 && op.h < window * 1.6);
    // One that stays behind the page as it scrolls, such as falling snow, is its wallpaper.
    const stays = (one: Element | null | undefined): boolean => !!one && (look(one).position === 'fixed' || stays(one.parentElement));
    // So is one that plays while the first screen holds still.
    if (scene?.kind === 'image' && scene.live && this.source.first && this.holds.some(({ from }) => from < window * 0.5)) [from, to] = [0, view];
    else if (scene && this.source.first && view >= 768 && !stays(scene.element ?? (scene.kind === 'image' ? (scene.live as Element | undefined) : null))) {
      const at = (box: Box) => box.w > 14 && box.h > 14 && box.w < view * 0.5 && box.y > 90 && box.y + box.h < scene.y + scene.h + 40 && box.x > -box.w * 0.3 && box.x + box.w * 0.7 < view && (box.x + box.w * 0.6 < from || box.x + box.w * 0.4 > to);
      const things = spans.filter((span) => !span.text && span.op !== scene && span.op.alpha > 0.4 && at(span.op)).length + this.links.filter(at).length;
      if (things) [from, to] = [0, view];
    }
    // What stands just outside, such as a logo at the start of the menu, is taken in rather than cut off.
    // Notes hung further down beside the column would leave it narrow on a wide sheet, so they stay off it.
    const [low, high] = [from, to];
    const near = (y: number) => (y < 160 || y > this.tall - 160 ? view * 0.06 : 4);
    for (const span of spans) {
      if (span.from < from && span.from > low - near(span.y)) from = span.from;
      if (span.to > to && span.to < high + near(span.y)) to = span.to;
    }
    // A panel beside the rest, such as a menu down the side on a surface of its own, belongs to the page however little it says.
    for (const op of this.raw) {
      if (op.kind !== 'fill' || op.alpha < 0.5 || op.w < 160 || op.h < 160 || op.w > view * 0.5 || (op.x >= from && op.x + op.w <= to) || op.paint.includes('gradient(')) continue;
      if (over(op.paint, this.background) === over(this.background, this.background)) continue;
      const says = spans.filter((span) => span.text && span.from >= op.x && span.to <= op.x + op.w && span.y >= op.y && span.y <= op.y + op.h).length;
      if (says > 3) [from, to] = [Math.min(from, op.x), Math.max(to, op.x + op.w)];
    }
    // Nor is one without a surface left behind when it stands as high as the window.
    if (this.source.first && this.source.last && view >= 768)
      for (const menu of realm.doc.querySelectorAll('nav,aside')) {
        const box = menu.getBoundingClientRect();
        if (box.height < this.scroller.view * 0.6 || box.width < 100 || box.width > view * 0.25 || box.left < -2 || box.right > view + 2 || (box.left > view * 0.08 && box.right < view * 0.92) || (box.left >= from && box.right <= to)) continue;
        const words = spans.filter((span) => span.text && span.op.alpha > 0.4 && span.from >= box.left - 2 && span.to <= box.right + 2 && span.op.element && menu.contains(span.op.element));
        if (words.length > 3) [from, to] = [Math.min(from, box.left), Math.max(to, box.right)];
      }
    // Nor is any other column of links beside the start of the page, whatever it is made of: it is the site's menu.
    // Pictures hung there, such as stickers beside the column, are not: they would leave the page narrow on a wide sheet.
    if (this.source.first && this.source.last && view >= 768)
      for (const left of [true, false]) {
        const beside = this.links.filter((link) => link.y < this.scroller.view && link.w > 12 && link.h > 8 && link.h < 72 && link.w < view * 0.25 && link.x >= -2 && link.x + link.w <= view + 2 && (left ? link.x + link.w * 0.5 < from : link.x + link.w * 0.5 > to) && (link.element.textContent!.trim().length > 1 || !!link.element.getAttribute('aria-label')));
        const rows = new Set(beside.map((link) => Math.round(link.y / 12)));
        if (rows.size < 3 || beside.length > rows.size * 3) continue;
        const end = left ? Math.min(...beside.map((link) => link.x)) - 16 : Math.max(...beside.map((link) => link.x + link.w)) + 16;
        if (Math.abs(end - (left ? from : to)) > (to - from) * 0.6) continue;
        if (left) from = Math.min(from, end);
        else to = Math.max(to, end);
      }
    // Laid out from one side of the window to the other, such as a name at the left and what to press at the right, it reaches as far on both.
    const aside = (left: boolean) => spans.filter((span) => span.text && span.op.alpha > 0.4 && span.op.h > 14 && span.y > 160 && span.y < this.tall - 400 && span.from >= -2 && span.to <= view + 2 && (left ? span.from < view * 0.06 : span.to > view * 0.94));
    if (view >= 768 && from < view * 0.06 !== to > view * 0.94) {
      const far = aside(from >= view * 0.06);
      // On one line with something at the side that is on the sheet already.
      if (far.length && aside(from < view * 0.06).some((one) => far.some((other) => Math.abs(one.y - other.y) < 60))) [from, to] = [Math.min(from, ...far.map((span) => span.from)), Math.max(to, ...far.map((span) => span.to))];
    }
    // A drawing of the site's own across the foot, such as its name in large letters, isn't cut at the edges either.
    if (to - from < view * 0.98)
      this.banner.push(...this.raw.filter((op): op is Extract<Op, { kind: 'image' }> => op.kind === 'image' && !!op.live && !this.banner.includes(op) && op.live.tagName === 'CANVAS' && op.w > view * 0.95 && op.h < this.scroller.view * 0.9 && op.y + op.h > this.scroller.height - 160 && !read.some((span) => span.y > op.y && span.y < op.y + op.h)));
    const left = this.anchor();
    return { from: Math.max(0, from) - left, to: Math.min(view, to) - left };
  }

  /** Whether something lies wholly outside the window. */
  private aside({ left, right, top, bottom }: DOMRect) {
    const { width, view } = this.scroller;
    return left > width - 2 || right < 2 || top > view - 2 || bottom < 2;
  }

  /** Whether something fixed to the window is as much part of the page as the rest: on one that never scrolls all of it is, but for windows opened over it. */
  private stays(element: Element) {
    if (element === this.scroller.root || element === carrierOf(this.scroller)) return true;
    if (!this.source.first || (this.scroller.most >= 4 && !this.staged)) return false;
    if (this.source.last && this.onScreen) return true;
    // A window that is closed says nothing of what holds it, nor does being read out make a note of a part.
    const over = (one: Element) => one.matches(OVER) && !(one.matches('[aria-live],[role=status]') && one.textContent!.trim() && !one.matches('[class*=toast i]')) && look(one).display !== 'none';
    return !over(element) && ![...element.children].some(over);
  }

  /** Whether the page is a single screen under one picture, like a desktop: all that is fixed to the window is part of it. */
  private get onScreen(): boolean {
    return this.wholly();
  }

  /**
   * Whether the page is one scene fixed to the window that plays as the visitor scrolls, over a long
   * stretch with nothing on it. It is shown where the window is, as it stands there.
   */
  private get staged(): boolean {
    return (this.scene ??= (() => {
      const { scroller } = this;
      if (scroller.inner || scroller.most < scroller.view || !this.source.last) return false;
      const walker = realm.doc.createTreeWalker(this.scope, 1, (node) => (look(node as Element).position === 'fixed' || look(node as Element).display === 'none' ? 2 : 1));
      let seen = 0;
      for (let at = walker.nextNode() as Element | null, i = 0; at; at = walker.nextNode() as Element | null) {
        const says = at.matches('img,video,canvas,svg,iframe') || [...at.childNodes].some((node) => node.nodeType === 3 && (node as Text).data.trim());
        if (says && !at.matches('script,style,noscript,template')) {
          const box = at.getBoundingClientRect();
          // Drawings kept in store for others to use (as Framer does) aren't seen themselves.
          if (box.width > 4 && box.height > 4 && uncovered(at, box) !== 0 && !at.closest('[id*=template]') && ++seen > 4) return false;
        }
        if (++i > 4000) return false;
      }
      return [...this.scope.querySelectorAll('*')].some((one) => {
        if (look(one).position !== 'fixed') return false;
        const { width, height } = one.getBoundingClientRect();
        // One that holds a long page and moves it along as the window scrolls is that page, and no scene.
const far = (part: Element) => {
          const box = part.getBoundingClientRect();
          // A row that goes by sideways can't be laid out down the sheet: it is seen through the window, as on the page.
          return box.width > 40 && box.height > 8 && (box.top > scroller.view * 2 || box.bottom < -scroller.view);
        };
        return width > scroller.width * 0.9 && height > scroller.view * 0.9 && !!one.textContent!.trim() && ![...one.querySelectorAll('*')].slice(0, 600).some(far);
      });
    })());
  }
  private scene?: boolean;

  private wholly(): boolean {
    return (this.desk ??= [...this.scope.querySelectorAll('*')].slice(0, 60).some((element) => {
      const { width, height } = element.getBoundingClientRect();
      if (width < this.scroller.width * 0.97 || height < this.scroller.view * 0.9) return false;
      return element.matches('img,video') || /url\(/.test(look(element).backgroundImage);
    }));
  }
  private desk?: boolean;

  /** Where its part of the page starts, when only a part is taken. */
  anchor() {
    return this.settings.content ? this.scope.getBoundingClientRect().left : 0;
  }

  /** Moves everything read so far from its place on the screen to its place on the sheet. */
  private shift(ops: Op[], left: number, down: number) {
    this.each(ops, (box) => {
      box.x -= left;
      box.y += down;
    }, (y) => y + down);
    this.left = left;
    this.offset.y += down;
  }

  /** Goes over the box of everything read, once each, and the lines the text stands on. */
  private each(ops: Op[], move: (box: Box) => void, line: (y: number) => number) {
    const moved = new Set<object>();
    const once = (box: Box | null) => {
      if (!box || moved.has(box)) return;
      moved.add(box);
      move(box);
    };
    for (const op of ops.flatMap((one) => (one.mover ? [one, ...one.mover.ops] : [one]))) {
      once(op);
      if (op.mover) {
        once(op.mover.box);
        once(op.mover.at ?? null);
        op.mover.masks?.forEach(once);
        op.mover.ride?.slides.forEach(once);
      }
      op.clips.forEach(once);
      op.masks?.forEach(once);
      if (op.kind === 'text') {
        once(op.over);
        op.baseline = line(op.baseline);
        for (const one of op.lines) one.y = line(one.y);
      }
    }
    this.solids.forEach(once);
    this.links.forEach(once);
    for (const { box } of this.paged) once(box);
    for (const cut of this.cuts) {
      once(cut.op);
      cut.cy = cut.op.y + cut.op.h / 2;
    }
  }

  /** Takes the long empty stretches out of a joined page, such as the room a full-screen layout leaves. */
  private fold(from: number, to: number) {
    const titles = new Set<Op>(this.cuts.filter((cut) => cut.lift >= 3).map((cut) => cut.op));
    const taken = this.raw
      .filter((op) => op.alpha > 0.1 && op.y < to && op.y + op.h > from && (op.kind === 'text' || op.h < this.scroller.view * 0.5 || (op.kind === 'image' && op.w < this.scroller.width * 0.9)))
      .map((op) => ({ top: op.y, bottom: op.y + op.h, title: titles.has(op) }))
      .sort((a, b) => a.top - b.top);
    const cuts: { at: number; by: number }[] = [];
    let end = from;
    let title = false;
    for (const next of taken) {
      const [most, kept] = title ? [GAPS.titleMost, GAPS.titleKept] : [GAPS.most, GAPS.kept];
      if (next.top - end > most) cuts.push({ at: end + kept / 2, by: next.top - end - kept });
      if (next.bottom > end) [end, title] = [next.bottom, next.title];
    }
    if (!cuts.length) return to;
    const fold = (y: number) => cuts.reduce((sum, { at, by }) => sum - Math.min(by, Math.max(0, y - at)), y);
    this.each(this.raw, (box) => {
      const y = fold(box.y);
      box.h = fold(box.y + box.h) - y;
      box.y = y;
    }, fold);
    const { folded } = this;
    this.folded = (y) => fold(folded(y));
    return fold(to);
  }
  private folded = (y: number) => (this.within ? y : folded(this.holds, y));
  holds: Hold[] = [];
  /** The one being read. */
  private within: Hold | null = null;
  /** Reads something by itself that may be part of such a scene, which lies on the sheet where its stretch begins. */
  private amid<T>(element: Element, read: () => T): T {
    const hold = !this.within && this.holds.find((one) => one.element.contains(element));
    if (!hold) return read();
    const { y } = this.offset;
    this.within = hold;
    this.offset.y -= ran(hold, this.scroller.top);
    const got = read();
    this.offset.y = y;
    this.within = null;
    return got;
  }
  /** How long the page is on the sheet. */
  private get tall() {
    return this.folded(this.scroller.height);
  }

  /** What lies under something the page has laid over it, such as a menu that is open, doesn't stand up through that. */
  private under() {
    const order = new Map(this.raw.map((op, i) => [op, i]));
    const veils = this.raw.filter((op) => op.kind === 'fill' && !op.mover && op.w * op.h > 4000 && op.alpha > 0.9 && !op.turn && opaque(op.paint));
    if (!veils.length) return;
    const covered = (box: Box, at: number, part: number, not?: Element) =>
      veils.some((veil) => {
        if (order.get(veil)! <= at || (not && (!veil.element || not.contains(veil.element)))) return false;
        let [x, y, right, bottom] = [veil.x, veil.y, veil.x + veil.w, veil.y + veil.h];
        for (const c of veil.clips) [x, y, right, bottom] = [Math.max(x, c.x), Math.max(y, c.y), Math.min(right, c.x + c.w), Math.min(bottom, c.y + c.h)];
        const w = Math.min(right, box.x + box.w) - Math.max(x, box.x);
        const h = Math.min(bottom, box.y + box.h) - Math.max(y, box.y);
        return w > 0 && h > 0 && w * h > box.w * box.h * part;
      });
    this.cuts = this.cuts.filter((cut) => cut.ride || !covered(cut.op, order.get(cut.op) ?? Infinity, 0.4));
    // A piece may hold such a surface itself, so that has to be of another part of the page.
    const first = new Map<Element, number>();
    this.raw.forEach((op, i) => op.element && !first.has(op.element) && first.set(op.element, i));
    const own = new Map(this.solids.map((solid) => [solid, null as Element | null]));
    for (const element of first.keys()) {
      const solid = this.solidOf.get(element);
      if (solid && own.get(solid) === null) own.set(solid, element);
    }
    this.solids = this.solids.filter((solid) => {
      const element = own.get(solid);
      return solid.ride || !element || !covered(solid, first.get(element)!, 0.85, element);
    });
  }

  /** Settles the heights once it is known what stands on what. */
  private level(width: number, from: number, to: number) {
    const whole = (s: Box & { ride?: Mover }) => !!s.ride || s.x >= -1 && s.x + s.w <= width + 1 && s.y >= from - 1 && s.y + s.h <= to + 1;
    this.links = this.links.map((l) => (l.y + l.h > from && l.y < to ? l : { ...l, w: 0, h: 0 }));
    // A wide sheet is drawn smaller, so its pieces need a little more height to read the same.
    const more = Math.min(1.3, Math.max(1, width / 820));
    const cells = this.solids.filter((s) => s.kind === 'cell');
    const [low, high] = [Math.min(...cells.map((s) => s.lift)), Math.max(...cells.map((s) => s.lift))];
    for (const solid of this.solids) {
      // The faintest squares lie flat, and the strongest stand about half as high as they are wide.
      if (solid.kind === 'cell') solid.lift = high - low < 0.02 ? 0 : this.pieces.cell((solid.lift - low) / (high - low), solid.w);
      solid.lift *= more;
    }
    for (const cut of this.cuts) cut.lift *= more;
    this.solids = this.solids.filter((s) => s.lift > 0.3 && whole(s));
    const standing = new Set(this.solids);
    const footing = (on: Solid | null) => {
      while (on && !standing.has(on)) on = on.on;
      return on;
    };
    for (const solid of this.solids) {
      const on = (solid.on = footing(solid.on));
      solid.base = on?.top ?? 0;
      solid.top = Math.round((solid.base + solid.lift) * 4) / 4;
      solid.cy = on?.cy ?? solid.y + solid.h / 2;
      solid.delay = on?.delay ?? (solid.x / width) * 0.8;
    }
    this.cuts = this.cuts.filter((cut) => cut.ride || whole(cut.op));
    for (const cut of this.cuts) {
      cut.on = footing(cut.on);
      if (cut.on) Object.assign(cut, { cy: cut.on.cy, delay: cut.on.delay });
      else cut.delay = (cut.op.x / width) * 1.1;
    }
    // Those on slides go with them, and with nothing else.
    for (const one of [...this.solids, ...this.cuts]) {
      if (!one.ride) continue;
      const { box, ride } = one.ride;
      one.cy = one.ride.on?.cy ?? box.y + box.h / 2;
      one.delay = one.ride.on?.delay ?? Math.min(0.5, one.delay);
      if ('op' in one) ride!.cuts.push(one);
      else ride!.solids.push(one);
    }
    this.solids = this.solids.filter((s) => !s.ride);
    this.cuts = this.cuts.filter((cut) => !cut.ride);
  }

  /**
   * A picture the page lays over the edge of a card, such as a figure that sits on it, would be cut in two there: half
   * on the card, half on the sheet and hidden behind what stands up. It is lifted as a whole, just clear of the card.
   */
  private laid(ops: Op[]) {
    const known = new Set<Op>(this.cuts.map((cut) => cut.op));
    const first = new Map<Element, number>();
    const nth = new Map(ops.map((op, i) => [op, i]));
    ops.forEach((op, i) => op.element && !first.has(op.element) && first.set(op.element, i));
    const plain = (op: Op) => (op.kind === 'image' ? !op.live : op.kind !== 'fill' || !op.pane) && !op.mover && !op.blend && !op.group && !op.masks && op.alpha > 0.3;
    const share = (a: Box, b: Box) => (Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))) / (a.w * a.h);
    // What goes behind something large laid down after it, such as a sun behind a hill, stays flat: standing up it would be in front.
    const large = ops.filter((op) => op.kind === 'image' && op.w * op.h > 120_000 && op.alpha > 0.5 && !op.blend && !known.has(op));
    this.cuts = this.cuts.filter((cut) => cut.op.kind !== 'image' || !large.some((op) => nth.get(op)! > (nth.get(cut.op) ?? Infinity) && share(cut.op, op) > 0.1 && share(cut.op, op) < 0.97));
    // Large raised words a label or a picture is laid over.
    const titles = this.cuts.filter((cut) => cut.op.kind === 'text' && !cut.op.turn && cut.op.h > 30 && cut.lift > 2);
    const lifted: Cut[] = [];
    for (const [i, op] of ops.entries()) {
      if (!plain(op) || op.w * op.h > 120_000 || op.w * op.h < 40 || known.has(op) || !op.element) continue;
      const box = op.turn ? covered(op, op.turn) : op;
      // What is cut to a shape is painted cut as well.
      if (op.clips.filter((c) => !c.path).map((c) => (c.turn && op.turn ? { ...covered(c, c.turn), turn: null } : c)).some((c) => c.turn || box.x < c.x - 1 || box.y < c.y - 1 || box.x + box.w > c.x + c.w + 1 || box.y + box.h > c.y + c.h + 1)) continue;
      const own = this.solidOf.get(op.element);
      const words = op.kind === 'text';
      let top = 0;
      let by: { cy: number; delay: number } | null = null;
      let on: Solid | null = null;
      let link = -1;
      if (!own && !op.turn && (words || (op.kind === 'image' && Math.min(op.w, op.h) >= 14))) {
        // Of words the box is higher than the letters.
        const print = words ? { ...op, y: op.y + op.h * 0.2, h: op.h * 0.6 } : op;
        const under = ledge(print, this.solids, (solid) => (first.get(solid.element) ?? Infinity) < i && (!words || !solid.element.contains(op.element!)), words ? 6 : 4);
        if (under) [top, by, link] = [under.top, under, under.element.contains(op.element) ? under.link : -1];
      }
      for (const cut of titles) {
        if ((nth.get(cut.op) ?? Infinity) > i || cut.op.element === op.element || box.h > cut.op.h * 0.6 || share(box, cut.op) < 0.35) continue;
        const high = (cut.on?.top ?? 0) + cut.lift;
        if (high > top) [top, by] = [high, cut];
      }
      // Its own ground goes under its words.
      if (by) for (const cut of lifted) if (share(box, cut.box ?? cut.op) > 0.5) top = Math.max(top, cut.lift - 0.35);
      if (words && !by && !op.turn && op.h < 60) {
        // Seen from the front, a piece hides what stands close behind it: words there come up with it a little.
        for (const s of this.solids) {
          const gap = s.y - op.y - op.h * 0.82;
          const high = s.top - s.base;
          if (gap < -op.h * 0.2 || gap > high * 2 || Math.min(s.x + s.w, op.x + op.w) - Math.max(s.x, op.x) < Math.min(op.w * 0.5, 12) || s.element.contains(op.element) || (s.on && !s.on.element.contains(op.element))) continue;
          const up = high - Math.max(0, gap) / 2;
          if (up > top + 0.5) [top, by, on] = [up, s, s.on];
        }
      }
      if (by) lifted.push({ op, box, over: true, low: true, lift: top + 0.6, on, cy: by.cy, delay: by.delay, link });
    }
    this.cuts.push(...lifted);
    const up = new Set(lifted.filter((cut) => cut.op.kind !== 'text').map((cut) => cut.op.element));
    if (up.size) this.solids = this.solids.filter((solid) => !up.has(solid.element));
  }

  /** How an element looks, with the colours it is changing to: halfway there they would be read again and again. */
  private styleOf(element: Element): CSSStyleDeclaration {
    const style = look(element);
    const ends = this.moving.ends.get(element);
    if (!ends) return style;
    return new Proxy(style, {
      get: (own, name) => {
        if (typeof name === 'string' && name in ends) return ends[name];
        // The letters go by this one, which follows the other unless the page says otherwise.
        if (name === 'webkitTextFillColor' && ends.color && own.webkitTextFillColor === own.color) return ends.color;
        const value = Reflect.get(own, name, own);
        return typeof value === 'function' ? value.bind(own) : value;
      }
    });
  }

  private walk(element: Element, from: State) {
    if (isLifted(element) || leaving.has(element)) return;
    const hold = !this.within && !this.pinned && this.holds.find((one) => one.element === element);
    if (hold) {
      this.amid(element, () => this.walk(element, from));
      return;
    }
    if (element.matches(NONE) || (this.settings.skip && element.matches(this.settings.skip))) return;
    if (!(this.source.first && this.source.last) && this.furniture(element)) return;
    const style = this.styleOf(element);
    if (style.display === 'none') return;
    if (style.display === 'contents') return this.inside(element, style, from);
    const { position } = style;

    const pages = this.mover ? null : pagesOf(element, style);
    // The bar at the top that is put away and brought back slides too, but on the sheet it stays.
    const bar = tops.has(element) && element.matches('header,nav,:has(header,nav)');
    // Nor does what holds the panels of a page that goes sideways: they are laid out one below the other here.
    const holds = !!lane && lane.hung.contains(element) && lane.panels.some((panel) => element.contains(panel));
    if (!holds && (pages || (this.moving.slides.has(element) && !bar)) && !this.rows.has(element) && this.slide(element, style, from, pages)) return;
    // The picture of a frame that stands is on its face and edges as well, under what is drawn of it as it grows.
    if ((isPatch(element) || this.beats(element)) && this.patch(element, style, from) && !(framed.has(element) && parseFloat(style.opacity) > 0.98 && from.solid && this.solidOf.get(from.solid.element!) === from.solid && frames.get(from.solid.element!)?.of === element)) return;
    const state = { ...from };
    if (this.moving.idle.has(element) || (isSvg(element) && [...this.moving.idle, ...this.moving.slides].some((one) => element.contains(one)))) state.idle = true;
    const rect = element.getBoundingClientRect();
    if (this.span && rect.height > 0 && (rect.top > this.span.to || rect.bottom < this.span.from) && position !== 'fixed') return;
    const box = this.boxOf(rect);
    // A bar that stays at the top and says nothing is a veil for what scrolls under it. Nothing does on the sheet.
    if ((position === 'sticky' || loosened.has(element)) && rect.height < 160 && rect.width > 200 && !element.childElementCount && !element.textContent!.trim()) return;
    const placed = position !== 'static';
    const floating = position === 'absolute' || position === 'fixed';

    // A bar that is part of the page at its top and only held to the window further down, where it may be put away: this is its place.
    if (placed && position !== 'fixed' && this.scroller.top < 8 && rect.top < 60 && rect.bottom > 4 && rect.height < 180 && rect.width > this.scroller.width * 0.6) tops.set(element, rect.top);
    // On its way back there it is that much above it.
    const away = position === 'relative' && style.transform !== 'none' && tops.has(element) ? tops.get(element)! - rect.top - this.scroller.top : 0;
    if (away > 4 && away <= rect.height + 4) {
      const y = this.offset.y;
      this.offset.y += away;
      this.place(element, style, this.boxOf(rect), state, from, placed, floating);
      this.offset.y = y;
      return;
    }
    // Taken out of its box while nobody looks at it: it is read where it stood when they did.
    const once = !this.mover && stood.get(element);
    if (once && !state.turn && !this.inWindow(element.parentElement ?? element) && uncovered(element, rect) === 0) {
      const { slid } = this;
      this.slid = { x: slid.x + rect.left - once.x, y: slid.y + rect.top + this.scroller.top - parked(element, this.scroller) - once.y };
      this.place(element, style, this.boxOf(rect), state, from, placed, floating);
      this.slid = slid;
      return;
    }
    // A drawer that is shut waits beside the window, also on a page of one screen, whose corners are read.
    if (position === 'fixed' && !this.framing && !this.pinned && !this.staged && this.scroller.most < 4 && rect.width > 40 && rect.height > 40 && this.aside(rect) && ![...element.querySelectorAll('a,button,img,svg,p')].some((one) => !this.aside(one.getBoundingClientRect()))) return;
    // In a frame there is no window but the frame, which lies on the page whole.
    if (position === 'fixed' && !this.framing && lane?.hung !== element && !this.stays(element)) {
      // A bar fixed to the top belongs at the top of the page; anything else floats over it, and stays off.
      if (this.pinned) return this.place(element, style, box, state, from, placed, floating);
      if (this.opens(element, rect)) {
        const y = this.offset.y;
        this.offset.y -= this.scroller.top;
        this.pinned = true;
        this.place(element, style, this.boxOf(rect), state, from, placed, floating);
        this.pinned = false;
        this.offset.y = y;
        return;
      }
      if (this.backdrop(element, style, rect)) {
        const y = this.offset.y;
        this.offset.y -= this.scroller.top;
        this.pinned = true;
        this.place(element, style, this.boxOf(rect), { ...state, solid: null }, from, placed, floating);
        this.pinned = false;
        this.offset.y = y;
        return void this.backdrops.push(element);
      }
      // A footer that lies still behind the page, which leaves it free at its end.
      if (this.revealed(element, rect)) {
        const y = this.offset.y;
        this.offset.y = this.scroller.height - this.scroller.view;
        this.pinned = true;
        this.place(element, style, this.boxOf(rect), state, from, placed, floating);
        this.pinned = false;
        this.offset.y = y;
        return;
      }
      if (this.pinnedUp(element, rect)) return void this.hangs.push([element, state]);
      if (this.leads(element, style, rect)) return void this.menus.push([element, state]);
      const dock = this.dock(element, style, rect);
      if (dock) return void this.menus.push([dock, state]);
      const top = rect.top + this.tucked(element, rect);
      // A logo or a button that stays by itself in a corner at the top is part of the bar there.
      const mark = rect.width >= 16 && rect.height >= 16 && rect.height <= 120 && style.pointerEvents !== 'none' && (element.matches('a,button,img,svg') || !!element.querySelector('a,button')) && rect.left >= 0 && rect.right <= this.scroller.width;
      // A list that drops down from a button hangs from that on the page, though it is held to the window: under one of the bar at the top it goes along with the bar.
      if (element.matches(DROPS) || (element.childElementCount < 3 && element.querySelector(`:scope>:is(${DROPS})`))) {
        if (rect.width < 8 || rect.height > this.scroller.view * 0.9) return;
        const y = this.offset.y;
        const bar = [...realm.doc.querySelectorAll('[aria-expanded=true]')].some((button) => {
          for (let at: Element | null = button; at; at = at.parentElement) if (look(at).position === 'fixed') return true;
          return false;
        });
        if (bar) this.offset.y = 0;
        this.place(element, style, this.boxOf(rect), state, from, placed, floating);
        this.offset.y = y;
        return;
      }
      // One that has unfolded a menu is still the bar it was.
      if (top > 60 || (rect.height > 180 && !bars.has(element)) || (rect.width < 200 && !mark) || style.visibility === 'hidden') return;
      if (!this.source.first) return;
      bars.add(element);
      if (this.scroller.top < 8 && parseFloat(style.opacity) >= 0.95) always.add(element as HTMLElement);
      this.held.push(element);
      const y = this.offset.y;
      this.offset.y = this.tucked(element, rect);
      box.y = rect.top + this.offset.y;
      this.place(element, style, box, state, from, placed, floating);
      this.offset.y = y;
      return;
    }
    // On a page of one screen the buttons in a corner at its foot wait too, until it is known how wide the rest is.
    if (position === 'fixed' && !this.framing && !this.pinned && !this.staged && rect.width < 240 && rect.height < 90 && rect.top > this.scroller.view * 0.8 && (rect.right < this.scroller.width * 0.16 || rect.left > this.scroller.width * 0.84) && this.leads(element, style, rect)) return void this.menus.push([element, state]);
    this.place(element, style, box, state, from, placed, floating);
  }

  /** Pictures a page has hung up beside its text, always in the window. They hang beside its first screen here. */
  private pinnedUp(element: Element, rect: DOMRect) {
    if (!this.source.first || !this.source.last || this.scroller.width < 768 || rect.width < 60 || rect.height < 60 || element.matches(OVER) || element.textContent!.trim().length > 60) return false;
    const pictures = [element, ...element.querySelectorAll('img,svg')].filter((one) => one.matches('img,svg')).map((one) => one.getBoundingClientRect());
    const large = pictures.filter(({ width, height, left, right }) => width >= 56 && height >= 56 && width < this.scroller.width * 0.25 && (right < this.scroller.width * 0.3 || left > this.scroller.width * 0.7));
    return large.length > 0 && large.length >= pictures.length * 0.5;
  }
  private hangs: [Element, State][] = [];

  private hang() {
    // One at a single side is an advertisement or a widget of the site's, which floats over it and stays off.
    const middles = this.hangs.map(([element]) => element.getBoundingClientRect()).map((box) => box.left + box.width / 2);
    if (!middles.some((x) => x < this.scroller.width / 2) || !middles.some((x) => x > this.scroller.width / 2)) return;
    const y = this.offset.y;
    this.offset.y = 0;
    for (const [element, state] of this.hangs) {
      const own = new Layer(0);
      const before = [this.solids.length, this.cuts.length, this.links.length];
      this.pinned = true;
      this.walk(element, { ...state, clips: [], held: [], masks: undefined, context: own, layer: own });
      this.pinned = false;
      const ops = own.flat([]);
      const seen = ops.filter((op) => (op.kind === 'image' || op.kind === 'text') && op.alpha > 0.1);
      const taken = seen.some((one) => this.raw.some((op) => op.kind === 'text' && op.alpha > 0.3 && op.x < one.x + one.w && op.x + op.w > one.x && op.y < one.y + one.h && op.y + op.h > one.y));
      if (!seen.length || taken) {
        this.solids.length = before[0];
        this.cuts.length = before[1];
        this.links.length = before[2];
        continue;
      }
      this.page.over.push(own);
      this.reach = { from: Math.min(this.reach.from, ...seen.map((op) => Math.max(0, op.x - 24))), to: Math.max(this.reach.to, ...seen.map((op) => Math.min(this.scroller.width, op.x + op.w + 24))) };
      for (const op of ops) this.row.add(op);
    }
    this.offset.y = y;
    this.raw = this.page.flat([]);
  }

  /**
   * What stands still behind the page and fills the window: a pattern, a glow, a picture the first screen is read over.
   * Its colours and patterns go down the whole sheet, its pictures stay at the top. One that is drawn all the time by the
   * site stays off: it would have to be painted again and again under everything else.
   */
  private backdrop(element: Element, style: CSSStyleDeclaration, rect: DOMRect) {
    const { view, width } = this.scroller;
    if (!this.source.first || rect.width < width * 0.95 || rect.height < view * 0.9 || Math.abs(rect.top) > view * 0.15 || element.matches(OVER) || style.visibility !== 'visible' || parseFloat(style.opacity) < 0.2 || element.matches('canvas,video') || element.contains(this.scroller.root)) return false;
    if (!element.querySelector('img,svg') && (element.querySelector('canvas,video') || ![element, ...element.querySelectorAll('*')].slice(0, 40).some((one) => look(one).backgroundImage !== 'none' || !isClear(look(one).backgroundColor)))) return false;
    if (element.querySelectorAll('a[href],button,input,h1,h2,p').length > 2) return false;
    const said = [...this.scope.querySelectorAll('h1,h2,p,a,button')].find((one) => !element.contains(one) && one.textContent!.trim() && one.getClientRects().length && look(one).position !== 'fixed');
    return !!said && behind(element, said);
  }
  private backdrops: Element[] = [];

  private revealed(element: Element, rect: DOMRect) {
    const { view, width, most } = this.scroller;
    if (!this.source.last || most < 40 || rect.top < view * 0.12 || rect.height < 90 || rect.width < width * 0.9 || rect.bottom < view - 2 || rect.bottom > view + 40 || element.matches(OVER)) return false;
    // The room for it is a margin or an empty box as high as it is.
    return [...(element.parentElement?.children ?? [])].some((other) => {
      const { marginBottom, paddingBottom, position } = look(other);
      if (other === element || position === 'fixed') return false;
      return Math.abs(parseFloat(marginBottom) - rect.height) < rect.height * 0.15 || Math.abs(parseFloat(paddingBottom) - rect.height) < 6 || (!other.textContent!.trim() && Math.abs(other.getBoundingClientRect().height - rect.height) < 6);
    });
  }

  /** The site's menu, where it isn't a bar at the top but stands at a side or the bottom of the window. */
  private leads(element: Element, style: CSSStyleDeclaration, rect: DOMRect) {
    const { width, view } = this.scroller;
    if (!this.source.first || !this.source.last || this.settings.content || width < 768 || this.lane || element.matches(OVER) || /chat|widget|banner/i.test(`${element.id} ${element.getAttribute('class')}`)) return false;
    if (style.visibility !== 'visible' || style.pointerEvents === 'none' || parseFloat(style.opacity) < 0.9 || rect.width < 24 || rect.height < 20 || rect.left < 0 || rect.right > width || rect.top < 0 || rect.bottom > view + 2) return false;
    const foot = rect.top > view * 0.7 && rect.height < 170;
    const side = rect.top > 40 || rect.height > 180 ? rect.width < width * 0.3 && rect.height > 60 && (rect.right < width * 0.4 || rect.left > width * 0.6) : false;
    if (!foot && !side) return false;
    const presses = [...element.querySelectorAll('a[href],button,[role=button],[role=link]')].filter((one) => {
      const box = one.getBoundingClientRect();
      return box.width > 8 && box.height > 8 && look(one).visibility === 'visible' && !one.parentElement!.closest('a[href],button');
    });
    return presses.length > 1 && !/cookie|consent/i.test(element.textContent!);
  }

  /** The menu in a layer that lies over the whole window like glass, which lets every press through but those on it. */
  private dock(layer: Element, style: CSSStyleDeclaration, rect: DOMRect) {
    if (style.pointerEvents !== 'none' || rect.width < this.scroller.width * 0.9) return null;
    let row = [...layer.children];
    for (let depth = 0; depth < 4 && row.length && row.length < 40; depth++) {
      const found = row.find((one) => {
        const own = look(one);
        return own.pointerEvents !== 'none' && this.leads(one, own, one.getBoundingClientRect());
      });
      if (found) return found;
      row = row.flatMap((one) => [...one.children]);
    }
    return null;
  }
  private menus: [Element, State][] = [];
  /** How much longer the sheet is than the page, for a menu at its foot. */
  private extra = 0;

  /** Lays those menus on the sheet: one at a side stands beside the start of the page, close to it, and one from the bottom of the window at the page's foot. */
  private lay() {
    const { scroller, reach } = this;
    const edge = { ...reach };
    const y = this.offset.y;
    const { slid } = this;
    for (const [element, state] of this.menus) {
      const rect = element.getBoundingClientRect();
      const foot = rect.top > scroller.view * 0.7 && rect.height < 170;
      const left = rect.left + rect.width / 2 < scroller.width / 2;
      const own = new Layer(0);
      let by = 0;
      if (foot && scroller.most < 4) {
        // Right where it is, or closer in where the page is a column in the middle.
        this.offset.y = 0;
        const amid = Math.abs(reach.from + reach.to - scroller.width) / 2 < scroller.width * 0.12;
        if (amid) by = Math.max(reach.from - rect.left, 0) + Math.min(reach.to - rect.right, 0);
        else [edge.from, edge.to] = [Math.min(edge.from, rect.left), Math.max(edge.to, rect.right)];
      } else if (foot) {
        this.offset.y = scroller.height + BESIDE - rect.top;
        by = Math.max(reach.from - rect.left, 0) + Math.min(reach.to - rect.right, 0);
        this.extra = Math.max(this.extra, Math.round(rect.height) + BESIDE * 2);
      } else {
        this.offset.y = 0;
        by = left ? Math.max(0, reach.from - BESIDE - rect.right) : Math.min(0, reach.to + BESIDE - rect.left);
        const [from, to] = [rect.left + by, rect.right + by];
        // On top of what the page says it would only be in the way.
        if (this.raw.some((op) => (op.kind === 'text' || op.kind === 'image') && op.alpha > 0.3 && op.w < scroller.width * 0.9 && op.x < to && op.x + op.w > from && op.y < rect.bottom && op.y + op.h > rect.top)) continue;
        edge.from = Math.min(edge.from, from);
        edge.to = Math.max(edge.to, to);
      }
      this.slid = { x: slid.x - by, y: slid.y };
      const before = [this.solids.length, this.cuts.length];
      this.pinned = true;
      this.walk(element, { ...state, clips: [], held: [], masks: undefined, context: own, layer: own });
      this.pinned = false;
      this.page.over.push(own);
      for (const one of [...own.flat([]), ...this.solids.slice(before[0])]) this.outside.add(one);
      for (const op of own.flat([])) this.row.add(op);
    }
    this.slid = slid;
    this.offset.y = y;
    // A page in the middle of the screen stays in the middle of the sheet.
    if (Math.abs(reach.from + reach.to - scroller.width) / 2 < scroller.width * 0.06) {
      const more = Math.max(reach.from - edge.from, edge.to - reach.to);
      if (more < (reach.to - reach.from) * 0.4) [edge.from, edge.to] = [Math.max(0, reach.from - more), Math.min(scroller.width, reach.to + more)];
    }
    this.reach = edge;
    this.raw = this.page.flat([]);
    // The ground the page ends on goes on under it.
    if (this.extra) for (const op of this.raw) if (op.kind === 'fill' && !op.turn && !op.mover && op.w > scroller.width * 0.97 && op.y + op.h > this.tall - 3 && op.y + op.h < this.tall + 3) op.h += this.extra;
  }

  /**
   * The opening of a page whose title stands still, filling the window, while the rest of the page comes over it:
   * the layer the title is in. It is told by how it stands before anyone scrolls, and lies at the top of the sheet.
   */
  private title?: Element | null;
  private opening(): Element | null {
    if (this.title !== undefined) return this.title;
    return (this.title = this.openingOf());
  }
  private openingOf(): Element | null {
    if (!this.source.first || this.staged) return null;
    const { scroller } = this;
    const doc = realm.doc;
    if (scroller.top < 8 && !openings.get(doc)?.isConnected) {
      let layer: Element | null = null;
      for (let at = this.scope.querySelector('h1') as Element | null; at && at !== doc.body; at = at.parentElement) if (look(at).position === 'fixed') layer = at;
      const box = layer?.getBoundingClientRect();
      if (layer && box && box.height > scroller.view * (box.width > scroller.width * 0.9 ? 0.6 : 0.9) && Math.abs(box.top) < 8 && !layer.closest('dialog,[role=dialog],[aria-modal]') && !layer.contains(this.scroller.root) && look(layer).visibility === 'visible' && parseFloat(look(layer).opacity) > 0.5) openings.set(doc, layer);
    }
    const found = openings.get(doc);
    return found?.isConnected ? found : null;
  }
  private pinned = false;

  /** Whether a layer that fills the window is that opening, or the moving picture behind it. */
  private opens(element: Element, rect: DOMRect) {
    const title = this.opening();
    // A film or a scene fixed behind a first screen with nothing else on it is what that screen shows.
    const scene = this.holds.some(({ from }) => from < this.scroller.view * 0.5);
    if (!title) return this.source.first && rect.height > this.scroller.view * 0.9 && rect.width > this.scroller.width * 0.9 && !element.textContent!.trim() && !element.matches(OVER) && [element, ...element.querySelectorAll('canvas,video')].some((one) => one.matches('canvas,video') && one.getBoundingClientRect().height > this.scroller.view * 0.6) && (scene || this.bare());
    return element === title || (rect.height > this.scroller.view * 0.9 && rect.width > this.scroller.width * 0.9 && !element.contains(title) && (element.matches('canvas,video') || !!element.querySelector('canvas,video')) && !element.textContent!.trim());
  }

  /** Whether the page leaves its first screen empty: what it says starts further down. */
  private bare() {
    return (this.empty ??= (() => {
      const { scroller } = this;
      const walker = realm.doc.createTreeWalker(this.scope, 5, (node) => (node.nodeType === 1 && /^(fixed)$/.test(look(node as Element).position) ? 2 : 1));
      let much = 0;
      for (let at = walker.nextNode(); at; at = walker.nextNode()) {
        const one = at.nodeType === 3 ? ((at as Text).data.trim() ? at.parentElement : null) : (at as Element).matches('img,video,canvas,svg,iframe') ? (at as Element) : null;
        const box = one?.getBoundingClientRect();
        if (!box?.width || !box.height || box.top + scroller.top > scroller.view * 0.7) continue;
        if (box.bottom + scroller.top > 120 && ++much > 1) return false;
      }
      return true;
    })());
  }
  private empty?: boolean;

  /** How far a bar has slid out of the window: many hide as the visitor scrolls down. On the sheet it stays where it is at the top of the page. */
  private tucked(bar: Element, rect: DOMRect) {
    // Back at the top it may still be on its way in.
    if (this.scroller.top < 8 && (rect.bottom > 4 || !tops.has(bar))) tops.set(bar, rect.top);
    return Math.max(0, (tops.get(bar) ?? rect.top) - rect.top);
  }

  /** The menu and footer every page of a site repeats, which one sheet needs only once. */
  private furniture(element: Element) {
    const { first, last } = this.source;
    // One with the page's title in it is its opening rather than the site's menu.
    if (element.tagName === 'HEADER' && element.querySelector('h1') && element.getBoundingClientRect().height > 140) return false;
    if (!first && /^(HEADER|NAV)$/.test(element.tagName) && !element.closest('main,article')) return true;
    if (last || element.tagName !== 'FOOTER' || element.closest('article,blockquote')) return false;
    // Inside the main part a footer is the page's only when it comes at its end.
    for (let at: Element = element; at.tagName !== 'MAIN'; at = at.parentElement) {
      if (at.nextElementSibling && at.closest('main')) return false;
      if (!at.parentElement) break;
    }
    return true;
  }

  private place(element: Element, style: CSSStyleDeclaration, box: Box, state: State, from: State, placed: boolean, floating: boolean) {
    state.element = element;
    // The back of a card that has not been turned over.
    const space = spaceOf(style, from.space);
    state.space = style.transformStyle === 'preserve-3d' ? space : undefined;
    if (space && style.backfaceVisibility === 'hidden' && turnedOver(space)) return;
    if (beaten(element)) return;
    let opacity = parseFloat((!this.mover && this.moving.ends.get(element)?.opacity) || style.opacity);
    // The opening fades as the page comes over it, which on the sheet it never does.
    // Of a scene that plays in the window each part shows as far as it does there, and so does the still over a film.
    const plays = (!!this.within && this.scroller.top > this.within.start + 2) || (opacity < 0.98 && is(element, 'IMG') && this.cover(element));
    const arriving = !plays && opacity < 0.98 && (openings.get(realm.doc) === element || this.arriving(element, style, opacity, floating));
    const stays = !plays && !arriving && this.lasting(element, opacity);
    if (arriving || element === this.alone || stays) opacity = 1;
    // It is read where it will lie once it is there.
    const off = arriving && parseFloat(style.opacity) < 0.05 && !floating && !state.turn && !this.mover && !acting.has(element) ? slideOf(element) : null;
    if (off && (off.x || off.y) && Math.abs(off.x) + Math.abs(off.y) < 240) {
      const { slid } = this;
      this.slid = { x: slid.x + off.x, y: slid.y + off.y };
      this.put(element, style, this.boxOf(element.getBoundingClientRect()), state, from, placed, floating, opacity, true);
      this.slid = slid;
      return;
    }
    this.put(element, style, box, state, from, placed, floating, opacity, arriving || stays);
  }

  private put(element: Element, style: CSSStyleDeclaration, box: Box, state: State, from: State, placed: boolean, floating: boolean, opacity: number, arriving: boolean) {
    if (opacity < 0.02) return void (faint.size < 400 && faint.add(element));
    // Hidden from sight for screen readers only.
    if (floating && box.w <= 1 && box.h <= 1 && /hidden|clip/.test(style.overflow)) return;
    if (floating && style.clip.startsWith('rect(')) {
      const [t, right, b, l] = style.clip.match(/-?[\d.]+/g)?.map(Number) ?? [];
      if (b - t <= 1 || right - l <= 1) return;
    }
    state.alpha *= opacity;

    const turn = turnOf(style);
    if (turn) state.turn = state.turn ? times(state.turn, turn) : turn;
    // What is still on its way in is out of focus only until it gets there.
    const filter = arriving ? style.filter.replace(/blur\([^)]*\)/g, '').trim() || 'none' : style.filter;
    if (filter !== 'none') state.filter = `${state.filter} ${filter}`.trim();
    if (style.mixBlendMode !== 'normal') {
      if (element.childElementCount && !isSvg(element) && !state.group) [state.group, state.blend] = [{ blend: style.mixBlendMode }, ''];
      else state.blend = style.mixBlendMode;
    }
    if (floating) state.clips = state.held;

    const z = parseInt(style.zIndex);
    const item = placed || /flex|grid/.test(element.parentElement ? look(element.parentElement).display : '');
    const stacks =
      (item && !Number.isNaN(z)) || opacity < 1 || style.transform !== 'none' || style.filter !== 'none' ||
      style.isolation === 'isolate' || style.mixBlendMode !== 'normal' || position(style) || style.translate !== 'none' || style.scale !== 'none' || style.rotate !== 'none';
    if (placed || stacks) {
      const layer = new Layer(item && !Number.isNaN(z) ? z : 0);
      (layer.z < 0 ? from.context.under : from.context.over).push(layer);
      state.layer = layer;
      if (stacks) state.context = layer;
    }

    if (style.textDecorationLine !== 'none' && style.textDecorationLine) state.deco = style;
    else if (floating || /^inline-/.test(style.display) || style.float !== 'none') state.deco = null;

    const size = state.turn ? this.sizeOf(element, style, box, state.turn) : box;
    const visible = style.visibility === 'visible';
    const radii = radiiOf(style, size);
    const link = this.linkOf(element, style, box, visible);
    if (link >= 0) state.link = link;

    // A long part that the page darkens towards the foot of the window, and lights up as it is scrolled, lies in full light here.
    const shaded = size.h > this.scroller.view * 0.8 && /^linear-gradient\(/.test((element as HTMLElement).style?.maskImage ?? '') && /-?[\d.]+px/.test((element as HTMLElement).style.maskImage) && element.textContent!.trim().length > 200;
    const masks = arriving || shaded || size.w <= 0 || size.h <= 0 ? [] : this.masksOf(style, size, radii, state.turn);
    if (masks.length) state.masks = [...(state.masks ?? []), ...masks];

    const surface = this.surface(style, state.behind);
    // A clip path cuts the box itself; hidden overflow only what is inside it.
    const path = style.clipPath !== 'none' && !style.clipPath.startsWith('url') && style.display !== 'inline' ? style.clipPath : '';
    const left = path ? insetOf(path, size) : null;
    // Cut down to a part of itself, such as a card folded up to its first line, it stands up as no more than that.
    if (visible && box.w > 2 && box.h > 2 && !state.turn && (!path || left)) this.raise(element, style, left ?? box, left && Math.max(...left.r) > 0 ? left.r : radii, state, surface);
    if (frames.has(element) && state.solid === from.solid && !this.mover) this.frame(element, box, radii, state);
    if (!isClear(style.backgroundColor)) state.behind = over(style.backgroundColor, state.behind);

    if (path) state.clips = [...state.clips, left ? { ...left, turn: state.turn } : { ...size, r: FLAT, turn: state.turn, path }];

    // The box of the root is the page itself, painted as its ground.
    if (visible && size.w > 0 && size.h > 0 && element !== realm.doc.documentElement && !this.faces.has(element)) {
      const body = element === realm.doc.body && !stacks;
      const into = body ? this.page.own : state.layer.own.length || !(placed || stacks) ? state.layer.flow : state.layer.own;
      // Words with a ground of their own that run over onto another line have one on each.
      const rows = style.display === 'inline' && !state.turn && !style.backgroundClip.includes('text') ? [...element.getClientRects()].filter((r) => r.width > 0.5) : [];
      if (rows.length > 1) {
        for (const [i, row] of rows.entries()) {
          const [first, last] = [i === 0, i === rows.length - 1];
          const at = radii.map((r, corner) => ((corner === 0 || corner === 3 ? first : last) ? r : 0)) as unknown as Radii;
          this.paintBox(into, style, this.boxOf(row), at, state, element);
        }
      } else this.paintBox(into, style, size, radii, state, element);
    }

    // What the page scrolls in is the window it is seen through, not a cut in the page.
    if (!this.mover && !state.turn && element !== this.scroller.root) {
      const found = carouselOf(element, style, this.moving.slides);
      if (found) this.rows.set(found.row, found);
    }
    const clip = element === this.scroller.root || element === carrierOf(this.scroller) ? null : this.clipOf(style, size, radii, state.turn);
    if (clip) state.clips = [...state.clips, clip];
    if (placed || turn) state.held = state.clips;

    if (visible && this.replaced(element, style, size, radii, state)) return;
    const row = this.rows.get(element);
    if (row && this.ride(element, style, state, row)) return;
    this.inside(element, style, state);
  }

  private inWindow(element: Element) {
    const { top, bottom, height } = element.getBoundingClientRect();
    const { view } = this.scroller;
    // One that only reaches in at an edge has yet to come, or has gone.
    return Math.min(bottom, view) - Math.max(top, 0) > Math.min(height, view) * 0.3;
  }

  private atEdge(element: Element) {
    const { top, bottom } = element.getBoundingClientRect();
    const { view } = this.scroller;
    const middle = (top + bottom) / 2;
    return bottom - top < view * 0.6 && (middle < view * 0.24 || middle > view * 0.76);
  }

  /** Whether something faded out only because it was scrolled out of the window: there it had been seen in full. */
  private lasting(element: Element, opacity: number) {
    if (this.inWindow(element)) {
      if (opacity >= 0.95) seen.set(element, ++sights);
      // Fainter only near the edge of the window, it is so for being scrolled past there.
      else if (!this.atEdge(element)) seen.delete(element);
      if (opacity >= 0.95 || !this.atEdge(element)) return false;
    }
    const when = seen.get(element);
    if (opacity >= 0.95 || !when) return false;
    // Of several that take turns in one place, it is the one seen last.
    const own = element.getBoundingClientRect();
    return ![...(element.parentElement?.children ?? [])].some((other) => {
      if (other === element || (seen.get(other) ?? 0) < when) return false;
      const box = other.getBoundingClientRect();
      return Math.min(box.right, own.right) - Math.max(box.left, own.left) > own.width * 0.5 && Math.min(box.bottom, own.bottom) - Math.max(box.top, own.top) > own.height * 0.5;
    });
  }

  /** Whether something faded out is only waiting for the visitor to reach it. */
  private arriving(element: Element, style: CSSStyleDeclaration, opacity: number, floating: boolean) {
    if (this.settings.reveal && element.matches(this.settings.reveal)) return true;
    if (is(element, 'IMG') || is(element, 'PICTURE')) return !(floating && (this.waits(element) || this.turned(element, opacity) || this.idle(element)));
    // A film with nothing to show yet, such as the visitor's own camera.
    if (is(element, 'VIDEO') && element.readyState < 2 && !element.poster) return false;
    // Growing as it slides in from beside its place, it goes by the scrolling: neither by the pointer, nor by what is read aloud.
    if (early.has(element as HTMLElement) && !element.closest('[inert]') && slid(element as HTMLElement) >= 40) return true;
    if (opacity >= 0.9 || element.closest('[inert],[aria-hidden=true]') || element.matches(':disabled,[aria-disabled=true]')) return false;
    const inline = (element as HTMLElement).style?.opacity;
    // One of several that take turns in the same place, where another shows now.
    if (floating && this.waits(element)) return false;
    // Laid over a picture it says more about it, and waits for the pointer rather than for its turn.
    if (floating && this.covers(element)) return false;
    // Nor one of several steps that lie on one another, each for a moment of its own.
    if (floating && this.stacked(element)) return false;
    // In the flow of the page as well there are words that show only when pointed at: high in the window they would have come in by now.
    if (inline) return floating ? style.pointerEvents !== 'none' && !this.idle(element) : element.getBoundingClientRect().bottom > this.scroller.view * 0.75 || !this.idle(element);
    if (floating) return false;
    // Something else is drawn in its place, and it only shows when pointed at.
    if (this.doubled(element)) return false;
    // In the flow of the page and taking up room, so it is meant to be seen there.
    const moving = style.transform !== 'none' || style.translate !== 'none' || style.animationName !== 'none' || /opacity|all/.test(style.transitionProperty) && style.transitionDuration !== '0s';
    // A large part of the page that has yet to be reached is only left unseen until then.
    const { width, height } = element.getBoundingClientRect();
    const large = height > 200 && width > this.scroller.width * 0.4;
    return opacity < 0.05 && (moving || large);
  }

  /** One of several drawings of the same thing, such as the steps of a small figure, while another shows. */
  private turned(element: Element, opacity: number) {
    if (opacity > 0.02) return false;
    const own = element.getBoundingClientRect();
    return own.width > 8 && [...(element.parentElement?.children ?? [])].some((other) => {
      if (other === element || other.tagName !== element.tagName || look(other).position !== 'absolute' || parseFloat(look(other).opacity) < 0.9) return false;
      if (is(other, 'IMG') && (other.currentSrc.startsWith('data:') || other.naturalWidth < 64)) return false;
      const box = other.getBoundingClientRect();
      const both = Math.max(0, Math.min(box.right, own.right) - Math.max(box.left, own.left)) * Math.max(0, Math.min(box.bottom, own.bottom) - Math.max(box.top, own.top));
      return both > Math.min(own.width * own.height, box.width * box.height) * 0.5;
    });
  }

  /** Whether it was in the window long enough to come in, and didn't: it shows only when pointed at. */
  private idle(element: Element) {
    const { top, bottom, height } = element.getBoundingClientRect();
    const { view } = this.scroller;
    if ((height > 1 || element.scrollHeight > 1) && top >= -2 && bottom <= view + 2 && parseFloat(look(element).opacity) < 0.02 && !element.getAnimations().length) {
      // The page it was loaded with has been open for a while before any of this began.
      const long = performance.now() > 4000 && this.scroller.top < 8 && performance.getEntriesByType('navigation')[0]?.name.split('#')[0] === location.href.split('#')[0];
      if (!still.has(element)) still.set(element, long ? 0 : performance.now());
    }
    return performance.now() - (still.get(element) ?? Infinity) > 1200;
  }

  /** The still picture over a film, put away once that plays. */
  private cover(element: Element) {
    const own = element.getBoundingClientRect();
    return [...(element.parentElement?.querySelectorAll('video') ?? [])].some((film) => {
      const box = film.getBoundingClientRect();
      return film.readyState > 1 && (!film.paused || film.currentTime > 0) && Math.abs(box.width - own.width) < 8 && Math.abs(box.height - own.height) < 8;
    });
  }

  private waits(element: Element) {
    const own = element.getBoundingClientRect();
    return own.width > 100 && [...(element.parentElement?.children ?? [])].some((other) => {
      if (other === element || other.tagName !== element.tagName) return false;
      // A rough picture that only fills in until the real one is there takes no turns.
      if (is(other, 'IMG') && (other.currentSrc.startsWith('data:') || other.naturalWidth < 64)) return false;
      const box = other.getBoundingClientRect();
      return Math.abs(box.left - own.left) + Math.abs(box.top - own.top) + Math.abs(box.width - own.width) + Math.abs(box.height - own.height) < 8 && parseFloat(look(other).opacity) > 0.9 && look(other).visibility === 'visible';
    });
  }

  private stacked(element: Element) {
    const own = element.getBoundingClientRect();
    if (!element.textContent!.trim() || own.height < 4) return false;
    return [...(element.parentElement?.children ?? [])].some((other) => {
      if (other === element || other.tagName !== element.tagName || !other.textContent!.trim()) return false;
      const style = look(other);
      if (style.position !== 'absolute' || parseFloat(style.opacity) > 0.02) return false;
      const box = other.getBoundingClientRect();
      const both = Math.max(0, Math.min(box.right, own.right) - Math.max(box.left, own.left)) * Math.max(0, Math.min(box.bottom, own.bottom) - Math.max(box.top, own.top));
      return both > Math.min(own.width * own.height, box.width * box.height) * 0.6;
    });
  }

  private covers(element: Element) {
    const own = element.getBoundingClientRect();
    return [...(element.parentElement?.querySelectorAll('img,video,picture') ?? [])].some((picture) => {
      if (element.contains(picture)) return false;
      const box = picture.getBoundingClientRect();
      return box.width > 40 && own.left < box.left + 8 && own.right > box.right - 8 && own.bottom > box.bottom - 8 && own.top < box.bottom;
    });
  }

  private doubled(element: Element) {
    const own = element.getBoundingClientRect();
    return [...(element.parentElement?.children ?? [])].some((other) => {
      if (other === element) return false;
      const style = look(other);
      if (style.position !== 'absolute' || parseFloat(style.opacity) < 0.3 || style.visibility !== 'visible' || other.textContent !== element.textContent) return false;
      const box = other.getBoundingClientRect();
      return box.width >= own.width * 0.9 && box.height >= own.height * 0.9;
    });
  }

  /** What a frame of the site's own shows is part of the page. */
  private framed(frame: HTMLIFrameElement, box: Box, r: Radii, state: State) {
    let doc: Document | null = null;
    try {
      doc = frame.contentDocument;
    } catch {}
    if (!doc?.defaultView || !doc.body?.childElementCount || this.framing || box.w < 40 || box.h < 40) return false;
    const much = () => [state.layer, state.context].reduce((sum, at) => sum + at.flow.length + at.over.length + at.under.length, 0);
    const [outer, was, count] = [realm.doc, this.slid, much()];
    const at = frame.getBoundingClientRect();
    const [left, top] = [at.left + frame.clientLeft, at.top + frame.clientTop];
    this.framing = true;
    enter(doc);
    this.slid = { x: was.x - left, y: was.y - top };
    try {
      const style = look(doc.body);
      const edge: Clip = { ...box, r, turn: null };
      this.frames.add(edge);
      const clips = [...state.clips, edge];
      const within = { ...state, clips, held: clips, title: 0 };
      for (const paint of [look(doc.documentElement).backgroundColor, style.backgroundColor]) {
        if (isClear(paint)) continue;
        state.layer.flow.push({ ...this.common(box, state), kind: 'fill', paint, r });
        within.behind = over(paint, within.behind);
      }
      this.inside(doc.body, style, within);
    } finally {
      this.slid = was;
      this.framing = false;
      enter(outer);
    }
    return much() > count;
  }
  private framing = false;
  private frames = new Set<Clip>();

  private inside(element: Element, style: CSSStyleDeclaration, state: State) {
    if (element.tagName === 'IFRAME') return;
    // Folded away: only its summary shows.
    const shut = element.tagName === 'DETAILS' && !(element as HTMLDetailsElement).open;
    const host = element.shadowRoot;
    this.pseudo(element, '::before', style, state);
    if (style.display === 'list-item') this.marker(element as HTMLElement, style, state);
    const children = is(element, 'SLOT') && element.assignedNodes().length ? element.assignedNodes({ flatten: true }) : (host ?? element).childNodes;
    for (const child of children) {
      if (shut && (child as Element).tagName !== 'SUMMARY') continue;
      if (child.nodeType === 3) {
        if (style.visibility === 'visible') this.text(child as Text, element, style, state);
      } else if (child.nodeType === 1) this.walk(child as Element, state);
    }
    this.pseudo(element, '::after', style, state);
  }

  private common(box: Box, state: State): Common {
    return { x: box.x, y: box.y, w: box.w, h: box.h, clips: state.clips, masks: state.masks, alpha: state.alpha, turn: state.turn, filter: state.filter, blend: state.blend, ...(state.group && { group: state.group }), idle: state.idle, element: state.element };
  }

  /** A turned element's own size, about the middle of the box it covers on screen. */
  private sizeOf(element: Element, style: CSSStyleDeclaration, box: Box, turn: Turn): Box {
    const html = 'offsetWidth' in element;
    let w = html ? (element as HTMLElement).offsetWidth * zoomOf(element) : parseFloat(style.width);
    let h = html ? (element as HTMLElement).offsetHeight * zoomOf(element) : parseFloat(style.height);
    if (!w || !h) [w, h] = [box.w / (Math.hypot(turn[0], turn[1]) || 1), box.h / (Math.hypot(turn[2], turn[3]) || 1)];
    return { x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h };
  }

  private linkOf(element: Element, style: CSSStyleDeclaration, box: Box, visible: boolean) {
    if (!element.matches(PRESS) || style.pointerEvents === 'none' || !visible) return -1;
    let area = box;
    // A link stretched over its card covers all of it.
    for (const part of element.querySelectorAll(':scope > span')) {
      const own = look(part);
      if (own.position !== 'absolute' || own.pointerEvents === 'none') continue;
      const reach = this.boxOf(part.getBoundingClientRect());
      // A label that comes up above it lies beside it, not over all of it.
      if (reach.w * reach.h > area.w * area.h && reach.x <= box.x + 2 && reach.y <= box.y + 2 && reach.x + reach.w >= box.x + box.w - 2 && reach.y + reach.h >= box.y + box.h - 2) area = reach;
    }
    for (const which of ['::before', '::after']) {
      const own = look(element, which);
      if (own.content !== 'none' && own.position === 'absolute' && own.top === '0px' && own.left === '0px' && own.right === '0px' && own.bottom === '0px') {
        const block = blockOf(element);
        const reach = block && this.boxOf(block.getBoundingClientRect());
        if (reach && reach.w * reach.h > area.w * area.h) area = reach;
      }
    }
    if (area.w < 2 || area.h < 2) return -1;
    return this.links.push({ x: area.x, y: area.y, w: area.w, h: area.h, element: element as HTMLElement, field: element.matches(FIELD), mover: this.mover?.again ? undefined : (this.mover ?? undefined) }) - 1;
  }

  /** How far a link's words stand up when they are all there is to it. One that says a lot, such as a whole row, lifts only its title. */
  private worded(parent: Element, state: State) {
    const { element, field } = this.links[state.link];
    // Words in the opposite colour of what lies under them have to stay on it.
    if (field || state.solid?.link === state.link || inverse(state)) return 0;
    // Stretched over the card it is on: the card answers to it, whole.
    const [own, card] = [this.links[state.link], state.solid];
    // Nor do they stand up from under a face laid behind them in the same place, which lifts them with it.
    const faces = this.solids.filter((one) => one.element !== element && element.contains(one.element) && !one.element!.contains(parent));
    if (faces.length) {
      const { x, y, w, h } = this.boxOf(parent.getBoundingClientRect());
      if (faces.some((one) => x + w / 2 > one.x && x + w / 2 < one.x + one.w && y + h / 2 > one.y && y + h / 2 < one.y + one.h)) return 0;
    }
    if (card && own.w * own.h > card.w * card.h * 0.8) {
      if (card.link < 0) card.link = state.link;
      return 0;
    }
    const long = (element.textContent?.trim().length ?? 0) > 70;
    if (long && !parent.closest('h1,h2,h3,h4,h5,h6,strong,b')) return 0;
    return this.pieces.link(element);
  }

  private films: Op[] = [];

  /** Whether what lies under a place is a drawing or a film that is shown as it plays. */
  private playing({ x, y, w, h }: Box) {
    // As far as it shows: a scene may be drawn on far more than what holds it lets be seen.
    const holds = (op: Op) => {
      if (op.alpha <= 0.5) return false;
      const seen = cutTo(op);
      return seen.w > w * 1.5 && seen.x <= x && seen.y <= y && seen.x + seen.w >= x + w && seen.y + seen.h >= y + h;
    };
    if (!this.films.some(holds)) return false;
    const under = this.page.flat([]).findLast((op) => holds(op) && (op.kind === 'image' || (op.kind === 'fill' && !isClear(op.paint))));
    return under?.kind === 'image' && !!under.live;
  }

  /** Whether an element has a surface of its own: a colour, a line round it or a shadow under it. */
  private surface(style: CSSStyleDeclaration, behind: string) {
    const filled = (!isClear(style.backgroundColor) && contrast(style.backgroundColor, behind) > 0.008) || (style.backgroundImage !== 'none' && !style.backgroundClip.includes('text'));
    const lines = (['Top', 'Right', 'Bottom', 'Left'] as const).filter(
      (side) => parseFloat(style[`border${side}Width`]) > 0 && style[`border${side}Style`] !== 'none' && !isClear(style[`border${side}Color`])
    ).length;
    const shadow = style.boxShadow !== 'none' && splitList(style.boxShadow).some((one) => !isClear(COLOR.exec(one)?.[0] ?? '') && goesRound(one));
    return { filled, lined: lines === 4, shadow };
  }

  private raise(element: Element, style: CSSStyleDeclaration, box: Box, radii: Radii, state: State, surface: ReturnType<Reader['surface']>) {
    // How it is without the mouse on it is what goes.
    const under = touched(element);
    if (!under && !this.mover && !isPatch(element)) {
      plain.add(element);
      risen.delete(element);
      // On its way back to its size it still needs the frame.
      const frame = framed.get(element);
      if (frame && !state.turn && !shifted(style)) {
        frames.delete(frame);
        framed.delete(element);
      }
    }
    // What slides lies flat, but for a carousel's cards, which go down by themselves as they leave its window.
    if (this.mover && (!this.mover.ride || this.mover.masks)) return;
    const title = this.pieces.title(element, style);
    // A button's label is part of it, even where it is marked up as a heading.
    if (title && state.solid?.kind !== 'button') state.title = title;
    if (surface.filled && box.w <= 22 && box.h <= 22 && box.w >= 5 && Math.abs(box.w - box.h) < 3 && this.inGrid(element)) return this.cell(element, within(box, style), style.backgroundColor, state.alpha, state);
    if (is(element, 'IMG') && !this.sourceOf(element)) return;
    const found = this.pieces.kind(element, style, box, surface, state.solid);
    if (!found || !this.whole(box, state) || /blur/.test(state.filter)) return;
    // A pattern or a tint laid behind the page is no piece of it.
    if (!this.pieces.asked(element) && !element.childElementCount && !element.textContent?.trim() && !element.matches(PRESS) && !/^(IMG|VIDEO|CANVAS)$/.test(element.tagName) && (state.layer.z < 0 || /absolute|fixed/.test(style.position))) return;
    // Nor does a mere outline over something that plays or in the opposite of what is under it: a face of its own would hide that.
    if (!surface.filled && !surface.shadow && !this.pieces.asked(element) && (inverse(state) || this.playing(box))) return;
    // With a surface of its own only while the mouse is on it, it is a light on the sheet and no new piece of it.
    if (under && plain.has(element) && !risen.has(element)) return;
    const [kind, lift] = found;
    // Bare squares side by side are a pattern, not things.
    const bare = (one: Element) => !one.childElementCount && !one.textContent?.trim() && !one.matches(PRESS);
    if (kind === 'tile' && !this.pieces.asked(element) && bare(element) && [...(element.parentElement?.children ?? [])].filter(bare).length > 5) return;
    // A picture that is see-through has only the edge of what it is framed by.
    if (kind === 'image' && this.seeThrough(element, surface.filled) && !(is(element, 'IMG') && outlined(element) && this.amongRaised(element, state.behind))) return;
    // It ends where what holds it cuts it off.
    const out = cutTo({ ...box, clips: state.clips } as Op);
    if (out.w < box.w - 2 || out.h < box.h - 2) box = { x: out.x, y: out.y, w: out.w, h: out.h };
    // One as tall as the card it is on is the card's own face.
    if (kind === 'image' && state.solid && Math.abs(state.solid.y - box.y) < 7 && Math.abs(state.solid.h - box.h) < 14) return;
    // Nor has a box that is only its background picture an edge where that is see-through.
    const only = !surface.lined && !surface.shadow && isClear(style.backgroundColor);
    const behind = kind !== 'image' && only ? urlOf(splitList(style.backgroundImage)[0]) : null;
    if (behind && this.pictures.seeThrough(this.address(behind))) return;
    // A colour that fades away to one side, for words over a picture, is a veil and has no edge there.
    if (only && kind !== 'image' && kind !== 'button' && style.backgroundImage !== 'none' && !element.matches(PRESS) && splitList(style.backgroundImage).every(fades)) return;
    // A picture whose ground is the very colour it lies on has no edge to stand up by.
    const mark = behind ? this.address(behind) : kind === 'image' && is(element, 'IMG') && !surface.lined && !surface.shadow ? this.address(this.sourceOf(element)) : '';
    if (is(element, 'VIDEO') && !surface.lined && !surface.shadow && !surface.filled && this.pictures.filmClear(element)) return;
    const ground = is(element, 'VIDEO') && !surface.lined && !surface.shadow ? this.pictures.filmGround(element) : mark && this.pictures.ground(mark);
    if (ground && toRgb(state.behind).every((v, i) => Math.abs(v - ground[i]) < 0.035) && !(is(element, 'IMG') && this.amongRaised(element, state.behind))) return;
    if (kind === 'card' && !surface.shadow && !this.pieces.asked(element) && this.ruled(element, style)) return;
    // A large square frame of thin lines with nothing on it is a table of the page, not a card.
    if (kind === 'card' && !surface.filled && !surface.shadow && Math.max(...radii) < 2 && box.w > 560 && box.h > 260 && !this.pieces.asked(element)) return;
    // Cut to round corners by what it lies in, it has those.
    const cut = state.clips.filter((c) => !c.path && !c.turn && Math.abs(c.x - box.x) < 6 && Math.abs(c.y - box.y) < 6 && Math.abs(c.w - box.w) < 12 && Math.abs(c.h - box.h) < 12).map((c) => Math.max(...c.r));
    // Or has them in the picture itself.
    const own = kind === 'image' && is(element, 'IMG') ? this.pictures.rounded(this.address(this.sourceOf(element))) * box.w : 0;
    // A quarter of a circle has no box to stand on.
    if (Math.max(...radii) > 40 && Math.max(...radii) - Math.min(...radii) > Math.min(box.w, box.h) * 0.3) return;
    const r = Math.min(Math.max(...radii, ...cut, own), box.w / 2, box.h / 2);
    const solid: Solid = { ...box, r, lift, top: lift, base: 0, cy: box.y + box.h / 2, delay: 0, kind, link: state.link, on: state.solid, element };
    this.solids.push(solid);
    this.solidOf.set(element, solid);
    state.solid = solid;
    risen.add(element);
    if (kind !== 'image' || (state.solid?.on ?? null)) return;
    const mine = element.getBoundingClientRect();
    for (let at = element.parentElement, i = 0; at && i < 3; at = at.parentElement, i++) {
      if (!/hidden|clip/.test(look(at).overflowX)) continue;
      const edge = at.getBoundingClientRect();
      if (Math.abs(edge.left - mine.left) + Math.abs(edge.top - mine.top) + Math.abs(edge.width - mine.width) + Math.abs(edge.height - mine.height) < 10) {
        frames.set(at, { of: element, lift });
        framed.set(element, at);
      }
      break;
    }
  }

  /** The frame of a picture that stood up, and now grows or slides in it, or may do so any moment as the mouse is on it: the frame goes on standing, with the picture on its face. */
  private frame(element: Element, box: Box, radii: Radii, state: State) {
    const { of, lift } = frames.get(element)!;
    if (state.turn || !element.contains(of) || (!isPatch(of) && !shifted(look(of)) && !touched(of)) || !this.whole(box, state)) return;
    const solid: Solid = { ...box, r: Math.min(Math.max(...radii), box.w / 2, box.h / 2), lift, top: lift, base: 0, cy: box.y + box.h / 2, delay: 0, kind: 'image', link: state.link, on: state.solid, element };
    this.solids.push(solid);
    this.solidOf.set(element, solid);
    state.solid = solid;
  }

  /** Whether a picture is one of a list of its size of which others stand up: then all of them do, whatever their ground. */
  private amongRaised(image: HTMLImageElement, behind: string) {
    const [w, h] = [image.offsetWidth, image.offsetHeight];
    if (w < 120 || h < 70) return false;
    const under = toRgb(behind);
    for (let at: Element = image, i = 0; at.parentElement && i < 7; at = at.parentElement, i++) {
      const others = [...at.parentElement.children].filter((one) => one !== at && one.tagName === at.tagName).slice(0, 40);
      const peers = others.flatMap((one) => [...(is(one, 'IMG') ? [one] : one.querySelectorAll('img'))].filter((img) => Math.abs(img.offsetWidth - w) < 4 && Math.abs(img.offsetHeight - h) < 4).slice(0, 1));
      if (peers.length < 2 && !(peers.length && peers.length === others.length)) continue;
      return peers.some((img) => {
        const src = this.address(this.sourceOf(img));
        if (!img.complete || !img.naturalWidth || this.pictures.seeThrough(src)) return false;
        const ground = this.pictures.ground(src);
        return !ground || under.some((v, j) => Math.abs(v - ground[j]) >= 0.035);
      });
    }
    return false;
  }

  /** Whether a box is one cell of a table: the colour of the page itself, with only a line between it and the next. */
  private ruled(element: Element, style: CSSStyleDeclaration) {
    if (isClear(style.backgroundColor) || parseFloat(style.borderTopLeftRadius) > 2) return false;
    if (toRgb(style.backgroundColor, '#fff').some((v, i) => Math.abs(v - toRgb(this.background, '#fff')[i]) > 0.01)) return false;
    const own = element.getBoundingClientRect();
    return [element.previousElementSibling, element.nextElementSibling].some((other) => {
      const box = other?.getBoundingClientRect();
      if (!box?.width) return false;
      const gap = Math.max(box.left - own.right, own.left - box.right, box.top - own.bottom, own.top - box.bottom);
      return gap > -1.5 && gap < 2.5;
    });
  }

  /** Whether nearly all of a box shows: what is cut off by the part it scrolls in can't stand up out of it. */
  private whole(box: Box, state: State) {
    if (state.masks) return false;
    let [x, y, r, b] = [box.x, box.y, box.x + box.w, box.y + box.h];
    for (const c of state.clips) {
      if (c.turn) continue;
      [x, y, r, b] = [Math.max(x, c.x), Math.max(y, c.y), Math.min(r, c.x + c.w), Math.min(b, c.y + c.h)];
    }
    return Math.max(0, r - x) * Math.max(0, b - y) > box.w * box.h * 0.9;
  }

  /** Whether an element is one of many alike, a few rows and columns of them. */
  private inGrid(element: Element) {
    const row = element.parentElement;
    if (!row) return false;
    return row.childElementCount >= 60 || (row.childElementCount >= 5 && (row.parentElement?.childElementCount ?? 0) >= 7 && row.childElementCount * row.parentElement!.childElementCount >= 60);
  }

  private seeThrough(element: Element, filled: boolean) {
    if (filled) return false;
    if (isSvg(element)) return true;
    if (is(element, 'IMG')) return this.pictures.seeThrough(this.sourceOf(element));
    return is(element, 'CANVAS');
  }

  private sourceOf(image: HTMLImageElement) {
    const waiting = !image.currentSrc || /^data:image\/(gif|svg)/.test(image.currentSrc);
    return (waiting && (image.dataset.src || image.dataset.lazySrc)) || image.currentSrc || image.src;
  }

  private clipOf(style: CSSStyleDeclaration, size: Box, radii: Radii, turn: Turn | null): Clip | null {
    if (style.overflowX === 'visible' && style.overflowY === 'visible') return null;
    if (style.display === 'inline') return null;
    const edge = (name: 'Top' | 'Right' | 'Bottom' | 'Left') => parseFloat(style[`border${name}Width`]) || 0;
    const [t, r, b, l] = [edge('Top'), edge('Right'), edge('Bottom'), edge('Left')];
    const inner = { x: size.x + l, y: size.y + t, w: size.w - l - r, h: size.h - t - b };
    // Cut one way only, the other way runs on.
    if (style.overflowX === 'clip' && style.overflowY === 'visible') Object.assign(inner, { y: inner.y - 1e4, h: inner.h + 2e4 });
    if (style.overflowY === 'clip' && style.overflowX === 'visible') Object.assign(inner, { x: inner.x - 1e4, w: inner.w + 2e4 });
    return { ...inner, r: radii.map((v) => Math.max(0, v - Math.max(t, l))) as unknown as Radii, turn };
  }

  /** Shadows, fills and lines of one box. */
  private paintBox(into: Op[], style: CSSStyleDeclaration, box: Box, r: Radii, state: State, element: Element | null) {
    const common = this.common(box, state);
    const shadows = style.boxShadow === 'none' ? [] : splitList(style.boxShadow).reverse();
    const shadow = (one: string, inset: boolean) => {
      if (one.includes('inset') !== inset) return;
      const color = COLOR.exec(one)?.[0] ?? '';
      const [dx = 0, dy = 0, blur = 0, spread = 0] = (one.replace(color, '').match(/-?[\d.]+(?=px)/g) ?? []).map(Number);
      if (isClear(color) || (!dx && !dy && !blur && !spread)) return;
      into.push({ ...common, kind: 'shadow', color, r, dx, dy, blur, spread, inset });
    };
    shadows.forEach((one) => shadow(one, false));

    const text = style.backgroundClip.includes('text') || (style as { webkitBackgroundClip?: string }).webkitBackgroundClip === 'text';
    if (text) {
      const images = splitList(style.backgroundImage);
      // Of several on one another, such as a gleam that runs over grey letters, the one that covers all of them.
      const at = images.length > 1 ? Math.max(0, images.findIndex((one) => one.includes('gradient(') && !/transparent|rgba\([^)]*, 0(\.\d+)?\)|\/ 0/.test(one))) : 0;
      const image = images[at];
      if (image.includes('gradient(')) state.ink = { paint: image, box: { ...box } };
      else if (!isClear(style.backgroundColor)) state.ink = { paint: style.backgroundColor, box: { ...box } };
    } else {
      if (!isClear(style.backgroundColor)) {
        // A ground that stops at a border nobody sees leaves a gap there.
        const own = style as unknown as Record<string, string>;
        const [t, right, b, l] = ['Top', 'Right', 'Bottom', 'Left'].map((side) => (/^(padding|content)-box$/.test(style.backgroundClip) && isClear(own[`border${side}Color`]) ? parseFloat(own[`border${side}Width`]) || 0 : 0));
        const within = t || right || b || l ? { x: box.x + l, y: box.y + t, w: Math.max(0, box.w - l - right), h: Math.max(0, box.h - t - b) } : box;
        into.push({ ...common, ...within, kind: 'fill', paint: style.backgroundColor, r: within === box ? r : (r.map((v) => Math.max(0, v - Math.max(t, l))) as unknown as Radii) });
      }
      if (style.backgroundImage !== 'none') this.backgrounds(into, style, box, r, common, element);
    }
    shadows.forEach((one) => shadow(one, true));
    this.borders(into, style, common, r);
    const outline = parseFloat(style.outlineWidth);
    if (outline && style.outlineStyle !== 'none' && style.outlineStyle !== 'auto' && !isClear(style.outlineColor)) {
      const out = outline + (parseFloat(style.outlineOffset) || 0);
      into.push({ ...common, ...grown(box, out), kind: 'ring', color: style.outlineColor, r: r.map((v) => (v ? v + out : 0)) as unknown as Radii, width: outline });
    }
  }

  /** What masks an element and all inside it. Where one mask takes away from another only a frame is left. */
  private masksOf(style: CSSStyleDeclaration, box: Box, r: Radii, turn: Turn | null): Mask[] {
    const own = style as unknown as Record<string, string>;
    const images = splitList(style.maskImage || own.webkitMaskImage || 'none').filter((image) => image !== 'none');
    if (!images.length) return [];
    const at = { ...box, r, turn };
    const pick = (value: string, i: number) => {
      const list = splitList(value);
      return list[i % list.length];
    };
    const how = `${style.maskComposite} ${own.webkitMaskComposite}`;
    if (images.length > 1 && /exclude|subtract|xor/.test(how)) {
      const pad = (side: string) => (/content/.test(`${style.maskClip} ${style.maskOrigin}`) ? parseFloat(own[`padding${side}`]) || 0 : 0) + (parseFloat(own[`border${side}Width`]) || 0);
      return [{ ...at, fit: { size: 'auto', position: '0% 0%', repeat: 'repeat' }, hole: { t: pad('Top'), r: pad('Right'), b: pad('Bottom'), l: pad('Left') } }];
    }
    const masks = images.flatMap((image, i): Mask[] => {
      const fit = { size: pick(style.maskSize || 'auto', i), position: pick(style.maskPosition || '0% 0%', i), repeat: pick(style.maskRepeat || 'repeat', i) };
      const src = urlOf(image);
      return src ? [{ ...at, src: this.address(src), fit }] : image.includes('gradient(') ? [{ ...at, paint: image, fit }] : [];
    });
    if (/intersect|source-in/.test(how) || masks.length < 2) return masks;
    // Each lets some of it through, and what one hides another may show.
    return [{ ...masks[0], more: masks.slice(1) }];
  }

  private address(src: string) {
    try {
      const whole = /^(data|blob):/.test(src) ? src : new URL(src, realm.doc.baseURI).href;
      return this.settings.picture && !/^(data|blob):/.test(whole) ? new URL(this.settings.picture(whole), realm.doc.baseURI).href : whole;
    } catch {
      return src;
    }
  }

  private backgrounds(into: Op[], style: CSSStyleDeclaration, box: Box, r: Radii, common: Common, element: Element | null) {
    const images = splitList(style.backgroundImage);
    const pick = (value: string, i: number) => {
      const list = splitList(value);
      return list[i % list.length];
    };
    for (let i = images.length - 1; i >= 0; i--) {
      const image = images[i];
      if (image === 'none') continue;
      const fit = { size: pick(style.backgroundSize, i), position: pick(style.backgroundPosition, i), repeat: pick(style.backgroundRepeat, i) };
      const mix = pick(style.backgroundBlendMode, i);
      const at = mix === 'normal' ? common : { ...common, blend: mix };
      // Pinned to the window: as good as covering it once, since the sheet has no window.
      if (pick(style.backgroundAttachment, i) === 'fixed' && fit.size === 'auto') fit.size = 'cover';
      const src = urlOf(image);
      if (src) into.push({ ...at, kind: 'image', src: this.address(src), fit, r });
      // A shade pinned to the window is one shade behind everything that has it, so each part shows its own stretch of the page's.
      else if (image.includes('gradient(') && element && element !== realm.doc.body && !common.turn && pick(style.backgroundAttachment, i) === 'fixed' && look(realm.doc.body).backgroundImage.includes(image)) into.push({ ...at, ...this.boxOf(realm.doc.body.getBoundingClientRect()), clips: [...at.clips, { ...box, r, turn: null }], kind: 'fill', paint: image, r: FLAT, fit });
      else if (image.includes('gradient(')) into.push({ ...at, kind: 'fill', paint: image, r, fit });
      else if (element && !this.remarks.includes(`background ${image.slice(0, 24)}`)) this.remarks.push(`background ${image.slice(0, 24)}`);
    }
  }

  private borders(into: Op[], style: CSSStyleDeclaration, common: Common, r: Radii) {
    const side = (name: 'Top' | 'Right' | 'Bottom' | 'Left'): Side => {
      const [color, line] = [style[`border${name}Color`], style[`border${name}Style`]];
      return { width: line === 'none' || line === 'hidden' || isClear(color) ? 0 : parseFloat(style[`border${name}Width`]), color, style: line };
    };
    const sides: [Side, Side, Side, Side] = [side('Top'), side('Right'), side('Bottom'), side('Left')];
    const [first] = sides;
    const even = sides.every((s) => s.width === first.width && s.color === first.color && s.style === first.style);
    if (even && first.width && (first.style === 'solid' || r.some((v) => v > 0))) into.push({ ...common, kind: 'ring', color: first.color, r, width: first.width });
    else if (sides.some((s) => s.width)) {
      const wide = (name: string) => parseFloat(style.getPropertyValue(`border-${name}-width`)) || 0;
      into.push({ ...common, kind: 'sides', sides, ...(r.some((v) => v > 0) && { round: { r, by: [wide('top'), wide('right'), wide('bottom'), wide('left')] } }) });
    }
  }

  /** Pictures, drawings, films and fields. True when there is nothing further inside to read. */
  private replaced(element: Element, style: CSSStyleDeclaration, box: Box, r: Radii, state: State): boolean {
    const into = state.layer.flow;
    const inner = () => {
      const n = (name: string) => parseFloat(style.getPropertyValue(name)) || 0;
      const [t, rt, b, l] = ['top', 'right', 'bottom', 'left'].map((s) => n(`border-${s}-width`) + n(`padding-${s}`));
      return { x: box.x + l, y: box.y + t, w: box.w - l - rt, h: box.h - t - b };
    };
    const push = (op: Op) => {
      into.push(op);
      if (this.pieces.stands(element, style, box, state.solid) && state.alpha > 0.5 && !state.turn) this.cut(op, this.pieces.stands(element, style, box, state.solid), state);
    };
    const fit: Fit = { size: { cover: 'cover', contain: 'contain', none: 'auto', 'scale-down': 'contain', fill: '100% 100%' }[style.objectFit] ?? '100% 100%', position: style.objectPosition, repeat: 'no-repeat' };

    if (is(element, 'IMG')) {
      const src = this.sourceOf(element);
      const area = inner();
      if (!src || area.w < 1 || area.h < 1) return true;
      const op: Op = { ...this.common(area, state), kind: 'image', src: this.address(src), fit, r };
      // Whatever has a surface of its own already stands as a box.
      if (this.solidOf.has(element) || !this.pictures.seeThrough(op.src)) into.push(op);
      else push(op);
      return true;
    }
    // A drawing that only holds a piece of the page, to have it fit.
    const piece = isSvg(element) && element.querySelector(':scope>foreignObject,:scope>g>foreignObject');
    if (piece && piece.textContent!.trim() && !element.querySelector('path,image,use,circle,text,mask,filter')) {
      const m = (piece as SVGGraphicsElement).getScreenCTM();
      if (m) state.turn = Math.abs(m.a - 1) + Math.abs(m.d - 1) + Math.abs(m.b) + Math.abs(m.c) < 0.002 ? null : [m.a, m.b, m.c, m.d];
      state.held = state.clips;
      for (const child of piece.children) this.walk(child, state);
      return true;
    }
    if (isSvg(element)) {
      const cells = this.cells(element, state);
      const area = inner();
      if (area.w > 0 && area.h > 0) {
        (cells ? (op: Op) => into.push(op) : push)({ ...this.common(area, state), kind: 'image', src: this.drawing(element, area), fit: { size: '100% 100%', position: '0 0', repeat: 'no-repeat' }, r: FLAT });
      }
      return true;
    }
    if (is(element, 'CANVAS') || is(element, 'VIDEO')) {
      const poster = is(element, 'VIDEO') && (element.readyState < 2 || (element.currentTime === 0 && element.poster)) ? element.poster : '';
      const op: Op = { ...this.common(inner(), state), kind: 'image', src: poster ? this.address(poster) : '', fit, r };
      if (!poster) op.live = is(element, 'CANVAS') ? kept(element, this.inWindow(element)) : borrowed(element), op.size = is(element, 'CANVAS') ? sizeOf(element) : undefined, this.films.push(op);
      into.push(op);
      return true;
    }
    const held = heldBy(element);
    if (held || is(element, 'IFRAME')) {
      if (!held && this.framed(element as HTMLIFrameElement, inner(), r, state)) return true;
      const frame = held ?? (element as HTMLIFrameElement);
      const lifts = !!held || (!state.turn && state.alpha > 0.5 && canLift(frame, box));
      into.push({ ...this.common(lifts ? box : inner(), state), kind: 'fill', paint: lifts ? 'transparent' : 'rgba(127, 127, 127, 0.18)', r, ...(lifts && { pane: frame }) });
      this.remarks.push(`iframe ${frame.src.slice(0, 80)}`);
      return true;
    }
    if (is(element, 'INPUT') || is(element, 'TEXTAREA') || is(element, 'SELECT')) {
      this.field(element, style, inner(), state);
      return true;
    }
    return false;
  }

  /** A calendar of days or any other grid of small squares: each stands as high as its colour is strong. */
  private cells(svg: SVGSVGElement, state: State) {
    const rects = svg.querySelectorAll('rect');
    if (rects.length < 60 || state.turn) return false;
    const first = rects[Math.floor(rects.length / 2)].getBoundingClientRect();
    if (first.width < 3 || first.width > 26 || Math.abs(first.width - first.height) > 3) return false;
    for (const rect of rects) {
      const style = look(rect);
      const box = this.boxOf(rect.getBoundingClientRect());
      if (Math.abs(box.w - first.width) > 1 || Math.abs(box.h - first.height) > 1) continue;
      this.cell(rect, box, style.fill, parseFloat(style.fillOpacity) * parseFloat(style.opacity), state);
    }
    return true;
  }

  private cell(element: Element, box: Box, color: string, alpha: number, state: State) {
    // Cut off, it isn't there; and what slides by lies flat.
    if (this.mover) return;
    if (state.clips.some((c) => box.x + box.w > c.x + c.w + 1 || box.x < c.x - 1)) return;
    const lift = contrast(color, state.behind) * alpha;
    this.solids.push({ ...box, r: 0, lift, top: lift, base: 0, cy: box.y + box.h / 2, delay: 0, kind: 'cell', link: -1, on: state.solid, element });
  }

  private cut(op: Op, lift: number, state: State) {
    if ((this.mover && (!this.mover.ride || this.mover.masks)) || op.w * op.h > 600_000 || op.w < 2 || op.h < 2 || !this.whole(op, state) || /blur/.test(state.filter)) return;
    // Thin letters have no sides, which would read as a second line: links, and small dark titles, whose sides are as dark as they are.
    const light = (color: string) => toRgb(color, state.behind).reduce((sum, v) => sum + v, 0);
    // Nor has a drawing of thin lines, nor a name drawn as a picture that is as small as such words are.
    if (op.kind === 'image' && op.src && op.w > 50 && op.h > 20 && ((op.h < 40 && op.w > op.h * 2.2) || this.pictures.fine(op.src))) lift = Math.min(lift, 1.7);
    const low = (op.kind === 'image' && lift < 2) || op.kind === 'text' && (lift < 2.6 || (op.h < 40 && !op.paint.includes('gradient(') && light(op.paint) < light(state.behind)));
    this.cuts.push({ op, lift, low, on: state.solid, cy: op.y + op.h / 2, delay: 0, link: state.link });
  }

  private field(element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement, style: CSSStyleDeclaration, box: Box, state: State) {
    if (is(element, 'INPUT') && /^(checkbox|radio|range|color|file|hidden|image)$/.test(element.type)) {
      if (style.appearance === 'none' || element.type === 'hidden') return;
      const round = element.type === 'radio';
      const r = (round ? [50, 50, 50, 50] : [2, 2, 2, 2]) as Radii;
      const common = this.common(box, state);
      if (element.type === 'range') state.layer.flow.push({ ...common, y: box.y + box.h / 2 - 3, h: 6, kind: 'fill', paint: 'rgb(170, 170, 170)', r: [3, 3, 3, 3] });
      else {
        const on = (element.type === 'checkbox' || round) && element.checked;
        state.layer.flow.push({ ...common, kind: 'fill', paint: on ? 'rgb(0, 117, 255)' : 'rgb(255, 255, 255)', r });
        state.layer.flow.push({ ...common, kind: 'ring', color: on ? 'rgb(0, 117, 255)' : 'rgb(118, 118, 118)', r, width: 1 });
      }
      return;
    }
    const value = is(element, 'SELECT') ? (element.selectedOptions[0]?.text ?? '') : element.value;
    const hint = !value && !(is(element, 'SELECT'));
    const secret = is(element, 'INPUT') && element.type === 'password';
    const said = hint ? element.placeholder : secret ? '•'.repeat(value.length) : value;
    if (!said) return;
    const shown = cased(said, hint ? look(element, '::placeholder').textTransform : style.textTransform);
    const spacing = hint ? look(element, '::placeholder').letterSpacing : style.letterSpacing;
    const color = hint ? look(element, '::placeholder').color : style.color;
    const alpha = hint ? parseFloat(look(element, '::placeholder').opacity) || 1 : 1;
    const font = fontOf(style);
    const m = fontMetrics(font);
    const pressed = is(element, 'INPUT') && /^(button|submit|reset)$/.test(element.type);
    const wide = widthOf(shown, font, spacing);
    const line = parseFloat(style.lineHeight) || m.ascent + m.descent;
    const middle = is(element, 'TEXTAREA') ? box.y + line / 2 : box.y + box.h / 2;
    const x = pressed || style.textAlign === 'center' ? box.x + (box.w - wide) / 2 : box.x;
    const clip: Clip = { ...box, r: FLAT, turn: state.turn };
    state.layer.flow.push({
      ...this.common({ x, y: middle - line / 2, w: wide, h: line }, state),
      alpha: state.alpha * alpha,
      clips: [...state.clips, clip],
      kind: 'text', text: shown, font, paint: color, over: null, spacing: spacing === 'normal' ? '0px' : spacing,
      baseline: middle + (m.ascent - m.descent) / 2, lines: [], rtl: style.direction === 'rtl'
    });
  }

  /** The mark in front of a list's item. */
  private marker(element: HTMLElement, style: CSSStyleDeclaration, state: State) {
    const type = style.listStyleType;
    if (type === 'none' || style.visibility !== 'visible') return;
    const arrow = /^disclosure-(open|closed)$/.exec(type)?.[1];
    const range = realm.doc.createRange();
    range.selectNodeContents(element);
    const first = range.getClientRects()[0];
    if (!first) return;
    // In the line itself, in front of its first word.
    const within = style.listStylePosition === 'inside';
    const own = look(element, '::marker');
    const font = fontOf(own.fontSize ? own : style);
    const m = fontMetrics(font);
    const box = this.boxOf(element.getBoundingClientRect());
    const at = [...(element.parentElement?.children ?? [])].filter((c) => c.tagName === 'LI').indexOf(element);
    const start = (element.parentElement as HTMLOListElement | null)?.start ?? 1;
    const n = (element as HTMLLIElement).value || start + at;
    const letter = String.fromCharCode(97 + ((n - 1) % 26));
    const text = arrow ? (arrow === 'open' ? '▾' : '▸') : ({ disc: '•', circle: '◦', square: '▪', 'lower-alpha': `${letter}.`, 'upper-alpha': `${letter.toUpperCase()}.` } as Record<string, string>)[type] ?? (/^["']/.test(type) ? type.slice(1, -1) : `${n}.`);
    const size = parseFloat(style.fontSize);
    const dot = text === '•' || text === '◦' || text === '▪';
    const line = parseFloat(style.lineHeight) || (m.ascent + m.descent);
    const w = dot ? size * 0.36 : widthOf(text, font);
    const y = this.boxOf(first).y;
    const x = within ? this.boxOf(first).x - w - size * (arrow ? 0.12 : 0.3) : box.x - w - size * 0.3;
    if (dot) {
      // Where browsers put it: a third of the letters' height across, on their middle.
      const third = (m.ascent * 2) / 3;
      const r = (third + 1) / 4;
      const start = within ? this.boxOf(first).x - r * 2 - 8 : box.x - third - 8;
      const [cx, cy] = [start + r, y + (first.height - m.ascent - m.descent) / 2 + (m.ascent - third) * 1.5 + r];
      state.layer.flow.push({ ...this.common({ x: cx - r, y: cy - r, w: r * 2, h: r * 2 }, state), kind: 'fill', paint: own.color || style.color, r: text === '▪' ? FLAT : [r, r, r, r] });
      return;
    }
    state.layer.flow.push({
      ...this.common({ x, y, w, h: first.height }, state),
      kind: 'text', text, font, paint: own.color || style.color, over: null, spacing: '0px',
      baseline: y + (Math.min(line, first.height) - m.ascent - m.descent) / 2 + m.ascent, lines: [], rtl: false
    });
  }

  /** What a page counts for itself, such as the number in front of each item of a list. */
  private counted(element: Element, which: '::before' | '::after', content: string) {
    return content.replace(/counters?\(([\w-]+)(?:, "[^"]*")?(?:, ([\w-]+))?\)/g, (_, name: string, as = 'decimal') => {
      let n = 0;
      const by = (style: CSSStyleDeclaration) => {
        const of = (value: string) => new RegExp(`(?:^| )${name} (-?\\d+)`).exec(value)?.[1];
        const [reset, more, set] = [of(style.counterReset), of(style.counterIncrement), of(style.counterSet)];
        if (reset !== undefined) n = Number(reset);
        if (more !== undefined) n += Number(more);
        if (set !== undefined) n = Number(set);
      };
      const walker = realm.doc.createTreeWalker(realm.doc.body, 1);
      by(look(realm.doc.body));
      for (let at = walker.nextNode() as Element | null; at; at = walker.nextNode() as Element | null) {
        by(look(at));
        by(look(at, '::before'));
        if (at === element) break;
        by(look(at, '::after'));
      }
      if (which === '::after') by(look(element, which));
      const letters = (from: number) => (n > 0 && n < 27 ? String.fromCharCode(from + n - 1) : String(n));
      const text = as === 'decimal-leading-zero' ? String(n).padStart(2, '0') : as === 'upper-alpha' || as === 'upper-latin' ? letters(65) : as === 'lower-alpha' || as === 'lower-latin' ? letters(97) : as === 'upper-roman' || as === 'lower-roman' ? roman(n, as[0] === 'u') : String(n);
      return `"${text}"`;
    });
  }

  private pseudo(element: Element, which: '::before' | '::after', host: CSSStyleDeclaration, from: State) {
    const style = look(element, which);
    const content = style.content.includes('counter') ? this.counted(element, which, style.content) : style.content;
    if (content === 'none' || content === 'normal' || style.display === 'none' || style.visibility !== 'visible') return;
    let opacity = parseFloat(style.opacity);
    if (opacity < 0.02) return;
    const words = [...content.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((m) => m[1].replace(/\\(.)/g, '$1')).join('');
    const picture = urlOf(content.split(' / ')[0]);
    const font = fontOf(style);
    const m = fontMetrics(font);
    const turned = turnOf(style);
    const state: State = { ...from, alpha: from.alpha * opacity };
    if (style.filter !== 'none') state.filter = `${state.filter} ${style.filter}`.trim();
    if (style.mixBlendMode !== 'normal') state.blend = style.mixBlendMode;

    const px = (value: string) => parseFloat(value) || 0;
    const pad = { t: px(style.paddingTop) + px(style.borderTopWidth), r: px(style.paddingRight) + px(style.borderRightWidth), b: px(style.paddingBottom) + px(style.borderBottomWidth), l: px(style.paddingLeft) + px(style.borderLeftWidth) };
    const line = parseFloat(style.lineHeight) || m.ascent + m.descent;
    const outer = style.boxSizing === 'border-box';
    let w = px(style.width) + (outer ? 0 : pad.l + pad.r);
    let h = px(style.height) + (outer ? 0 : pad.t + pad.b);
    if (style.width === 'auto' || style.display === 'inline') w = (words ? widthOf(words, font, style.letterSpacing) : 0) + pad.l + pad.r;
    if (style.height === 'auto' || style.display === 'inline') h = (words ? line : 0) + pad.t + pad.b;
    let x: number;
    let y: number;
    const placed = style.position === 'absolute' || style.position === 'fixed';
    if (placed) {
      if (style.position === 'fixed') return;
      const block = blockOf(element) ?? realm.doc.documentElement;
      const around = this.boxOf(block.getBoundingClientRect());
      const own = look(block);
      const inner = { x: around.x + px(own.borderLeftWidth), y: around.y + px(own.borderTopWidth) };
      if (block === realm.doc.documentElement) Object.assign(inner, { x: -this.left, y: 0 });
      x = inner.x + px(style.left) + px(style.marginLeft);
      y = inner.y + px(style.top) + px(style.marginTop);
      if (from.turn && block !== realm.doc.documentElement) {
        // Its place is given in a block that is turned: where its middle comes to, turned along.
        const { offsetWidth = around.w, offsetHeight = around.h } = block as HTMLElement;
        const [mx, my] = [x - around.x + w / 2 - offsetWidth / 2, y - around.y + h / 2 - offsetHeight / 2];
        const [a, b, c, d] = from.turn;
        x = around.x + around.w / 2 + a * mx + c * my - w / 2;
        y = around.y + around.h / 2 + b * mx + d * my - h / 2;
      }
    } else {
      const box = this.boxOf(element.getBoundingClientRect());
      const edge = { x: box.x + px(host.borderLeftWidth) + px(host.paddingLeft), y: box.y + px(host.borderTopWidth) + px(host.paddingTop) };
      const end = { x: box.x + box.w - px(host.borderRightWidth) - px(host.paddingRight), y: box.y + box.h - px(host.borderBottomWidth) - px(host.paddingBottom) };
      const flex = host.display.includes('flex') || host.display.includes('grid');
      const inline = style.display.startsWith('inline') || flex;
      const range = realm.doc.createRange();
      range.selectNodeContents(element);
      const rects = [...range.getClientRects()].filter((r) => r.width > 0);
      const near = which === '::before' ? rects[0] : rects.at(-1);
      const beside = near && this.boxOf(near);
      const [ml, mr, mt, mb] = [px(style.marginLeft), px(style.marginRight), px(style.marginTop), px(style.marginBottom)];
      if (inline && !(flex && host.flexDirection.startsWith('column'))) {
        const gap = flex ? px(host.columnGap) : 0;
        if (beside) x = which === '::before' ? beside.x - w - mr - gap : beside.x + beside.w + ml + gap;
        else x = host.textAlign === 'center' || (flex && host.justifyContent === 'center') ? edge.x + (end.x - edge.x - w) / 2 : edge.x + ml;
        const middle = beside && !flex ? beside.y + beside.h / 2 : (edge.y + end.y) / 2;
        y = middle - h / 2 + (mt - mb) / 2;
      } else {
        x = edge.x + ml;
        y = which === '::before' ? edge.y + mt : end.y - h - mb;
      }
    }
    const shift = /matrix(3d)?\(([^)]+)\)/.exec(style.transform);
    if (shift) {
      const n = shift[2].split(',').map(Number);
      const [e, f] = shift[1] ? [n[12], n[13]] : [n[4], n[5]];
      const [ox, oy] = style.transformOrigin.split(' ').map(parseFloat);
      const t = turned ?? [1, 0, 0, 1];
      // Where its middle goes, turned about its origin.
      const [rx, ry] = [w / 2 - ox, h / 2 - oy];
      x += e + ox + t[0] * rx + t[2] * ry - w / 2;
      y += f + oy + t[1] * rx + t[3] * ry - h / 2;
    }
    if (style.translate && style.translate !== 'none') {
      const [dx, dy = '0'] = style.translate.split(' ');
      const by = (value: string, size: number) => px(value) * (value.endsWith('%') ? size / 100 : 1);
      x += by(dx, w);
      y += by(dy, h);
    }
    if (turned) state.turn = state.turn ? times(state.turn, turned) : turned;
    const box = { x, y, w, h };
    if (w <= 0 || h <= 0) return;
    const z = parseInt(style.zIndex);
    const layer = placed || style.position === 'relative' ? new Layer(Number.isNaN(z) ? 0 : z) : null;
    if (layer) (layer.z < 0 ? from.context.under : from.context.over).push(layer);
    if (placed) state.clips = blockOf(element) === element ? from.clips : from.held;
    const into = layer ? layer.flow : from.layer.flow;
    const masks = this.masksOf(style, box, radiiOf(style, box), state.turn);
    if (masks.length) state.masks = [...(state.masks ?? []), ...masks];
    this.paintBox(into, style, box, radiiOf(style, box), state, null);
    if (picture) into.push({ ...this.common(box, state), kind: 'image', src: this.address(picture), fit: { size: '100% 100%', position: '0 0', repeat: 'no-repeat' }, r: FLAT });
    if (!words.trim()) return;
    const middle = y + pad.t + (h - pad.t - pad.b) / 2;
    const wide = widthOf(words, font, style.letterSpacing);
    const inside = w - pad.l - pad.r;
    const tx = x + pad.l + (style.textAlign === 'center' || /flex|grid/.test(style.display) && style.justifyContent === 'center' ? (inside - wide) / 2 : 0);
    into.push({
      ...this.common({ x: tx, y: middle - line / 2, w: wide, h: line }, state),
      kind: 'text', text: cased(words, style.textTransform), font, paint: inkOf(style), over: null,
      spacing: style.letterSpacing === 'normal' ? '0px' : style.letterSpacing,
      baseline: middle + (m.ascent - m.descent) / 2, lines: [], rtl: false
    });
  }

  private text(node: Text, parent: Element, style: CSSStyleDeclaration, state: State) {
    const { data } = node;
    if (!data.trim() || style.fontSize === '0px') return;
    const font = fontOf(style);
    const metrics = fontMetrics(font);
    const range = realm.doc.createRange();
    const spacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
    const ink = state.ink && isClear(inkOf(style)) ? state.ink : null;
    const paint = ink?.paint ?? inkOf(style);
    const { webkitTextStrokeWidth: width, webkitTextStrokeColor: tint } = style as unknown as Record<string, string>;
    const stroke = parseFloat(width) > 0 && !isClear(tint) ? { color: tint, width: parseFloat(width) } : undefined;
    if (isClear(paint) && !stroke) return;
    const size = parseFloat(style.fontSize);
    const tuned = style.fontVariationSettings !== 'normal' || style.fontOpticalSizing === 'none' || style.fontFeatureSettings !== 'normal';
    const rtl = style.direction === 'rtl';
    // An ellipsis stands in for whatever doesn't fit.
    const cutOff = style.textOverflow === 'ellipsis' && style.overflowX !== 'visible' && parent.scrollWidth > parent.clientWidth + 1;
    const limit = cutOff ? this.boxOf(parent.getBoundingClientRect()).x + parent.clientWidth * zoomOf(parent) - (parseFloat(style.paddingRight) || 0) : Infinity;

    // One cut off after a few lines ends in one too.
    let clamp: Element | null = parent;
    for (let i = 0; i < 3 && clamp && !(parseInt((look(clamp) as unknown as Record<string, string>).webkitLineClamp) > 0); i++) clamp = clamp.parentElement;
    const clamped = clamp && parseInt((look(clamp) as unknown as Record<string, string>).webkitLineClamp) > 0 && clamp.scrollHeight > clamp.clientHeight + 2 ? clamp.getBoundingClientRect() : null;
    /** Where the letters of a word stand, when that isn't where a canvas would set them. */
    const placesOf = (text: string, at: number, wide: number) => {
      if (state.turn || text.length > 24 || text.length < 2 || !/\d/.test(text) || cased(text, style.textTransform) !== text) return undefined;
      if (Math.abs(widthOf(text, font, spacing) - wide) < Math.max(0.6, wide * 0.01)) return undefined;
      const places: number[] = [];
      let start = 0;
      for (const char of text) {
        range.setStart(node, at);
        range.setEnd(node, (at += char.length));
        const rect = range.getBoundingClientRect();
        if (!places.length) start = rect.left;
        // In the middle of the room it has.
        places.push(rect.left - start + (/\d/.test(char) ? (rect.width - widthOf(char, font)) / 2 : 0));
      }
      return places;
    };

    const low = state.title || state.link < 0 || size < 9 ? 0 : this.worded(parent, state);
    let before: Extract<Op, { kind: 'text' }> | null = null;
    const push = (text: string, rect: DOMRect, places?: number[]) => {
      const seen = this.boxOf(rect);
      let box = seen;
      if (state.turn) {
        const w = widthOf(cased(text, style.textTransform), font, spacing);
        const h = metrics.ascent + metrics.descent;
        box = { x: seen.x + (seen.w - w) / 2, y: seen.y + (seen.h - h) / 2, w, h };
      }
      const baseline = box.y + (box.h - metrics.ascent - metrics.descent) / 2 + metrics.ascent;
      // A canvas knows nothing of a font's finer settings. Where they make a word wider or narrower, its letters are set to fit.
      let apart = spacing;
      if (tuned && !places && !state.turn && text.length > 1) {
        const by = (box.w - widthOf(cased(text, style.textTransform), font, spacing)) / [...text].length;
        if (Math.abs(by) > 0.04 && Math.abs(by) < size * 0.12) apart = `${(parseFloat(spacing) + by).toFixed(3)}px`;
      }
      if (box.x + box.w > limit) {
        const room = limit - box.x;
        while (text && widthOf(`${text}…`, font, spacing) > room) text = text.slice(0, -1);
        text += '…';
        places = undefined;
        box = { ...box, w: widthOf(text, font, spacing) };
      }
      const op: Extract<Op, { kind: 'text' }> = {
        ...this.common(box, state), kind: 'text', text: cased(text, style.textTransform), font, paint,
        over: ink?.box ?? null, stroke, spacing: apart, baseline, ...(places && { places }), lines: linesOf(state.deco ?? style, baseline, size), rtl
      };
      // An underline runs on under the space between two words.
      if (before?.lines.length && op.lines.length && Math.abs(before.baseline - baseline) < 1 && box.x > before.x) for (const line of before.lines) line.w = box.x - before.x;
      before = op;
      state.layer.flow.push(op);
      const lift = state.title || low;
      if (lift && !state.turn && !isClear(paint) && state.alpha > 0.4) this.cut(op, lift, state);
      return box.x + box.w < limit;
    };

    for (const match of data.matchAll(/\S+/gu)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rects = range.getClientRects();
      if (!rects.length) continue;
      if (clamped && rects[0].top > clamped.bottom - 3) {
        const last = before as Extract<Op, { kind: 'text' }> | null;
        if (!last) break;
        const room = this.boxOf(clamped).x + clamped.width - last.x;
        let { text } = last;
        while (text && widthOf(`${text}…`, font, spacing) > room) text = text.slice(0, -1);
        Object.assign(last, { text: `${text}…`, w: widthOf(`${text}…`, font, spacing), places: undefined });
        break;
      }
      if (rects.length === 1) {
        const [rect] = rects;
        if (rect.width > 0 && !push(match[0], rect, placesOf(match[0], match.index, rect.width))) break;
        continue;
      }
      // A run broken across lines: gather it again, line by line.
      let run = '';
      let from: DOMRect | null = null;
      let at = match.index;
      for (const char of match[0]) {
        range.setStart(node, at);
        range.setEnd(node, (at += char.length));
        const rect = range.getClientRects()[0];
        if (!rect) continue;
        if (from && Math.abs(rect.top - from.top) > 2) {
          push(run, from);
          run = '';
          from = null;
        }
        run += char;
        const start: DOMRect = from ?? rect;
        from = new DOMRect(Math.min(start.left, rect.left), start.top, Math.max(start.right, rect.right) - Math.min(start.left, rect.left), start.height);
      }
      if (run && from) push(run, from);
    }
  }

  private sections(scope: Element, width: number, from: number, height: number): Section[] {
    const { settings } = this;
    let found: { name: string; y: number; at?: Element }[] = [];
    // What a scene that holds still says is a part from where its stretch begins, wherever the scene is now.
    const topOf = (element: Element) => {
      const { y } = this.lies(element);
      const scene = scenes.find((one) => one !== element && one.contains(element));
      return scene ? y - this.lies(scene).y + this.lies(scene.parentElement!).y : y;
    };
    const neat = (text: string) => {
      // A number says nothing on its own.
      if (!/\p{L}/u.test(text)) return '';
      // Nor does one in front of the name in figures of another script, which is there as an ornament.
      const plain = text.replace(/[\u200b#¶]/g, '').replace(/\s+/g, ' ').trim().replace(/^(?![0-9])\p{Nd}+\s+/u, '');
      // Dashes round it are ornament. Said several times over, as for letters that roll when pointed at, it is one name.
      const bare = plain.replace(/^[-–—•·*›»→|/\\]+\s+|\s+[-–—•·*›»→|/\\]+$/g, '');
      const line = bare.replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu, '$1').trim();
      if (line.length <= 18) return line;
      const cut = line.slice(0, 18);
      return `${(cut.lastIndexOf(' ') > 7 ? cut.slice(0, cut.lastIndexOf(' ')) : cut).replace(/[\s.,;:…]+$/, '')}…`;
    };
    if (this.lane && !settings.sections) {
      // Each panel is a part of its own, by the name it goes by.
      const words = (at: Element): string => {
        const next = [...at.children].find((one) => wordsOf(one).trim());
        return next && !isSvg(next) ? words(next) : wordsOf(at);
      };
      const called = (panel: Element) => {
        const head = panel.querySelector('h1,h2,h3,h4');
        const word = [...panel.children].find((one) => one.getBoundingClientRect().height < 40 && wordsOf(one).trim());
        return neat(panel.getAttribute('aria-label') ?? (word && wordsOf(word)) ?? (head && titled(head)) ?? words(panel));
      };
      const parts = this.lane.panels.map((panel, i) => ({ name: called(panel) || (i ? '' : 'Top'), y: topOf(panel) - 30, at: panel as Element }));
      return parts.filter((part) => part.name).map(({ name, y, at }, i, all) => {
        const box = this.lies(at);
        const to = { x: box.x - width / 2, y: box.y + Math.min(box.h / 2, 150), h: this.solidOf.get(at)?.top ?? 0, pale: toRgb(this.background).reduce((sum, v) => sum + v, 0) > 1.5 };
        const end = all[i + 1]?.y ?? height;
        return { name, x: 0, y: i ? y : from, w: width, h: end - (i ? y : from), targets: [to] };
      });
    }
    if (settings.sections) {
      found = settings.sections.flatMap(({ name, at }) => {
        const element = realm.doc.querySelector(at);
        if (!element) this.remarks.push(`section "${name}": nothing matches ${at}`);
        return element ? [{ name, y: topOf(element), at: element }] : [];
      });
    }
    const seenHead = (h: Element) => {
      const own = look(h);
      // Only for those who listen.
      if (own.clip.startsWith('rect(') || /inset\((50|100)%/.test(own.clipPath)) return false;
      // One drawn much smaller than it is set is part of a picture, such as a phone with a song playing.
      if (h.getBoundingClientRect().height < (h as HTMLElement).offsetHeight * zoomOf(h) * 0.75) return false;
      return h.getClientRects().length && own.visibility === 'visible' && h.getBoundingClientRect().height > 8 && h.getBoundingClientRect().width > 4 && !h.closest('nav,footer,dialog,aside');
    };
    /** Some sites mark a button's label up as a heading. It names no section. */
    const label = (h: Element) => {
      const press = h.closest('a,button,[role="button"]') ?? h.querySelector('a,button,[role="button"]');
      if (!press || press.getBoundingClientRect().height > 72 || wordsOf(press).trim() !== wordsOf(h).trim()) return false;
      return [press, ...press.querySelectorAll('*')].some((part) => {
        const [whole, one] = [press.getBoundingClientRect(), part.getBoundingClientRect()];
        if (one.width < whole.width * 0.9 || one.height < whole.height * 0.9) return false;
        const own = look(part);
        return !isClear(own.backgroundColor) || own.backgroundImage !== 'none' || own.boxShadow !== 'none' || (parseFloat(own.borderTopWidth) > 0 && parseFloat(own.borderLeftWidth) > 0);
      });
    };
    /** The links of the site's menu that lead to places on this page. One that isn't marked up as a menu is known by being a row of them and little else. */
    const menuOf = (leads: (link: HTMLAnchorElement) => Element | null) => {
      const marked = [...realm.doc.querySelectorAll<HTMLAnchorElement>('header a[href*="#"], nav a[href*="#"]')];
      if (marked.some(leads)) return marked;
      const loose = [...realm.doc.querySelectorAll<HTMLAnchorElement>('a[href*="#"]')].filter((link) => link.getClientRects().length && link.getBoundingClientRect().height < 72 && leads(link) && wordsOf(link).trim());
      for (const link of loose) {
        for (let around = link.parentElement; around && around !== realm.doc.body; around = around.parentElement) {
          const own = loose.filter((other) => around!.contains(other));
          if (new Set(own.map(leads)).size < 3) continue;
          const said = own.reduce((sum, other) => sum + wordsOf(other).trim().length, 0);
          if (said > wordsOf(around).trim().length * 0.7) return own;
          break;
        }
      }
      return marked;
    };
    /** Level with a part of the page and next to it, as an introduction is that stays beside the work. */
    const beside = (h: Element, part: Element) => {
      const [a, b] = [h.getBoundingClientRect(), part.getBoundingClientRect()];
      return a.top > b.top - 8 && a.bottom < b.bottom + 8 && (a.right <= b.left + 4 || a.left >= b.right - 4);
    };
    /** Marked up as a heading, but a paragraph by its size and length. */
    const prose = (h: Element) => {
      const size = parseFloat(look(h).fontSize);
      return size < 22 && h.getBoundingClientRect().height > size * 2.2 && wordsOf(h).trim().length > 60;
    };
    const near = (all: Element[]) => {
      const { span } = this;
      return span ? all.filter((h) => {
        const { top, bottom } = h.getBoundingClientRect();
        return bottom > span.from && top < span.to;
      }) : all;
    };
    let heads = near([...scope.querySelectorAll('h1,h2')]).filter((h) => seenHead(h) && !label(h) && !prose(h));
    // In a column at the side of a longer one, it is a title of that column and none of the page's.
    heads = heads.filter((h) => {
      const own = h.getBoundingClientRect();
      return !heads.some((other) => {
        if (other === h || other.getBoundingClientRect().left > own.left - 60 || other.getBoundingClientRect().top > own.top + 8) return false;
        let part: Element = other;
        while (part.parentElement && !part.parentElement.contains(h)) part = part.parentElement;
        const box = part.getBoundingClientRect();
        return part !== other && box.right <= own.left + 4 && box.bottom > own.bottom + this.scroller.view * 0.6 && box.width > own.width * 1.2;
      });
    });
    /** One of a list, or the title of a card that leads somewhere: it is an item of the part it is in, and opens none. */
    const listedIn = (h: Element) => {
      const card = h.closest('a');
      if (card && !h.matches('h1') && card.getBoundingClientRect().height > 72 && (wordsOf(card).trim().length > wordsOf(h).trim().length + 12 || card.querySelector('img,video,canvas,svg'))) return true;
      for (let one = h.parentElement, i = 0; one && one !== scope && i < 6; one = one.parentElement, i++) {
        const [own, kind] = [one, one.getAttribute('class')];
        if (!one.matches('li,article') && !h.closest('button,a')) continue;
        const like = [...(one.parentElement?.children ?? [])].filter((other) => other.tagName === own.tagName && other.getAttribute('class') === kind && other.querySelectorAll(h.tagName).length === 1);
        if (like.length > 2 && one.getBoundingClientRect().height < this.scroller.view * 0.7) return true;
      }
      return false;
    };
    /** One of a few cards alike, side by side or each in a frame of its own: its title is the card's. */
    const carded = (h: Element) => {
      if (listedIn(h)) return true;
      for (let card = h.parentElement, i = 0; card && card !== scope && i < 6; card = card.parentElement, i++) {
        const kind = card.getAttribute('class');
        // What a card is wrapped in, such as a link, may be all that its neighbours stand next to.
        const next = [...(card.parentElement?.children ?? [])].filter((one) => one.tagName === card!.tagName && one.getAttribute('class') === kind && one.querySelector(h.tagName));
        if (next.length < 2) continue;
        const own = card.getBoundingClientRect();
        const level = (one: Element, other: Element) => one !== other && Math.abs(one.getBoundingClientRect().top - other.getBoundingClientRect().top) < 8 && one.getBoundingClientRect().width > 0;
        if (h.closest('article,li,a,figure') && next.some((one) => level(one, card!))) return true;
        // One of several boxes alike, some of them side by side, each with its own ground or picture.
        if (next.length > 2 && next.some((one) => next.some((other) => level(one, other))) && next.every((one) => one.querySelectorAll(h.tagName).length === 1) && own.height < this.scroller.view && (!isClear(look(card).backgroundColor) || look(card).boxShadow !== 'none' || !!card.querySelector('img,video,canvas'))) return true;
        const framed = look(card);
        return next.length > 2 && [framed.borderLeftWidth, framed.borderTopWidth, framed.borderBottomWidth].every((one) => parseFloat(one) > 0) && !isClear(framed.borderLeftColor) && own.height < this.scroller.view * 0.6;
      }
      return false;
    };
    // Right under the page's title, a second one is the rest of it.
    const under = (h: Element) => {
      if (h.matches('h1')) return false;
      const title = [...(h.parentElement?.children ?? [])].find((one) => one.matches('h1') && one.getClientRects().length);
      const gap = title ? h.getBoundingClientRect().top - title.getBoundingClientRect().bottom : -1;
      return !!title && gap > -8 && gap < 60;
    };
    const kept = heads.filter((h) => !carded(h));
    // A list with no title of its own above it, only that of the page, is told by its items.
    const orphan = (h: Element) => {
      const above = kept.filter((one) => one.compareDocumentPosition(h) & 4).pop();
      let part: Element | null = h;
      while (part && !part.contains(above ?? null)) part = part.parentElement;
      return !above || !part || kept.every((one) => part!.contains(one));
    };
    if (kept.length > 1) heads = heads.filter((h) => kept.includes(h) || orphan(h));
    // A page that is nothing but one list is told by its items, one line to each.
    else if (heads.length > 7 && heads.filter(listedIn).length >= heads.length - 1) heads = heads.filter((h) => !listedIn(h));
    heads = heads.filter((h) => !under(h));
    const heads3 = near([...scope.querySelectorAll('h3,h4,h5,h6')]).filter((h) => seenHead(h) && !label(h));
    /**
     * The parts of a page that has no headings, or only a few, but sections that each start with a few
     * words by themselves: what stands first on their first line.
     */
    const spoken = (known: { y: number; at?: Element }[]) => {
      const few = known.length < 3;
      /** A title drawn letter by letter often says the whole of it once, unseen, for those who listen. */
      const spelt = (at: Element) => at.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim() || null;
      /** What a section stands in, past wrappers with nothing else in them. */
      const around = (part: Element) => {
        let at = part.parentElement;
        while (at?.parentElement && at.childElementCount === 1) at = at.parentElement;
        return at;
      };
      const beside = new Set(known.flatMap(({ at }) => (at?.closest('section') ? around(at.closest('section')!) : null) ?? []));
      let named = [...scope.querySelectorAll('section,[id]')].flatMap((part) => {
        const box = part.getBoundingClientRect();
        if (box.height < 100 || box.width < 200 || heads.some((h) => part.contains(h)) || part.closest('nav,footer,aside,dialog,header') || (!part.matches('section') && box.height < 240)) return [];
        const leaves = [...part.querySelectorAll('*')].filter((one) => [...one.childNodes].some((node) => node.nodeType === 3 && (node as Text).data.trim())).map((at) => ({ at, box: at.getBoundingClientRect() })).filter(({ at, box: own }) => own.height > 6 && own.width > 6 && own.left < this.scroller.width && look(at).visibility === 'visible');
        const line = Math.min(...leaves.map((leaf) => leaf.box.top));
        const one = leaves.filter((leaf) => leaf.box.top < line + 40).sort((a, b) => a.box.left - b.box.left)[0];
        if (!one || line > box.top + 140) return [];
        const press = one.at.closest('a,button,li,label,[role=tab]');
        // Words set apart from each other to be moved are still one title.
        for (let at: Element | null = one.at; at && at !== part && at.getBoundingClientRect().height < 48; at = at.parentElement) if (spelt(at)) one.at = at;
        while (one.at.parentElement !== part && part.contains(one.at.parentElement) && one.at.parentElement!.getBoundingClientRect().height < 48 && (spelt(one.at.parentElement!) || wordsOf(one.at.parentElement!).trim().length <= 30)) one.at = one.at.parentElement!;
        const whole = spelt(one.at) ?? titled(one.at);
        const [said, name] = [whole.trim(), neat(whole)];
        if (!name || said.length > 30 || one.box.height > 48 || one.box.left > Math.min(...leaves.map((leaf) => leaf.box.left)) + 60 || (press && part.contains(press) && !(press.matches('a') && part.matches('section')))) return [];
        const { fontWeight, fontSize } = look(one.at);
        return [{ name, y: topOf(part) - 24, at: part as Element, strong: parseInt(fontWeight) >= 600 || parseFloat(fontSize) >= 18 }];
      });
      named = named.filter((one, i) => !named.some((other, j) => j < i && (Math.abs(other.y - one.y) < 90 || (other.name === one.name && other.at.contains(one.at)))) && !known.some((s) => Math.abs(s.y - one.y) < 90));
      if (new Set(named.map((one) => one.name)).size < named.length) return [];
      if (named.length > 2 && (few || named.length >= known.length - 1)) return named;
      // Among parts that do have headings, only words that look like one.
      return named.filter((one) => one.strong && one.at.matches('section') && beside.has(around(one.at)!));
    };
    /**
     * Titles that are headings by their looks alone, such as small capitals over each list: several short lines
     * set alike and unlike what follows them, each with something under it, that share an edge.
     */
    const kin = (known: { y: number }[]) => {
      type Title = { name: string; y: number; at: Element; x: number };
      const kinds = new Map<string, Title[]>();
      for (const at of near([...scope.querySelectorAll('p,div,span,strong,b,dt,label')])) {
        const said = at.textContent!.trim();
        if (said.length < 3 || said.length > 30 || /^[\d\W]/.test(said) || [...at.children].some((one) => !one.matches('br,svg,b,strong,i,em,span') || one.childElementCount > 0) || at.closest('nav,footer,header,aside,dialog,a,button,li,figure,pre,label[for],[aria-hidden=true]')) continue;
        const box = at.getBoundingClientRect();
        const own = look(at);
        if (box.height < 8 || box.height > 40 || box.width < 12 || own.visibility !== 'visible' || parseFloat(own.opacity) < 0.3) continue;
        if (at.childElementCount === 1 && at.firstElementChild!.textContent!.trim() === said) continue;
        // What it stands over: next to it, or next to what holds only it.
        let next: Element | undefined;
        for (let from: Element | null = at, i = 0; from && from !== scope && i < 4; from = from.parentElement, i++) {
          const all: Element[] = [...(from.parentElement?.children ?? [])];
          const after = all.slice(all.indexOf(from) + 1).filter((one) => one.getClientRects().length && one.getBoundingClientRect().height > 1);
          // Buttons at the end of its line are not what it stands over.
          next = after.find((one) => one.getBoundingClientRect().top > box.bottom - 6);
          if (next || (after.length && wordsOf(after[0]).trim().length > 12) || all.indexOf(from) > 0) break;
        }
        if (!next || next.textContent!.trim() === '') continue;
        const under = next.getBoundingClientRect();
        if (under.height < 48 || under.top < box.bottom - 6 || under.top > box.bottom + 80 || under.left > box.left + 60) continue;
        const words = [...next.querySelectorAll('*'), next].find((one) => [...one.childNodes].some((node) => node.nodeType === 3 && (node as Text).data.trim()));
        const follows = words && look(words);
        if (!follows || (follows.fontSize === own.fontSize && follows.fontWeight === own.fontWeight && follows.color === own.color && follows.textTransform === own.textTransform && follows.fontFamily === own.fontFamily)) continue;
        const kind = [own.fontSize, own.fontWeight, own.textTransform, own.color, own.fontFamily, said === said.toUpperCase()].join();
        const name = neat(titled(at));
        // A date over an entry names no part of the page.
        if (name && !/\b(19|20)\d\d\b/.test(said)) kinds.set(kind, [...(kinds.get(kind) ?? []), { name, y: topOf(at) - 24, at, x: box.left }]);
      }
      let best: Title[] = [];
      for (const all of kinds.values()) {
        const row = all.sort((a, b) => a.y - b.y).filter((one, i) => !i || one.y - all[i - 1].y > 60);
        // Items of a list come close upon each other, and side by side.
        if (row.length < 2 || row.length > 12 || all.length > row.length * 1.3 || new Set(row.map((one) => one.name)).size < row.length || Math.max(...row.map((one) => one.x)) - Math.min(...row.map((one) => one.x)) > 40) continue;
        const gaps = row.slice(1).map((one, i) => one.y - row[i].y).sort((a, b) => a - b);
        if (gaps[Math.floor(gaps.length / 2)] < 110) continue;
        if (row[row.length - 1].y - row[0].y > (best.length ? best[best.length - 1].y - best[0].y : 0)) best = row;
      }
      return best.filter((one) => !known.some((s) => Math.abs(s.y - one.y) < 60)).map(({ name, y, at }) => ({ name, y, at }));
    };
    /** The picture a title is written under, on one card with it: what the title names starts there. */
    const captions = new Map<Element, Box>();
    const pictured = (h: Element): Box | null => {
      const own = h.getBoundingClientRect();
      for (let card = h.parentElement, i = 0; card && card !== scope && i < 5; card = card.parentElement, i++) {
        if (card.querySelectorAll('h1,h2').length > 1) return null;
        const picture = [...card.querySelectorAll('img,video,canvas')].map((one) => one.getBoundingClientRect()).find((box) => box.height > 120 && box.width > 160 && box.bottom <= own.top + 8 && own.top - box.bottom < 90 && box.left < own.right && box.right > own.left);
        if (picture && card.getBoundingClientRect().height < this.scroller.view * 1.6) return this.boxOf(picture);
      }
      return null;
    };
    if (!settings.sections) {
      // The site's own menu knows its sections best.
      const seen = new Set<Element>();
      const leads = (link: HTMLAnchorElement) => (link.pathname === realm.doc.location.pathname && link.hash.length > 1 ? realm.doc.getElementById(decodeURIComponent(link.hash.slice(1))) : null);
      for (const link of menuOf(leads)) {
        const target = leads(link);
        if (!target || seen.has(target) || !scope.contains(target) || !target.getClientRects().length) continue;
        // A mark with nothing in it stands for the title after it. Without one, it leads to a button or into the middle of something.
        if (target.getBoundingClientRect().height < 4 && !target.textContent!.trim() && ![...heads, ...scope.querySelectorAll('h3,h4,section,article')].some((one) => one.getClientRects().length && topOf(one) > topOf(target) - 8 && topOf(one) < topOf(target) + 240)) continue;
        seen.add(target);
        // The site's name leads to the top of the page, which is called by its title.
        const whole = target.contains(scope) || target.getBoundingClientRect().height > this.scroller.height * 0.8;
        const title = whole && scope.querySelector('h1');
        const name = whole ? (title && wordsOf(title).trim().length <= 18 && neat(titled(title))) || 'Top' : neat(titled(link));
        if (name) found.push({ name, y: topOf(target), at: target });
      }
      if (found.length >= 3) {
        // A menu often leaves some out: the ones with the same kind of heading belong with them.
        const kinds = new Set([...seen].map((target) => (target.matches('h1,h2') ? target : target.querySelector('h1,h2'))?.tagName));
        for (const h of heads) {
          const y = topOf(h) - 24;
          const name = neat(titled(h));
          if (name && kinds.has(h.tagName) && ![...seen].some((target) => target.contains(h) || h.contains(target) || beside(h, target)) && !found.some((s) => Math.abs(s.y - y) < 90)) found.push({ name, y, at: h });
        }
      } else {
        found = heads.map((h, i) => {
          const above = i || !h.matches('h1') ? pictured(h) : null;
          if (above) captions.set(h, above);
          return { name: neat(titled(h)), y: (above?.y ?? topOf(h)) - 24, at: h as Element | undefined };
        }).filter((s) => s.name);
        if (found.length < 3) found.push(...spoken(found));
        if (found.length < 3) found.push(...kin(found));
        // A page of few headings is told by its next smaller ones, as long as they don't sit in a grid of many alike.
        let best: typeof found = [];
        const reachOf = (list: typeof found) => (list.length ? list[list.length - 1].y - list[0].y + 1 : 0);
        const large: typeof found = [];
        for (const tag of found.length > 2 ? [] : ['H3', 'H4', 'H5', 'H6']) {
          const next = heads3.filter((h) => h.tagName === tag && !(found.length ? carded(h) : listedIn(h)));
          const rows: { name: string; y: number; at: Element }[] = [];
          for (const h of next.sort((a, b) => topOf(a) - topOf(b))) {
            const name = neat(titled(h));
            if (name && (!rows.length || topOf(h) - 24 - rows[rows.length - 1].y > 60)) rows.push({ name, y: topOf(h) - 24, at: h });
          }
          if (!rows.length || next.length / rows.length > 2 || new Set(rows.map((r) => r.name)).size < rows.length) continue;
          // Ones set clearly larger than plain text are titles whatever their level.
          if (found.length + large.length < 3) large.push(...rows.filter((r) => parseFloat(look(r.at).fontSize) >= 19 && !large.some((s) => Math.abs(s.y - r.y) < 90)));
          // Failing those, the ones that go furthest down the page.
          if (reachOf(rows) > reachOf(best) * 1.3) best = rows;
        }
        found.push(...(large.length ? large : best).filter((r) => !found.some((s) => Math.abs(s.y - r.y) < 90)));
      }
      // A title is one by how it looks: of whatever level, one as large as the others with a stretch of the page
      // to itself opens a part of its own. Left out, the part before it would claim what belongs to it.
      const titles = found.flatMap(({ at }) => (at ? [at.matches('h1,h2,h3,h4,h5,h6') ? at : at.querySelector('h1,h2,h3,h4,h5,h6')] : [])).filter((h) => h !== null && !h.matches('h1')) as Element[];
      if (titles.length) {
        /** Beside each other, as an introduction next to the page's name. */
        const level = (a: Element, b: Element) => {
          const [one, other] = [a.getBoundingClientRect(), b.getBoundingClientRect()];
          return Math.abs(topOf(a) - topOf(b)) < 90 && (one.right <= other.left + 4 || one.left >= other.right - 4);
        };
        const large = (h: Element) => parseFloat(look(h).fontSize) * zoomOf(h);
        const usual = titles.map(large).sort((a, b) => a - b)[Math.floor(titles.length / 2)];
        const rest = [...heads, ...heads3].filter((h) => !titles.includes(h) && !h.matches('h1') && large(h) >= Math.max(20, usual * 0.72) && !h.closest('li,a,button,figure,table') && !carded(h) && !heads.some((one) => one.matches('h1') && level(one, h))).sort((a, b) => topOf(a) - topOf(b));
        const alone = rest.filter((h) => !rest.some((other) => other !== h && Math.abs(topOf(other) - topOf(h)) < 60));
        const tops = [...found.map((s) => s.y + 24), ...alone.map(topOf), height].sort((a, b) => a - b);
        for (const h of alone) {
          const y = topOf(h);
          const name = neat(titled(h));
          const next = tops.find((top) => top > y + 1) ?? height;
          if (!name || next - y < 260 || found.some((s) => Math.abs(s.y + 24 - y) < 200)) continue;
          // Inside the part another title opens it is one of that one's items, unless it is just as large.
          const before = titles.filter((t) => topOf(t) < y).sort((a, b) => topOf(b) - topOf(a))[0];
          let part: Element | null = before ?? null;
          while (part?.parentElement && !titles.some((t) => t !== before && part!.parentElement!.contains(t))) part = part.parentElement;
          if (part?.contains(h) && large(h) < usual * 0.95) continue;
          found.push({ name, y: y - 24, at: h });
        }
      }
      // Parts may carry their names unseen, and be titled by plain text or not at all.
      {
        const few = found.length < 3;
        const held = found.flatMap(({ at }) => (at ? [at.closest('section') ?? at] : []));
        for (const part of scope.querySelectorAll('section[aria-label],section[aria-labelledby]')) {
          const box = part.getBoundingClientRect();
          const by = part.getAttribute('aria-labelledby');
          const name = neat(part.getAttribute('aria-label') ?? (by && realm.doc.getElementById(by.split(' ')[0])?.textContent) ?? '');
          if (!name || box.height < 60 || box.width < 200 || look(part).visibility !== 'visible' || heads.some((h) => part.contains(h)) || (!few && (box.height < 160 || held.some((one) => one.contains(part) || part.contains(one)) || part.closest('nav,footer,aside,dialog,[role=dialog]') || !held.some((one) => one.matches('section') && (one.parentElement === part.parentElement || one.parentElement === part.parentElement?.parentElement)))) || part.querySelector('section[aria-label],section[aria-labelledby]')) continue;
          const y = topOf(part) - 24;
          if (!found.some((s) => Math.abs(s.y - y) < 90)) found.push({ name, y, at: part });
        }
      }
      if (found.length >= 3) found.push(...spoken(found));
      found.sort((a, b) => a.y - b.y);
      // A line right under the title goes with it.
      found = found.filter((s, i) => i === 0 || s.y - found[i - 1].y > (found[i - 1].at?.matches('h1') ? 90 : 60));
      found = found.filter((s) => s.y >= from - 40 && s.y < height);
      // When something was written or changed names no part of the page.
      found = found.filter((s) => !(s.at && !s.at.matches('h1') && /^(last\s+)?(updated|modified|edited|published|posted)\b.*\d/i.test(titled(s.at).trim())));
      // Said twice, it is the first, unless that is a short list on the first screen of what comes in full further down.
      const reachOf = (i: number) => (found[i + 1]?.y ?? height) - found[i].y;
      const told = new Map<string, number>();
      found.forEach((s, i) => {
        const had = told.get(s.name);
        if (had === undefined || (found[had].y - from < this.scroller.view && reachOf(i) > reachOf(had) * 1.5)) told.set(s.name, i);
      });
      found = found.filter((s, i) => told.get(s.name) === i);
      // A scene that plays through many titles is one part of the page, by the name it began with.
      for (const { element } of this.holds) {
        const own = found.filter(({ at }) => at && element.contains(at));
        if (!own.length) continue;
        if (!plays.has(element)) plays.set(element, own[0].name);
        own[0].name = plays.get(element)!;
        found = found.filter((one) => one === own[0] || !own.includes(one));
      }
      if (this.staged) found = [{ name: scope.querySelector('h1') ? neat(titled(scope.querySelector('h1')!)) || 'Top' : 'Top', y: from }];
      else if (this.source.name && !(this.source.first && this.source.last)) {
        // Among others, a page is one entry of its own, by the name it was given.
        found = [{ name: this.source.name, y: from }];
      } else if (!found.length || found[0].y - from > 500 || (found[0].y - from > 100 && !found[0].at?.matches('h1') && !found[0].at?.querySelector('h1'))) found.unshift({ name: this.source.name ?? 'Top', y: from });
      if (found.length > 16) {
        const every = (found.length - 1) / 15;
        found = Array.from({ length: 16 }, (_, i) => found[Math.round(i * every)]);
      }
    }
    // A name that starts in the middle, or with a drawn first letter, reads as broken in a list.
    const opening = found[0]?.at;
    if (!settings.sections && opening?.matches('h1') && !found.some((s) => s.name === 'Top')) {
      const range = realm.doc.createRange();
      const drawn = [...opening.querySelectorAll('svg,img')].some((mark) => {
        const next = mark.getBoundingClientRect();
        const walker = realm.doc.createTreeWalker(opening, 4);
        while (walker.nextNode()) {
          const text = walker.currentNode as Text;
          if (!/^\p{Ll}/u.test(text.data)) continue;
          range.setStart(text, 0);
          range.setEnd(text, 1);
          const letter = range.getBoundingClientRect();
          if (Math.abs(letter.left - next.right) < 4 && letter.top < next.bottom && letter.bottom > next.top) return true;
        }
        return false;
      });
      if (drawn || /^\p{Ll}\S*\s+\S+[\s…]/u.test(found[0].name)) found[0].name = 'Top';
    }
    found.sort((a, b) => a.y - b.y);
    // Not one that is cut off where it is, such as what a list has scrolled away.
    const uncut = (op: Op) => !this.outside.has(op) && op.clips.every((c) => op.y + op.h / 2 > c.y && op.y + op.h / 2 < c.y + c.h && op.x + op.w > c.x && op.x < c.x + c.w);
    const words = [...this.raw, ...this.cuts.map((cut) => cut.op)].filter((op) => op.kind === 'text' && op.alpha > 0.2 && uncut(op));
    const faint = this.raw.filter((op) => op.kind === 'text' && op.alpha > 0.06 && op.alpha <= 0.2 && uncut(op));
    const tops = new Map(this.cuts.map((cut) => [cut.op, cut.lift]));
    const within = (op: Op, box: Box) => op.x + op.w > box.x - 2 && op.x < box.x + box.w + 2 && op.y + op.h / 2 > box.y && op.y + op.h / 2 < box.y + box.h;
    const first = (from: Op[]) => from.reduce<Op | null>((best, op) => (!best || op.y + op.h / 2 < best.y || (op.x < best.x && op.y < best.y + best.h / 2) ? op : best), null);
    // What a line can end at: a word, a raised piece, or a small mark such as a bullet or a logo.
    const marks = [
      ...words.map((op) => ({ x: op.x, y: op.y, w: op.w, h: op.h, top: tops.get(op) ?? 0, solid: false })),
      ...this.raw.filter((op) => op.kind !== 'text' && op.kind !== 'shadow' && op.alpha > 0.2 && uncut(op) && op.w > 3 && op.h > 3 && Math.max(op.w, op.h) < (op.kind === 'image' ? 240 : 48)).map((op) => ({ x: op.x, y: op.y, w: op.w, h: op.h, top: 0, solid: false })),
      ...this.cuts.filter((cut) => cut.op.kind === 'image' && !cut.on && !this.outside.has(cut.op) && (cut.op.w >= 48 || cut.op.h >= 48)).map(({ op, lift }) => ({ x: op.x, y: op.y, w: op.w, h: op.h, top: lift, solid: true })),
      ...this.solids.filter((s) => !s.on && !this.outside.has(s)).map((s) => ({ x: s.x, y: s.y, w: s.w, h: s.h, top: s.top, solid: true })),
      ...this.raw.filter((op) => op.kind === 'fill' && op.pane && uncut(op)).map((op) => ({ x: op.x, y: op.y, w: op.w, h: op.h, top: 0, solid: true }))
    ];
    // A carousel is one thing, whichever of its slides is shown.
    const paged = new Map([...new Map(this.paged.map((mover) => [Object.values(mover.box).join(), mover.box])).values()].map((box) => {
      const on = this.solids.find((s) => !s.on && s.x < box.x + 8 && s.y < box.y + 8 && s.x + s.w > box.x + box.w - 8 && s.y + s.h > box.y + box.h - 8);
      const mark = (on && marks.find((m) => m.solid && m.x === on.x && m.y === on.y && m.w === on.w)) || { x: box.x, y: box.y, w: box.w, h: box.h, top: on?.top ?? 0, solid: true };
      if (!marks.includes(mark)) marks.push(mark);
      return [mark, box] as const;
    }));
    type Mark = (typeof marks)[number];
    /** Whether the page is light at a point: by the colour laid there, or over a picture by the words on it. */
    const paleAt = (x: number, y: number) => {
      const light = (color: string, under: string) => toRgb(color, under).reduce((sum, v) => sum + v, 0) > 1.5;
      let color = this.background;
      let pictured = false;
      for (const op of this.raw) {
        if ((op.kind !== 'fill' && op.kind !== 'image') || op.alpha < 0.6 || op.turn || op.w < 60 || op.h < 30 || op.x > x || op.x + op.w < x || op.y > y || op.y + op.h < y) continue;
        if (op.clips.some((c) => x < c.x || x > c.x + c.w || y < c.y || y > c.y + c.h)) continue;
        if (op.kind === 'image') pictured = true;
        else if (op.paint.includes('gradient(')) [color, pictured] = [over(COLOR.exec(op.paint)?.[0] ?? color, color), false];
        else [color, pictured] = [over(op.paint, color), pictured && toRgb(op.paint, '#000').join() !== toRgb(op.paint, '#fff').join()];
      }
      if (!pictured) return light(color, '#fff');
      const near = words.reduce<Op | null>((best, op) => (Math.abs(op.y + op.h / 2 - y) < 60 && op.x > x - 20 && (!best || op.x < best.x) ? op : best), null);
      return near?.kind === 'text' && !near.paint.includes('gradient(') ? !light(near.paint, color) : light(color, '#fff');
    };
    /** The left of a mark, or of whatever stands before it on its line, so the line runs over nothing. */
    const reach = (mark: Mark): Target => {
      const y = mark.y + Math.min(mark.h / 2, 150);
      let stop = mark;
      for (const m of marks) if (m.x < stop.x - 1 && m.y + 2 < y && m.y + m.h - 2 > y) stop = m;
      return { x: stop.x - (stop.solid ? 0 : 10) - width / 2, y, h: stop.top / (stop.solid ? 1 : 2), pale: paleAt(stop.x - 14, y) };
    };
    const leftmost = (from: Mark[]) => from.reduce<Mark | null>((best, m) => (!best || m.x < best.x ? m : best), null);
    const inBox = (m: Box, box: Box) => m.x + m.w / 2 > box.x - 4 && m.x + m.w / 2 < box.x + box.w + 4 && m.y + m.h / 2 > box.y && m.y + m.h / 2 < box.y + box.h;
    /** An item is pointed at by the raised piece at its left, or else where its first line starts. */
    const item = (box: Box, but: Box[] = []): Target | null => {
      const inside = marks.filter((m) => inBox(m, box) && !but.some((one) => inBox(m, one)));
      const first = inside.reduce<Mark | null>((best, m) => (!best || m.y + m.h / 2 < best.y ? m : best), null);
      if (!first) return null;
      const row = leftmost(inside.filter((m) => m.y < first.y + first.h && m.y + m.h > first.y))!;
      const piece = inside.find((m) => paged.has(m)) ?? leftmost(inside.filter((m) => m.solid));
      if (piece && paged.has(piece)) return reach(piece);
      return reach(piece && piece.x < row.x - 6 ? piece : row);
    };
    // Asked again and again, once for every section.
    const places = new Map<Element, Box>();
    const boxOf = (element: Element) => {
      let box = places.get(element);
      if (!box) places.set(element, (box = this.lies(element)));
      return box;
    };
    const said = new Map<Element, boolean>();
    const marked = (element: Element, box: Box) => {
      let any = said.get(element);
      if (any === undefined) said.set(element, (any = marks.some((m) => inBox(m, box))));
      return any;
    };
    /** One that leaves no trace in the layout has no box of its own, only children. */
    const traceless = (element: Element) => !element.getClientRects().length && look(element).display === 'contents';
    /** The children of an element. Where each is wrapped in one without a trace, what is in the wrappers. */
    const kids = (within: Element): Element[] => {
      const all = [...within.children];
      return all.filter(traceless).length > 2 ? all.flatMap((child) => (traceless(child) ? [...child.children] : [child])) : all;
    };
    /** Whether one is of the same kind as another but for a class, such as that of the one that is on. */
    const alike = (a: string, b: string) => {
      const [one, other] = [a, b].map((kind) => kind.split(/\s+/).filter(Boolean));
      const [few, many] = one.length < other.length ? [one, other] : [other, one];
      return few.length > 1 && few[0] === many[0] && many.length - few.length < 2 && few.every((name) => many.includes(name));
    };
    /** The lists of a stretch of the page: children of one kind, one under the other. In a grid, the first of each row. */
    const lists = (within: Element, top: number, end: number): Box[][] => {
      const kinds = new Map<string, Box[]>();
      const waiting = new Set<string>();
      const dim: [string, Element, Box][] = [];
      const inner = kids(within);
      for (const child of inner) {
        if (child.matches('nav,footer,dialog,aside,p,br,script,style,svg,code,span,dt+dd') || within.matches('pre,code') || !child.getClientRects().length) continue;
        const box = boxOf(child);
        if (box.h < 12 || box.w < 60 || box.y < top || box.y + box.h > end + 30) continue;
        const kind = `${child.tagName} ${within.matches('ul,ol,dl') ? '' : child.getAttribute('class') ?? ''}`;
        // One that has yet to come into view shows nothing so far, and is still an item like the ones that do.
        if (!marked(child, box)) {
          if (box.h > 80 && child.textContent!.trim()) waiting.add(kind);
          dim.push([kind, child, box]);
          continue;
        }
        kinds.set(kind, [...(kinds.get(kind) ?? []), box]);
      }
      // Items that step back while another is the one in the middle are still on the list with it.
      for (const [kind, child, box] of dim) {
        const own = kinds.size ? faint.filter((op) => op.x >= box.x - 2 && op.y >= box.y - 2 && op.x + op.w <= box.x + box.w + 2 && op.y + op.h <= box.y + box.h + 2) : [];
        if (!own.length || ![...kinds].some(([other, boxes]) => alike(kind, other) && Math.abs(boxes[0].x - box.x) < 6)) continue;
        marks.push(...own.map((op) => ({ x: op.x, y: op.y, w: op.w, h: op.h, top: 0, solid: false })));
        said.set(child, true);
        kinds.set(kind, [...(kinds.get(kind) ?? []), box]);
      }
      // The one that is on is told by a class more.
      for (const [kind, [box]] of [...kinds].filter(([, boxes]) => boxes.length === 1)) {
        const like = [...kinds].find(([other, boxes]) => other !== kind && boxes.length > 1 && alike(kind, other) && Math.abs(boxes[0].x - box.x) < 6 && Math.abs(boxes[0].w - box.w) < 6);
        if (!like) continue;
        like[1].push(box);
        kinds.delete(kind);
      }
      // Cards of a grid are of one kind, however many places each takes up.
      const cards = inner.filter((child) => child.getClientRects().length);
      const held = cards[0]?.querySelector('h2,h3,h4,h5,h6')?.tagName;
      if (cards.length > 2 && kinds.size > 1 && held && look(within).display.includes('grid') && cards.filter((child) => child.tagName === cards[0].tagName && child.querySelectorAll(held).length === 1).length >= Math.max(3, cards.length - 1)) {
        const boxes = [...kinds.values()].flat();
        kinds.clear();
        kinds.set('', boxes);
      }
      // Cards of one size under one another are a list even where each has a class of its own.
      const lone = [...kinds].filter(([, boxes]) => boxes.length === 1);
      for (const [kind, [box]] of lone) {
        const like = lone.find(([other, [b]]) => other !== kind && kinds.has(other) && other.split(' ')[0] === kind.split(' ')[0] && Math.abs(b.x - box.x) < 6 && Math.abs(b.w - box.w) < 6 && Math.abs(b.h - box.h) < box.h * 0.3);
        if (!like) continue;
        kinds.get(like[0])!.push(...kinds.get(kind)!);
        kinds.delete(kind);
      }
      const found: Box[][] = [];
      for (const [kind, boxes] of kinds) {
        const rows: Box[] = [];
        for (const box of boxes.sort((a, b) => a.y - b.y || a.x - b.x)) {
          const row = rows[rows.length - 1];
          if (row && box.y < row.y + row.h - 4) {
            if (box.x < row.x) rows[rows.length - 1] = box;
          } else rows.push(box);
        }
        // Items of a list start at one edge; labels strewn over a chart don't.
        if ((rows.length > 1 || (waiting.has(kind) && rows[0].h > 80)) && Math.max(...rows.map((r) => r.x)) - Math.min(...rows.map((r) => r.x)) < 40) found.push(rows);
      }
      if (found.length) return found;
      return inner.flatMap((child) => {
        if (child.matches('nav,footer,dialog,aside,svg,pre') || (!child.getClientRects().length && !traceless(child))) return [];
        if (traceless(child)) return lists(child, top, end);
        const box = boxOf(child);
        return box.y + box.h < top || box.y > end ? [] : lists(child, top, end);
      });
    };
    /** A part without a title of its own that starts where its content does. */
    const bare = (at: Element) => !heads.some((h) => topOf(h) > topOf(at) - 90 && topOf(h) < topOf(at) + 200 && !beside(h, at));
    /**
     * What a title lists in a column of its own, next to one that says something else, such as a panel at the side:
     * only what is in its column is meant, and the line gets there where the other leaves room.
     */
    const column = (head: Element, top: number, end: number): { to: Target[]; x: number; points: boolean } | null => {
      const start = boxOf(head);
      let part = head;
      while (part.parentElement && part.parentElement !== scope && scope.contains(part.parentElement) && boxOf(part.parentElement).x > start.x - 40) part = part.parentElement;
      const box = boxOf(part);
      if (part === head || box.x < width * 0.16 || Math.min(end, box.y + box.h) - start.y < (end - top) * 0.5) return null;
      const beside = marks.filter((m) => m.x + m.w < box.x + 4 && m.y < end && m.y + m.h > top);
      const drawn = this.raw.some((op) => op.kind === 'image' && op.alpha > 0.5 && op.w > 200 && op.h > 160 && op.x + op.w < box.x + 40 && op.y < end - 60 && op.y + op.h > start.y + 60);
      if (!drawn && !beside.some((m) => m.w > 60 || m.solid)) return null;
      const below = start.y + start.h - 2;
      const near = (list: Box[]) => Math.abs(list[0].x - start.x) < width * 0.2;
      // Told next to a drawing it is often lines of plain text, one to a point.
      const points = [...new Set([...part.querySelectorAll('p')].map((p) => p.parentElement!))].map((of) => kids(of).filter((p) => p.matches('p')).map(boxOf).filter((p) => p.h > 12 && p.h < 90 && p.y > below && p.y + p.h < end)).filter((list) => drawn && list.length > 2);
      const rows = [...lists(part, below, end).filter(near), ...points.filter(near)].sort((a, b) => b.length - a.length)[0];
      if (!rows) {
        // Nothing listed: where what it says begins.
        const next = marks.filter((m) => m.y >= below && m.y + m.h <= end && inBox(m, box)).sort((a, b) => a.y - b.y || a.x - b.x)[0];
        if (!next) return null;
        const y = next.y + Math.min(next.h / 2, 150);
        return { to: [{ x: next.x - (next.solid ? 0 : 10) - width / 2, y, h: next.top / (next.solid ? 1 : 2), pale: paleAt(next.x - 14, y) }], x: box.x, points: false };
      }
      const free = rows.flatMap((row) => {
        const inside = marks.filter((m) => inBox(m, row));
        const to = leftmost(inside.filter((m) => m.solid && m.h > row.h * 0.4)) ?? leftmost(inside);
        if (!to) return [];
        const mid = to.y + Math.min(to.h / 2, 150);
        // Up or down a little where a word of the other column is in the way.
        const clear = (y: number) => !beside.some((m) => m.h < 60 && m.y - 5 < y && m.y + m.h + 5 > y);
        for (let by = 0; by < Math.max(to.h, row.h); by += 3)
          for (const y of [mid + by, mid - by]) {
            const first = leftmost(inside.filter((m) => m.y < y && m.y + m.h > y));
            if (y > row.y && y < row.y + row.h && first && clear(y)) return [{ x: first.x - (first.solid ? 0 : 10) - width / 2, y, h: first.top / (first.solid ? 1 : 2), pale: paleAt(first.x - 14, y) }];
          }
        return [];
      });
      return free.length ? { to: spread(free), x: box.x, points: points.includes(rows) } : null;
    };
    /** A card laid over a list it has nothing to do with, such as an invitation to sign up: it is the card that is meant. */
    const overlaid = (head: Element, end: number): Target[] | null => {
      const card = this.solids.filter((s) => s.kind !== 'image' && s.element !== head && s.element.contains(head) && s.w < width * 0.6 && s.h > 90 && s.y + s.h <= end + 30).sort((a, b) => a.w * a.h - b.w * b.h)[0];
      if (!card) return null;
      let over: Element | null = card.element;
      while (over && over !== scope && look(over).position !== 'absolute') over = over.parentElement;
      const under = marks.filter((m) => m.x < card.x - 8 && m.y + m.h > card.y && m.y < card.y + card.h);
      if (!over || over === scope || !under.length) return null;
      // Between the lines of what lies under it.
      const mid = card.y + Math.min(card.h / 2, 150);
      const room = (y: number) => Math.min(20, ...under.map((m) => Math.max(m.y - y, y - m.y - m.h)));
      let y = mid;
      for (let by = 0; by < card.h / 2 - 12; by += 3) for (const at of [mid + by, mid - by]) if (at > card.y + 12 && at < card.y + card.h - 12 && room(at) > room(y) + 2) y = at;
      return [{ x: card.x - width / 2, y, h: card.top, pale: paleAt(card.x - 14, y) }];
    };
    // The site's menu is over the page and says nothing of what the page starts with.
    const menus = [...new Set([...this.held, ...realm.doc.querySelectorAll('nav,header,[role=navigation]')])].flatMap((one) => {
      if (!one.isConnected || one.ownerDocument !== realm.doc || !one.getClientRects().length || one.querySelector('h1')) return [];
      const box = boxOf(one);
      return box.y < 120 && box.h < 160 ? [box] : [];
    });
    const targets = (at: Element | undefined, top: number, end: number, opening: boolean, name: string): Target[] => {
      const shown = at && !opening && captions.get(at);
      if (shown) {
        const y = shown.y + Math.min(shown.h / 2, 150);
        return [{ x: Math.max(0, shown.x) - 4 - width / 2, y, h: 0, pale: paleAt(shown.x - 14, y) }];
      }
      const found = listed(at, top, end, opening, name);
      const head = opening ? null : at && (at.matches('h1,h2,h3,h4,h5,h6') ? at : at.querySelector('h1,h2,h3,h4,h5,h6'));
      const laid = head && overlaid(head, end);
      if (laid) return laid;
      const own = head && column(head, top, end);
      return own && (own.points || found.some((t) => t.x + width / 2 < own.x - 20)) ? own.to : found;
    };
    const listed = (at: Element | undefined, top: number, end: number, opening: boolean, name: string): Target[] => {
      const own = at && (at.matches('h1,h2,h3,h4,h5,h6') ? at : at.querySelector('h1,h2,h3,h4,h5,h6'));
      const inside = heads.filter((h) => topOf(h) > top - 30 && topOf(h) < end).sort((a, b) => topOf(a) - topOf(b));
      const tries = own ? [own] : at && !at.contains(scope) && bare(at) ? [] : [inside.find((h) => h.matches('h1')), ...inside].filter((h) => h !== undefined);
      let word: Op | null = null;
      let head: Element | null = null;
      for (const h of tries) {
        const box = boxOf(h);
        word = first(words.filter((op) => within(op, box)));
        if (word) {
          head = h;
          break;
        }
      }
      // A part with a name of its own starts with its first item, not under the title of that item.
      if (own && own !== at && head === own && word && !opening && !titled(own).toLowerCase().startsWith(name.toLowerCase().slice(0, 12))) {
        const under = word.y;
        if (this.raw.some((op) => op.kind === 'image' && op.h > 100 && op.y > top - 30 && op.y + op.h < under + 10)) word = null;
      }
      // The opening of a page is about the name it starts with. A page that is all one part has its items to tell.
      if (opening && word && head?.matches('h1') && (found.length > 1 || end - top < this.scroller.view * 2)) return [reach({ ...word, top: tops.get(word) ?? 0, solid: false })];
      const from = word ? word.y + word.h : top;
      const all = lists(scope, from - 2, end);
      const body = Math.max(1, Math.max(...marks.filter((m) => m.y >= from - 2 && m.y + m.h <= end).map((m) => m.y + m.h), from) - from);
      // Of two lists beside each other, such as names to choose from and what each says, the first is the section's.
      for (const rows of [...all]) {
        const [first, last] = [rows[0], rows[rows.length - 1]];
        if (all.some((one) => one !== rows && one.every((b) => b.w < width * 0.3 && b.h < 130) && first.w > one[0].w * 1.5 && one[0].x + Math.max(...one.map((b) => b.w)) <= first.x + 8 && one[0].y < last.y + last.h && one[one.length - 1].y + one[one.length - 1].h > first.y)) all.splice(all.indexOf(rows), 1);
      }
      // Columns of cards alike are one list: a line to each would end at whatever stands in the first of them.
      for (const rows of [...all]) {
        const [top, end] = [rows[0].y, rows[rows.length - 1].y + rows[rows.length - 1].h];
        if (all.some((one) => one !== rows && one[0].x + one[0].w <= rows[0].x + 8 && Math.abs(one[0].w - rows[0].w) < rows[0].w * 0.15 && Math.min(end, one[one.length - 1].y + one[one.length - 1].h) - Math.max(top, one[0].y) > (end - top) * 0.5)) all.splice(all.indexOf(rows), 1);
      }
      const span = (rows: Box[]) => rows[rows.length - 1].y + rows[rows.length - 1].h - rows[0].y;
      // Something further in than the rest, such as the labels on a chart, isn't what the section lists.
      const here = marks.filter((m) => m.y >= from - 2 && m.y + m.h <= end);
      let left = Math.min(...here.map((m) => m.x));
      const near = (t: Target) => t.x + width / 2 < left + width * 0.2;
      // One item of a list may start further in than the next, as where only some have a year in front.
      const mainly = (but: Box[] = []) => all.filter((rows) => span(rows) > body * 0.2).flatMap((rows) => {
        const to = rows.flatMap((box) => item(box, but) ?? []);
        return to.filter(near).length > 1 ? to.filter((t) => near(t) || t.x + width / 2 < left + width * 0.35) : to.filter(near);
      });
      let main = mainly();
      if (main.length < 3) {
        // A small index that goes along at the side only names what the section lists.
        const rails = [...scope.querySelectorAll('nav,aside,[role=navigation]')].filter((one) => one.getClientRects().length && /sticky|fixed|absolute/.test(look(one).position)).map(boxOf);
        const rest = here.filter((m) => !rails.some((box) => inBox(m, box)));
        if (rest.length && rest.length < here.length) {
          const had = { left, main };
          left = Math.min(...rest.map((m) => m.x));
          main = mainly(rails);
          if (main.length < 3) ({ left, main } = had);
        }
      }
      // Pieces beside a column that stays put, such as a grid of work next to the introduction, are the list even though they start further in.
      const beyond = own || !at || !bare(at) ? null : all
        .filter((rows) => span(rows) > body * 0.2)
        .map((rows) => rows.flatMap((box) => {
          const to = marks.some((m) => m.solid && m.h > 120 && inBox(m, box)) ? item(box) : null;
          return to && to.x + width / 2 > box.x - 20 ? [to] : [];
        }))
        .find((list) => list.length > 2 && list.length > main.length);
      if (beyond) return spread(beyond);
      if (!main.length) {
        // Beside a column that says something else, a list starts where its title does.
        const under = all.filter((rows) => rows.length > 2 && span(rows) > body * 0.3 && (!word || Math.abs(rows[0].x - word.x) < width * 0.06)).flat().flatMap((box) => {
          const to = item(box);
          return to && to.x + width / 2 > box.x - 20 ? [to] : [];
        });
        if (under.length > 2) return spread(under);
      }
      if (!main.length) {
        // A section that is one picture or chart.
        const picture = this.raw.find((op) => op.kind === 'image' && op.w > width * 0.4 && op.h > 120 && op.x < width * 0.2 && !(op.live && op.w > width * 1.1) && op.y >= from - 2 && op.y + op.h <= end + 30);
        if (picture) return [{ x: Math.max(0, picture.x) - 4 - width / 2, y: picture.y + picture.h / 2, h: 0, pale: paleAt(picture.x - 14, picture.y + picture.h / 2) }];
      }
      // A wide picture in a row of its own is an item too; one from edge to edge is scenery.
      if (main.length) {
        const listed = all.filter((rows) => span(rows) > body * 0.2).flat();
        for (const op of this.raw) {
          if (op.kind !== 'image' || op.w < width * 0.35 || op.w > width * 0.9 || op.x < 2 || op.h < 200 || op.alpha < 0.5 || op.x > left + width * 0.2 || op.y < from - 2 || op.y + op.h > end + 30) continue;
          const taken = marks.some((m) => m.x < op.x - 2 && m.y < op.y + op.h && m.y + m.h > op.y) || main.some((t) => t.y > op.y - 12 && t.y < op.y + op.h + 12);
          const y = op.y + Math.min(op.h / 2, 150);
          if (!taken && !listed.some((box) => inBox(op, box))) main.push({ x: op.x - 4 - width / 2, y, h: 0, pale: paleAt(op.x - 14, y) });
        }
      }
      // A single row of cards, or a card alone, is what the words above it lead to.
      const card = main.length ? null : marks.filter((m) => m.solid && m.w > width * 0.15 && m.h > 90 && m.y >= from - 2 && m.y + m.h <= end + 30).sort((a, b) => a.y - b.y || a.x - b.x)[0];
      const items = main.length ? main : [card ? reach(card) : (item({ x: 0, y: from - 2, w: width, h: end - from }, menus.filter((menu) => menu.y + menu.h > from)) ?? item({ x: 0, y: from - 2, w: width, h: end - from }))].filter((t) => t !== null);
      // A directory of hundreds would be nothing but lines.
      if (opening && word && head?.matches('h1') && items.length > 40) return [reach({ ...word, top: tops.get(word) ?? 0, solid: false })];
      if (!items.length) {
        // One that is all pictures, films or things that slide by. Failing even those, its own title.
        const much = this.raw.filter((op) => (op.kind === 'image' || op.mover) && op.alpha > 0.2 && op.y >= from - 30 && op.y + op.h <= end + 60 && op.x < width * 0.6 && op.w * op.h > 6000).sort((a, b) => b.w * b.h - a.w * a.h)[0];
        if (much) {
          const [x, y] = [Math.max(0, much.x, ...much.clips.filter((c) => !c.turn).map((c) => c.x)), much.y + Math.min(much.h / 2, 150)];
          return [{ x: x - 4 - width / 2, y, h: 0, pale: paleAt(x - 14, y) }];
        }
        if (word) return [reach({ ...word, top: tops.get(word) ?? 0, solid: false })];
      }
      return spread(items);
    };
    // The foot of the page belongs to none of its parts, unless it is one.
    const foot = [...scope.querySelectorAll('footer')].filter((one) => one.getClientRects().length && !one.closest('article,li,blockquote') && topOf(one) + one.getBoundingClientRect().height > height - 300).map(topOf).sort((a, b) => b - a)[0] ?? height;
    return found.map(({ name, y, at }, i) => {
      const top = i === 0 ? from : Math.max(from, y);
      const end = found[i + 1]?.y ?? height;
      const last = i === found.length - 1 && foot > top + 120 && foot < end && !(at && at.closest('footer')) ? foot - 4 : end;
      return { name, x: 0, y: top, w: width, h: end - top, targets: targets(at, top, last, this.source.first && i === 0, name) };
    });
  }

  /** The names that float beside the sheet, each tied to the piece it names. */
  private notes(scope: Element, width: number): Note[] {
    const { names } = this.settings;
    const notes: Note[] = [];
    const add = (solid: Solid | Box, text: string | null | undefined, link: number, top: number) => {
      const name = (text ?? '').replace(/\s+/g, ' ').trim();
      if (!name || name.length > 28 || notes.length >= 40) return;
      const side = solid.x + solid.w / 2 < width / 2 - 20 ? -1 : 1;
      const edge = side < 0 ? solid.x : solid.x + solid.w;
      // Only a piece by the edge: the line to one in the middle would run over its neighbours.
      if (side < 0 ? edge > width * 0.2 : edge < width * 0.8) return;
      if (notes.some((n) => n.side === side && Math.abs(n.y - solid.y) < 40)) return;
      notes.push({ text: name, x: edge - width / 2, y: solid.y, h: top, side, link });
    };
    if (names) {
      for (const element of scope.querySelectorAll(names.at)) {
        const solid = this.solidOf.get(element);
        const standing = solid && this.solids.includes(solid) ? solid : null;
        const link = this.links.findIndex((l) => element.contains(l.element) || l.element.contains(element));
        add(standing ?? this.boxOf(element.getBoundingClientRect()), (element.querySelector(names.name) ?? element).textContent, link, standing?.top ?? 0);
      }
      return notes;
    }
    let cards = 0;
    for (const solid of this.solids) {
      if (solid.kind !== 'image' || solid.w < 140 || solid.w > width * 0.62) continue;
      // The nearest thing round the picture that has one heading is its card.
      let card: Element | null = solid.element.parentElement;
      for (let i = 0; i < 5 && card && !card.querySelector('h1,h2,h3,h4,h5,h6'); i++) card = card.parentElement;
      const heads = card?.querySelectorAll('h2,h3,h4,h5,h6');
      if (!card || heads?.length !== 1) continue;
      const name = heads[0].textContent!;
      // One title over several pictures is the section's, not the name of any of them.
      const others = this.solids.filter((other) => other !== solid && other.kind === 'image' && !other.on && card.contains(other.element) && other.w > solid.w * 0.6);
      if (others.length > 1) continue;
      cards++;
      add(solid, name, solid.link >= 0 ? solid.link : this.links.findIndex((l) => card.contains(l.element)), solid.top);
    }
    // One title over many cards is theirs together, however each of them is built.
    const own = notes.filter((note) => notes.every((other) => other === note || other.text !== note.text));
    // One of many that alone gets its name looks like a word gone astray.
    return own.length < cards * 0.4 ? [] : own;
  }
}

/** How far apart two colours look, 0 to 1. */
/** Nothing under a colour shows through it. */
/** Whether a line is drawn round a picture by what lies over it or holds it, in the very place it has. */
function outlined(image: HTMLElement) {
  const own = image.getBoundingClientRect();
  return [image.parentElement!, ...image.parentElement!.children].some((one) => {
    if (one === image) return false;
    const box = one.getBoundingClientRect();
    if (Math.abs(box.left - own.left) + Math.abs(box.top - own.top) + Math.abs(box.width - own.width) + Math.abs(box.height - own.height) > 14) return false;
    const { boxShadow, borderTopWidth, borderBottomWidth, borderTopColor } = look(one);
    return boxShadow !== 'none' || (parseFloat(borderTopWidth) > 0 && parseFloat(borderBottomWidth) > 0 && !isClear(borderTopColor));
  });
}

/** Whether something is moved, turned or scaled just now. */
const shifted = ({ transform, scale, translate }: CSSStyleDeclaration) => [transform, scale, translate].some((one) => one && one !== 'none');
const opaque = (paint: Paint) => !/gradient\(|url\(/.test(paint) && !isClear(paint) && toRgb(paint, '#000').every((v, i) => Math.abs(v - toRgb(paint, '#fff')[i]) < 0.06);
const over = (color: string, under: string) => `rgb(${toRgb(color, under).map((v) => Math.round(v * 255)).join(', ')})`;

/** What an element says, with a space wherever there is a gap between two parts of it. */
function roman(n: number, large: boolean) {
  let said = '';
  for (const [by, sign] of [[100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']] as const) for (; n >= by; n -= by) said += sign;
  return large ? said.toUpperCase() : said;
}

function wordsOf(element: Element) {
  const walker = realm.doc.createTreeWalker(element, 4);
  const range = realm.doc.createRange();
  let said = '';
  let end: DOMRect | null = null;
  // Letters that come in one by one, for the eye only, beside the same words whole for a screen reader: said once.
  const bare = (text: string | null) => (text ?? '').replace(/\s+/g, '');
  const eye = [...element.querySelectorAll('[aria-hidden=true]')].filter((one) => !one.parentElement!.closest('[aria-hidden=true]'));
  const shown = eye.map((one) => bare(one.textContent)).join('');
  const twice = !!shown && shown + shown === bare(element.textContent);
  while (walker.nextNode()) {
    const text = walker.currentNode as Text;
    if (twice && text.parentElement!.closest('[aria-hidden=true]')) continue;
    if (!text.data.trim()) {
      said += ' ';
      continue;
    }
    // A note that shows when pointed at is no part of the name.
    let aside = false;
    for (let at = text.parentElement; at && at !== element && !aside; at = at.parentElement) {
      const style = look(at);
      aside = at.matches('[role=tooltip]') || (style.position === 'absolute' && (style.visibility === 'hidden' || parseFloat(style.opacity) < 0.02));
    }
    if (aside) continue;
    range.selectNodeContents(text);
    const box = range.getBoundingClientRect();
    // Nor is what a sign beside it says to a screen reader only.
    const sign = said.trim() && text.parentElement!.closest('a,button');
    if (sign && sign !== element && element.contains(sign) && text.parentElement!.getBoundingClientRect().width <= 1.5) continue;
    if (end && (box.left - end.right > 2 || box.top >= end.bottom - 2 || (box.left < end.right - 4 && box.top > end.top + end.height * 0.4))) said += ' ';
    said += text.data;
    end = box;
  }
  return said;
}

/** What moves is cut off by a straight box. Where the round corners of what holds it cut into that, they do so as a mask. */
/** What is left of something once it is cut to size. */
export function cutTo(op: Op): Box {
  return op.clips.filter((c) => !c.turn).reduce<Box>((box, c) => {
    const [x, y] = [Math.max(box.x, c.x), Math.max(box.y, c.y)];
    return { x, y, w: Math.min(box.x + box.w, c.x + c.w) - x, h: Math.min(box.y + box.h, c.y + c.h) - y };
  }, op);
}

function cornered(masks: State['masks'], clips: readonly Clip[], box: Box): State['masks'] {
  const round = clips.filter((c) => {
    if (c.path) return false;
    const [left, top, right, bottom] = [box.x - c.x, box.y - c.y, c.x + c.w - box.x - box.w, c.y + c.h - box.y - box.h];
    return [[left, top], [right, top], [right, bottom], [left, bottom]].some(([x, y], i) => c.r[i] > 4 && x < c.r[i] * 0.29 && y < c.r[i] * 0.29);
  });
  if (!round.length) return masks;
  const cut = round.map(({ x, y, w, h, r }) => ({ x, y, w, h, r, turn: null, paint: '#fff', fit: { size: 'auto', position: '0% 0%', repeat: 'repeat' } }));
  return [...(masks ?? []), ...cut];
}

/** What a title is called where its letters are for the eye only. */
function named(element: Element) {
  const label = element.matches('h1,h2,h3') && element.getAttribute('aria-label')?.trim();
  if (!label || !element.textContent!.trim()) return '';
  const walker = realm.doc.createTreeWalker(element, 4);
  while (walker.nextNode()) if ((walker.currentNode as Text).data.trim() && !walker.currentNode.parentElement!.closest('[aria-hidden=true]')) return '';
  return label;
}

/** The same, in the letters it is shown in. */
/** A name drawn letter by letter, each letter more than once, that is written out whole for those who listen. */
const speltOut = (element: Element) => {
  const whole = element.querySelector('[aria-label]')?.getAttribute('aria-label')?.trim() ?? '';
  const [drawn, said] = [element.textContent!, whole].map((text) => text.replace(/\s+/g, ''));
  return said.length > 2 && drawn.length >= said.length * 2 && drawn.length % said.length === 0 && [...said].every((letter) => drawn.includes(letter)) ? whole : '';
};
const titled = (element: Element) => named(element) || speltOut(element) || cased(wordsOf(element), look(element).textTransform === 'capitalize' ? 'capitalize' : 'none');

/** A shadow with no blur and no spread is a line along one side: a divider, not an edge. */
function goesRound(shadow: string) {
  const [, , blur = 0, spread = 0] = shadow.replace(COLOR, '').match(/-?[\d.]+px/g)?.map(parseFloat) ?? [];
  return blur > 0 || spread > 0;
}

function contrast(a: string, b: string) {
  const [x, y] = [toRgb(a, b), toRgb(b)];
  return Math.abs(x[0] - y[0]) * 0.35 + Math.abs(x[1] - y[1]) * 0.45 + Math.abs(x[2] - y[2]) * 0.2;
}

const position = (style: CSSStyleDeclaration) => style.position === 'fixed' || style.position === 'sticky' || /transform|opacity/.test(style.willChange) || style.perspective !== 'none';

const grown = (box: Box, by: number): Box => ({ x: box.x - by, y: box.y - by, w: box.w + by * 2, h: box.h + by * 2 });

const times = (a: Turn, b: Turn): Turn => [a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1], a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3]];

/** The part of an element's transform that turns, scales or slants it; a plain move needs nothing. */
/** What a turned or scaled box takes up on the page, about its middle. */
function covered({ x, y, w, h }: Box, [a, b, c, d]: Turn): Box {
  const [wide, tall] = [Math.abs(a) * w + Math.abs(c) * h, Math.abs(b) * w + Math.abs(d) * h];
  return { x: x + (w - wide) / 2, y: y + (h - tall) / 2, w: wide, h: tall };
}

/** How an element stands in space, together with what holds it there. Undefined where nothing turns it out of the page. */
function spaceOf(style: CSSStyleDeclaration, from: DOMMatrix | undefined): DOMMatrix | undefined {
  const about = /^(x|y|[-\d.]+ [-\d.]+ [-\d.]+) (-?[\d.]+)deg$/.exec(style.rotate);
  const deep = style.transform.startsWith('matrix3d');
  if (!from && !deep && !about) return undefined;
  let space = from ?? new DOMMatrix();
  if (about) {
    const [x, y, z] = about[1] === 'x' ? [1, 0, 0] : about[1] === 'y' ? [0, 1, 0] : about[1].split(' ').map(Number);
    space = space.rotateAxisAngle(x, y, z, Number(about[2]));
  }
  return style.transform === 'none' ? space : space.multiply(new DOMMatrix(style.transform));
}

/** Whether it shows its back: turned over, which a plain mirror image isn't. */
const turnedOver = (m: DOMMatrix) => (m.m11 * m.m22 - m.m12 * m.m21) * (m.m11 * (m.m22 * m.m33 - m.m23 * m.m32) - m.m12 * (m.m21 * m.m33 - m.m23 * m.m31) + m.m13 * (m.m21 * m.m32 - m.m22 * m.m31)) < 0;

function turnOf(style: CSSStyleDeclaration): Turn | null {
  let turn: Turn = [1, 0, 0, 1];
  const about = /^(x|y) /.exec(style.rotate)?.[1];
  if (about) turn = Math.cos((parseFloat(style.rotate.slice(2)) * Math.PI) / 180) < 0 ? (about === 'x' ? [1, 0, 0, -1] : [-1, 0, 0, 1]) : turn;
  else if (style.rotate && style.rotate !== 'none') {
    const a = (parseFloat(style.rotate.split(' ').at(-1)!) * Math.PI) / 180;
    turn = [Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a)];
  }
  if (style.scale && style.scale !== 'none') {
    const [sx, sy = sx] = style.scale.split(' ').map(Number);
    turn = times(turn, [sx, 0, 0, sy]);
  }
  const own = /matrix(3d)?\(([^)]+)\)/.exec(style.transform);
  if (own) {
    const n = own[2].split(',').map(Number);
    turn = times(turn, own[1] ? [n[0], n[1], n[4], n[5]] : [n[0], n[1], n[2], n[3]]);
  }
  const plain = Math.abs(turn[0] - 1) + Math.abs(turn[1]) + Math.abs(turn[2]) + Math.abs(turn[3] - 1) < 0.002;
  return plain ? null : turn;
}

/** A box without the borders that its ground stops at and nobody sees. */
function within(box: Box, style: CSSStyleDeclaration): Box {
  const edge = isClear(style.borderTopColor) && /^(padding|content)-box$/.test(style.backgroundClip) ? parseFloat(style.borderTopWidth) || 0 : 0;
  return edge ? { x: box.x + edge, y: box.y + edge, w: box.w - edge * 2, h: box.h - edge * 2 } : box;
}

/** Whether one element lies under another, by the order the page piles them up in. */
function behind(one: Element, other: Element) {
  const [a, b] = [one, other].map((at) => {
    const line: Element[] = [];
    for (let up: Element | null = at; up; up = up.parentElement) line.unshift(up);
    return line;
  });
  let i = 0;
  while (a[i] && a[i] === b[i]) i++;
  // How high its branch lies from there: by the first of it that has a height of its own.
  const height = (line: Element[]) => {
    let placed = -0.5;
    for (const at of line.slice(i)) {
      const { position, zIndex } = look(at);
      if (position === 'static') continue;
      if (zIndex !== 'auto') return parseInt(zIndex, 10);
      placed = 0;
    }
    return placed;
  };
  const [low, high] = [height(a), height(b)];
  return low !== high ? low < high : !!(one.compareDocumentPosition(other) & 4);
}

/** The tallest piece that something laid down after it reaches over the edge of. */
export function ledge(box: Box, solids: Solid[], before: (solid: Solid) => boolean, by = 4): Solid | null {
  let best: Solid | null = null;
  for (const s of solids) {
    if (s.kind === 'cell' || s.top <= (best?.top ?? 0)) continue;
    if (Math.min(s.x + s.w, box.x + box.w) - Math.max(s.x, box.x) < by || Math.min(s.y + s.h, box.y + box.h) - Math.max(s.y, box.y) < by) continue;
    if (box.x > s.x - by && box.y > s.y - by && box.x + box.w < s.x + s.w + by && box.y + box.h < s.y + s.h + by) continue;
    if (before(s)) best = s;
  }
  return best;
}

/** What `clip-path: inset()` leaves of a box, with its round corners. Null for any other shape. */
function insetOf(path: string, box: Box): (Box & { r: Radii }) | null {
  const found = /^inset\(([^)]*)\)(?:\s+(?:border|padding|content|margin)-box)?$/.exec(path.trim());
  if (!found || found[1].includes('(')) return null;
  const [sides, round] = found[1].split(/\s*\bround\b\s*/);
  const far = (value: string, size: number) => (parseFloat(value) || 0) * (value.endsWith('%') ? size / 100 : 1);
  const four = (all: string[]) => [all[0], all[1] ?? all[0], all[2] ?? all[0], all[3] ?? all[1] ?? all[0]];
  const [t, right, b, l] = four(sides.trim().split(/\s+/));
  const [top, end, foot, start] = [far(t, box.h), far(right, box.w), far(b, box.h), far(l, box.w)];
  const [w, h] = [Math.max(0, box.w - start - end), Math.max(0, box.h - top - foot)];
  const r = round ? four(round.split('/')[0].trim().split(/\s+/)).map((v) => Math.min(far(v, box.w), w / 2, h / 2)) : FLAT;
  return { x: box.x + start, y: box.y + top, w, h, r: r as unknown as Radii };
}

function radiiOf(style: CSSStyleDeclaration, box: Box): Radii {
  const names = ['borderTopLeftRadius', 'borderTopRightRadius', 'borderBottomRightRadius', 'borderBottomLeftRadius'] as const;
  const radii = names.map((name) => {
    const value = style[name];
    const n = parseFloat(value) || 0;
    return value.includes('%') ? (n / 100) * Math.min(box.w, box.h) : n;
  });
  // Corners that don't fit shrink together, as they do on the page.
  const [a, b, c, d] = radii;
  const k = Math.min(1, box.w / (a + b || 1), box.w / (c + d || 1), box.h / (a + d || 1), box.h / (b + c || 1));
  return radii.map((r) => r * k) as unknown as Radii;
}

/** The element a positioned child is placed in. */
function blockOf(element: Element): Element | null {
  for (let at: Element | null = element; at; at = at.parentElement) {
    const style = look(at);
    if (style.position !== 'static' || style.transform !== 'none' || style.filter !== 'none' || style.contain.includes('paint') || style.contain.includes('layout')) return at;
  }
  return null;
}

const fontOf = (style: CSSStyleDeclaration) => {
  const stretch = { '75%': 'condensed', '87.5%': 'semi-condensed', '112.5%': 'semi-expanded', '125%': 'expanded' }[style.fontStretch] ?? '';
  const caps = style.fontVariantCaps === 'small-caps' ? 'small-caps ' : '';
  // A variable font may be given its strength by hand.
  const weight = /["']wght["']\s+([\d.]+)/.exec(style.fontVariationSettings)?.[1];
  return `${style.fontStyle} ${caps}${weight ? Math.round(Math.min(1000, Math.max(1, +weight))) : style.fontWeight} ${stretch} ${style.fontSize} ${style.fontFamily}`;
};

const inkOf = (style: CSSStyleDeclaration) => (style as { webkitTextFillColor?: string }).webkitTextFillColor || style.color;

const cased = (text: string, how: string) =>
  how === 'uppercase' ? text.toUpperCase() : how === 'lowercase' ? text.toLowerCase() : how === 'capitalize' ? text.replace(/(^|[\s\-–—(["'])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()) : text;

function linesOf(style: CSSStyleDeclaration, baseline: number, size: number) {
  const kind = style.textDecorationLine;
  if (kind === 'none' || !kind) return [];
  const h = parseFloat(style.textDecorationThickness) || Math.max(1, size / 16);
  const drop = parseFloat(style.textUnderlineOffset) || size * 0.12;
  const lines = [];
  const color = style.textDecorationColor || style.color;
  if (isClear(color)) return [];
  if (kind.includes('underline')) lines.push({ y: baseline + drop, h, color });
  if (kind.includes('line-through')) lines.push({ y: baseline - size * 0.28, h, color });
  return lines;
}

/** The document being read, with a canvas of its own to measure with: fonts belong to a document. */
type Realm = { doc: Document; win: Window & typeof globalThis; g: CanvasRenderingContext2D; metrics: Map<string, { ascent: number; descent: number }> };
const realms = new WeakMap<Document, Realm>();
let realm: Realm;
function enter(doc: Document) {
  let found = realms.get(doc);
  if (!found) {
    const canvas = doc.createElement('canvas');
    canvas.width = canvas.height = 1;
    found = { doc, win: doc.defaultView as Realm['win'], g: canvas.getContext('2d', { willReadFrequently: true })!, metrics: new Map() };
    realms.set(doc, found);
  }
  realm = found;
}
/** Fonts that arrive late measure differently. */
export const forgetFonts = (doc: Document) => realms.get(doc)?.metrics.clear();

type Tags = { IMG: HTMLImageElement; PICTURE: HTMLPictureElement; CANVAS: HTMLCanvasElement; VIDEO: HTMLVideoElement; IFRAME: HTMLIFrameElement; INPUT: HTMLInputElement; TEXTAREA: HTMLTextAreaElement; SELECT: HTMLSelectElement; SLOT: HTMLSlotElement };
// By name, since an element of another document is no instance of this one's classes.
/** What hangs from a button once it is pressed. */
const DROPS = '[role=menu],[role=listbox],[data-radix-popper-content-wrapper]';

const is = <T extends keyof Tags>(element: Element, tag: T): element is Tags[T] => element.tagName === tag;
const isSvg = (element: Element): element is SVGSVGElement => element.tagName === 'svg';

function fontMetrics(font: string) {
  let found = realm.metrics.get(font);
  if (!found) {
    realm.g.font = font;
    const measured = realm.g.measureText('Hg');
    found = { ascent: measured.fontBoundingBoxAscent, descent: measured.fontBoundingBoxDescent };
    realm.metrics.set(font, found);
  }
  return found;
}

function widthOf(text: string, font: string, spacing = '0px') {
  const { g } = realm;
  g.font = font;
  if ('letterSpacing' in g) g.letterSpacing = spacing === 'normal' ? '0px' : spacing;
  const { width } = g.measureText(text);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  return width;
}

/** Any CSS colour as numbers, by painting one pixel of it. */
const colors = new Map<string, Rgb>();
/** A colour as it is seen on another: page colours are often half see-through. */
export function toRgb(color: string, under = '#fff'): Rgb {
  const key = `${color} ${under}`;
  const known = colors.get(key);
  if (known) return known;
  const { g } = realm;
  g.fillStyle = under;
  g.fillRect(0, 0, 1, 1);
  g.fillStyle = color;
  g.fillRect(0, 0, 1, 1);
  const { data } = g.getImageData(0, 0, 1, 1);
  const rgb: Rgb = [data[0] / 255, data[1] / 255, data[2] / 255];
  colors.set(key, rgb);
  return rgb;
}

const SVG_PAINT = [
  'fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset',
  'opacity', 'visibility', 'display', 'stop-color', 'stop-opacity', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor', 'dominant-baseline', 'letter-spacing',
  'transform', 'transform-origin', 'transform-box', 'mix-blend-mode', 'clip-path', 'filter'
];
/** What each is when nothing sets it, so it can be left out. */
const SVG_PLAIN: Record<string, string> = {
  'fill-opacity': '1', 'fill-rule': 'nonzero', 'stroke-width': '1px', 'stroke-opacity': '1', 'stroke-linecap': 'butt', 'stroke-linejoin': 'miter', 'stroke-dasharray': 'none',
  'stroke-dashoffset': '0px', opacity: '1', visibility: 'visible', transform: 'none', 'mix-blend-mode': 'normal', stroke: 'none', 'clip-path': 'none', filter: 'none', 'dominant-baseline': 'auto', 'text-anchor': 'start', 'letter-spacing': 'normal', 'font-style': 'normal'
};

/** A picture has none of the page's fonts, so the ones its words are set in are written into it. */
function facesOf(words: Element) {
  const style = look(words);
  const bare = (family: string) => family.trim().replace(/^["']|["']$/g, '').toLowerCase();
  const wanted = splitList(style.fontFamily).map(bare);
  const said = [...(words.textContent ?? '')].map((c) => c.codePointAt(0)!);
  if (!said.length) return [];
  const found: string[] = [];
  const search = (rules: CSSRuleList, base: string) => {
    for (const rule of rules) {
      if ('cssRules' in rule) search(rule.cssRules as CSSRuleList, base);
      if (rule.constructor.name !== 'CSSFontFaceRule' || found.length > 3) continue;
      const face = (rule as CSSFontFaceRule).style;
      const of = (name: string) => face.getPropertyValue(name);
      if (!wanted.includes(bare(of('font-family'))) || /italic|oblique/.test(of('font-style')) !== /italic|oblique/.test(style.fontStyle)) continue;
      const weights = (of('font-weight') || '400').replace('normal', '400').replace('bold', '700').split(' ').map(Number);
      const weight = Number(style.fontWeight);
      if (weights.length > 1 ? weight < weights[0] || weight > weights[1] : weight !== weights[0]) continue;
      const ranges = of('unicode-range').split(',').flatMap((r) => /U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(r)?.slice(1).map((v) => v && parseInt(v, 16)) ?? []) as (number | undefined)[];
      if (ranges.length && !said.some((c) => ranges.some((from, i) => i % 2 === 0 && c >= from! && c <= (ranges[i + 1] ?? from!)))) continue;
      const src = /url\((["']?)(.*?)\1\)/.exec(of('src'))?.[2];
      const own = src && (src.startsWith('data:') ? src : written(new URL(src, base).href));
      if (own) found.push(`@font-face{font-family:${of('font-family')};font-style:${of('font-style') || 'normal'};font-weight:${of('font-weight') || '400'};src:url(${own})}`);
    }
  };
  for (const sheet of realm.doc.styleSheets) {
    try {
      search(sheet.cssRules, sheet.href ?? realm.doc.baseURI);
    } catch {
      // From elsewhere and not to be read.
    }
  }
  return found;
}

/** The shapes in a file of icons, once it is there. */
function sprite(address: string) {
  if (!sprites.has(address)) {
    const own = written(address);
    if (!own) return null;
    const text = new TextDecoder().decode(Uint8Array.from(atob(own.split(',')[1]), (c) => c.charCodeAt(0)));
    sprites.set(address, new DOMParser().parseFromString(text, 'image/svg+xml'));
  }
  return sprites.get(address)!;
}
const sprites = new Map<string, Document>();

/** An inline drawing as a picture of its own, with its colours written in. */
function serialize(svg: SVGSVGElement, box: Box) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  const from = [svg, ...svg.querySelectorAll('*')];
  const to = [copy, ...copy.querySelectorAll('*')];
  from.forEach((element, i) => {
    const computed = realm.win.getComputedStyle(element);
    // A shape kept to be used elsewhere takes the colours of where it is used, unless it has its own.
    const kept = element.closest('defs,symbol') && element.parentElement ? realm.win.getComputedStyle(element.parentElement) : null;
    // What is plain is left unsaid, unless what it is in says otherwise.
    const above = element.parentElement && realm.win.getComputedStyle(element.parentElement);
    const off = i > 0 && computed.display === 'none';
    const inDefs = off ? [] : SVG_PAINT;
    to[i].removeAttribute('class');
    to[i].setAttribute(
      'style',
      inDefs
        .map((name) => [name, computed.getPropertyValue(name)])
        .filter(([name, value]) => value && !(kept && /^(fill|stroke)/.test(name) && kept.getPropertyValue(name) === value && !element.hasAttribute(name)) && (SVG_PLAIN[name] !== value || (i > 0 && /^(fill|stroke)/.test(name) && above?.getPropertyValue(name) !== value)) && !(i === 0 && /^(transform|opacity|display|visibility|mix|clip|filter)/.test(name)) && !(name.startsWith('transform-') && computed.transform === 'none') && !(/^(font|text|letter|dominant)/.test(name) && !/^t(ext|span)$/i.test(element.tagName)) && !(name.startsWith('stop') && element.tagName !== 'stop'))
        .map(([name, value]) => `${name}:${value.replace(/url\("[^"#]*#/g, 'url("#')}`)
        .join(';')
    );
    // Hidden by the page, not one of the parts that are never drawn by themselves.
    if (off && /^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(element.tagName)) to[i].setAttribute('style', 'display:none');
  });
  // A drawing that moves by itself would start over: it is kept as it stands now.
  from.forEach((element, i) => {
    if (!/^(animate|animateTransform|animateMotion|set)$/.test(element.tagName)) return;
    const moved = element.parentElement as (Element & Record<string, unknown>) | null;
    const name = element.getAttribute('attributeName') ?? '';
    const now = (moved?.[name] as SVGAnimatedLength | undefined)?.animVal;
    const twin = to[from.indexOf(moved!)];
    if (now && typeof (now as SVGLength).value === 'number') twin?.setAttribute(name, String((now as SVGLength).value));
    to[i].remove();
  });
  // Shapes kept in a sprite elsewhere on the page come along.
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  const taken = new Set<string>();
  const bring = (root: Element) => {
    for (const use of root.querySelectorAll('use')) {
      const [file, id] = (use.getAttribute('href') ?? use.getAttribute('xlink:href') ?? '').split('#');
      if (!id) continue;
      // Or they are in a file of their own, shared by all of a site's icons.
      const away = file ? sprite(new URL(file, realm.doc.baseURI).href) : null;
      if (file) use.setAttribute('href', `#${id}`);
      if (taken.has(id) || copy.querySelector(`[id="${CSS.escape(id)}"]`)) continue;
      const target = (file && new URL(file, realm.doc.baseURI).pathname !== realm.doc.location.pathname ? away : realm.doc)?.getElementById(id);
      if (!target) continue;
      taken.add(id);
      const brought = target.cloneNode(true) as Element;
      defs.append(brought);
      bring(brought);
    }
  };
  bring(copy);
  // A drawing used as a picture may not fetch anything, so the pictures in it are written into it.
  for (const image of copy.querySelectorAll('image')) {
    const src = image.getAttribute('href') ?? image.getAttribute('xlink:href') ?? '';
    if (!src || src.startsWith('data:')) continue;
    const own = written(new URL(src, realm.doc.baseURI).href);
    if (own) image.setAttribute('href', own);
  }
  if (defs.childNodes.length) copy.prepend(defs);
  const faces = [...svg.querySelectorAll('text,tspan')].flatMap((words) => facesOf(words));
  if (faces.length) copy.prepend(Object.assign(document.createElementNS('http://www.w3.org/2000/svg', 'style'), { textContent: [...new Set(faces)].join('') }));
  if (!copy.hasAttribute('viewBox')) copy.setAttribute('viewBox', `0 0 ${box.w / zoomOf(svg)} ${box.h / zoomOf(svg)}`);
  // Large enough to stay sharp near the bottom of the screen in browsers that rasterize it once.
  const k = Math.max(1, Math.min(4, 1600 / Math.max(box.w, box.h)));
  copy.setAttribute('width', String(box.w * k));
  copy.setAttribute('height', String(box.h * k));
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.style.color = look(svg).color;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
}

/** Lines of a close list lie evenly; two nearly at one height among others far apart are one item twice. */
function spread(items: Target[]) {
  const apart = (all: Target[], least: number) => all.filter((t, i) => i === 0 || t.y - all[i - 1].y > least);
  const rows = apart(items.sort((a, b) => a.y - b.y), 8);
  const gaps = rows.slice(1).map((t, i) => t.y - rows[i].y).sort((a, b) => a - b);
  return apart(rows, Math.min(34, (gaps[gaps.length >> 1] ?? 0) * 0.4));
}
