/**
 * Reads the live home page into a display list: what to paint and where, in page coordinates, plus
 * which parts stand up off the sheet, what can be clicked and where the sections are. The page
 * itself is not cloned or changed; it is read in its dark colours whatever mode it is in.
 */

export type Box = { x: number; y: number; w: number; h: number };
type Clip = Box & { r: number };
type Common = Box & { clips: Clip[]; alpha: number };
type Side = { width: number; color: string; dashed: boolean };

export type Op =
  | (Common & { kind: 'fill'; color: string; r: number })
  | (Common & { kind: 'ring'; color: string; r: number; width: number })
  | (Common & { kind: 'sides'; sides: [Side, Side, Side, Side] })
  | (Common & { kind: 'stripes'; color: string })
  | (Common & { kind: 'image'; src: string; fit: 'cover' | 'contain' | 'fill' | 'tile'; r: number; filter: string })
  | (Common & { kind: 'text'; text: string; font: string; color: string; spacing: string; baseline: number; underline: boolean });

export type Solid = Box & {
  r: number;
  /** Height of its top above the sheet, and of the surface it stands on. */
  top: number;
  base: number;
  /** The middle of the outermost piece it stands on, so a stack rises as one. */
  cy: number;
  kind: string;
  link: number;
};

export type Letter = { char: string; x: number; baseline: number; size: number; lift: number; cy: number };
/** `shade` is the grey it is printed in, 0 to 1. */
export type Day = Box & { level: number; date: string; shade: number };
export type Link = Box & { element: HTMLElement };
export type Section = Box & { key: string; name: string; targets: { x: number; y: number; h: number }[] };
export type Note = { text: string; x: number; y: number; h: number; side: -1 | 1; link: number };

export type Scan = {
  /** The column's left edge on screen, and its size. */
  left: number;
  width: number;
  height: number;
  /** Width of the hatched gutter either side of the column. */
  gutter: number;
  background: string;
  /** The same, as red, green and blue from 0 to 1. */
  ground: [number, number, number];
  ops: Op[];
  solids: Solid[];
  letters: Letter[];
  days: Day[];
  links: Link[];
  sections: Section[];
  notes: Note[];
  /** How long each job lasted, for the towers beside it. */
  jobs: { y: number; years: string }[];
  mark: Box | null;
  logo: Box | null;
};

/** What stands up, and how far. Earlier rules win; a rule's pieces may sit on another's. */
const RISES: [kind: string, selector: string, lift: number][] = [
  ['avatar', '[data-spider-avatar]', 8],
  ['card', '#product .rounded-xl.grid', 7],
  ['button', '#product a.rounded-lg', 5],
  ['cover', '#blocks li .rounded-xl.overflow-hidden', 6],
  ['social', '[data-preview-group] a', 5],
  ['pill', '#stack li > span', 5],
  ['tag', '[data-slot="tag"]', 3],
  ['tile', '[data-slot="icon-tile"]', 4],
  ['button', 'main a.bg-muted, main button.bg-muted', 5]
];

const TITLES: [selector: string, lift: number][] = [
  ['h1', 5],
  ['[data-slot="panel-title"] > a', 5]
];

/** Drawn as real solids instead, or not part of the page. */
const SKIP =
  'script,style,template,noscript,canvas,model-viewer,iframe,video,.sr-only,[data-redraw-skip],[data-redraw-rails],.guide-rails';

const clear = (color: string) => !color || color === 'transparent' || /[,/]\s*0(\.0+)?\)$/.test(color);

/** Reads the page as it looks in dark mode, without a frame of it showing. */
function inDark<T>(read: () => T): T {
  const root = document.documentElement;
  if (root.classList.contains('dark')) return read();
  const still = document.createElement('style');
  still.textContent = '*,*::before,*::after{transition:none!important}';
  document.head.append(still);
  root.classList.remove('light');
  root.classList.add('dark');
  try {
    return read();
  } finally {
    root.classList.remove('dark');
    root.classList.add('light');
    void getComputedStyle(root).color;
    still.remove();
  }
}

export const scanPage = (): Scan | null => inDark(scan);

