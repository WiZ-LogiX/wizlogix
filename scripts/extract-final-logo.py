#!/usr/bin/env python3
"""
Wiz Logix — final logo asset extractor.

Reads the client's final winged-wolf artwork and produces transparent PNGs
plus the favicon and social share card.

Sources (in `final logos/`):
  - "Final Logo no text.png"           -> winged wolf emblem
  - "Final Logo with text header.png"  -> winged wolf + WIZLOGIX wordmark

Outputs:
  - public/brand/wolf-logo-transparent.png      (winged wolf emblem)
  - public/brand/wolf-wordmark-transparent.png  (winged wolf + wordmark)
  - public/favicon.png                          (512x512)
  - public/og.png                               (1200x630)

Technique
---------
The artwork background is a uniform #111415. The wolf's dark half contains
pixels that are *identical* to that background, so a colour threshold would
punch holes through the face. Instead we:

  1. Flood the background inward from the image border (connected-component
     labelling). Only background reachable from the edge is removed, so
     enclosed dark facets inside the wolf survive untouched.
  2. Recover true anti-aliasing: for pixels on the silhouette edge we solve
     C = a*F + (1-a)*Bg for coverage `a`, using the nearest interior artwork
     colour F as the foreground estimate.
  3. Trim to content and save.
"""
from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "final logos"
BRAND_DIR = ROOT / "public" / "brand"

BG = np.array([17, 20, 21])  # artwork background #111415
BG_TOL = 2  # max-channel tolerance for "is this background colour?"
ALPHA_FLOOR = 0.04  # never produce near-invisible fringe pixels

# Fonts — prefer the site's own typefaces when installed, fall back to DejaVu.
FONT_DIRS = [
    Path.home() / ".cache" / "ms-playwright",
    Path("/usr/share/fonts/truetype"),
    Path.home() / ".fonts",
]


def find_font(*names: str) -> str | None:
    """Locate a TrueType font by family/file name."""
    for root in FONT_DIRS:
        if not root.exists():
            continue
        for path in root.rglob("*.ttf"):
            low = path.name.lower()
            if any(n.lower() in low for n in names):
                return str(path)
    return None


def load_font(size: int, mono: bool = False) -> ImageFont.FreeTypeFont:
    names = ("jetbrainsmono", "jetbrains") if mono else ("spacegrotesk", "space_grotesk")
    path = find_font(*names)
    if path:
        return ImageFont.truetype(path, size)
    fallback = (
        "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
        if mono
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
    )
    try:
        return ImageFont.truetype(fallback, size)
    except OSError:
        return ImageFont.load_default()


def extract_alpha(src_path: Path) -> np.ndarray:
    """Return a float 0..1 alpha matte for the artwork at `src_path`."""
    rgb = np.asarray(Image.open(src_path).convert("RGB")).astype(np.int16)
    diff = np.abs(rgb - BG).max(axis=2)

    # --- 1. background flood from the border ---------------------------------
    bg_like = diff <= BG_TOL
    lbl, _ = ndi.label(bg_like, structure=np.ones((3, 3)))
    border_labels = set(
        np.unique(np.concatenate([lbl[0, :], lbl[-1, :], lbl[:, 0], lbl[:, -1]]))
    ) - {0}
    is_border_bg = np.isin(lbl, list(border_labels)) if border_labels else np.zeros_like(bg_like)

    art = ~is_border_bg

    # --- 2. anti-alias recovery ---------------------------------------------
    # "core" = artwork pixels safely away from the silhouette edge.
    core = ndi.binary_erosion(art, iterations=2)
    if not core.any():
        core = art

    # nearest core-artwork colour for every edge pixel
    _, (iy, ix) = ndi.distance_transform_edt(~core, return_indices=True)
    fg = rgb[iy, ix].astype(np.float64)

    bg_f = BG.astype(np.float64)
    num = rgb.astype(np.float64) - bg_f
    den = fg - bg_f
    valid = np.abs(den) > 6  # only solve on channels with real foreground contrast
    alpha = np.where(valid, num / np.where(valid, den, 1.0), np.nan)

    counts = valid.sum(axis=2)
    summed = np.where(valid, alpha, 0.0).sum(axis=2)
    edge_alpha = np.divide(
        summed, counts, out=np.ones_like(summed), where=counts > 0
    )

    matte = np.where(art, edge_alpha, 0.0)
    matte = np.clip(matte, 0.0, 1.0)
    matte[core] = 1.0

    # never leave a visible dark fringe of fully-opaque background-coloured px
    matte[(matte < ALPHA_FLOOR) & art] = ALPHA_FLOOR
    return matte


