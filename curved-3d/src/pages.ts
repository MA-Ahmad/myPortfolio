import type { Pictures } from './paint';
import { type Source, readPages } from './read';
import { Scroller } from './scroller';
import type { Settings } from './settings';

/** Loads the pictures a page keeps for later, whose room on it is only known once they are there. */
export async function fetchLate(doc: Document, patience: number) {
  const late = [...doc.images].filter((image) => image.loading === 'lazy' && !image.naturalWidth && !(image.getAttribute('width') && image.getAttribute('height')) && image.getClientRects().length);
  if (!late.length) return;
  for (const image of late) image.loading = 'eager';
  await Promise.race([Promise.all(late.map((image) => image.decode().catch(() => {}))), pause(patience)]);
}

const pause = (ms: number) => new Promise((done) => setTimeout(done, ms));

/** How much of a page is out of sight inside parts that scroll by themselves. */
function overflow(doc: Document, content?: string) {
  const { innerWidth, innerHeight } = doc.defaultView!;
  let most = 0;
  for (const element of ((content && doc.querySelector(content)) || doc.body).querySelectorAll<HTMLElement>('*')) {
    const hidden = element.scrollHeight - element.clientHeight;
    if (hidden <= most || element.clientWidth < innerWidth * 0.4 || element.clientHeight < innerHeight * 0.3) continue;
    if (/auto|scroll/.test(doc.defaultView!.getComputedStyle(element).overflowY)) most = hidden;
  }
  return most;
}

/**
 * Opens the site's other pages out of sight, each in a frame the size of the window, so they can be
 * read and set below the first. The frames stay while the sheet is up, as their fonts and films live there.
 */
export class Pages {
  readonly missing: string[] = [];
  private joined: { frame: HTMLIFrameElement; name?: string; settings: Settings; more: number }[] = [];
  private ready: Promise<void> | null = null;

  constructor(
    private settings: Settings,
    private place: () => HTMLElement
  ) {}
  private host: HTMLElement | null = null;

  open() {
    return (this.ready ??= this.load());
  }

  private async load() {
    const { pages = [], dark, width, picture } = this.settings;
    if (!pages.length) return;
    const host = (this.host = this.place());
    const opened = await Promise.all(
      pages.map(async (page) => {
        const { at, name, open, settings = {} } = typeof page === 'string' ? { at: page } : page;
        const frame = document.createElement('iframe');
        frame.setAttribute('scrolling', 'no');
        frame.setAttribute('aria-hidden', 'true');
        frame.tabIndex = -1;
        frame.dataset.curved3dPage = '';
        frame.style.cssText = `position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;
        const loaded = new Promise((done) => frame.addEventListener('load', done, { once: true }));
        frame.src = at;
        host.append(frame);
        await Promise.race([loaded, pause(9000)]);
        const doc = frame.contentDocument;
        if (!doc?.body?.childElementCount) {
          this.missing.push(at);
          frame.remove();
          return null;
        }
        await Promise.race([doc.fonts.ready, pause(1500)]);
        await Promise.all([pause(350), fetchLate(doc, 2500)]);
        if (open) {
          const button = doc.querySelector<HTMLElement>(open);
          if (button) button.click();
          else this.missing.push(`${at} ${open}`);
          await pause(1400);
        }
        // A part that scrolls inside a screen-high page gets a taller screen, so all of it shows.
        let more = 0;
        for (let i = 0; i < 3; i++) {
          const hidden = overflow(doc, settings.content);
          if (hidden < 8 || more > 6000) break;
          more += hidden;
          frame.style.height = `${window.innerHeight + more}px`;
          await pause(500);
        }
        return { frame, more, name: name ?? (doc.querySelector('h1')?.textContent?.trim() || doc.title), settings: { dark, width, picture, ...settings } };
      })
    );
    this.joined = opened.filter((page) => page !== null);
  }

  resize() {
    for (const { frame, more } of this.joined) {
      frame.style.width = `${document.documentElement.clientWidth}px`;
      frame.style.height = `${window.innerHeight + more}px`;
    }
  }

  read(scroller: Scroller, pictures: Pictures) {
    const { settings, joined } = this;
    const sources: Source[] = [{ doc: document, scroller, settings, first: true, last: !joined.length, name: settings.name }];
    joined.forEach(({ frame, name, settings: own }, i) => {
      const doc = frame.contentDocument!;
      sources.push({ doc, scroller: new Scroller(doc, own), settings: own, first: false, last: i === joined.length - 1, name });
    });
    return readPages(sources, pictures);
  }

  close() {
    for (const { frame } of this.joined) frame.remove();
    this.host?.remove();
    this.host = null;
    this.joined = [];
    this.ready = null;
  }
}
