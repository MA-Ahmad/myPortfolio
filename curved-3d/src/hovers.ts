import { inCarousel } from './carousels';
import { runs } from './movers';
import { splitList, steady } from './read';

/**
 * The mouse on the sheet, passed on to the page. It is never on the page itself, so nothing there would answer to it:
 * no menu that drops down, no card that tilts, no label that comes up. The element that shows under the mouse is told
 * all that it would hear (`pointerover`, `mouseenter` and so on), and the page's own rules for `:hover` are given a twin
 * that goes by an attribute, which is set on that element and all that hold it for as long as the mouse is there.
 */
const MARK = 'data-curved-hover';
/** How long a menu stays after the mouse has gone off it: long enough to cross the gap to what dropped down. */
const LEAVE_MS = 450;
/** The mouse has to stay on something for this long before the page is read for how it looks now. */
const REST_MS = 70;
/** For how long what the page sets in motion is taken for its answer. */
const ANSWER_MS = 900;

type Point = { x: number; y: number };
export type Under = Point & { element: Element };

/** When the mouse was last on what. */
const lately = new WeakMap<Element, number>();
/** How long what it did there may take to go back. */
const AFTER_MS = 2500;

/** Whether the mouse is on an element or was a moment ago, or on the card it is part of: how it looks now is the answer to that. */
export function touched(element: Element) {
  const now = performance.now();
  for (let at: Element | null = element; at && !at.matches('body,html,main'); at = at.parentElement)
    // What holds it answers for it too, as far as that is no more than a card.
    if ((at.hasAttribute(MARK) || now - (lately.get(at) ?? -1e9) < AFTER_MS) && (at === element || at.getBoundingClientRect().height <= 640)) return true;
  return false;
}

export class Hovers {
  private sheet: CSSStyleSheet | null = null;
  private bases = '';
  private known = new WeakMap<Element, HTMLElement | null>();
  private on: Under | null = null;
  private chain: Element[] = [];
  private menu: { item: Element; drop: HTMLElement } | null = null;
  private going = 0;
  private resting = 0;
  private until = 0;
  private looked = new WeakSet<Animation>();
  private down: Element | null = null;
  /** The outermost of what the mouse came upon last. */
  whole: Element | null = null;

  constructor(
    /** What the page shows may have changed. */
    private changed: () => void,
    /** This element was set in motion in answer to the mouse. */
    private moved: (element: Element, soft: boolean) => void
  ) {}

  /** Whether something that moves now most likely does so because of the mouse or a press. */
  get answering() {
    return performance.now() < this.until;
  }

  /** The visitor is on this element now, or on nothing of the page. */
  over(under: Under | null) {
    const next = under && under.element.ownerDocument === document ? chainOf(under.element) : [];
    if (this.menu) {
      if (next.includes(this.menu.item)) {
        clearTimeout(this.going);
        this.going = 0;
      } else {
        // On its way to what has dropped down, or gone for good.
        this.going ||= window.setTimeout(() => {
          this.menu = null;
          this.going = 0;
          this.over(null);
        }, LEAVE_MS);
        if (!under || !this.dropOf(under.element)) return;
        clearTimeout(this.going);
        this.going = 0;
        this.menu = null;
      }
    }
    const was = this.on;
    if (under && was?.element === under.element) {
      if (Math.abs(was.x - under.x) + Math.abs(was.y - under.y) < 0.5) return;
      this.on = under;
      tell(under.element, 'move', under, null, this.down ? 1 : 0);
      return;
    }
    if (!under && !was) return;
    this.rules();
    const gone = this.chain.filter((one) => !next.includes(one));
    const come = next.filter((one) => !this.chain.includes(one));
    [this.on, this.chain] = [under, next];
    // What was come upon as a whole, a card most often: moving about in it changes nothing.
    const whole = come.findLast((one) => {
      const { width, height } = one.getBoundingClientRect();
      return height <= 640 && width < innerWidth * 0.86 && !one.matches('body,main');
    });
    if (whole && !this.whole?.contains(whole)) this.whole = whole;
    if (this.whole) lately.set(this.whole, performance.now());
    for (const one of gone) lately.set(one, performance.now());
    steady.touched = under ? performance.now() : 0;
    const hot = !!this.bases && [...gone, ...come].some((one) => one.matches(this.bases));
    for (const one of gone) one.removeAttribute(MARK);
    for (const one of come) one.setAttribute(MARK, '');
    const buttons = this.down ? 1 : 0;
    if (was?.element.isConnected) {
      tell(was.element, 'out', was, under?.element ?? document.body, buttons);
      for (const one of gone) tell(one, 'leave', was, under?.element ?? document.body, buttons);
    }
    if (under) {
      tell(under.element, 'over', under, was?.element ?? document.body, buttons);
      for (const one of come.toReversed()) tell(one, 'enter', under, was?.element ?? document.body, buttons);
      tell(under.element, 'move', under, null, buttons);
      const drop = this.dropOf(under.element);
      if (drop) this.menu = { item: drop.parentElement!, drop };
    }
    this.expect();
    if (hot || this.menu) this.rest();
  }

