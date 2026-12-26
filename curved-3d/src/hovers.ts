/**
 * Menus that a page drops down while the mouse is on them. On the sheet the mouse is never on the page itself, so
 * nothing there would open. The page's own rules for `:hover` are given a twin that goes by an attribute, and that
 * is set on the item under the mouse, for as long as it stays on that or on what opened.
 */
const MARK = 'data-curved-hover';
/** How long a menu stays after the mouse has gone off it: long enough to cross the gap to what dropped down. */
const LEAVE_MS = 450;

type Menu = { item: HTMLElement; drop: HTMLElement; chain: Element[] };

export class Hovers {
  private sheet: CSSStyleSheet | null = null;
  private known = new WeakMap<Element, Menu | null>();
  private menu: Menu | null = null;
  private going = 0;

  constructor(/** Something opened or closed. */ private changed: () => void) {}

  /** The visitor is on this element now, or on nothing that can be pressed. */
  over(element: Element | null) {
    if (this.menu) {
      if (element && this.menu.item.contains(element)) {
        clearTimeout(this.going);
        this.going = 0;
        return;
      }
      if (!this.going) this.going = window.setTimeout(() => this.leave(), LEAVE_MS);
    }
    if (!element || element.ownerDocument !== document) return;
    const menu = this.menuOf(element);
    if (menu) this.enter(menu, element);
  }

  private menuOf(element: Element) {
    const known = this.known.get(element);
    if (known !== undefined) return known?.item.isConnected ? known : null;
    let found: Menu | null = null;
    const chain: Element[] = [element];
    for (let at = element.parentElement, up = 0; at && up < 4 && !found && !/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(at.tagName); at = at.parentElement, up++) {
      chain.push(at);
      // One item of a row, not the row itself.
      if (at.getBoundingClientRect().height > 120) break;
      for (const drop of at.children) {
        if (!(drop instanceof HTMLElement) || drop.contains(element) || !drop.querySelector('a,button')) continue;
        const { position, display, visibility, opacity } = getComputedStyle(drop);
        const hidden = display === 'none' || visibility === 'hidden' || parseFloat(opacity) < 0.05;
        if (hidden && (position === 'absolute' || position === 'fixed')) found = { item: at as HTMLElement, drop, chain: [...chain] };
      }
    }
    this.known.set(element, found);
    return found;
  }

  private enter(menu: Menu, element: Element) {
    if (this.menu) this.leave();
    this.rules();
    const looks = () => {
      const { display, visibility, opacity } = getComputedStyle(menu.drop);
      return `${display} ${visibility} ${opacity} ${menu.drop.getAnimations().length}`;
    };
    const was = looks();
    for (const one of menu.chain) one.setAttribute(MARK, '');
    tell(menu, element, true);
    this.menu = menu;
    if (looks() !== was) return this.changed();
    // One that a script opens may take a moment. Where nothing comes it opens some other way, and is left alone.
    window.setTimeout(() => {
      if (this.menu !== menu) return;
      if (looks() !== was) return this.changed();
      this.known.set(element, null);
      this.leave(false);
    }, 90);
  }

  private leave(shown = true) {
    clearTimeout(this.going);
    this.going = 0;
    const { menu } = this;
    if (!menu) return;
    this.menu = null;
    for (const one of menu.chain) one.removeAttribute(MARK);
    tell(menu, menu.chain[0], false);
    if (shown) this.changed();
  }

  /** The page's rules for `:hover`, once more for the attribute. */
  private rules() {
    if (this.sheet) return;
    const text = (rule: CSSRule): string => {
      const { cssText } = rule;
      if (!HOVER.test(cssText)) return '';
      const within = (rule as CSSGroupingRule).cssRules;
      if (within?.length && !('selectorText' in rule)) return `${cssText.slice(0, cssText.indexOf('{') + 1)}${[...within].map(text).join('\n')}}`;
      return cssText.replace(HOVERS, `[${MARK}]`);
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
    document.adoptedStyleSheets = [...document.adoptedStyleSheets, this.sheet];
  }

  dispose() {
    this.leave(false);
    if (this.sheet) document.adoptedStyleSheets = document.adoptedStyleSheets.filter((sheet) => sheet !== this.sheet);
  }
}

const HOVER = /(?<!\\):hover\b/;
const HOVERS = /(?<!\\):hover\b/g;

/** For menus that a script opens. */
function tell({ item }: Menu, element: Element, on: boolean) {
  const box = element.getBoundingClientRect();
  const how = { bubbles: true, cancelable: true, composed: true, view: window, clientX: box.x + box.width / 2, clientY: box.y + box.height / 2, relatedTarget: on ? null : document.body };
  const pointer = { ...how, pointerId: 1, pointerType: 'mouse', isPrimary: true };
  if (on) {
    element.dispatchEvent(new PointerEvent('pointerover', pointer));
    item.dispatchEvent(new PointerEvent('pointerenter', { ...pointer, bubbles: false }));
    element.dispatchEvent(new MouseEvent('mouseover', how));
    item.dispatchEvent(new MouseEvent('mouseenter', { ...how, bubbles: false }));
    return;
  }
  element.dispatchEvent(new PointerEvent('pointerout', pointer));
  item.dispatchEvent(new PointerEvent('pointerleave', { ...pointer, bubbles: false }));
  element.dispatchEvent(new MouseEvent('mouseout', how));
  item.dispatchEvent(new MouseEvent('mouseleave', { ...how, bubbles: false }));
}
