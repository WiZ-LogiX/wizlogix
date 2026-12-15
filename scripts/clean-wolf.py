#!/usr/bin/env python3
"""
Wizlogix logo cleaner — strips the baked-in constellation network from the
wolf logo assets, leaving the wolf head (and the wordmark letters).

Pipeline:
  1. Remove outer background + ENCLOSED background pockets (the hexagon's
     interior fill was left opaque by the first extraction pass)
  2. Label content components. Small/thin components (wordmark letters)
     pass through untouched; the big wolf+ring blob gets ring removal:
     isolate the wolf's thick core by erosion (thin lines/nodes die),
     rebuild the silhouette zone by dilation, drop ring fragments over fur
  3. Feather alpha edges, trim to content
"""
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ndi

BG = 26            # #1A1A1A logo background
ERODE = 18         # px — kills constellation lines (<=6px) and nodes (~14px)
MIN_POCKET = 500   # px — enclosed-bg components this big are the hexagon fill
BLOB = 20000       # px — only components this big get ring removal (wolf+ring)


def strip_ring(content: np.ndarray) -> np.ndarray:
    """Remove the constellation from the wolf+ring blob."""
    er = ndi.binary_erosion(content, iterations=ERODE)
    elbl, en = ndi.label(er)
    if not en:
        return content
    esizes = ndi.sum(er, elbl, range(1, en + 1))
    core = elbl == (int(np.argmax(esizes)) + 1)
    sil = ndi.binary_dilation(core, iterations=ERODE)
    interior = content & sil
    outside = content & ~sil
    ob = ndi.binary_dilation(outside, iterations=3)
    olbl, on = ndi.label(ob)
    if on:
        inside_labels = sorted(set(int(v) for v in olbl[interior]) - {0})
        fragments = np.isin(olbl, inside_labels) & interior
    else:
        fragments = np.zeros_like(content)
    return interior & ~fragments


def clean(src: str, dst: str) -> None:
    im = Image.open(src).convert("RGBA")
    rgb = np.asarray(im)[..., :3].astype(int)

    # --- 1. background removal (outer + enclosed pockets) ---
    bg = (np.abs(rgb - BG) <= 3).all(axis=2)
    lbl, n = ndi.label(bg)
    border = set(np.unique(np.concatenate(
        [lbl[0, :], lbl[-1, :], lbl[:, 0], lbl[:, -1]]))) - {0}
    sizes = ndi.sum(bg, lbl, range(1, n + 1))
    removable = np.zeros_like(bg)
    for i in range(1, n + 1):
        if i in border or sizes[i - 1] > MIN_POCKET:
            removable |= lbl == i
    content = ~removable

    # --- 2. per-component handling ---
    clbl, cn = ndi.label(content)
    csizes = ndi.sum(content, clbl, range(1, cn + 1))
    final = np.zeros_like(content)
    for i in range(1, cn + 1):
        comp = clbl == i
        if csizes[i - 1] < 50:          # specks
            continue
        if csizes[i - 1] >= BLOB:       # wolf + ring blob
            final |= strip_ring(comp)
        else:                           # wordmark letters etc.
            final |= comp

    kept = final.sum() / content.sum() * 100
    print(f"{src}: content {content.sum()} -> clean {final.sum()} ({kept:.1f}%)")

    # --- 3. feather + trim ---
    alpha = (final * 255).astype(np.uint8)
    alpha = np.asarray(
        Image.fromarray(alpha, "L").filter(ImageFilter.GaussianBlur(0.8))
    )
    out = im.copy()
    out.putalpha(Image.fromarray(alpha))
    bbox = out.getchannel("A").getbbox()
    if bbox:
        out = out.crop(bbox)
    out.save(dst)
    print(f"  -> {dst} {out.size}")


if __name__ == "__main__":
    clean("public/brand/wolf-logo.png", "public/brand/wolf-logo-transparent.png")
    clean("public/brand/wolf-wordmark.png", "public/brand/wolf-wordmark-transparent.png")