  /** Something was set off: for a while the page is watched for its answer. */
  expect(ms = ANSWER_MS) {
    this.until = Math.max(this.until, performance.now() + ms);
  }

  private rest() {
    clearTimeout(this.resting);
    this.resting = window.setTimeout(() => {
      this.changed();
      this.resting = window.setTimeout(this.changed, 260);
    }, REST_MS);
  }

  /** Called in every frame: looks for what has set off. */
  watch() {
    if (!this.answering) return;
    for (const animation of document.getAnimations()) {
      if (this.looked.has(animation) || !runs(animation)) continue;
      this.looked.add(animation);
      const { target, getComputedTiming } = animation.effect as KeyframeEffect;
      if (!target || inCarousel(target) || getComputedTiming.call(animation.effect).iterations === Infinity) continue;
      const names = 'transitionProperty' in animation ? [animation.transitionProperty as string] : (animation.effect as KeyframeEffect).getKeyframes().flatMap((frame) => Object.keys(frame));
      if (names.some((name) => SHAPE.test(name))) this.moved(target, names.every((name) => LOOKS.test(name) || !SHAPE.test(name)));
    }
  }

  /** The button went down on something, or up again. */
  press(under: Under | null, how: MouseEvent) {
    this.down = under?.element ?? null;
    if (under) tell(under.element, 'down', under, null, 1, how);
    this.expect();
  }
  release(under: Under | null, how: MouseEvent) {
    const at = under ?? this.on;
    const { down } = this;
    // The page's own "up" comes by here again.
    this.down = null;
    const element = at?.element ?? down;
    if (down && element) tell(element, 'up', at ?? { x: how.clientX, y: how.clientY }, null, 0, how);
    this.expect();
  }
  get pressing() {
    return this.down !== null;
  }

  /** What the page drops down under the item this belongs to while the mouse is on that. */
  private dropOf(element: Element): HTMLElement | null {
    const known = this.known.get(element);
    if (known !== undefined) return known?.isConnected ? known : null;
    let found: HTMLElement | null = null;
    const chain: Element[] = [element];
    for (let at = element.parentElement, up = 0; at && up < 4 && !found && !/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(at.tagName); at = at.parentElement, up++) {
      chain.push(at);
      // One item of a row, not the row itself.
      if (at.getBoundingClientRect().height > 120) break;
      for (const drop of at.children) {
        if (!(drop instanceof HTMLElement) || drop.contains(element) || !drop.querySelector('a,button')) continue;
        const { position, display, visibility, opacity } = getComputedStyle(drop);
        const hidden = display === 'none' || visibility === 'hidden' || parseFloat(opacity) < 0.05;
        if ((hidden || drop.closest(`[${MARK}]`)) && (position === 'absolute' || position === 'fixed')) found = drop;
      }
    }
    this.known.set(element, found);
    return found;
  }

