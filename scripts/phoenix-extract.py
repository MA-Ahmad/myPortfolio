"""Lift the phoenix's fire off the reference recording, as heat.

    frame = app UI (static, dimmed) + edge glow (smooth) + fire (bright, thin)

Each pixel's colour is read back to heat through the intro's own ramp (RAMP,
EMBER in blocks/phoenix-intro/palettes.ts), so the fire can be drawn through that
ramp on top of the glow. Background = grey opening (removes anything narrower
than the kernel) + blur; the UI is that residual on a frame before the bird.
The avatar and title are painted over from the fire around them.

Usage (needs numpy and opencv-python-headless):
    ffmpeg -ss 0.40 -t 3.30 -i reference.mov -vf fps=30 -start_number 0 src/f%03d.png
    python3 scripts/phoenix-extract.py src heat 99 121
    ffmpeg -framerate 30 -i heat/f%03d.png -c:v libvpx-vp9 -crf 30 -b:v 0 -pix_fmt yuv420p public/blocks/phoenix-intro/fire.webm
    ffmpeg -framerate 30 -i heat/f%03d.png -c:v libx264 -preset veryslow -crf 18 -pix_fmt yuv420p -movflags +faststart public/blocks/phoenix-intro/fire.mp4
Frame 0 is t = 400 ms of the intro (FIRE_T0 in blocks/phoenix-intro/engine.ts).
"""
import sys, os
import numpy as np, cv2

RAMP = [[0,0,0,0],[5,26,0,0],[15,38,3,0],[25,53,10,3],[35,71,16,4],[45,92,21,6],[55,112,25,10],[65,133,30,9],[75,154,35,11],[85,174,39,12],[95,193,45,12],[105,207,53,14],[115,219,62,16],[125,230,72,18],[135,239,82,20],[145,248,95,20],[155,253,105,24],[165,252,122,33],[175,251,138,42],[185,249,153,51],[195,247,170,63],[205,249,184,87],[215,246,200,130],[225,247,212,168],[240,245,238,225],[255,253,252,250]]
lut = np.zeros((256, 3), np.float32)
for x in range(256):
    k = 1
    while k < len(RAMP) - 1 and RAMP[k][0] < x: k += 1
    a, b = RAMP[k - 1], RAMP[k]
    u = min(1, max(0, (x - a[0]) / max(1, b[0] - a[0])))
    lut[x] = [a[c + 1] + (b[c + 1] - a[c + 1]) * u for c in range(3)]
# BGR order (cv2), weight green most: it carries the heat once red clips
q = (np.arange(32) * 8 + 4).astype(np.float32)
bb, gg, rr = np.meshgrid(q, q, q, indexing="ij")
cells = np.stack([rr, gg, bb], -1).reshape(-1, 3)
wts = np.array([0.6, 1.4, 0.8], np.float32)
inv = np.empty(len(cells), np.float32)
for s0 in range(0, len(cells), 4096):
    d = (((cells[s0:s0 + 4096, None, :] - lut[None]) * wts) ** 2).sum(-1)
    inv[s0:s0 + 4096] = d.argmin(1)
inv = inv.reshape(32, 32, 32)


def heat(img):
    i = np.clip(img, 0, 255).astype(np.int32) >> 3
    return inv[i[..., 0], i[..., 1], i[..., 2]]

src, out, n = sys.argv[1], sys.argv[2], int(sys.argv[3])
K = int(sys.argv[4]) if len(sys.argv) > 4 else 81
os.makedirs(out, exist_ok=True)

# avatar + title boxes in the 2270x1618 recording (full res)
AV = (1032, 612, 1230, 810)
TI = (869, 875, 1393, 971)


def bg(img):
    h, w = img.shape[:2]
    sm = cv2.resize(img, (w // 2, h // 2), interpolation=cv2.INTER_AREA)
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (K, K))
    pad = K
    p = cv2.copyMakeBorder(sm, pad, pad, pad, pad, cv2.BORDER_REPLICATE)
    o = cv2.morphologyEx(p, cv2.MORPH_OPEN, ker)[pad:-pad, pad:-pad]
    o = cv2.GaussianBlur(o, (0, 0), 6)
    o = np.minimum(o, sm)
    return cv2.resize(o, (w, h), interpolation=cv2.INTER_LINEAR)


def load(i):
    return cv2.imread(f"{src}/f{i:03d}.png").astype(np.float32)


mask = None
ref = load(0)
U = np.maximum(ref - bg(ref), 0)
U = cv2.GaussianBlur(U, (0, 0), 1.0)

for i in range(n):
    I = load(i)
    B = bg(I)
    Ic = np.maximum(I - U, 0)
    F = np.maximum(heat(cv2.GaussianBlur(Ic, (0, 0), 1.2)) - heat(B), 0)[..., None].repeat(3, 2)
    if mask is None:
        mask = np.zeros(I.shape[:2], np.uint8)
        x0, y0, x1, y1 = AV
        cv2.rectangle(mask, (x0 - 14, y0 - 14), (x1 + 14, y1 + 22), 255, -1)
        x0, y0, x1, y1 = TI
        cv2.rectangle(mask, (x0 - 26, y0 - 24), (x1 + 26, y1 + 26), 255, -1)
        mask[:8, :] = 255
        mask[-6:, :] = 255
        mask[:, :6] = 255
        mask[:, -6:] = 255
    # inpaint the masked boxes from the fire around them (done at half res)
    h, w = F.shape[:2]
    f8 = np.clip(F, 0, 255).astype(np.uint8)
    small = cv2.resize(f8, (w // 2, h // 2), interpolation=cv2.INTER_AREA)
    msmall = cv2.resize(mask, (w // 2, h // 2), interpolation=cv2.INTER_NEAREST)
    inp = cv2.inpaint(small, msmall, 12, cv2.INPAINT_TELEA)
    inp = cv2.resize(inp, (w, h), interpolation=cv2.INTER_LINEAR).astype(np.float32)
    soft = cv2.GaussianBlur(mask.astype(np.float32) / 255, (0, 0), 6)[..., None]
    F = F * (1 - soft) + inp * soft
    # noise floor: dimmed UI text and compression grain
    lum = F[..., :1]
    k = np.clip((lum - 6) / 18, 0, 1)
    F = F * k * k * (3 - 2 * k)
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    ex = np.clip((np.minimum(xx, w - 1 - xx) / w - 0.025) / 0.04, 0, 1)
    et = np.clip((yy / h - 0.03) / 0.05, 0, 1)
    eb = np.clip(((h - 1 - yy) / h - 0.012) / 0.025, 0, 1)
    F = F * (ex * et * eb)[..., None]
    # top and bottom: edge-glow and input-bar leak; in the bottom quarter the
    # UI leak reaches ~40 heat while real flames run far hotter
    f = F[..., 0]
    y = (np.arange(h, dtype=np.float32) / h)[:, None]
    f = f * np.clip(((1 - y) - 0.05) / 0.04, 0, 1) * np.clip((y - 0.055) / 0.045, 0, 1)
    low = np.clip((y - 0.72) / 0.08, 0, 1)
    thr = low * 34
    kk = np.clip((f - thr) / np.maximum(1, low * 30 + 1e-3), 0, 1)
    f = np.where(low > 0, np.maximum(f - thr * 0.6, 0) * kk * kk * (3 - 2 * kk), f)
    f = cv2.resize(f, (w // 2 + 1, h // 2 + 1), interpolation=cv2.INTER_AREA)
    cv2.imwrite(f"{out}/f{i:03d}.png", np.clip(f, 0, 255).astype(np.uint8))
    if i % 10 == 0:
        print(i, flush=True)
