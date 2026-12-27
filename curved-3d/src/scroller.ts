import type { Settings } from './settings';

/** Whatever a page scrolls in: usually its window, on some sites a box that fills it. */
export class Scroller {
  root!: HTMLElement;
  inner!: boolean;
  private win: Window;
  private page: HTMLElement;

  constructor(
    private doc: Document,
    settings: Pick<Settings, 'scroller'>
  ) {
    this.win = doc.defaultView!;
    this.page = doc.documentElement;
    this.look(settings.scroller);
  }

  private look(asked?: string) {
    const { doc } = this;
    const found = (asked ? doc.querySelector<HTMLElement>(asked) : null) ?? this.find();
    // The body may be a box that scrolls within a page that doesn't.
    this.inner = !!found && found !== doc.documentElement && (found !== doc.body || this.bodily());
    this.root = this.inner ? found! : doc.body;
  }

  /** Another page of a site may scroll in another box, or as a whole. True if it is another one now. */
  renew(asked?: string) {
    const { root } = this;
    if (!this.inner && root !== this.doc.body) {
      this.look(asked);
      return true;
    }
    if (this.inner ? root.isConnected && root.scrollHeight > root.clientHeight + 4 && !this.buried(root) : this.page.scrollHeight > this.page.clientHeight + 40) return false;
    this.look(asked);
    return this.root !== root;
  }

  private bodily() {
    const { page, doc, win } = this;
    const { body } = doc;
    return page.scrollHeight <= page.clientHeight + 40 && body.scrollHeight > body.clientHeight + 40 && /auto|scroll/.test(win.getComputedStyle(body).overflowY) && win.getComputedStyle(page).overflowY !== 'visible';
  }

  /** What shows at the middle of it, if that is no part of it: a page may open another box over the first. */
  private buried(box: HTMLElement) {
    const { left, right, top, bottom } = box.getBoundingClientRect();
    const [x, y] = [(Math.max(0, left) + Math.min(this.win.innerWidth, right)) / 2, (Math.max(0, top) + Math.min(this.win.innerHeight, bottom)) / 2];
    const over = this.doc.elementsFromPoint(x, y).find((one) => !one.matches('curved-3d,[data-curved-3d-ignore]'));
    if (!over || box.contains(over) || over.contains(box)) return null;
    for (let at: Element | null = over; at && at !== this.doc.body; at = at.parentElement) if (this.scrolls(at as HTMLElement)) return at as HTMLElement;
    return null;
  }

  private scrolls(element: HTMLElement) {
    const { win } = this;
    if (element.scrollHeight < element.clientHeight + 40 || element.clientHeight < win.innerHeight * 0.6 || element.clientWidth < win.innerWidth * 0.5) return false;
    if (!/auto|scroll/.test(win.getComputedStyle(element).overflowY)) return false;
    // One that waits outside the window, or is put away, is a drawer that is closed.
    const { left, right, top, bottom } = element.getBoundingClientRect();
    if (top > win.innerHeight * 0.6 || bottom < win.innerHeight * 0.4 || left > win.innerWidth * 0.6 || right < win.innerWidth * 0.4) return false;
    return win.getComputedStyle(element).visibility !== 'hidden' && !element.closest('[inert],[aria-hidden=true]');
  }

  private find() {
    const { page, doc } = this;
    if (page.scrollHeight > page.clientHeight + 40) return null;
    let best: HTMLElement | null = null;
    for (const element of doc.body.querySelectorAll<HTMLElement>('*')) {
      if (this.scrolls(element) && (!best || element.scrollHeight > best.scrollHeight)) best = element;
    }
    if (!best) return this.bodily() ? doc.body : null;
    return this.buried(best) ?? best;
  }

  get top() {
    return this.inner ? this.root.scrollTop : this.win.scrollY;
  }
  get width() {
    return this.page.clientWidth;
  }
  /** Height of the window it is seen through. */
  get view() {
    return this.win.innerHeight;
  }
  get height() {
    if (this.inner) return this.root.getBoundingClientRect().top + this.root.scrollHeight;
    return Math.max(this.page.scrollHeight, 200);
  }
  get most() {
    return Math.max(0, this.inner ? this.root.scrollHeight - this.root.clientHeight : this.page.scrollHeight - this.win.innerHeight);
  }

  to(top: number) {
    (this.inner ? this.root : this.win).scrollTo({ top, behavior: 'instant' });
  }
}