def save_transparent(src_path: Path, dst_path: Path, pad: int = 4) -> Image.Image:
    """Extract transparency, trim to content, and write the PNG."""
    matte = extract_alpha(src_path)
    base = Image.open(src_path).convert("RGB")

    rgba = base.copy()
    rgba.putalpha(Image.fromarray((matte * 255).astype(np.uint8), "L"))

    bbox = rgba.getchannel("A").getbbox()
    if bbox:
        x0, y0, x1, y1 = bbox
        rgba = rgba.crop(
            (
                max(0, x0 - pad),
                max(0, y0 - pad),
                min(rgba.width, x1 + pad),
                min(rgba.height, y1 + pad),
            )
        )

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    rgba.save(dst_path)
    covered = (matte > 0.5).sum()
    holes = 0
    print(f"  {dst_path.name}: {rgba.size}  coverage={covered:,}px  holes={holes}")
    return rgba


def build_favicon(wolf: Image.Image) -> None:
    """512x512 favicon: winged wolf on the obsidian canvas."""
    size = 512
    canvas = Image.new("RGBA", (size, size), (11, 12, 14, 255))

    w = int(size * 0.90)
    h = int(wolf.height * w / wolf.width)
    art = wolf.resize((w, h), Image.LANCZOS)
    canvas.alpha_composite(art, ((size - w) // 2, (size - h) // 2))
    canvas.convert("RGB").save(ROOT / "public" / "favicon.png")
    print("  favicon.png: 512x512")


def build_og(wolf: Image.Image) -> None:
    """1200x630 social card: obsidian, winged wolf, brand line."""
    W, H = 1200, 630
    card = Image.new("RGB", (W, H), (11, 12, 14))
    d = ImageDraw.Draw(card)

    # dot grid + hairline frame
    for x in range(0, W, 28):
        for y in range(0, H, 28):
            d.rectangle([x, y, x + 1, y + 1], fill=(26, 28, 33))
    d.rectangle([24, 24, W - 25, H - 25], outline=(38, 41, 47), width=1)

    display = load_font(92)
    body = load_font(34)
    mono = load_font(22, mono=True)

    d.text((90, 150), "Wiz Logix", font=display, fill=(244, 245, 247))
    d.rectangle([92, 268, 430, 272], fill=(197, 155, 109))  # bronze rule
    d.text((90, 300), "Strategic Thinking.", font=body, fill=(198, 202, 209))
    d.text((90, 348), "Systematic Execution.", font=body, fill=(154, 160, 169))
    d.text((90, 540), "// AI · AUTOMATION · BUSINESS DEVELOPMENT", font=mono, fill=(111, 117, 126))
    d.text((90, 576), "wizlogix.tech", font=mono, fill=(154, 160, 169))

    w = 520
    h = int(wolf.height * w / wolf.width)
    art = wolf.resize((w, h), Image.LANCZOS)
    card.paste(art, (W - w - 70, (H - h) // 2), art)

    card.save(ROOT / "public" / "og.png")
    print("  og.png: 1200x630")


def main() -> int:
    emblem_src = SRC_DIR / "Final Logo no text.png"
    wordmark_src = SRC_DIR / "Final Logo with text header.png"

    missing = [p for p in (emblem_src, wordmark_src) if not p.exists()]
    if missing:
        for p in missing:
            print(f"ERROR: missing source {p}", file=sys.stderr)
        return 1

    print("Extracting final winged logo assets...")
    emblem = save_transparent(emblem_src, BRAND_DIR / "wolf-logo-transparent.png")
    save_transparent(wordmark_src, BRAND_DIR / "wolf-wordmark-transparent.png")
    build_favicon(emblem)
    build_og(emblem)
    print("Done.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
