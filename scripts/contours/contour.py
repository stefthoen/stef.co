"""Contour lines of the Morvan, from real elevation data.

Reads four elevation tiles (AWS Terrain Tiles, Terrarium encoding, zoom 11,
x 1046-1047, y 720-721, around the Haut-Folin) and writes the contour lines
as SVG path data to src/data/contours/. The site draws them at build time
(src/lib/contours.ts); this script only runs when the crops change.

    nix-shell -p "python3.withPackages (p: [p.numpy p.matplotlib p.pillow])" \
      --run "python3 scripts/contours/contour.py"
"""

import json
from pathlib import Path

import matplotlib
import numpy as np
from PIL import Image

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

HERE = Path(__file__).parent
OUT = HERE.parent.parent / "src" / "data" / "contours"

tiles = [
    [np.asarray(Image.open(HERE / "tiles" / f"t_{dx}_{dy}.png").convert("RGB"), dtype=float) for dx in (0, 1)]
    for dy in (0, 1)
]
img = np.vstack([np.hstack(row) for row in tiles])
# Terrarium: height in metres = R * 256 + G + B / 256 - 32768
height = img[..., 0] * 256 + img[..., 1] + img[..., 2] / 256 - 32768

# Smooth, so the lines read as hills rather than noise.
kernel = np.exp(-np.linspace(-2, 2, 9) ** 2)
kernel /= kernel.sum()
for axis in (0, 1):
    height = np.apply_along_axis(lambda v: np.convolve(v, kernel, mode="same"), axis, height)


def make(crop, width, height_px, step, name):
    """Contours of one crop (rows y0:y1, columns x0:x1), every `step` metres."""
    y0, y1, x0, x1 = crop
    area = height[y0:y1, x0:x1]
    xs = np.linspace(0, width, area.shape[1])
    ys = np.linspace(0, height_px, area.shape[0])
    levels = np.arange(np.floor(area.min() / step) * step, area.max(), step)
    contours = plt.contour(xs, ys, area, levels=levels)
    paths = []
    for level, segments in zip(contours.levels, contours.allsegs):
        for segment in segments:
            if len(segment) < 12:
                continue
            segment = segment[::3]
            d = "M" + " L".join(f"{p[0]:.0f} {p[1]:.0f}" for p in segment)
            paths.append({"d": d, "major": int(round(level)) % 100 == 0, "lvl": float(level)})
    plt.close("all")
    iy, ix = np.unravel_index(np.argmax(area), area.shape)
    top = [float(xs[ix]), float(ys[iy]), float(area.max())]
    with open(OUT / f"{name}.json", "w") as f:
        json.dump({"W": width, "H": height_px, "paths": paths, "top": top}, f)
    print(name, len(paths), "paths")


make((168, 296, 8, 504), 1280, 330, 25, "band")
make((80, 400, 150, 470), 400, 400, 30, "square")
make((190, 353, 60, 420), 375, 170, 25, "band_m")
