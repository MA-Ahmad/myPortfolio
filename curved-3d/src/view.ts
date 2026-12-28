import { holding, onPage, onSheet } from './holds';
import { giveBack, lentBy, onBorrowed } from './borrow';
import { canLive, refusedFor } from './alive';
import { Acts, acting } from './acts';
import { zoomOf } from './look';
import { Overlay } from './overlay';
import { everyOp, linkBox, noteSlide, runs, settleSlides, slides, turning } from './movers';
import { inCarousel, noteFade, noteScroll, riding } from './carousels';
import { nudged } from './live';
import { Pages } from './pages';
import { Fronts } from './fronts';
import { Hovers, touched, type Under } from './hovers';
import { Panes } from './panes';
import { Twins } from './twins';
import { answer, hush, patchOf, scrub, stir } from './patches';
import { Pictures } from './paint';
import { Scroller } from './scroller';
import { type Op, held, steady, sight } from './read';
import type { Settings } from './settings';
import { Stage } from './stage';
import { CSS_TEXT } from './style';

/** What tells a thing on the page from another, wherever it lies. */
const wordOf = (op: Op) => (op.kind === 'text' ? op.text : op.kind === 'image' ? op.src : op.kind);

/** How a script changes a drawing. */
const DRAWN = ['d', 'points', 'transform', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'x1', 'x2', 'y1', 'y2', 'offset', 'fill', 'stroke-dashoffset', 'stroke-dasharray', 'values', 'baseFrequency'];
/** How long the sheet lies still before the page is read again. */
const REST_MS = 420;

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const middleOf = (element: Element) => {
  const { x, y, width, height } = element.getBoundingClientRect();
  return { x: x + width / 2, y: y + height / 2 };
};

/** Whether an element whose style or class was written has indeed another shape or place than when this was last asked. */
const shapes = new WeakMap<Element, string>();
const noteAnswer = (element: Element) => {
  const { transform, translate, scale, rotate, opacity, filter, clipPath, width, height } = getComputedStyle(element);
  const now = [transform, translate, scale, rotate, opacity, filter, clipPath, width, height].join();
  const was = shapes.get(element);
  shapes.set(element, now);
  return was !== undefined ? was !== now : !!(element as HTMLElement).style?.cssText;
};

/** Kept between visits, so a second look opens at once. */
const pictures = new Pictures();
let pages: { of: Settings; is: Pages } | null = null;

/** Takes away the room the page keeps for its scrollbar, which would show beside the sheet. Gives back what puts it there again. */
const barless = () => {
  const { style } = document.documentElement;
  const names = ['scrollbar-width', 'scrollbar-gutter'];
  const had = names.map((name) => [name, style.getPropertyValue(name), style.getPropertyPriority(name)]);
  const { overflowY } = getComputedStyle(document.documentElement);
  const roomless = window.innerWidth === document.documentElement.clientWidth && document.documentElement.getBoundingClientRect().width >= window.innerWidth - 0.5;
  // One that takes no room still comes up over the sheet whenever the page underneath is scrolled along.
  if (overflowY !== 'hidden') style.setProperty('scrollbar-width', 'none', 'important');
  if (!roomless) style.setProperty('scrollbar-gutter', 'auto', 'important');
  return () => {
    for (const [name, value, priority] of had) value ? style.setProperty(name, value, priority) : style.removeProperty(name);
    // Asked for first: Chrome only writes the attribute down then, and one not yet written can't be taken away.
    if (!document.documentElement.getAttribute('style')) document.documentElement.removeAttribute('style');
  };
};

/**
 * As it changes pages, a browser lays the parts a site has named for that over everything in the window, the sheet too.
 * Without their names they stay on their page, and only the window as a whole changes over.
 */
const nameless = () => {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync('body,body *{view-transition-name:none!important}');
  document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
  return () => void (document.adoptedStyleSheets = document.adoptedStyleSheets.filter((one) => one !== sheet));
};

const frames = () => {
  const host = document.createElement('div');
  host.dataset.curved3dPages = '';
  host.setAttribute('data-curved-3d-ignore', '');
  host.inert = true;
  document.body.append(host);
  return host;
};

const pagesFor = (settings: Settings) => {
  if (pages?.of !== settings) pages = { of: settings, is: new Pages(settings, frames) };
  return pages.is;
};

/** Fetches what the sheet is made of ahead of the press, so it can bend at once. */
export async function warm(settings: Settings) {
  const joined = pagesFor(settings);
  await joined.open();
  const scan = joined.read(new Scroller(document, settings), pictures);
  if (scan) await pictures.load(everyOp(scan.ops), 8000, () => {});
}

/**
 * The page as a curved sheet, laid over the page itself. That stays as it was underneath and keeps
 * the links and what screen readers read; this draws it and passes clicks back to it.
 */
export class View {
  private host = document.createElement('curved-3d');
  private root: HTMLElement;
  private track: HTMLElement;
  private length: HTMLElement;
  private list: HTMLElement;
  private back: HTMLButtonElement;
  private canvas = document.createElement('canvas');
  private stage: Stage;
  private acts: Acts;
  private overlay: Overlay;
  private panes: Panes;
  private fronts: Fronts;
  private hovers: Hovers;
  private twins: Twins;
  private scroller: Scroller;
  private abort = new AbortController();
  private observers: { disconnect(): void }[] = [];
  private reduced = reducedMotion();
  private ready = false;
  private timer = 0;
  private syncing = 0;
  private busy = 0;
  private address = location.href;
  private settled: () => void = () => {};
  private unbar: () => void;
  private rename = nameless();
  readonly closed = new Promise<void>((done) => (this.settled = done));

  constructor(private settings: Settings) {
    this.unbar = barless();
    const text = { back: 'Back to flat', sections: 'Sections', ...settings.text };
    this.scroller = new Scroller(document, settings);
    const shadow = this.host.attachShadow({ mode: 'open' });
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(CSS_TEXT);
    shadow.adoptedStyleSheets = [sheet];
    this.host.setAttribute('data-curved-3d-ignore', '');
    // So that a check from outside (the skill's scripts/check.mjs) can ask what was read, whoever opened the view.
    Object.assign(this.host, { report: () => this.report(), proof: () => this.proof(), words: () => this.words() });
    shadow.innerHTML = `<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="2.5" width="16" height="19" rx="3"/><path d="M8.5 8h7M8.5 12.5h7M8.5 17h4"/></svg><span></span><kbd>Esc</kbd></button></div></div>`;
    const find = <T extends Element>(selector: string) => shadow.querySelector<T>(selector)!;
    this.root = find('.root');
    this.track = find('.track');
    this.length = find('.length');
    this.list = find('ul');
    this.back = find('.back');
    this.back.querySelector('span')!.textContent = text.back;
    find('nav').setAttribute('aria-label', text.sections);
    find('.stage').append(this.canvas);
    // Throws where there is no WebGL, and the page simply stays as it is.
    if (settings.debug) Object.assign(window, { __curved3d: this, __refused: refusedFor });
    this.acts = new Acts(this.host, () => onSheet(this.stage?.scan?.holds ?? [], this.scroller.top), this.reduced);
    this.stage = new Stage(this.canvas, settings, this.scroller, pagesFor(settings), pictures, this.reduced, this.acts);
    this.overlay = new Overlay(find('.overlay'), { progress: settings.progress !== false, rulers: settings.rulers !== false });
    this.twins = new Twins(find('.twins'), pictures, this.reduced);
    this.fronts = new Fronts(this.host);
    this.hovers = new Hovers(() => this.again(false, true), this.answers);
    this.panes = new Panes(shadow, this.back.parentElement!, this.reduced);
    document.body.append(this.host);
    // On a page that is zoomed the view itself is not.
    const zoom = zoomOf(document.body);
    if (zoom !== 1) this.host.style.setProperty('zoom', String(1 / zoom));
  }