function scan(): Scan | null {
  const scope = document.querySelector<HTMLElement>('[data-redraw-scope]');
  const frame = scope?.querySelector<HTMLElement>('main .site-frame');
  const footer = scope?.querySelector<HTMLElement>('footer');
  if (!scope || !frame || !footer) return null;

  const frameBox = frame.getBoundingClientRect();
  const left = frameBox.left;
  const width = frameBox.width;
  const scrollY = window.scrollY;

  const boxOf = (rect: DOMRect): Box => ({
    x: rect.left - left,
    y: rect.top + scrollY,
    w: rect.width,
    h: rect.height
  });

  const back: Op[] = [];
  const ops: Op[] = [];
  const links: Link[] = [];
  const letters: Letter[] = [];
  const days: Day[] = [];
  const solids: Solid[] = [];
  const solidOf = new Map<Element, Solid>();

  const liftOf = new Map<Element, [string, number]>();
  for (const [kind, selector, lift] of RISES) {
    for (const element of scope.querySelectorAll(selector)) {
      if (!liftOf.has(element) && !footer.contains(element)) liftOf.set(element, [kind, lift]);
    }
  }
  const titleOf = new Map<Element, number>();
  for (const [selector, lift] of TITLES) {
    for (const element of scope.querySelectorAll(selector)) titleOf.set(element, lift);
  }

  const pseudo = (element: Element, which: '::before' | '::after', clips: Clip[]) => {
    const style = getComputedStyle(element, which);
    if (style.content === 'none' || style.content === 'normal' || style.position !== 'absolute') return;
    if (style.display === 'none') return;
    const host = boxOf(element.getBoundingClientRect());
    const own = getComputedStyle(element);
    const w = parseFloat(style.width);
    const h = parseFloat(style.height);
    if (!w || !h) return;
    const x = host.x + parseFloat(own.borderLeftWidth) + (parseFloat(style.left) || 0);
    const y = host.y + parseFloat(own.borderTopWidth) + (parseFloat(style.top) || 0);
    const common = { x, y, w, h, clips, alpha: parseFloat(style.opacity) };
    if (style.backgroundImage.startsWith('repeating-linear-gradient')) {
      const color = /(?:rgba?|oklab|oklch|color)\([^)]*\)/.exec(style.backgroundImage)?.[0];
      if (color) back.push({ ...common, kind: 'stripes', color });
    } else if (!clear(style.backgroundColor)) {
      (style.zIndex === '-1' ? back : ops).push({ ...common, kind: 'fill', color: style.backgroundColor, r: 0 });
    }
  };

  const walk = (element: Element, clips: Clip[], alpha: number, solid: Solid | null, link: number, mark: string) => {
    if (element.matches(SKIP)) return;
    const style = getComputedStyle(element);
    if (style.display === 'none') return;
    const media = element instanceof HTMLImageElement;
    // Something animating in is read as if it had arrived; pictures may be waiting on their intro.
    const inline = (element as HTMLElement).style?.opacity;
    const opacity = media || inline ? 1 : parseFloat(style.opacity);
    if (opacity < 0.03) return;
    alpha *= opacity;
    const box = boxOf(element.getBoundingClientRect());
    const visible = style.visibility !== 'hidden' || media;
    const radius = Math.min(parseFloat(style.borderTopLeftRadius) || 0, box.w / 2, box.h / 2);
    const target = style.position === 'absolute' && style.zIndex === '-1' ? back : ops;

    if (element instanceof HTMLAnchorElement || element instanceof HTMLButtonElement) {
      // A link stretched over its card by a child covers all of it.
      const stretched = element.querySelector(':scope > span.absolute.inset-0');
      const area = stretched ? boxOf(stretched.getBoundingClientRect()) : box;
      if (area.w > 1 && area.h > 1) link = links.push({ ...area, element: element as HTMLElement }) - 1;
    }

    const rise = liftOf.get(element);
    if (rise && box.w > 2 && box.h > 2) {
      const base = solid?.top ?? 0;
      solid = {
        ...box,
        r: radius,
        base,
        top: base + rise[1],
        cy: solid?.cy ?? box.y + box.h / 2,
        kind: rise[0],
        link
      };
      solids.push(solid);
      solidOf.set(element, solid);
    }
    const title = titleOf.get(element);

    if (element instanceof SVGSVGElement) {
      if (element.querySelector('rect[data-date]')) return readCalendar(element, clips);
      if (element.closest('figure') && element.querySelector('radialGradient')) return;
      if (box.w > 0 && visible) {
        target.push({ ...box, kind: 'image', src: serialize(element, style), fit: 'fill', r: 0, filter: 'none', clips, alpha });
      }
      return;
    }

    if (visible && box.w > 0 && box.h > 0) {
      const common = { ...box, clips, alpha };
      if (!clear(style.backgroundColor)) target.push({ ...common, kind: 'fill', color: style.backgroundColor, r: radius });
      const picture = /^url\("(.*)"\)$/.exec(style.backgroundImage)?.[1];
      if (picture) target.push({ ...common, kind: 'image', src: picture, fit: 'tile', r: radius, filter: 'none' });
      if (media) {
        const src = element.currentSrc || element.src;
        const fit = style.objectFit === 'cover' ? 'cover' : style.objectFit === 'contain' ? 'contain' : 'fill';
        // The product's still is stood up as the model itself.
        if (mark !== 'logo') target.push({ ...common, kind: 'image', src, fit, r: radius, filter: style.filter });
      }
      borders(style, common, radius, target);
    }

    if (style.overflowX !== 'visible' || style.overflowY !== 'visible') {
      clips = [...clips, { ...box, r: radius }];
    }

    pseudo(element, '::before', clips);
    for (const child of element.childNodes) {
      if (child instanceof Text) {
        if (visible) readText(child, element, style, clips, alpha, title ?? 0, solid);
      } else if (child instanceof Element) {
        walk(child, clips, alpha, solid, link, child.matches('#product img[loading="lazy"]') ? 'logo' : '');
      }
    }
    pseudo(element, '::after', clips);
  };

  const readText = (
    node: Text,
    parent: Element,
    style: CSSStyleDeclaration,
    clips: Clip[],
    alpha: number,
    lift: number,
    solid: Solid | null
  ) => {
    const text = node.data;
    if (!text.trim()) return;
    const font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const metrics = fontMetrics(font);
    const range = document.createRange();
    const spacing = style.letterSpacing === 'normal' ? '0px' : style.letterSpacing;
    const size = parseFloat(style.fontSize);
    const upper = style.textTransform === 'uppercase';
    const pieces = lift || (spacing !== '0px' && !canSpace()) ? /\S/gu : /\S+/gu;
    const parentBox = boxOf(parent.getBoundingClientRect());
    for (const match of text.matchAll(pieces)) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const rect = range.getClientRects()[0];
      if (!rect || !rect.width) continue;
      const box = boxOf(rect);
      const baseline = box.y + (box.h - metrics.ascent - metrics.descent) / 2 + metrics.ascent;
      ops.push({
        ...box,
        kind: 'text',
        text: upper ? match[0].toUpperCase() : match[0],
        font,
        color: style.color,
        spacing: pieces.source === '\\S' ? '0px' : spacing,
        baseline,
        underline: style.textDecorationLine.includes('underline'),
        clips,
        alpha
      });
      if (lift) {
        letters.push({ char: match[0], x: box.x, baseline, size, lift, cy: solid?.cy ?? parentBox.y + parentBox.h / 2 });
      }
    }
  };

  const greys = new Map<string, number>();
  const readCalendar = (svg: SVGSVGElement, clips: Clip[]) => {
    const within = clips.at(-1);
    const seen = (box: Box) => !within || (box.x >= within.x - 1 && box.x + box.w <= within.x + within.w + 1);
    for (const rect of svg.querySelectorAll<SVGRectElement>('rect[data-date]')) {
      const box = boxOf(rect.getBoundingClientRect());
      if (!seen(box)) continue;
      const style = getComputedStyle(rect);
      ops.push({ ...box, kind: 'fill', color: style.fill, r: 0, clips, alpha: parseFloat(style.fillOpacity) });
      const print = `${style.fill}|${style.fillOpacity}`;
      if (!greys.has(print)) {
        greys.set(print, toRgb(style.fill, parseFloat(style.fillOpacity), getComputedStyle(scope).backgroundColor)[1]);
      }
      days.push({ ...box, level: Number(rect.dataset.level), date: rect.dataset.date ?? '', shade: greys.get(print)! });
    }
    for (const label of svg.querySelectorAll('text')) {
      const box = boxOf(label.getBoundingClientRect());
      const style = getComputedStyle(label);
      const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const baseline = box.y + fontMetrics(font).ascent;
      ops.push({ ...box, kind: 'text', text: label.textContent ?? '', font, color: style.fill, spacing: '0px', baseline, underline: false, clips, alpha: 1 });
    }
  };

  const column: Clip = { x: 0, y: -10, w: width, h: 1e6, r: 0 };
  // The site's bar stays off the sheet: its links are in the section list and on the flat page.
  for (const root of [scope.querySelector('main')!, footer]) walk(root, [column], 1, null, -1, '');

  const height = boxOf(footer.getBoundingClientRect());
  const find = (selector: string) => {
    const element = scope.querySelector(selector);
    if (!element) return null;
    const box = boxOf(element.getBoundingClientRect());
    return box.w > 0 ? box : null;
  };

  return {
    left,
    width,
    height: height.y + (footer.firstElementChild?.getBoundingClientRect().height ?? height.h),
    gutter: window.innerWidth >= 768 ? 24 : 8,
    background: getComputedStyle(scope).backgroundColor,
    ground: toRgb(getComputedStyle(scope).backgroundColor),
    ops: [...back, ...ops],
    solids,
    letters,
    days,
    links,
    sections: readSections(scope, boxOf, solidOf, width, days),
    notes: readNotes(scope, boxOf, solidOf, width, links),
    jobs: [...scope.querySelectorAll('#experience [id^="experience-"]')].flatMap((job) => {
      const box = boxOf(job.getBoundingClientRect());
      const years = /(\d+)y/.exec(job.querySelector('dl')?.textContent ?? '')?.[1];
      return box.h > 0 && years ? [{ y: box.y + box.h / 2, years }] : [];
    }),
    mark: find('main figure svg'),
    logo: find('#product img[loading="lazy"]')
  };
}

