import type { Settings } from './settings';

/** Whatever a page scrolls in: usually its window, on some sites a box that fills it. */
export class Scroller {
  readonly root: HTMLElement;
  readonly inner: boolean;
  private win: Window;
  private page: HTMLElement;

  constructor(
    private doc: Document,
    settings: Pick<Settings, 'scroller'>
  ) {
    this.win = doc.defaultView!;
    this.page = doc.documentElement;
    const asked = settings.scroller ? doc.querySelector<HTMLElement>(settings.scroller) : null;
    const found = asked ?? this.find();
    this.inner = !!found && found !== doc.documentElement && found !== doc.body;
    this.root = this.inner ? found! : doc.body;
  }

  private find() {
    const { page, doc, win } = this;
    if (page.scrollHeight > page.clientHeight + 40) return null;
    let best: HTMLElement | null = null;
    for (const element of doc.body.querySelectorAll<HTMLElement>('*')) {
      if (element.scrollHeight < element.clientHeight + 200 || element.clientHeight < win.innerHeight * 0.6 || element.clientWidth < win.innerWidth * 0.5) continue;
      if (!/auto|scroll/.test(win.getComputedStyle(element).overflowY)) continue;
      if (!best || element.scrollHeight > best.scrollHeight) best = element;
    }
    return best;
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
