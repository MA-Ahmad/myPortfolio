/**
 * What a page opens over itself: a window with a form, a picture shown large, a menu that fills the screen, a
 * drawer. It isn't part of the page and has no place on the sheet, so the real one is shown above it, flat and in
 * full working order. That takes a popover, which stands over everything whatever its z-index; the site's own
 * element stays where it is in the page, so closing it is the site's own doing as well.
 */

/** What the browser itself gives a popover, where the site says nothing. */
const GIVEN = ['top', 'right', 'bottom', 'left', 'width', 'height', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width', 'border-top-style', 'border-right-style', 'border-bottom-style', 'border-left-style', 'overflow-x', 'overflow-y', 'color', 'background-color'];
const ASKS = '[role=dialog],[role=alertdialog],[aria-modal=true]';
/** Where on the screen one is looked for: a drawer may stand at any side. */
const SPOTS = [[0.5, 0.5], [0.12, 0.5], [0.88, 0.5], [0.5, 0.12], [0.5, 0.88]];

export class Fronts {
  private up = new Map<HTMLElement, string[]>();
  /** What lay over the page before the visitor did anything. */
  private before = new Map<HTMLElement, boolean>();
  private timers: number[] = [];
  private beat = 0;

  constructor(private host: HTMLElement) {}

  get open() {
    return this.up.size > 0;
  }

  /** Whether a change to the page is only ours. */
  own = (record: MutationRecord) => record.attributeName === 'style' && this.up.has(record.target as HTMLElement);

  /** Called just before a press or a key reaches the page: what lies over it a moment later was opened by that. */
  expect() {
    if (!('showPopover' in this.host)) return;
    if (!this.open) {
      this.before = new Map();
      this.before = this.over();
      // Windows that lay in one of those already are none that were opened.
      this.before = new Map([...this.over(), ...this.before]);
      this.from = location.pathname;
    }
    this.timers.forEach(clearTimeout);
    this.timers = [20, 90, 200, 400, 800, 1500].map((wait) => window.setTimeout(this.look, wait));
  }

  /** The layers fixed over the page, from the lowest to the topmost, and whether each fills the window or asks for an answer. */
  private over() {
    const large = new Set<HTMLElement>();
    const found: HTMLElement[] = [];
    for (const [x, y] of SPOTS) {
      let last = -1;
      for (const element of document.elementsFromPoint(innerWidth * x, innerHeight * y).reverse()) {
        if (element === this.host || element === document.body || element === document.documentElement) continue;
        let root: HTMLElement | null = null;
        let fills = false;
        for (let at: Element | null = element; at && at !== document.body; at = at.parentElement) {
          if (!(at instanceof HTMLElement) || getComputedStyle(at).position !== 'fixed') continue;
          root = at;
          const { width, height } = at.getBoundingClientRect();
          fills ||= width > innerWidth * 0.7 && height > innerHeight * 0.7;
        }
        // On a page that is a desk of windows, a new one lies over the others without being held to the window.
        for (let at: Element | null = root && !this.before.has(root) ? null : element; at && at !== document.body; at = at.parentElement) if (at !== root && this.pane(at)) [root, fills] = [at as HTMLElement, true];
        if (!root || root.hasAttribute('data-curved-3d-ignore')) continue;
        if (fills || root.matches(ASKS) || root.querySelector(ASKS)) large.add(root);
        const at = found.indexOf(root);
        if (at >= 0) last = Math.max(last, at);
        else found.splice(++last, 0, root);
      }
    }
    const seen = found.filter((root) => {
      const { opacity, visibility } = getComputedStyle(root);
      return visibility === 'visible' && parseFloat(opacity) > 0.004;
    });
    return new Map(seen.map((root) => [root, large.has(root)]));
  }

  private pane(at: Element) {
    if (!(at instanceof HTMLElement)) return false;
    const { position, zIndex } = getComputedStyle(at);
    if (position !== 'absolute' || !(parseInt(zIndex, 10) > 0)) return false;
    const { width, height, left, top } = at.getBoundingClientRect();
    // A shade over another window is none.
    if (!at.textContent!.trim() && !at.querySelector('iframe,img,video,canvas')) return false;
    // One that scrolls by itself is read onto the sheet instead.
    if ([...at.querySelectorAll('div,main,section')].slice(0, 60).some((one) => one.scrollHeight > one.clientHeight + 40 && one.clientHeight > innerHeight * 0.45 && /auto|scroll/.test(getComputedStyle(one).overflowY))) return false;
    return width > innerWidth * 0.4 && width < innerWidth * 0.97 && height > innerHeight * 0.45 && height < innerHeight * 0.97 && left > -1 && top > -1 && left + width < innerWidth + 1 && top + height < innerHeight + 1;
  }

  private from = '';
  /** Another page of the site that is all one layer over the window, with the page before it gone: that one belongs on the sheet. */
  private page(root: HTMLElement) {
    if (location.pathname === this.from) return false;
    const { width, height } = root.getBoundingClientRect();
    if (width < innerWidth * 0.98 || height < innerHeight * 0.98) return false;
    const said = (at: Element) => (at as HTMLElement).innerText?.trim().length ?? 0;
    return said(document.body) - said(root) < 40;
  }

  private look = () => {
    const now = this.over();
    // A bar with a menu in it goes back on the sheet once that is closed.
    for (const root of [...this.up.keys()]) if (!root.isConnected || !now.has(root) || (this.before.has(root) && !now.get(root))) this.lower(root);
    for (const root of [...this.up.keys()]) if (this.page(root)) this.lower(root);
    const fresh = [...now].filter(([root, large]) => !this.page(root) && (!this.before.has(root) || (large && !this.before.get(root))));
    if (this.open || fresh.some(([, large]) => large)) for (const [root] of fresh) if (!this.up.has(root)) this.lift(root);
    if (this.open && !this.beat) this.beat = window.setInterval(this.look, 120);
    if (!this.open) this.rest();
  };

  private rest() {
    clearInterval(this.beat);
    this.beat = 0;
  }

  private lift(root: HTMLElement) {
    // One the browser has put on top already, such as a dialog.
    if (root.hasAttribute('popover') || root.matches(':modal')) return;
    const style = getComputedStyle(root);
    const had = GIVEN.map((name) => style.getPropertyValue(name));
    const was = root.getBoundingClientRect();
    const free = style.position === 'absolute';
    root.setAttribute('popover', 'manual');
    try {
      root.showPopover();
    } catch {
      root.removeAttribute('popover');
      return;
    }
    const ours: string[] = [];
    // Only where the site left it open does the browser's own show through; a place or size the site didn't give was "auto".
    for (const [i, name] of GIVEN.entries()) {
      if (style.getPropertyValue(name) === had[i] || root.style.getPropertyValue(name)) continue;
      root.style.setProperty(name, i < 6 ? 'auto' : had[i], 'important');
      ours.push(name);
    }
    const is = root.getBoundingClientRect();
    // Up there it no longer stands in what held it on the page.
    if (free && Math.abs(is.left - was.left) + Math.abs(is.top - was.top) + Math.abs(is.width - was.width) + Math.abs(is.height - was.height) > 2)
      for (const [name, value] of [['left', was.left], ['top', was.top], ['width', was.width], ['height', was.height]] as const) {
        root.style.setProperty(name, `${value}px`, 'important');
        ours.push(name);
      }
    this.up.set(root, ours);
  }

  private lower(root: HTMLElement) {
    for (const name of this.up.get(root) ?? []) root.style.removeProperty(name);
    if (root.matches(':popover-open')) root.hidePopover();
    root.removeAttribute('popover');
    this.up.delete(root);
  }

  /** Leaves what is open to the page itself. */
  dispose() {
    this.timers.forEach(clearTimeout);
    this.rest();
    for (const root of [...this.up.keys()]) this.lower(root);
  }
}
