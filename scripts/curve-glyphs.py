"""
Glyph outlines for the raised titles of the curved home page (lib/curve/letters.ts).

Reads the Inter file the site already serves, sets it to the titles' weight and writes the printable
ASCII outlines, in units of one em, to lib/curve/glyphs.json.

    pip install fonttools brotli skia-pathops
    python scripts/curve-glyphs.py .next/dev/static/media/<inter-latin>.woff2
"""

import json
import sys

from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.ttLib import TTFont
from fontTools.ttLib.removeOverlaps import removeOverlaps
from fontTools.varLib.instancer import instantiateVariableFont

WEIGHT = 500

font = TTFont(sys.argv[1])
if 'fvar' in font:
    axes = {a.axisTag: a.defaultValue for a in font['fvar'].axes}
    axes['wght'] = WEIGHT
    font = instantiateVariableFont(font, axes)

# Strokes that cross themselves are fine to fill but can't be cut into triangles.
removeOverlaps(font)

em = font['head'].unitsPerEm
cmap = font.getBestCmap()
glyphs = font.getGlyphSet()
out = {}
for code in range(0x21, 0x7F):
    if code not in cmap:
        continue
    name = cmap[code]
    pen = DecomposingRecordingPen(glyphs)
    glyphs[name].draw(pen)
    path = []
    for op, points in pen.value:
        flat = [round(v / em, 4) for p in points if p is not None for v in p]
        if op == 'moveTo':
            path.append(['M', *flat])
        elif op == 'lineTo':
            path.append(['L', *flat])
        elif op == 'qCurveTo':
            # TrueType splines leave out the on-curve points halfway between two controls.
            controls = [p for p in points]
            for i in range(len(controls) - 1):
                cx, cy = controls[i]
                nx, ny = controls[i + 1]
                if i < len(controls) - 2:
                    nx, ny = (cx + nx) / 2, (cy + ny) / 2
                path.append(['Q', *[round(v / em, 4) for v in (cx, cy, nx, ny)]])
        elif op == 'curveTo':
            path.append(['C', *flat])
    if path:
        out[chr(code)] = ''.join(c[0] + ' '.join(map(str, c[1:])) for c in path)

with open('lib/curve/glyphs.json', 'w') as f:
    json.dump(out, f, separators=(',', ':'))
    f.write('\n')
print(len(out), 'glyphs')
