/**
 * A scene the page holds still in the window while a long empty stretch goes by, and plays as it does. The sheet
 * stands still with it: of the stretch only the scene itself is on the sheet, and what follows comes right after it.
 * All places are those the page itself would give, from its top, with the scene where its stretch begins.
 */
export type Hold = {
  element: Element;
  /** How far down the page is scrolled when the scene comes to a stop, and for how long it stands. */
  start: number;
  by: number;
  /** Where the scene lies then. */
  from: number;
  to: number;
};

/** How far a scene has moved along with the window when the page is scrolled this far. */
export const run = ({ start, by }: Hold, top: number) => Math.min(by, Math.max(0, top - start));

/** The same by where the page has it now: some go on for longer, with what follows sliding over them. */
export const ran = ({ element, from }: Hold, top: number) => Math.max(0, element.getBoundingClientRect().top + top - from);

/** Where a place on the page is without the empty stretches. */
export const folded = (holds: readonly Hold[], y: number) => holds.reduce((sum, { to, by }) => sum - Math.min(by, Math.max(0, y - to)), y);

/** How far down the sheet is when the page is scrolled this far, and the other way round. */
export const onSheet = (holds: readonly Hold[], top: number) => holds.reduce((sum, hold) => sum - run(hold, top), top);
export const onPage = (holds: readonly Hold[], at: number) => holds.reduce((top, { start, by }) => (top > start ? top + by : top), at);

/** The scene that stands still when the page is scrolled this far. */
export const holding = (holds: readonly Hold[], top: number) => holds.find(({ start, by }) => top >= start && top <= start + by) ?? null;

/** Where in the window something at this place of the sheet is. */
export function inWindow(holds: readonly Hold[], y: number, top: number) {
  for (const hold of holds) {
    if (y < hold.from) break;
    if (y <= hold.to) return y + run(hold, top) - top;
    y += hold.by;
  }
  return y - top;
}

const known = new WeakMap<Element, { size: string; hold: Hold | null }>();

/** Whether anything is written or drawn there. */
const says = (element: Element): boolean => {
  const { width, height } = element.getBoundingClientRect();
  if (element.matches('script,style,template,noscript')) return false;
  if (element.matches('img,video,canvas,svg,iframe') || [...element.childNodes].some((node) => node.nodeType === 3 && (node as Text).data.trim())) return width > 4 && height > 4;
  return [...element.children].some(says);
};

/** That scene, if this is one that sticks to the top of the window in a stretch with nothing else in it. */
export function holdOf(element: HTMLElement, top: number, view: number): Hold | null {
  const parent = element.parentElement!;
  const size = `${Math.round(parent.getBoundingClientRect().height)} ${element.offsetHeight} ${view}`;
  const had = known.get(element);
  const at = parent.getBoundingClientRect().top + top;
  if (had?.size === size) return had.hold && { ...had.hold, ...placed(had.hold, at) };
  const { getComputedStyle } = parent.ownerDocument.defaultView!;
  const style = getComputedStyle(element);
  const stops = parseFloat(style.top);
  let hold: Hold | null = null;
  if (Number.isFinite(stops) && Math.abs(stops) < view * 0.3) {
    // Where it lies of itself.
    const was = element.getAttribute('style');
    element.style.setProperty('position', 'relative', 'important');
    element.style.setProperty('inset', 'auto', 'important');
    const own = element.getBoundingClientRect();
    if (was === null) element.removeAttribute('style');
    else element.setAttribute('style', was);
    const around = getComputedStyle(parent);
    const end = parent.getBoundingClientRect().bottom - parseFloat(around.paddingBottom) - parseFloat(around.borderBottomWidth) - Math.max(0, parseFloat(style.marginBottom));
    const by = Math.round(end - own.bottom);
    if (by > view * 0.5 && ![...parent.children].some((one) => one !== element && one.getBoundingClientRect().bottom > own.bottom + 4 && says(one)))
      hold = { element, start: own.top + top - stops, by, from: own.top + top, to: own.bottom + top };
  }
  known.set(element, { size, hold });
  if (hold) tops.set(element, at);
  return hold;
}

/** Where its stretch began when it was measured: that moves when something above it opens. */
const tops = new WeakMap<Element, number>();
const placed = ({ element, start, from, to }: Hold, at: number) => {
  const by = at - (tops.get(element) ?? at);
  return { start: start + by, from: from + by, to: to + by };
};
