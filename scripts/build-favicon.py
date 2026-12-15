"""Build the square favicon/app-icon set from the brand symbol.

The brand symbol is 937x490 line art: letterboxed into a 16px tab it collapses
into a thin strip. Tabs get the wolf head alone (optically enlarged), large
icons keep the full winged emblem. Both sit on an obsidian tile so the white
line art stays crisp on light and dark browser chrome.

Usage: python3 scripts/build-favicon.py
"""

from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public/brand/Black Version Symbol.png"
OUT = ROOT / "public/brand"
OBSIDIAN = (9, 9, 11, 255)


def white_art(image: Image.Image) -> Image.Image:
    canvas = Image.new("RGBA", image.size, (255, 255, 255, 255))
    canvas.putalpha(image.split()[3])
    return canvas


def head_only(source: Image.Image) -> Image.Image:
    """The wolf head, wings trimmed away by a shield-shaped mask."""
    width, height = source.size
    crop = source.crop((int(width * 0.35), 0, int(width * 0.68), height))
    alpha = np.array(crop)[:, :, 3] > 40

    labels, _ = ndimage.label(alpha, structure=np.ones((3, 3)))
    ys, xs = np.where(labels == 1)
    art = alpha[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]

    rows, cols = art.shape
    yy, xx = np.mgrid[0:rows, 0:cols]
    _, ear_cols = np.where(art[:80, :])
    centre = ear_cols.mean()

    limit = np.interp(
        yy,
        [0, 60, 120, 180, 240, 300, 360],
        [cols * 0.50, cols * 0.50, cols * 0.48, cols * 0.46, cols * 0.44, cols * 0.40, cols * 0.34],
    )
    keep = art & (np.abs(xx - centre) <= limit)

    # Drop the thin wing stubs left at the outer edges of the mask.
    for row in range(rows):
        x = 0
        while x < cols:
            if keep[row, x]:
                start = x
                while x < cols and keep[row, x]:
                    x += 1
                if x - start <= 8 and (start < 14 or x > cols - 14):
                    keep[row, start:x] = False
            else:
                x += 1

    labels, count = ndimage.label(keep, structure=np.ones((3, 3)))
    sizes = ndimage.sum(keep, labels, range(1, count + 1))
    solid = np.zeros_like(keep)
    for index in range(1, count + 1):
        if sizes[index - 1] > 400:
            solid |= labels == index

    ys, xs = np.where(solid)
    solid = solid[ys.min() : ys.max() + 1, xs.min() : xs.max() + 1]
    head = Image.new("RGBA", (solid.shape[1], solid.shape[0]), (255, 255, 255, 255))
    head.putalpha(Image.fromarray((solid * 255).astype("uint8")))
    return head


def tile(art: Image.Image, size: int, pad: float) -> Image.Image:
    inner = int(size * (1 - 2 * pad))
    scale = min(inner / art.width, inner / art.height)
    scaled = art.resize(
        (max(1, int(art.width * scale)), max(1, int(art.height * scale))), Image.LANCZOS
    )
    canvas = Image.new("RGBA", (size, size), OBSIDIAN)
    canvas.alpha_composite(scaled, ((size - scaled.width) // 2, (size - scaled.height) // 2))
    return canvas


def main() -> None:
    source = Image.open(SOURCE).convert("RGBA")
    head = tile(white_art(head_only(source)), 512, 0.055)
    full = tile(white_art(source), 512, 0.04)

    head.resize((512, 512), Image.LANCZOS).save(OUT / "icon-512.png")
    head.resize((192, 192), Image.LANCZOS).save(OUT / "icon-192.png")
    head.resize((32, 32), Image.LANCZOS).save(OUT / "icon-32.png")
    head.resize((180, 180), Image.LANCZOS).save(OUT / "apple-icon.png")
    full.resize((512, 512), Image.LANCZOS).save(OUT / "icon-full-512.png")

    head.save(
        OUT / "favicon.ico",
        format="ICO",
        sizes=[(16, 16), (32, 32), (48, 48)],
    )
    print("wrote favicon set to", OUT)


if __name__ == "__main__":
    main()