function borders(style: CSSStyleDeclaration, common: Common, radius: number, target: Op[]) {
  const side = (name: 'Top' | 'Right' | 'Bottom' | 'Left'): Side => ({
    width: style[`border${name}Style`] === 'none' || clear(style[`border${name}Color`]) ? 0 : parseFloat(style[`border${name}Width`]),
    color: style[`border${name}Color`],
    dashed: style[`border${name}Style`] === 'dashed'
  });
  const sides: [Side, Side, Side, Side] = [side('Top'), side('Right'), side('Bottom'), side('Left')];
  const even = sides.every((s) => s.width === sides[0].width && s.color === sides[0].color && !s.dashed);
  if (even && sides[0].width) {
    target.push({ ...common, kind: 'ring', color: sides[0].color, r: radius, width: sides[0].width });
  } else if (sides.some((s) => s.width)) {
    target.push({ ...common, kind: 'sides', sides });
  }

  // Rings are box shadows with no offset and no blur; soft shadows are left to the scene's light.
  for (const shadow of style.boxShadow.split(/,(?![^(]*\))/)) {
    const color = /(?:rgba?|oklab|oklch|color)\([^)]*\)/.exec(shadow)?.[0];
    const [x, y, blur, spread] = (shadow.replace(color ?? '', '').match(/-?[\d.]+px/g) ?? []).map(parseFloat);
    if (!color || clear(color) || x || y || blur || !spread) continue;
    const out = shadow.includes('inset') ? 0 : spread;
    target.push({
      ...common,
      x: common.x - out,
      y: common.y - out,
      w: common.w + out * 2,
      h: common.h + out * 2,
      kind: 'ring',
      color,
      r: radius + out,
      width: spread
    });
  }
}