  async open() {
    const { stage, overlay, track, scroller } = this;
    stage.position = () => onSheet(stage.scan.holds, track.scrollTop);
    stage.strips.passing = () => this.sweeping || this.waking || performance.now() - this.walked < 600;
    if (!(await stage.load())) {
      this.remove();
      return false;
    }
    if (this.abort.signal.aborted) return false;
    this.ready = true;
    this.arrange();
    track.scrollTop = scroller.top;
    stage.onFrame = (frame) => {
      this.pace(performance.now());
      overlay.draw(frame);
      this.twins.draw(frame);
      this.panes.draw(frame, stage.frames);
      this.mouse();
      this.root.toggleAttribute('data-hot', frame.hit.link >= 0 || (this.hand && !!this.over) || (!!this.over && !!this.panes.at(this.over)));
    };
    overlay.onActive = (index) => {
      this.list.querySelectorAll('button').forEach((button, i) => (i === index ? button.setAttribute('aria-current', 'true') : button.removeAttribute('aria-current')));
    };
    stage.onAct = (what) => (what === 'done' ? this.finish() : this.begin());
    stage.onShape = () => this.again(false, true);
    stage.onClosed = () => {
      this.root.dataset.phase = 'gone';
      setTimeout(() => this.remove(), 200);
    };
    this.listen();
    await stage.start();
    if (this.abort.signal.aborted || this.root.dataset.phase !== 'loading') return false;
    this.root.dataset.phase = 'open';
    if (this.missed) this.again(true);
    this.track.focus({ preventScroll: true });
    this.settings.onOpen?.();
    this.sweeps = 1;
    void this.sweep();
    this.waits.push(window.setTimeout(this.wake, this.reduced ? 100 : 1600));
    return true;
  }

  /** Where the mouse was when the page was last told of it, and what was on the sheet then. */
  private hand = false;
  private told: { x: number; y: number; scan: unknown } | null = null;

  /** What a point of the screen stands for: a small link far away is meant by what is just beside it as well. */
  private aimed(point: { x: number; y: number }): Under | null {
    const { stage } = this;
    const under = stage.under(point);
    const link = stage.scan.links[stage.pick(point).link]?.element;
    if (!link || link.ownerDocument !== document || (under && link.contains(under.element))) return under;
    return { element: link, ...middleOf(link) };
  }

  /** Tells the page what the mouse is on, but for while the sheet moves under it. */
  private mouse() {
    const { hovers, stage, over } = this;
    if (this.root.dataset.phase !== 'open' || this.waking || this.sweeping || this.fronts.open) return;
    hovers.watch();
    if (!over || this.panes.at(over)) {
      if (this.told) hovers.over(null);
      this.told = null;
      return;
    }
    if (performance.now() - this.moved < 130 || this.syncing || (this.told && this.told.x === over.x && this.told.y === over.y && this.told.scan === stage.scan)) return;
    this.told = { ...over, scan: stage.scan };
    const on = this.aimed(over);
    hovers.over(on);
    // Not everything that can be pressed is a link or a button by name.
    this.hand = !!on && getComputedStyle(on.element).cursor === 'pointer';
  }

  /** The page has set something in motion in answer to the mouse or a press: from now on that is shown as it goes. */
  private answers = (element: Element, soft: boolean) => {
    if (this.host.contains(element) || element === document.body || inCarousel(element) || this.stage.carries(element)) return;
    if (patchOf(element)) return void stir(element, (region) => this.stage.flat(region, element));
    if (answer(element, (region) => this.stage.flat(region, element, false), this.hovers.whole, soft)) this.again(false, true);
  };

  /** Whether the page is being gone past at this moment, and how often that may still be done for this one. */
  private sweeping = false;
  private sweeps = 0;

  /**
   * Goes past all of the page in a few frames as soon as it is on the sheet. Many pages have a part come up only
   * once it is in the window, and on the sheet the next screens are in sight from the start: they would lie empty.
   */
  private sweep = async () => {
    const { scroller, track } = this;
    // A scene the visitor is in would play through all of it before their eyes.
    if (this.sweeping || this.waking || this.sweeps < 1 || this.late() || this.inScene()) return;
    const step = window.innerHeight * 0.85;
    if (scroller.most < 40) return;
    this.sweeps--;
    this.sweeping = true;
    hush(1500);
    let back = scroller.top;
    let went = false;
    const began = performance.now();
    const frame = () => new Promise((done) => requestAnimationFrame(done));
    // What is in the window comes first, as on the page.
    await frame();
    await frame();
    if (scroller.top < back - step / 3) back = scroller.top;
    for (let top = back > step / 2 ? 0 : step, i = 0; i < 15; top += step, i++) {
      const end = scroller.most;
      scroller.to(Math.min(top, end));
      this.put = scroller.top;
      this.walked = performance.now();
      await frame();
      await frame();
      sight(scroller);
      if (this.abort.signal.aborted || this.halted > began) return;
      // The page went somewhere itself meanwhile, such as to its top.
      if (Math.abs(scroller.top - this.put) > step / 3) [back, went] = [scroller.top, true];
      // Nobody waits for it: where frames take long, or yet another page is on its way, the slower walk does the rest.
      if (top >= end || performance.now() - began > 1200 || this.went > began) break;
    }
    // Where the visitor is by now, if they have moved on.
    if (!went && this.root.dataset.phase === 'open') back = Math.min(track.scrollTop, scroller.most);
    scroller.to(back);
    this.put = scroller.top;
    this.walked = performance.now();
    await frame();
    this.sweeping = false;
    if (!went) return;
    this.jump = back;
    this.land();
  };

  /**
   * The visitor presses something while the page is being gone past: it is put back at once and left alone, so that
   * where the press takes it is where it goes.
   */
  private halt() {
    if (!this.sweeping && !this.strolling) return;
    this.halted = performance.now();
    this.sweeping = this.waking = this.strolling = false;
    this.scroller.to(Math.min(this.track.scrollTop, this.scroller.most));
    this.put = this.scroller.top;
    this.rewake();
  }
  private halted = -1e4;

  /** Which page has got its own width by now. */
  private settledIn = -1e4;

