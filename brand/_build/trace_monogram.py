"""Vetoriza o monograma VC do JPEG gerado pelo Gemini.

Upscale 4x + limiarização + potrace → path SVG limpo, normalizado
num viewBox próprio (sem fundo, sem ruído de compressão JPEG).
"""
import sys

import cv2
import numpy as np
import potrace

SRC = sys.argv[1]
OUT = sys.argv[2]
UP = 4

img = cv2.imread(SRC, cv2.IMREAD_GRAYSCALE)
img = cv2.resize(img, None, fx=UP, fy=UP, interpolation=cv2.INTER_CUBIC)
img = cv2.GaussianBlur(img, (0, 0), 1.6)
# fundo rosa ~205, tinta ~30: limiar no meio
mask = img < 118

# remove manchas pequenas (ruído JPEG)
n, labels, stats, _ = cv2.connectedComponentsWithStats(mask.astype(np.uint8), 8)
keep = np.zeros_like(mask)
for i in range(1, n):
    if stats[i, cv2.CC_STAT_AREA] > 4000:
        keep |= labels == i

bm = potrace.Bitmap(~keep)  # potracer preenche os pixels False
plist = bm.trace(turdsize=50, turnpolicy=potrace.POTRACE_TURNPOLICY_MINORITY,
                 alphamax=1.0, opticurve=True, opttolerance=0.25)

ys, xs = np.nonzero(keep)
x0, y0, x1, y1 = xs.min(), ys.min(), xs.max() + 1, ys.max() + 1
S = 1.0 / UP  # volta para a escala 1024


def p(pt):
    return f"{(pt.x - x0) * S:.2f} {(pt.y - y0) * S:.2f}"


d = []
for curve in plist:
    d.append(f"M{p(curve.start_point)}")
    for seg in curve.segments:
        if seg.is_corner:
            d.append(f"L{p(seg.c)}L{p(seg.end_point)}")
        else:
            d.append(f"C{p(seg.c1)} {p(seg.c2)} {p(seg.end_point)}")
    d.append("Z")

w, h = (x1 - x0) * S, (y1 - y0) * S
with open(OUT, "w") as f:
    f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}">'
            f'<path fill-rule="evenodd" d="{"".join(d)}"/></svg>\n')
print(f"monograma {w:.1f} x {h:.1f}, {len(plist)} contornos")