let probe: CanvasRenderingContext2D | null = null;
const metricsOf = new Map<string, { ascent: number; descent: number }>();
function fontMetrics(font: string) {
  let found = metricsOf.get(font);
  if (!found) {
    probe ??= document.createElement('canvas').getContext('2d')!;
    probe.font = font;
    const measured = probe.measureText('Hg');
    found = { ascent: measured.fontBoundingBoxAscent, descent: measured.fontBoundingBoxDescent };
    metricsOf.set(font, found);
  }
  return found;
}

/** Any CSS colour as numbers, by painting one pixel: as seen over `under`, if it lets that through (in itself or by `alpha`). */
function toRgb(color: string, alpha = 1, under = '#000'): [number, number, number] {
  probe ??= document.createElement('canvas').getContext('2d')!;
  probe.globalAlpha = 1;
  probe.fillStyle = under;
  probe.fillRect(0, 0, 1, 1);
  probe.globalAlpha = alpha;
  probe.fillStyle = color;
  probe.fillRect(0, 0, 1, 1);
  const { data } = probe.getImageData(0, 0, 1, 1);
  return [data[0] / 255, data[1] / 255, data[2] / 255];
}

const canSpace = () => 'letterSpacing' in CanvasRenderingContext2D.prototype;

const PAINT = ['fill', 'stroke', 'stroke-width', 'opacity', 'fill-opacity', 'stroke-linecap', 'stroke-linejoin'];