  /** Another page is on the sheet: gone past once, it gets a sheet of its own width. */
  private async arrived() {
    if (this.late()) return;
    const at = this.went;
    await this.sweep();
    if (at !== this.went || this.abort.signal.aborted || this.settledIn === at) return;
    // Until what is on its way has come to rest, it can't be told how wide the page is.
    if (this.acts.leaves || this.sweeping || this.waking) return void this.waits.push(window.setTimeout(() => at === this.went && void this.arrived(), 900));
    this.settledIn = at;
    // The new page may have a room for its scroll bar where the one before had none.
    this.unbar();
    this.unbar = barless();
    if (this.stage.loosen()) this.again(false, true);
  }

  /** How often the walk below was cut short. */
  private woken = 0;
  /** When it last took the page somewhere. */
  private walked = -1e4;
  /** Pages that smooth their scrolling go on moving for a while after each step of the walk, and that isn't the visitor either. */
  private strolling = false;

  /**
   * More of the page is in sight on the sheet than in a window, and many pages leave a part empty until it
   * comes into view. So the page underneath is taken past all of it once, a screen at a time, and put back.
   */
  private wake = async () => {
    const { scroller } = this;
    const start = performance.now();
    // Not under the visitor's hands: it waits for them to rest.
    if (this.sweeping || this.late() || this.inScene() || start - this.moved < 900 || start - this.pressed < 2500) {
      this.waits.push(window.setTimeout(this.wake, 1000));
      return;
    }
    const step = window.innerHeight * 0.85;
    const from = scroller.top;
    const end = Math.min(scroller.most, step * 14);
    if (end < 40) return;
    hush(2000);
    const to = (top: number) => {
      scroller.to(top);
      this.put = scroller.top;
      this.walked = performance.now();
    };
    // What it does on the way, such as folding its menu up, is not for the sheet.
    this.waking = this.strolling = true;
    if (from > step / 2 && !this.gone) {
      // The visitor is already some way down: what it has at its top is what tells whether it takes things away.
      to(0);
      await new Promise((done) => setTimeout(done, 400));
      if (this.halted > start) return;
    }
    const much = (element: Element) => element.getElementsByTagName('*').length;
    const shown = [...scroller.root.getElementsByTagName('*')].filter((element) => {
      const { top, bottom, width, height } = element.getBoundingClientRect();
      return bottom > 0 && top < window.innerHeight && width > 80 && height > 60 && much(element) > 3 && much(element) < 200;
    });
    // A page that takes away what is out of sight is gone past once more, and remembered on the way.
    for (const slow of [false, true]) {
      if (slow && shown.filter((element) => !element.isConnected || much(element) < 2).length < 2) break;
      // This one takes its time, and fills the sheet as it goes.
      this.waking = !slow;
      let top = slow ? step : Math.max(step, this.gone);
      for (; top < end + step; top += step) {
        // Never while the visitor is on their way somewhere.
        if (this.abort.signal.aborted || this.root.dataset.phase !== 'open' || this.moved > start || this.pressed > start || performance.now() - start > (slow ? 9000 : 1500)) break;
        to(Math.min(top, end));
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        if (this.halted > start) return;
        sight(scroller);
        if (!slow) continue;
        await new Promise((done) => setTimeout(done, 320));
        if (this.halted > start) return;
        if (this.moved > start || this.pressed > start) break;
        this.stage.glance();
        this.again(false, true);
      }
      // A slow device doesn't get to the end in one go, and does the rest at the next one.
      if (!slow) this.gone = top < end + step ? top : 0;
    }
    if (this.abort.signal.aborted) return;
    // Cut short by a scroll, it is gone over again at the next long rest.
    if ((this.moved > start || this.gone) && ++this.woken < 6) this.waits.push(window.setTimeout(this.wake, 1500));
    // Where the page went meanwhile after a press is where it is to be.
    if (this.pressed < start || Math.abs(scroller.top - this.put) < 1) to(this.moved > start || this.pressed > start ? Math.min(this.track.scrollTop, scroller.most) : from);
    // What was taken away or hidden while it was out of sight needs a moment to come back.
    for (const wait of [500, 1200])
      this.waits.push(
        window.setTimeout(() => {
          this.waking = false;
          this.again(false, true);
          if (wait < 1000 || this.sweeping || !this.strolling) return;
          // Where the page went by itself meanwhile, it comes back to where the sheet is.
          this.strolling = false;
          if (performance.now() - this.moved > 300) this.sync();
        }, wait)
      );
  };
  private waking = false;
  /** How far down it got, where it wasn't done. */
  private gone = 0;
  private rewaking = 0;
  /** Has the walk done once more, for a part of the page that wasn't there the first time. */
  private rewake() {
    clearTimeout(this.rewaking);
    this.woken = this.gone = 0;
    this.waits.push((this.rewaking = window.setTimeout(this.wake, 1300)));
  }

  close = () => {
    if (!this.ready) return this.remove();
    if (this.root.dataset.phase === 'closing') return;
    this.sync();
    this.root.dataset.phase = 'closing';
    // The page can only be scrolled so far; what was joined below it lays itself down at its end.
    this.stage.close();
  };

  private remove() {
    if (this.abort.signal.aborted) return;
    this.abort.abort();
    clearTimeout(this.timer);
    clearTimeout(this.syncing);
    clearTimeout(this.naming);
    this.waits.forEach(clearTimeout);
    this.observers.forEach((o) => o.disconnect());
    this.twins.dispose();
    giveBack();
    this.panes.dispose();
    this.fronts.dispose();
    this.hovers.dispose();
    this.stage.dispose();
    this.acts.dispose();
    held.at = steady.at = null;
    this.host.remove();
    this.unbar();
    this.rename();
    pages?.is.close();
    this.settings.onClose?.();
    this.settled();
  }

  /** The list of sections, the length to scroll, and what the drawings keep clear of. */
  private arrange() {
    const { stage, list } = this;
    this.length.style.height = `${stage.most + stage.scan.holds.reduce((sum, { by }) => sum + by, 0) + this.root.clientHeight}px`;
    const names = stage.scan.sections.map((section) => section.name);
    if ([...list.querySelectorAll('.name')].map((n) => n.textContent).join('|') !== names.join('|')) {
      list.replaceChildren(
        ...names.map((name, i) => {
          const item = document.createElement('li');
          item.innerHTML = '<button type="button"><span class="name"></span><span class="dot"></span></button>';
          item.querySelector('.name')!.textContent = name;
          item.querySelector('button')!.addEventListener('click', () => this.goTo(i));
          if (i === this.overlay.active) item.firstElementChild!.setAttribute('aria-current', 'true');
          return item;
        })
      );
    }
    const taken = [list, this.back].map((element) => element.getBoundingClientRect()).filter((box) => box.width);
    stage.keepClear(taken.map((box) => ({ x0: box.left, y0: box.top, x1: box.right, y1: box.bottom })));
    this.overlay.dots = [...list.querySelectorAll('.dot')].map((dot) => dot.getBoundingClientRect()).filter((box) => box.width).map((box) => ({ x: box.x + box.width / 2, y: box.y + box.height / 2 }));
  }