  /** The page's rules for `:hover`, once more for the attribute. */
  private rules() {
    if (this.sheet) return;
    const bases = new Set<string>();
    const note = (selector: string) => {
      for (const one of splitList(selector)) {
        const end = one.search(HOVER);
        if (end < 0) continue;
        const base = one.slice(0, end).trim();
        // What a selector with brackets still open would say can't be told.
        const whole = (base.match(/\(/g)?.length ?? 0) === (base.match(/\)/g)?.length ?? 0) && (base.match(/\[/g)?.length ?? 0) === (base.match(/\]/g)?.length ?? 0);
        if (whole && base && !/::|&/.test(base)) bases.add(/[\s>+~]$/.test(one.slice(0, end)) ? `${base} *` : base);
      }
    };
    const text = (rule: CSSRule): string => {
      const { cssText } = rule;
      if (!HOVER.test(cssText)) return '';
      const within = (rule as CSSGroupingRule).cssRules;
      const { selectorText } = rule as CSSStyleRule;
      if (selectorText && HOVER.test(selectorText)) {
        note(selectorText);
        return cssText.replace(HOVERS, `[${MARK}]`);
      }
      if (!within?.length) return '';
      // Only what is inside it speaks of the mouse; said once more, the rest of it would win over rules that come after it.
      if (selectorText) for (const one of within) if (HOVER.test(one.cssText)) note(((one as CSSStyleRule).selectorText ?? '&:hover').replace(/&/g, `:is(${selectorText})`));
      return `${cssText.slice(0, cssText.indexOf('{') + 1)}${[...within].map(text).join('\n')}}`;
    };
    this.sheet = new CSSStyleSheet();
    let all = '';
    for (const sheet of [...document.styleSheets, ...document.adoptedStyleSheets]) {
      try {
        const own = [...sheet.cssRules].map(text).join('\n');
        all += sheet.media.length ? `@media ${sheet.media.mediaText}{${own}}` : own;
      } catch {
        // Of another domain, and not to be read.
      }
    }
    this.sheet.replaceSync(all);
    this.bases = [...bases].filter((one) => {
      try {
        document.createElement('i').matches(one);
        return true;
      } catch {
        return false;
      }
    }).join(',');
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, this.sheet];
  }

  /** Another page of the site may bring rules of its own. */
  renew() {
    if (!this.sheet) return;
    document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== this.sheet);
    this.sheet = null;
    this.known = new WeakMap();
  }

  dispose() {
    clearTimeout(this.resting);
    clearTimeout(this.going);
    this.menu = null;
    this.changed = () => {};
    this.over(null);
    clearTimeout(this.resting);
    this.renew();
  }
}

const HOVER = /(?<!\\):hover\b/;
const HOVERS = /(?<!\\):hover\b/g;
/** What can only be shown by drawing the part again while it changes. Colours simply give way to one another. */
/** Colours that change over what stays as it is: painted anew, they fade over by themselves. */
const LOOKS = /^(filter|backdropFilter|backdrop-filter)$/;
const SHAPE = /^(transform|translate|scale|rotate|opacity|filter|backdropFilter|clipPath|width|height|top|left|right|bottom|margin\w*|padding\w*|inset\w*|borderRadius|backgroundPosition\w*|backgroundSize|strokeDash\w*|d|gap|letterSpacing|maskPosition\w*|offsetDistance|stroke-dash\w*|clip-path|background-position\w*|background-size|max-height|max-width|maxHeight|maxWidth|backdrop-filter|margin-\w+|padding-\w+|letter-spacing|--[\w-]+)$/;

const chainOf = (element: Element) => {
  const chain: Element[] = [];
  for (let at: Element | null = element; at && at !== document.documentElement; at = at.parentElement) chain.push(at);
  return chain;
};

type What = 'over' | 'out' | 'enter' | 'leave' | 'move' | 'down' | 'up';

/** Tells an element of the mouse as a browser would, twice: as a pointer and as a mouse. */
export function tell(element: Element, what: What, { x, y }: Point, other: Element | null, buttons = 0, keys?: MouseEvent) {
  const own = what === 'enter' || what === 'leave';
  const { ctrlKey, metaKey, shiftKey, altKey } = keys ?? ({} as Partial<MouseEvent>);
  const how = { bubbles: !own, cancelable: !own, composed: true, view: window, clientX: x, clientY: y, screenX: x, screenY: y, relatedTarget: other, buttons, button: 0, detail: what === 'down' || what === 'up' ? 1 : 0, ctrlKey, metaKey, shiftKey, altKey };
  const pressed = what === 'down' || what === 'up';
  element.dispatchEvent(new PointerEvent(`pointer${what}`, { ...how, button: pressed ? 0 : -1, pointerId: 1, pointerType: 'mouse', isPrimary: true, pressure: buttons ? 0.5 : 0 }));
  element.dispatchEvent(new MouseEvent(`mouse${what}`, how));
}
