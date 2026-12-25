import type { Box, Op } from './scan';

/** Every picture the display list needs, loaded once and kept. */
export class Pictures {
  private found = new Map<string, HTMLImageElement | null>();

  async load(ops: Op[]) {
    const wanted = new Set(ops.flatMap((op) => (op.kind === 'image' && !this.found.has(op.src) ? [op.src] : [])));
    await Promise.all(
      [...wanted].map(async (src) => {
        const image = new Image();
        // Pictures from elsewhere would lock the canvas; without permission they are left out.
        if (/^https?:/.test(src) && new URL(src).origin !== location.origin) image.crossOrigin = 'anonymous';
        image.src = src;
        try {
          await image.decode();
          this.found.set(src, image);
        } catch {
          this.found.set(src, null);
        }
      })
    );
  }

  get(src: string) {
    return this.found.get(src) ?? null;
  }
}

/** Paints the part of the page inside `area` onto a canvas, `scale` pixels to a CSS pixel. */
export function paint(canvas: HTMLCanvasElement, area: Box, scale: number, ops: Op[], background: string, pictures: Pictures) {
  canvas.width = Math.round(area.w * scale);
  canvas.height = Math.round(area.h * scale);
  const g = canvas.getContext('2d', { alpha: false })!;
  g.fillStyle = background;
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(canvas.width / area.w, 0, 0, canvas.height / area.h, 0, 0);
  g.translate(-area.x, -area.y);
  g.imageSmoothingQuality = 'high';
  g.textBaseline = 'alphabetic';

  for (const op of ops) {
    if (op.y > area.y + area.h || op.y + op.h < area.y) continue;
    if (op.clips.some((c) => op.x >= c.x + c.w || op.x + op.w <= c.x || op.y >= c.y + c.h || op.y + op.h <= c.y)) continue;
    // Only clips that cut into this piece are worth setting up.
    const cuts = op.clips.filter(
      (c) => c.r > 0 || op.x < c.x - 0.5 || op.y < c.y - 0.5 || op.x + op.w > c.x + c.w + 0.5 || op.y + op.h > c.y + c.h + 0.5
    );
    g.save();
    for (const c of cuts) {
      g.beginPath();
      g.roundRect(c.x, c.y, c.w, c.h, c.r);
      g.clip();
    }
    g.globalAlpha = op.alpha;
    draw(g, op, pictures);
    g.restore();
  }
}

function draw(g: CanvasRenderingContext2D, op: Op, pictures: Pictures) {
  const { x, y, w, h } = op;
  switch (op.kind) {
    case 'fill':
      g.fillStyle = op.color;
      if (!op.r) return g.fillRect(x, y, w, h);
      g.beginPath();
      g.roundRect(x, y, w, h, op.r);
      return g.fill();

    case 'ring': {
      const half = op.width / 2;
      g.strokeStyle = op.color;
      g.lineWidth = op.width;
      g.beginPath();
      g.roundRect(x + half, y + half, Math.max(0, w - op.width), Math.max(0, h - op.width), Math.max(0, op.r - half));
      return g.stroke();
    }

    case 'sides':
      op.sides.forEach((side, i) => {
        if (!side.width) return;
        const half = side.width / 2;
        g.strokeStyle = side.color;
        g.lineWidth = side.width;
        g.setLineDash(side.dashed ? [3, 3] : []);
        g.beginPath();
        const [from, to] = [
          [[x, y + half], [x + w, y + half]],
          [[x + w - half, y], [x + w - half, y + h]],
          [[x, y + h - half], [x + w, y + h - half]],
          [[x + half, y], [x + half, y + h]]
        ][i];
        g.moveTo(from[0], from[1]);
        g.lineTo(to[0], to[1]);
        g.stroke();
      });
      return;

    case 'stripes':
      g.beginPath();
      g.rect(x, y, w, h);
      g.clip();
      g.strokeStyle = op.color;
      g.lineWidth = 1;
      g.beginPath();
      for (let at = -h - 10; at < Math.min(w, 4000); at += 10) {
        const from = Math.floor(x / 10) * 10 + at;
        g.moveTo(from, y + h);
        g.lineTo(from + h, y);
      }
      return g.stroke();

    case 'image': {
      const image = pictures.get(op.src);
      if (!image) return;
      if (op.filter !== 'none' && 'filter' in g) g.filter = op.filter;
      if (op.r || op.fit !== 'fill') {
        g.beginPath();
        g.roundRect(x, y, w, h, op.r);
        g.clip();
      }
      const iw = image.naturalWidth || w;
      const ih = image.naturalHeight || h;
      if (op.fit === 'tile') {
        for (let ty = y; ty < y + h; ty += ih) for (let tx = x; tx < x + w; tx += iw) g.drawImage(image, tx, ty, iw, ih);
        return;
      }
      if (op.fit === 'fill') return g.drawImage(image, x, y, w, h);
      const k = op.fit === 'cover' ? Math.max(w / iw, h / ih) : Math.min(w / iw, h / ih);
      return g.drawImage(image, x + (w - iw * k) / 2, y + (h - ih * k) / 2, iw * k, ih * k);
    }

    case 'text':
      g.font = op.font;
      g.fillStyle = op.color;
      if ('letterSpacing' in g) g.letterSpacing = op.spacing;
      g.fillText(op.text, x, op.baseline);
      if (op.underline) g.fillRect(x, op.baseline + 2, w, 1);
  }
}