  goTo(index: number) {
    this.overlay.picked = index;
    const top = index === 0 ? 0 : onPage(this.stage.scan.holds, this.stage.scrollFor(index));
    this.track.scrollTo({ top, behavior: this.reduced ? 'instant' : 'smooth' });
  }

  /** The page underneath follows once the scrolling rests, so it is where the visitor left off. */
  private sync = () => {
    const top = Math.min(this.track.scrollTop, this.scroller.most);
    if (Math.abs(this.scroller.top - top) <= 1) return;
    this.scroller.to(top);
    this.put = this.scroller.top;
  };
  /** When the page last moved by itself and the sheet went along. */
  private led = -1e4;
  /** Where the sheet was put to keep up with it. */
  private trailed = -1;
  /** Whether the page is still on its way by itself, with the sheet a step behind: on a slow device that step is long. */
  private leads = () => Math.abs(this.track.scrollTop - this.trailed) < 2 && performance.now() - this.led < 2000;
  /** Until when the sheet is gliding to where the page has jumped. */
  private gliding = 0;
  /** When the visitor last scrolled the sheet themselves. */
  private hands = 0;
  /** Where we last scrolled the page to ourselves. */
  private put = -1;

  /** When the page is next read again, and how long doing that has lately taken. */
  private due = 0;
  private cost = 0;
  private lastRead = 0;
  /** When the visitor last moved the pointer or scrolled. */
  private stirred = 0;
  /** When the sheet last moved, when something on it was last pressed, and whether a change waits to be read. */
  private moved = 0;
  private pressed = -1e4;
  private changed = false;
  /** Where the mouse is over the sheet. */
  private over: { x: number; y: number } | null = null;

  /**
   * Reads the page again a little after it changed, less and less often if it never rests. `soon` is for
   * what the visitor is waiting to see: the answer to a click, or a slide on its way.
   */
  private missed = false;
  /** Whether a scene is playing in a window that stands still on the sheet. */
  private plays = false;
  /**
   * Whether the page underneath goes along with every step of the sheet, rather than once that rests: what it moves by
   * how far it is scrolled then goes on as on the page itself. Only where the browser draws that, and is quick enough.
   */
  along = canLive();
  private steps = { n: 0, sum: 0 };
  private pace(now: number) {
    const by = now - this.paced;
    this.paced = now;
    if (!this.along || this.settings.debug || by > 200 || now - this.moved > 100) return;
    this.steps.n++;
    this.steps.sum += by;
    if (this.steps.n < 90) return;
    if (this.steps.sum / this.steps.n > 26) this.along = false;
    this.steps = { n: 0, sum: 0 };
  }
  private paced = 0;
  private inScene = () => !!holding(this.stage.scan?.holds ?? [], this.track.scrollTop);
  private again = (force = false, soon = false, wait = 0) => {
    // What changes while it bends is read once it lies there.
    if (this.ready && this.root.dataset.phase === 'loading') this.missed = true;
    if (!this.ready || this.root.dataset.phase !== 'open' || (this.waking && !force)) return;
    const now = performance.now();
    const due = now + (wait ? wait : soon ? Math.max(20, this.lastRead + Math.min(400, 80 + this.cost * 4) - now) : force ? 140 : 350 * 2 ** this.busy);
    // One that is on its way already comes no later for this.
    if (this.timer && this.due <= due && !force) return;
    clearTimeout(this.timer);
    this.due = due;
    this.timer = window.setTimeout(async () => {
      this.timer = 0;
      // Nor is anything read while a part of the page comes or goes.
      if (!force && (this.coming || this.acts.busy) && this.kept < 50) {
        this.kept++;
        return this.again(force, soon, 90);
      }
      this.kept = 0;
      // While it is gone past, the page is not as the visitor would find it.
      if (this.sweeping || (this.waking && this.stage.scan?.scene)) return this.again(force, soon, 40);
      // A carousel on its way is let through: it moves by itself, and a reading would hold it up.
      if (!force && this.held < (this.rides() ? 36 : 12) && this.turns()) {
        this.held++;
        return this.again(force, soon, 70);
      }
      this.held = 0;
      // Reading takes a few frames, so it waits until the visitor has come to rest, but for the answer to a press.
      const calm = performance.now() - this.moved;
      // A page that takes long to read waits for a longer rest: between two flicks it would be in the way.
      const rest = REST_MS + (this.stage.hard > 200 ? Math.min(1500, this.stage.hard * 1.5) : 0);
      const moving = () => !this.plays && performance.now() - this.pressed > 1500 && performance.now() - this.moved < rest;
      if (moving() || (performance.now() - this.pressed > 1500 && (!soon && !force && performance.now() - this.stirred < 450))) {
        this.changed = true;
        this.due = performance.now() + Math.max(60, rest - calm);
        this.timer = window.setTimeout(() => {
          this.timer = 0;
          this.again(force, soon);
        }, this.due - performance.now());
        return;
      }
      this.changed = false;
      this.renew();
      const began = performance.now();
      const reading = this.stage.refresh(force, moving);
      // Reading sets a few things aside for a moment, which is no change to the page.
      this.watch?.takeRecords();
      const changed = await reading;
      if (changed === null) {
        this.changed = true;
        return this.again(force, soon);
      }
      this.lastRead = performance.now();
      this.cost = this.lastRead - began;
      this.busy = changed && !force && !soon ? Math.min(5, this.busy + 1) : 0;
      if (changed) this.arrange();
      this.land();
      if (changed && performance.now() - this.went < (this.settledIn === this.went ? 5000 : 20_000)) void this.arrived();
    }, due - now);
  };

  /** Something on the page has set off. On the sheet it does so at once; what is new to it has to be read first. */
  private begin() {
    const { acts, stage } = this;
    if (this.sweeping) return;
    if (this.waking || this.root.dataset.phase !== 'open') return acts.clear(acts.found);
    const known = acts.found.filter((act) => stage.shows(act.element));
    if (known.length) stage.set(known);
    // What comes in the place of something waits until that is gone.
    if (acts.found.length && !acts.leaves) void this.arrive();
  }

  /** Another page of the site may scroll in another box than the one before, which is gone. */
  private renew() {
    const old = this.scroller.root;
    if (!this.scroller.renew(this.settings.scroller)) return;
    this.grown?.unobserve(old);
    this.grown?.observe(this.scroller.root);
  }

  private coming = false;
  /** Reads the page with what waits to come in, and lets that come. */
  private async arrive() {
    if (this.coming) return;
    this.coming = true;
    clearTimeout(this.timer);
    this.timer = 0;
    this.changed = false;
    this.renew();
    const reading = this.stage.refresh();
    this.watch?.takeRecords();
    const changed = await reading;
    this.lastRead = performance.now();
    this.coming = false;
    if (changed) this.arrange();
    this.land();
    if (performance.now() - this.went < (this.settledIn === this.went ? 5000 : 20_000)) void this.arrived();
  }

