"""Sets a run's pictures on one sheet each: python bench/sheet.py <dir> <id>..."""
import sys, glob, os
from PIL import Image
out, ids = sys.argv[1], sys.argv[2:]
for i in ids:
    fs = sorted(f for f in glob.glob(f'{out}/{i}-[0-9].png'))
    ims = [Image.open(f).convert('RGB') for f in fs]
    if not ims: continue
    w = 960 if ims[0].width > 600 else 390
    ims = [m.resize((w, round(m.height * w / m.width))) for m in ims]
    cols = 2 if w > 600 else len(ims)
    h = ims[0].height
    s = Image.new('RGB', (w * cols, h * -(-len(ims) // cols)))
    for n, m in enumerate(ims): s.paste(m, ((n % cols) * w, (n // cols) * h))
    s.save(f'{out}/{i}-sheet.png')
    f, r = f'{out}/{i}-flat.png', f'{out}/{i}-read.png'
    if os.path.exists(r):
        a, b = Image.open(f).convert('RGB'), Image.open(r).convert('RGB')
        c = Image.new('RGB', (a.width + b.width + 20, max(a.height, b.height)), (255, 0, 255))
        c.paste(a, (0, 0)); c.paste(b, (a.width + 20, 0)); c.save(f'{out}/{i}-pair.png')
