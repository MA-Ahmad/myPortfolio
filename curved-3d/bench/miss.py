"""Compares each part of a flat page with the same place on the page as it was read (see miss.mjs)."""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw

out, name = sys.argv[1:]
Image.MAX_IMAGE_PIXELS = None
flat, read = (Image.open(f'{out}/{name}-{k}.png').convert('RGB') for k in ('flat', 'read'))
told = json.load(open(f'{out}/{name}.json'))
A, B = (np.asarray(i.convert('L'), dtype=np.float32) for i in (flat, read))


def alike(a, b):
    a, b = a - a.mean(), b - b.mean()
    size = np.sqrt((a * a).sum() * (b * b).sum())
    return float((a * b).sum() / size) if size > 1 else 0.0


def best(a, x, y, xs, ys):
    top = (-1.0, 0, 0)
    h, w = a.shape
    for dy in ys:
        for dx in xs:
            u, v = x + dx, y + dy
            if u < 0 or v < 0 or v + h > B.shape[0] or u + w > B.shape[1]:
                continue
            top = max(top, (alike(a, B[v:v + h, u:u + w]), dx, dy))
    return top


lost, seen, down, beside = [], 0, 0, 0
for p in sorted(told['seen'], key=lambda p: p['y']):
    x, y, w, h = (round(p[k]) for k in 'xywh')
    if w > 200:
        x, w = (x + (w - 200) // 2, 200) if p['kind'] != 'text' else (x, 200)
    if h > 200:
        y, h = y + (h - 200) // 2, 200
    if x < 0 or y < 0 or y + h > A.shape[0] or x + w > A.shape[1]:
        continue
    a = A[y:y + h, x:x + w]
    # Of a very long page only the first 16,000 are painted.
    if a.std() < 5 or y + h > min(B.shape[0], 16000) - 40 > 15000:
        continue
    seen += 1
    at = x - round(told['left'])
    if at < -2 or at + w > B.shape[1] + 2:
        # The sheet is as wide as the site's column; what hangs beside it stays behind.
        beside += 1
        continue
    at = max(0, min(at, B.shape[1] - w))
    near = range(-2, 3)
    got = best(a, at, y + down, near, near)
    if got[0] < 0.6:
        # The sheet leaves long empty stretches out, so all below is further up.
        wide = best(a, at, y, (-1, 0, 1), range(-1200, 1201, 2 if h > 14 else 1)) if len(lost) < 80 else got
        if wide[0] > 0.8 and wide[0] > got[0] + 0.2:
            got, down = wide, wide[2]
    if got[0] < 0.6:
        lost.append((p, x, y, w, h, at, got[0]))

print(f'{name}: {len(lost)} of {seen} parts not found, {beside} beside the sheet', ' | '.join(told['notes'])[:200])
for p, x, y, *_, score in lost[:40]:
    print(f"   {p['kind']:10} {x},{y} {round(p['w'])}x{round(p['h'])} {score:.2f} {p['said']}")
if lost:
    shown = lost[:60]
    sheet = Image.new('RGB', (1500, 230 * ((len(shown) + 2) // 3)), '#333')
    draw = ImageDraw.Draw(sheet)
    for i, (p, x, y, w, h, at, score) in enumerate(shown):
        u, v = i % 3 * 500, i // 3 * 230
        draw.text((u + 4, v + 2), f"{p['kind']} {x},{y} {p['said'][:44].encode('ascii', 'replace').decode()}", fill='white')
        for j, (image, left, top) in enumerate(((flat, x, y), (read, at, y + down))):
            cx, cy = left + w // 2, top + h // 2
            sheet.paste(image.crop((cx - 120, cy - 100, cx + 120, cy + 100)), (u + 4 + j * 246, v + 18))
        draw.rectangle((u + 4 + 120 - w // 2, v + 118 - h // 2, u + 4 + 120 + w // 2, v + 118 + h // 2), outline='red')
    sheet.save(f'{out}/{name}-lost.png')