  /** Everything that was on its way has come to rest. */
  private finish() {
    // What left is still printed there, and only gone from sight until the page is read without it.
    if (this.acts.all.some((act) => act.leaving)) return void this.arrive();
    this.acts.clear();
    this.stage.act();
    this.again(false, true);
  }

  /** Where another page of the site begins, once that is on the sheet. */
  private jump = -1;
  private land() {
    if (this.jump < 0) return;
    this.track.scrollTo({ top: this.jump, behavior: 'instant' });
    this.jump = -1;
  }
  /** When the address last changed. */
  private went = -1e4;
  private moveOn() {
    if (this.address === location.href) return;
    const [was, is] = [new URL(this.address), location];
    this.address = location.href;
    if (was.pathname === is.pathname && was.search === is.search) return;
    this.went = this.stage.turned = performance.now();
    this.busy = this.named = 0;
    this.stage.hold();
    this.hovers.renew();
    this.acts.wake(3000);
    this.overlay.leave();
    this.sweeps = 3;
    const says = this.stage.scan.ops.flatMap((op) => (op.kind === 'text' && op.element && op.text.trim().length > 2 && !op.element.closest('nav,header,footer') ? [[op.element, op.text.trim()] as const] : []));
    this.old = says.length > 5 ? says.slice(0, 60) : null;
    this.rewake();
  }

  /** What the page before said. Some sites change the address long before they put the new page there. */
  private old: (readonly [Element, string])[] | null = null;
  /** Whether that is still all there is. Once it isn't, the new page is taken for one that has just arrived. */
  private late() {
    const { old } = this;
    if (!old) return false;
    const now = performance.now();
    if (now - this.went < 30_000 && old.filter(([at, said]) => at.isConnected && at.textContent!.includes(said)).length > old.length * 0.7) return true;
    this.old = null;
    if (now - this.went > 300) {
      this.went = this.stage.turned = now;
      this.sweeps = 3;
      this.rewake();
    }
    return false;
  }

  /** Takes what changed by itself for a part to be drawn apart, if it is one. True when that is all there is to do. */
  private settle(target: Element, drawn = false) {
    // What a carousel does to its own slides is followed already.
    if (inCarousel(target) || this.stage.carries(target)) return false;
    // What changes under the mouse is no habit of the page, and lays nothing down.
    const shy = touched(target);
    const how = stir(target, (region) => this.stage.flat(region, target, !shy), drawn, shy);
    if (how === 'found') this.again(false, true);
    // A title that writes itself letter by letter gives its section a name once it is done, and one that never is keeps the one it has.
    if (how === 'known' && this.named < 3 && target.closest('h1,h2')) {
      clearTimeout(this.naming);
      this.naming = window.setTimeout(() => {
        this.named++;
        this.again(true, true);
      }, 900);
    }
    return how === 'known';
  }

  private naming = 0;
  private named = 0;

  /** After a press: at once, and again as whatever it set off comes to rest. */
  private answer(leads = false) {
    hush(1500);
    this.acts.wake();
    this.pressed = performance.now();
    steady.touched = 0;
    this.waking = this.strolling = false;
    this.busy = 0;
    // Before the first frame of a carousel's way, so that nothing is left to do while it moves.
    if (this.root.dataset.phase === 'open' && this.turns() && !this.rides()) this.now();
    // The page a link leads to says by itself when it is there.
    if (!leads) this.again(false, true);
    const { scan } = this.stage;
    const had = new Set(scan.ops.map(wordOf));
    this.waits.push(
      window.setTimeout(() => {
        // Another tab, or a list that grew: what it brought in where the window isn't has yet to come into view.
        const down = onSheet(this.stage.scan.holds, this.scroller.top) + this.stage.scan.parts[0].shift;
        const fresh = this.stage.scan === scan ? [] : this.stage.scan.ops.filter((op) => !op.mover && !had.has(wordOf(op)) && (op.y > down + window.innerHeight || op.y + op.h < down));
        if (fresh.length > 3) this.rewake();
      }, 1100)
    );
    for (const wait of leads ? [900, 1600] : [260, 700, 1400]) this.waits.push(window.setTimeout(() => this.again(false, true), wait));
  }
  private waits: number[] = [];
  private turns = () => this.stage.scan.ops.some((op) => op.mover && turning(op.mover));
  /** The elements carousels move, whose place is looked up in every frame. */
  private get follows() {
    if (this.followed.of !== this.stage.scan) {
      const all = this.stage.scan.ops.flatMap(({ mover }) => (mover?.ride ? [mover.element, mover.ride.ref, ...(mover.slides ?? [])] : []));
      this.followed = { of: this.stage.scan, all: new Set(all) };
    }
    return this.followed.all;
  }
  private followed: { of: unknown; all: Set<Element> } = { of: null, all: new Set() };
  private rides = () => this.stage.scan.ops.some((op) => op.mover && riding(op.mover));
  private now() {
    void this.stage.refresh().then((changed) => {
      this.watch?.takeRecords();
      this.lastRead = performance.now();
      if (changed) this.arrange();
    });
    this.watch?.takeRecords();
  }
  private kept = 0;
  /** How often reading has just been put off for a carousel. */
  private held = 0;
  private watch?: MutationObserver;

