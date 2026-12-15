#!/usr/bin/env python3
"""
Build a tight favicon crop of the X brand mark.

Reads `public/brand/x-logo.png` (never modified) and writes
`public/brand/x-favicon.png`:
  1. detect the artwork bounding box (alpha channel if the mark is on
     transparency, otherwise pixels that differ from the flat background)
  2. crop to that box with a small breathing margin
  3. re-compose it centred on a square canvas filled with the mark's own
     background colour and scale to 512x512

The source file is read-only; the output is a new file.
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public" / "brand" / "x-logo.png"
DST = ROOT / "public" / "brand" / "x-favicon.png"

SIZE = 512
PAD_RATIO = 0.06  # breathing room around the artwork, as a share of its size


def main() -> int:
    if not SRC.exists():
        print(f"ERROR: missing {SRC}", file=sys.stderr)
        return 1

    img = Image.open(SRC).convert("RGBA")
    rgba = np.asarray(img).astype(np.int16)
    rgb = rgba[:, :, :3]
    alpha = rgba[:, :, 3]

    print(f"source: {SRC.name} {img.size} mode={img.mode}")

    # --- 1. locate the artwork -------------------------------------------
    ys, xs = np.nonzero(alpha > 8)
    if len(xs) and (alpha.max() - alpha.min()) > 8 and xs.min() > 0 and xs.max() < img.width - 1:
        # transparent canvas: the artwork is the opaque region
        box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        bg = (11, 12, 14)
        print("artwork detected via alpha channel")
    else:
        # flat background: take the modal edge colour as the background
        edges = np.concatenate(
            [
                rgb[0, :, :].reshape(-1, 3),
                rgb[-1, :, :].reshape(-1, 3),
                rgb[:, 0, :].reshape(-1, 3),
                rgb[:, -1, :].reshape(-1, 3),
            ]
        )
        bg = tuple(int(v) for v in np.median(edges, axis=0))
        diff = np.abs(rgb - np.array(bg)).max(axis=2)
        ys, xs = np.nonzero(diff > 18)
        if not len(xs):
            print("ERROR: could not detect artwork", file=sys.stderr)
            return 1
        box = (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)
        print(f"artwork detected vs background rgb{bg}")

    # --- 2. crop with a margin -------------------------------------------
    x0, y0, x1, y1 = box
    w, h = x1 - x0, y1 - y0
    pad = int(round(max(w, h) * PAD_RATIO))
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(img.width, x1 + pad)
    y1 = min(img.height, y1 + pad)
    print(f"crop box: ({x0}, {y0}) -> ({x1}, {y1})  ({x1 - x0}x{y1 - y0})")

    crop = img.crop((x0, y0, x1, y1))

    # --- 3. compose onto a square canvas, then scale ---------------------
    side = max(crop.width, crop.height)
    canvas = Image.new("RGBA", (side, side), (*bg, 255))
    canvas.alpha_composite(
        crop, ((side - crop.width) // 2, (side - crop.height) // 2)
    )
    out = canvas.resize((SIZE, SIZE), Image.LANCZOS)
    out.save(DST)
    print(f"wrote {DST.relative_to(ROOT)} {out.size}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
