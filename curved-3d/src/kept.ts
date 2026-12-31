import type { Box, Cut, Op, Scan, Solid } from './read';

/**
 * Long pages take what is in a card away once the card is out of sight, and set it back as it nears the
 * window. On the sheet far more is in sight than in the window, so a card that was emptied that way keeps
 * what was last read in it.
 */
type Held = Box & { ops: Op[]; solids: Solid[]; cuts: Cut[]; /** When it was first seen with next to nothing in it. */ bare: number };

const held = new WeakMap<Element, Held>();

const inside = (o: Box, box: Box) => {
  const [x, y] = [o.x + o.w / 2, o.y + o.h / 2];
  return x > box.x && x < box.x + box.w && y > box.y && y < box.y + box.h;
};
/** What a card is made of itself, against what is in it. */
const shell = (o: Box, box: Box) => Math.abs(o.w - box.w) < 8 && Math.abs(o.h - box.h) < 8;

/** Whether something is far larger than the card, as the page's own ground is, with nothing to cut it down to size. */
const beyond = (op: Op, box: Box) => {
  const [y, x] = [Math.max(op.y, ...op.clips.map((c) => c.y)), Math.max(op.x, ...op.clips.map((c) => c.x))];
  const [b, r] = [Math.min(op.y + op.h, ...op.clips.map((c) => c.y + c.h)), Math.min(op.x + op.w, ...op.clips.map((c) => c.x + c.w))];
  return b - y > box.h * 1.6 || r - x > box.w * 1.6;
};

/** Whether it is the card's own by the way the page is built: two parts may lie over each other for a moment, as one tab gives way to the next. */
const owned = (op: Op, card: Element) => {
  const from = op.mover?.element ?? op.element;
  return !from || card.contains(from) || from.contains(card);
};

/** Whether any of it shows inside the card: what is cut off elsewhere may reach in unseen. */
const shows = (op: Op, box: Box) => inside(op, box) && !beyond(op, box) && !shell(op, box) && op.clips.every((c) => c.x < op.x + op.w && c.x + c.w > op.x && c.y < Math.min(op.y + op.h, box.y + box.h) && c.y + c.h > Math.max(op.y, box.y));

function moved<T extends Op>(op: T, dx: number, dy: number): T {
  if (!dx && !dy) return op;
  const by = <B extends Box>(b: B): B => ({ ...b, x: b.x + dx, y: b.y + dy });
  const next = { ...by(op), clips: op.clips.map(by), masks: op.masks?.map(by) } as T;
  if (next.kind === 'text') {
    next.over &&= by(next.over);
    next.baseline += dy;
    next.lines = next.lines.map((line) => ({ ...line, y: line.y + dy }));
  }
  return next;
}

/** Fills the cards of a page just read that were emptied out of sight, and remembers what is in the others. */
export function keep(scan: Pick<Scan, 'ops' | 'solids' | 'cuts'>) {
  const cards = scan.solids.filter((s) => !s.on && (s.kind === 'card' || s.kind === 'tile') && s.w > 80 && s.h > 60);
  for (const card of cards) {
    const mine = (s: Solid | null) => {
      for (; s; s = s.on) if (s === card) return true;
      return false;
    };
    const ops = scan.ops.filter((op) => shows(op, card) && owned(op, card.element));
    const solids = scan.solids.filter((s) => s !== card && mine(s));
    const cuts = scan.cuts.filter((c) => mine(c.on));
    // A part drawn apart is kept as it was drawn last: its own page element will be gone.
    const fresh = () => ({ x: card.x, y: card.y, w: card.w, h: card.h, ops: ops.flatMap((op) => (op.mover?.again ? op.mover.ops : op.mover ? [] : [op])), solids, cuts, bare: 0 });
    const was = held.get(card.element);
    const now = performance.now();
    const much = ops.reduce((sum, op) => sum + (op.mover ? op.mover.ops.length : 1), 0) + solids.length + cuts.length;
    if (much && (!was || !shell(was, card) || much >= (was.ops.length + was.solids.length + was.cuts.length) * 0.5)) {
      held.set(card.element, fresh());
      continue;
    }
    if (!was || !shell(was, card)) continue;
    // One that stays bare in full view is meant to be. On its way into view it is about to be filled again.
    const at = card.element.getBoundingClientRect();
    const seen = at.bottom > 0 && at.top < (card.element.ownerDocument.defaultView?.innerHeight ?? 0);
    if (!seen) was.bare = 0;
    else if (now - (was.bare ||= now) > 1200) {
      if (much) held.set(card.element, fresh());
      else held.delete(card.element);
      continue;
    }
    if (much) {
      const [few, low, cut] = [new Set<Op>(ops), new Set<Solid>(solids), new Set<Cut>(cuts)];
      scan.ops = scan.ops.filter((op) => !few.has(op));
      scan.solids = scan.solids.filter((s) => !low.has(s));
      scan.cuts = scan.cuts.filter((c) => !cut.has(c));
    }
    const [dx, dy] = [card.x - was.x, card.y - was.y];
    const copies = new Map<Solid | null, Solid | null>();
    for (const s of was.solids) copies.set(s, { ...s, x: s.x + dx, y: s.y + dy, cy: s.cy + dy, link: card.link });
    for (const copy of copies.values()) if (copy) copy.on = copies.get(copy.on) ?? card;
    let last = -1;
    scan.ops.forEach((op, i) => {
      if (inside(op, card) && shell(op, card)) last = i;
    });
    const again = new Map(was.ops.map((op) => [op, moved(op, dx, dy)]));
    scan.ops.splice(last + 1 || scan.ops.length, 0, ...again.values());
    scan.solids.push(...([...copies.values()] as Solid[]));
    scan.cuts.push(...was.cuts.map((c) => ({ ...c, op: again.get(c.op) ?? moved(c.op, dx, dy), cy: c.cy + dy, link: card.link, on: copies.get(c.on) ?? card })));
  }
}