  private grown?: ResizeObserver;
  private listen() {
    const { root, stage, overlay, track, scroller } = this;
    const { signal } = this.abort;
    track.addEventListener('scroll', () => {
      this.stirred = this.moved = performance.now();
      stage.moved = this.moved;
      hush(700);
      // The sheet stands still for a scene that plays as the page goes by, so the page goes along at once.
      this.plays = this.inScene();
      if (this.plays) {
        this.halt();
        // Unless it is the page that leads: put back a step, it would stop where it is.
        if (performance.now() > Math.max(this.gliding, this.led + 450) && !this.leads()) this.sync();
        const scene = holding(stage.scan.holds, track.scrollTop);
        if (!scene || !stage.strips.livesIn(scene.element)) this.again(false, true);
      } else if (this.along && !this.sweeping && !this.waking && !this.strolling && performance.now() > Math.max(this.gliding, this.led + 450) && !this.leads()) this.sync();
      clearTimeout(this.syncing);
      this.syncing = window.setTimeout(() => {
        this.syncing = 0;
        if (!this.leads()) this.sync();
        // Only what goes by how far the page is scrolled can have changed without a word.
        const known = stage.scan?.known;
        if (known && (known.from > 0 && track.scrollTop < known.from + innerHeight * 6 || track.scrollTop > known.to - innerHeight * 8)) return this.again(false, true);
        if (this.changed || document.getAnimations().some((animation) => animation.timeline !== document.timeline)) this.again();
        // Not while it is on its way to where the page went: that would pull the page back.
      }, Math.max(160, this.gliding - performance.now(), this.led + 450 - performance.now()));
    }, { signal, passive: true });
    // Its own scroll bar, the keyboard and links to a place on the page still move the page itself.
    window.addEventListener('scroll', (event) => {
      if (event.target !== (scroller.inner ? scroller.root : document)) return;
      // Nor does the walk past all of it, which the visitor isn't to notice, take the sheet along.
      // A page that jumps right after a press means it, whoever was under way there.
      const since = performance.now() - this.pressed;
      const top = !this.sweeping && (scroller.top < 1 && this.put > 40 ? since < 4000 : since < 700 && Math.abs(scroller.top - this.put) > 40);
      if (this.fronts.open || Math.abs(scroller.top - this.put) < 1 || (!top && (this.sweeping || this.strolling || performance.now() - this.walked < 500))) return;
      this.put = -1;
      const now = performance.now();
      const by = Math.abs(scroller.top - Math.min(track.scrollTop, scroller.most));
      if (by <= 1 || now - this.hands < 300) return;
      this.led = now;
      this.moveOn();
      // Another page begins where it begins: nothing glides there, and not before it can be seen.
      if (now - this.went < 1200) {
        if (this.acts.leaves) return track.scrollTo({ top: scroller.top, behavior: 'instant' });
        this.jump = scroller.top;
        this.waits.push(window.setTimeout(() => this.land(), 1500));
        return;
      }
      // A page that jumps is followed at an even pace; one that glides there by itself is kept up with.
      if (by > 140) this.gliding = now + 900;
      track.scrollTo({ top: scroller.top, behavior: now < this.gliding && !this.reduced ? 'smooth' : 'instant' });
      this.trailed = track.scrollTop;
    }, { signal, capture: true, passive: true });

    const free = () => {
      this.hands = performance.now();
      this.gliding = 0;
      overlay.picked = -1;
    };
    for (const type of ['wheel', 'touchmove'] as const) root.addEventListener(type, free, { signal, passive: true });
    const pointOf = (event: MouseEvent) => ({ x: event.clientX, y: event.clientY });
    // A swipe across goes to the row under it, as on the page.
    let swiped: HTMLElement | null = null;
    let letGo = 0;
    const across = (by: number, point: { x: number; y: number }) => {
      const row = swiped ?? stage.scrolls(point);
      if (!row) return;
      // One that snaps to its slides would pull back at every step; it does so once the swipe is over.
      if (!swiped) row.style.setProperty('scroll-snap-type', 'none');
      swiped = row;
      row.scrollBy({ left: by, behavior: 'instant' });
      clearTimeout(letGo);
      letGo = window.setTimeout(() => {
        swiped = null;
        row.style.removeProperty('scroll-snap-type');
      }, 180);
    };
    /** A page of a single screen that turns the wheel into something of its own, such as columns that run on for ever, still gets it. */
    const pass = (event: MouseEvent, deltaX: number, deltaY: number) => {
      if (this.scroller.most >= 4 || this.fronts.open) return;
      const { x, y } = stage.beneath(pointOf(event));
      const under = document.elementsFromPoint(x, y).find((one) => !this.host.contains(one)) ?? document.body;
      let box: Element | null = under;
      while (box && !(box.scrollHeight > box.clientHeight + 4 && /auto|scroll/.test(getComputedStyle(box).overflowY))) box = box.parentElement;
      const free = under.dispatchEvent(new WheelEvent('wheel', { bubbles: true, cancelable: true, composed: true, deltaX, deltaY, clientX: x, clientY: y, view: window }));
      if (free && box && box !== document.documentElement && box !== document.body) box.scrollBy({ top: deltaY, behavior: 'instant' });
    };
    root.addEventListener('wheel', (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) * 1.2) across(event.deltaX, pointOf(event));
      pass(event, event.deltaX, event.deltaY);
    }, { signal, passive: true });
    let finger: { x: number; y: number; sideways: boolean } | null = null;
    root.addEventListener('touchstart', ({ touches: [touch] }) => (finger = { x: touch.clientX, y: touch.clientY, sideways: false }), { signal, passive: true });
    root.addEventListener('touchmove', ({ touches: [touch] }) => {
      if (!finger) return;
      const [dx, dy] = [touch.clientX - finger.x, touch.clientY - finger.y];
      if (!finger.sideways && Math.abs(dx) < Math.max(8, Math.abs(dy) * 1.5)) return;
      across(-dx, { x: finger.x, y: finger.y });
      finger = { x: touch.clientX, y: touch.clientY, sideways: true };
    }, { signal, passive: true });
    // Dragging the scroll bar, or moving on with the keyboard.
    track.addEventListener('pointerdown', free, { signal });
    // A browser busy drawing now and then drops a key it should scroll by, so they are answered here.
    let goal = 0;
    let last = 0;
    window.addEventListener('keydown', () => this.fronts.expect(), { signal, capture: true });
    window.addEventListener('keydown', (event) => {
      const button = (this.root.getRootNode() as ShadowRoot).activeElement?.matches('button');
      if (!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(event.key) && (event.key !== ' ' || button)) return;
      free();
      if (event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      const most = track.scrollHeight - track.clientHeight;
      const page = track.clientHeight * 0.875;
      const from = event.timeStamp - last < 400 ? goal : track.scrollTop;
      const by = { ArrowUp: -40, ArrowDown: 40, PageUp: -page, PageDown: page, ' ': event.shiftKey ? -page : page, Home: -most, End: most }[event.key]!;
      goal = Math.max(0, Math.min(most, from + (event.key === 'Home' || event.key === 'End' ? by * 2 : by)));
      last = event.timeStamp;
      track.scrollTo({ top: goal, behavior: this.reduced ? 'instant' : 'smooth' });
    }, { signal, capture: true });

    const onControls = (event: Event) => (event.composedPath()[0] as Element).closest?.('button') != null;
    root.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse') return;
      this.stirred = performance.now();
      const point = pointOf(event);
      const note = overlay.noteAt(point);
      this.over = onControls(event) ? null : point;
      stage.setPointer(onControls(event) || note ? null : point);
      if (note) stage.point(note.link);
      else if (onControls(event)) stage.point(-1);
    }, { signal });
    // Held down, a thing may be dragged, or answer before it is let go.
    root.addEventListener('pointerdown', (event) => {
      this.holding = null;
      if (event.pointerType !== 'mouse' || event.button !== 0 || onControls(event) || this.root.dataset.phase !== 'open' || this.fronts.open) return;
      const point = pointOf(event);
      if (this.panes.at(point) || overlay.noteAt(point)) return;
      const index = stage.pick(point).link;
      const link = stage.scan.links[index];
      if (link && (link.field || link.element.ownerDocument !== document)) return;
      const on = this.aimed(point);
      if (!on) return;
      this.halt();
      this.holding = { index, on, x: point.x, y: point.y };
      this.fronts.expect();
      this.hovers.press(on, event);
    }, { signal });
    window.addEventListener('pointerup', (event) => {
      if (this.hovers.pressing) this.hovers.release(stage.under(pointOf(event)), event);
    }, { signal, capture: true });
    root.addEventListener('pointerleave', () => {
      this.over = null;
      stage.setPointer(null);
      stage.point(-1);
    }, { signal });
    // The page would take these for presses beside what is open on it, and close that.
    for (const type of ['wheel', 'touchmove', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'click', 'auxclick', 'dblclick', 'focusin', 'focusout'] as const) this.host.addEventListener(type, (event) => event.stopPropagation(), { signal, passive: true });
    for (const type of ['click', 'auxclick'] as const) {
      root.addEventListener(type, (event) => {
        if (onControls(event) || (type === 'auxclick' && event.button !== 1)) return;
        const point = pointOf(event);
        const frame = type === 'click' && this.panes.at(point);
        if (frame) return this.panes.bring(frame);
        const { holding } = this;
        this.holding = null;
        // Something was dragged, and not pressed.
        if (holding && type === 'click' && Math.hypot(holding.x - point.x, holding.y - point.y) > 6) return this.answer();
        this.heard = !!holding;
        this.press(holding?.index ?? overlay.noteAt(point)?.link ?? stage.pick(point).link, event, holding?.on ?? stage.under(point));
        this.heard = false;
      }, { signal });
    }
    // A link pressed with the keyboard, or by a script, sets off the same.
    document.addEventListener('click', () => this.acts.wake(), { signal, capture: true });
    // Tabbing goes through the real page; the piece it reaches is lifted here.
    document.addEventListener('focusin', (event) => {
      if (this.host.contains(event.target as Node)) return;
      stage.setPointer(null);
      const link = stage.scan.links.findIndex((l) => l.element === event.target);
      stage.point(link);
      const box = stage.scan.links[link] && linkBox(stage.scan.links[link]);
      if (box?.w) track.scrollTo({ top: onPage(stage.scan.holds, box.y - root.clientHeight * 0.45), behavior: this.reduced ? 'instant' : 'smooth' });
    }, { signal });
    this.back.addEventListener('click', this.close, { signal });
    const leave = (event: KeyboardEvent) => {
      // What is open over the page goes first, and that is the page's own to close.
      if (event.key !== 'Escape' || event.defaultPrevented || this.fronts.open) return;
      if (this.panes.inFront) this.panes.release();
      else this.close();
    };
    // On the sheet itself it is heard before the page can keep the key to itself, as some do all the time.
    this.host.addEventListener('keydown', leave, { signal });
    window.addEventListener('keydown', (event) => event.target !== this.host && leave(event), { signal });

    const grown = new ResizeObserver(() => {
      const now = `${root.clientWidth} ${root.clientHeight} ${scroller.height}`;
      if (now === size) return;
      const first = !size;
      size = now;
      // A frame is as wide as its place on the page, which has changed.
      const wide = `${root.clientWidth} ${root.clientHeight}`;
      if (!first && wide !== around) this.panes.dispose();
      around = wide;
      pagesFor(this.settings).resize();
      if (!first) this.again(true);
    });
    let size = '';
    let around = '';
    grown.observe(root);
    grown.observe(document.body);
    if (scroller.inner) grown.observe(scroller.root);
    else grown.observe(document.documentElement);
    this.grown = grown;
    const changed = new MutationObserver((all) => {
      this.moveOn();
      this.late();
      if (this.root.dataset.phase === 'open' && !this.waking) {
        const scrolled = performance.now() - this.moved < 500;
        for (const r of all) {
          if (this.host.contains(r.target) || this.fronts.own(r)) continue;
          if (scrolled && this.along && r.type === 'attributes' && r.target !== document.documentElement && r.target !== document.body && !this.follows.has(r.target as Element) && !inCarousel(r.target as Element) && scrub(r.target as Element)) this.again(false, true);
          if (this.hovers.answering && r.type === 'attributes' && r.target.nodeType === 1 && /^(style|class|data-state)$/.test(r.attributeName!) && !this.follows.has(r.target as Element) && noteAnswer(r.target as Element)) this.answers(r.target as Element, false);
          if (r.addedNodes.length) this.acts.enter(r.addedNodes);
          else if (r.attributeName === 'style' && !this.follows.has(r.target as Element)) this.acts.note(r.target as Element);
        }
      }
      // A script moving something a little every frame is no change to the page: the strip follows it by itself.
      const records = all.filter((r) => {
        if (this.panes.own(r) || this.fronts.own(r)) return false;
        if (r.attributeName !== 'style' || r.target === document.documentElement) return true;
        if (this.host.contains(r.target) || nudged(r.target as Element) || acting.has(r.target as Element)) return false;
        if (patchOf(r.target as Element)) return true;
        if (this.follows.has(r.target as Element)) return false;
        if (noteSlide(r.target as Element)) this.again(false, true);
        return !slides(r.target as Element);
      }).filter((r) => {
        const target = (r.target.nodeType === 1 ? r.target : r.target.parentElement) as Element | null;
        if (!target || this.host.contains(target) || target === document.documentElement || target === document.body) return true;
        // A drawing that moves on is a part of its own where nothing stands up beside it, and else no news.
        const drawn = r.type === 'attributes' && DRAWN.includes(r.attributeName!);
        return !this.settle(r.type === 'childList' ? (target.firstElementChild ?? target) : target, drawn) && !drawn;
      });
      if (records.some((r) => !this.host.contains(r.target) && !(r.target as Element).closest?.('[data-curved-3d-ignore]'))) {
        // Another page of the site opened in place of this one: at once, as on the page itself.
        this.again(false, performance.now() - this.went < 1200 && records.some((r) => r.type === 'childList'));
      }
    });
    this.watch = changed;
    const watch = () => {
      changed.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class', 'src', 'open', 'hidden', 'aria-expanded', 'data-state', ...(canLive() ? DRAWN : [])] });
      changed.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'data-mode', 'style'] });
    };
    watch();
    // Some sites put a whole new body in the place of the old one as they go to another page. The view moves over with everything it listens to.
    let { body } = document;
    const moved = new MutationObserver(() => {
      if (document.body === body || !document.body) return;
      grown.unobserve(body);
      ({ body } = document);
      const { scrollTop } = track;
      body.append(this.host);
      changed.disconnect();
      watch();
      grown.observe(body);
      this.unbar = barless();
      scroller.renew(this.settings.scroller);
      this.moveOn();
      this.acts.enter(body.childNodes);
      track.scrollTo({ top: this.went > performance.now() - 200 ? scroller.top : scrollTop, behavior: 'instant' });
      track.focus({ preventScroll: true });
      this.again(false, true);
    });
    moved.observe(document.documentElement, { childList: true });
    this.observers.push(moved);
    const sizes = new WeakMap<Element, { was: number; times: number }>();
    const rest = window.setInterval(() => {
      // A canvas that got its size only after the page was read.
      for (const op of this.stage.scan?.ops ?? []) {
        if (op.kind !== 'image' || op.live?.tagName !== 'CANVAS' || op.turn || !op.live.isConnected) continue;
        const now = op.live.getBoundingClientRect().width;
        const known = sizes.get(op.live) ?? { was: now, times: 0 };
        sizes.set(op.live, known);
        if (Math.abs(known.was - now) < 4 || known.times > 3) continue;
        Object.assign(known, { was: now, times: known.times + 1 });
        this.again(false, true);
      }
      if (settleSlides()) this.again(false, true);
      for (const animation of document.getAnimations()) {
        const { effect } = animation;
        const { target, pseudoElement } = (effect ?? {}) as KeyframeEffect;
        if (runs(animation) && target && !pseudoElement && !this.host.contains(target) && effect!.getComputedTiming().iterations !== Infinity) this.settle(target);
      }
    }, 300);
    // A carousel sets off, or arrives.
    for (const type of ['transitionrun', 'transitionend', 'transitioncancel', 'animationstart', 'animationend'] as const) {
      document.addEventListener(type, (event) => {
        if (this.host.contains(event.target as Node)) return;
        if (patchOf(event.target as Element)) return;
        this.acts.wake(200);
        if (event instanceof TransitionEvent && this.follows.has(event.target as Element) && /transform|translate|scale|opacity/.test(event.propertyName)) return;
        if (event instanceof TransitionEvent && !/transform|translate|height|opacity|display|filter/.test(event.propertyName)) return;
        this.again(false, true);
      }, { signal, passive: true });
    }
    // A part of the page scrolled by itself, or layers that give way to one another: from now on it is followed.
    document.addEventListener('scroll', (event) => {
      const target = event.target as Element;
      if (target.nodeType === 1 && target !== scroller.root && !this.host.contains(target) && noteScroll(target)) this.again(false, true);
    }, { signal, capture: true, passive: true });
    document.addEventListener('transitionrun', (event) => {
      const target = event.target as Element;
      if ((event as TransitionEvent).propertyName === 'opacity' && !this.host.contains(target) && noteFade(target)) this.again(false, true);
    }, { signal, capture: true, passive: true });
    // A picture that has only now arrived on the page, where ours of it failed before.
    document.addEventListener('load', (event) => {
      const { currentSrc } = event.target as HTMLImageElement;
      if (currentSrc) void pictures.retry(currentSrc);
    }, { signal, capture: true });
    onBorrowed(() => this.again(false, true));
    // A film that has begun since the page was read, where a still of it was read.
    document.addEventListener('playing', (event) => {
      // The still over it fades away now, and is no longer to be seen.
      const still = (event.target as Element).parentElement?.querySelector(':scope>img,:scope>picture');
      if (still && stage.scan.ops.some((op) => op.element && still.contains(op.element))) for (const wait of [250, 900]) this.waits.push(window.setTimeout(() => this.again(false, true), wait));
      if (!this.host.contains(event.target as Node) && !everyOp(stage.scan.ops).some((op) => op.kind === 'image' && !!op.live && lentBy(op.live) === event.target)) this.again(false, true);
    }, { signal, capture: true });
    this.observers.push(grown, changed, { disconnect: () => clearInterval(rest) });
  }

  /** Passes a click back to the element it was meant for. */
  private press(index: number, event: MouseEvent, on: Under | null = null) {
    this.halt();
    // The button going down was no hand on the scroll bar: where the page jumps to now, the sheet goes too.
    this.hands = 0;
    const link = this.stage.scan.links[index];
    // Beside every link: whatever is open on the page closes, as it would there.
    if (!link) {
      if (event.type === 'click') this.tap((on?.element as HTMLElement | undefined) ?? document.body, event, on);
      return this.answer();
    }
    const { element, field } = link;
    if (field && element.ownerDocument === document) {
      // Typing needs the page itself.
      this.close();
      void this.closed.then(() => element.focus());
      return;
    }
    const { ctrlKey, metaKey, shiftKey, altKey, button } = event;
    if (element.ownerDocument !== document) {
      const anchor = element.closest<HTMLAnchorElement>('a[href]');
      if (!anchor) {
        element.click();
        return this.answer();
      }
      // A link on a joined page opens from this one, not in the frame it was read in.
      const copy = document.createElement('a');
      copy.href = anchor.href;
      copy.target = anchor.target;
      copy.rel = anchor.rel;
      document.body.append(copy);
      copy.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ctrlKey, metaKey, shiftKey, altKey, button }));
      return copy.remove();
    }
    this.tap(on && element.contains(on.element) ? (on.element as HTMLElement) : element, event, on && element.contains(on.element) ? on : null);
    const anchor = element.closest<HTMLAnchorElement>('a[href]');
    this.answer(!!anchor && anchor.origin === location.origin && anchor.pathname !== location.pathname);
  }

  /** The whole of a press as the page would see it: some menus open as the button goes down, not as it comes up. */
  private tap(element: HTMLElement, { ctrlKey, metaKey, shiftKey, altKey, button }: MouseEvent, on: Under | null = null) {
    this.fronts.expect();
    this.hovers.expect();
    const { x, y } = on ?? middleOf(element);
    const how = { bubbles: true, cancelable: true, composed: true, view: window, detail: 1, ctrlKey, metaKey, shiftKey, altKey, button, clientX: x, clientY: y };
    // The page has heard of the button going down and up as that happened.
    if (this.heard) return void element.dispatchEvent(new MouseEvent('click', how));
    const pointer = { ...how, pointerId: 1, pointerType: 'mouse', isPrimary: true };
    element.dispatchEvent(new PointerEvent('pointerdown', { ...pointer, buttons: 1 }));
    element.dispatchEvent(new MouseEvent('mousedown', { ...how, buttons: 1 }));
    element.dispatchEvent(new PointerEvent('pointerup', pointer));
    element.dispatchEvent(new MouseEvent('mouseup', how));
    element.dispatchEvent(new MouseEvent('click', how));
  }

  /** What the button went down on, and where. */
  private holding: { index: number; on: Under; x: number; y: number } | null = null;
  private heard = false;

  /** What the reader made of the page, for whoever sets it up. */
  report() {
    const { stage } = this;
    const { scan, cost } = stage;
    const count: Record<string, number> = {};
    for (const solid of scan.solids) count[solid.kind] = (count[solid.kind] ?? 0) + 1;
    const joined = pagesFor(this.settings).missing;
    return {
      sheet: { width: scan.width, height: scan.height, left: scan.left },
      pages: scan.parts.length,
      sections: scan.sections.map((s) => ({ name: s.name, at: Math.round(s.y), lines: s.targets.map((t) => [Math.round(t.x), Math.round(t.y)]) })),
      raised: { ...count, outlines: scan.cuts.length },
      links: scan.links.length,
      pictures: { blocked: [...pictures.blocked] },
      notes: [...new Set(scan.remarks), ...joined.map((at) => `page not opened: ${at}`)],
      frame: { average: +(cost.total / Math.max(1, cost.frames)).toFixed(2), worst: +cost.worst.toFixed(1), frames: cost.frames, painted: cost.tiles }
    };
  }

  proof(scale = 1) {
    return this.stage.proof(scale);
  }

  /** Every word on the sheet, as one text. */
  private words() {
    const said = (op: Op) => {
      if (op.kind === 'text') return op.text;
      // A part the browser draws by itself keeps its words in the page.
      const root = op.kind === 'image' ? op.live?.getRootNode() : null;
      return root instanceof ShadowRoot ? (root.host.textContent ?? '') : '';
    };
    return everyOp(this.stage.scan.ops).map(said).join(' ');
  }
}