/** An inline icon as a picture of its own, with its colours written in. */
function serialize(svg: SVGSVGElement, style: CSSStyleDeclaration) {
  const copy = svg.cloneNode(true) as SVGSVGElement;
  const from = [svg, ...svg.querySelectorAll('*')];
  const to = [copy, ...copy.querySelectorAll('*')];
  from.forEach((element, i) => {
    const computed = getComputedStyle(element);
    to[i].removeAttribute('class');
    to[i].setAttribute('style', PAINT.map((name) => `${name}:${computed.getPropertyValue(name)}`).join(';'));
  });
  const { width, height } = { width: parseFloat(style.width) || 16, height: parseFloat(style.height) || 16 };
  if (!copy.hasAttribute('viewBox')) copy.setAttribute('viewBox', `0 0 ${width} ${height}`);
  // Large enough to stay sharp near the bottom of the screen in browsers that rasterize it once.
  copy.setAttribute('width', String(width * 4));
  copy.setAttribute('height', String(height * 4));
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`;
}

type BoxOf = (rect: DOMRect) => Box;

function readSections(scope: Element, boxOf: BoxOf, solidOf: Map<Element, Solid>, width: number, days: Day[]): Section[] {
  const sections: Section[] = [];
  const add = (key: string, name: string, from: Element | null, to: Element | null, picks: Element[]) => {
    if (!from || !to) return;
    const a = boxOf(from.getBoundingClientRect());
    const b = boxOf(to.getBoundingClientRect());
    // Only what stands by the near edge: a wire to anything further would cross the text.
    const targets = picks
      .map((element) => ({ box: boxOf(element.getBoundingClientRect()), solid: solidOf.get(element) }))
      .filter(({ box }) => box.w > 0)
      .map(({ box, solid }) => ({ x: box.x - width / 2, y: box.y + (solid && solid.r < solid.h / 3 ? Math.min(14, box.h / 2) : box.h / 2), h: solid?.top ?? 0 }))
      .filter((target) => target.x < -width / 4);
    sections.push({ key, name, x: 0, y: a.y, w: width, h: b.y + b.h - a.y, targets });
  };
  const all = (selector: string) => [...scope.querySelectorAll(selector)];
  const profile = scope.querySelector('[data-spider-unclip]');
  const calendar = scope.querySelector('rect[data-date]')?.closest('section') ?? null;
  const overview = [...scope.querySelectorAll('main section')].filter((s) => !s.id && s !== calendar).at(-1) ?? profile;
  add('intro', 'Intro', profile, overview, all('[data-spider-avatar], [data-preview-group] li:first-child a, main [data-slot="panel-body"] [data-slot="icon-tile"]').slice(0, 5));
  if (days.length) {
    add('github', 'GitHub', calendar, calendar, []);
    const first = days[0];
    sections.at(-1)!.targets = [0.5, 3.5, 6.5].map((row) => ({ x: first.x - width / 2, y: first.y + row * (first.h + 2), h: 0 }));
  }
  const NAMES = { product: 'Product', blocks: 'Blocks', stack: 'Stack', experience: 'Experience', education: 'Education', projects: 'Projects' };
  const PICKS: Record<string, string> = {
    product: '#product .rounded-xl.grid',
    blocks: '#blocks li .rounded-xl.overflow-hidden',
    stack: '#stack [id^="stack-"]',
    experience: '#experience [data-slot="icon-tile"]',
    education: '#education [data-slot="icon-tile"]',
    projects: '#projects [data-slot="icon-tile"]'
  };
  for (const [key, name] of Object.entries(NAMES)) {
    const section = scope.querySelector(`#${key}`);
    add(key, name, section, section, all(PICKS[key]));
  }
  return sections;
}

/** The names that float beside the sheet, each tied to the piece it names. */
function readNotes(scope: Element, boxOf: BoxOf, solidOf: Map<Element, Solid>, width: number, links: Link[]): Note[] {
  const notes: Note[] = [];
  const linkOf = (element: Element | null) => links.findIndex((link) => link.element === element);
  for (const card of scope.querySelectorAll('#blocks li')) {
    const cover = card.querySelector('.rounded-xl.overflow-hidden');
    const title = card.querySelector('h3');
    if (!cover || !title) continue;
    const box = boxOf(cover.getBoundingClientRect());
    const side = box.x + box.w / 2 < width / 2 - 20 ? -1 : 1;
    const solid = solidOf.get(cover);
    notes.push({
      text: title.textContent ?? '',
      x: (side < 0 ? box.x : box.x + box.w) - width / 2,
      y: box.y,
      h: solid?.top ?? 0,
      side,
      link: linkOf(title.querySelector('a'))
    });
  }
  return notes;
}
