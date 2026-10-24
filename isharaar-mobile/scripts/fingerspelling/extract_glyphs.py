"""
Step 1 of the fingerspelling clip build: cut the 26 letters and 10 digits out of the two
official ISLRTC posters ("Alphabet in ISL", "Numbers in ISL") as transparent line art.

The posters are ISLRTC-owned and carry no stated licence, so everything derived from them is
`dev-only` (PRD section 9). See README.md in this folder.

Usage: python extract_glyphs.py <alpha.pdf> <nums.pdf> <out_dir>
"""
import sys
from pathlib import Path

import numpy as np
import pymupdf
from PIL import Image
from scipy import ndimage

DPI = 300
K = DPI / 110  # grid below was measured on a 110-dpi preview

# (x_min, x_max) per column and (y_min, y_max) per row on the 110-dpi preview, chosen between
# the printed labels so a neighbour's label never falls inside a cell.
ALPHA_COLS = [(30, 205), (205, 375), (375, 545), (545, 715), (715, 890)]
ALPHA_ROWS = [(290, 412), (412, 572), (572, 732), (732, 892), (892, 1012), (1012, 1180)]
ALPHA_LETTERS = "abcdefghijklmnopqrstuvwxy"  # rows 1-5; z is alone on row 6

NUM_COLS = [(55, 215), (215, 372), (372, 515), (515, 660), (660, 850)]
NUM_ROWS = [(378, 660), (660, 930)]
NUM_ORDER = "1234567890"


def render(pdf: str) -> np.ndarray:
    pix = pymupdf.open(pdf)[0].get_pixmap(dpi=DPI)
    return np.frombuffer(pix.samples, np.uint8).reshape(pix.height, pix.width, pix.n)[:, :, :3]


def cut(rgb: np.ndarray, x: tuple[int, int], y: tuple[int, int]) -> Image.Image | None:
    x0, x1, y0, y1 = (int(v * K) for v in (*x, *y))
    cell = rgb[y0:y1, x0:x1].astype(int)
    ink = cell.sum(axis=2) < 3 * 150
    if not ink.any():
        return None
    # Merge strokes of one drawing into a blob; the printed label stays a separate small blob.
    blobs, _ = ndimage.label(ndimage.binary_dilation(ink, iterations=3))
    boxes = ndimage.find_objects(blobs)
    areas = [(b[0].stop - b[0].start) * (b[1].stop - b[1].start) for b in boxes]
    big = [i for i, a in enumerate(areas) if a > 0.25 * max(areas)]
    top, bottom = min(boxes[i][0].start for i in big), max(boxes[i][0].stop for i in big)
    left, right = min(boxes[i][1].start for i in big), max(boxes[i][1].stop for i in big)
    near = ndimage.binary_dilation(np.isin(blobs, [i + 1 for i in big]), iterations=25)
    keep = np.zeros_like(ink)
    for i, b in enumerate(boxes):
        # Keep the drawing, plus small parts (nails, creases) fully inside its bounding box.
        # Anything outside it is the printed letter/digit or a neighbour's edge.
        inside = b[0].start >= top and b[0].stop <= bottom and b[1].start >= left and b[1].stop <= right
        inside = inside and near[blobs == i + 1].any()
        if i in big or inside:
            keep |= blobs == i + 1
    ink &= ndimage.binary_dilation(keep, iterations=2)
    # Alpha from darkness so anti-aliased edges stay smooth.
    dark = 255 - cell.min(axis=2)
    alpha = np.where(ink, np.clip((dark - 40) * 1.4, 0, 255), 0).astype(np.uint8)
    img = np.zeros((*alpha.shape, 4), np.uint8)
    img[..., 3] = alpha
    out = Image.fromarray(img, "RGBA")
    return out.crop(out.getbbox())


def main(alpha_pdf: str, nums_pdf: str, out: str) -> None:
    out_dir = Path(out)
    out_dir.mkdir(parents=True, exist_ok=True)
    glyphs: dict[str, Image.Image] = {}

    rgb = render(alpha_pdf)
    for i, letter in enumerate(ALPHA_LETTERS):
        r, c = divmod(i, 5)
        g = cut(rgb, ALPHA_COLS[c], ALPHA_ROWS[r])
        if g:
            glyphs[letter] = g
    g = cut(rgb, (30, 290), ALPHA_ROWS[5])  # z; keeps the QR code (x > 690) out
    if g:
        glyphs["z"] = g

    rgb = render(nums_pdf)
    for i, digit in enumerate(NUM_ORDER):
        r, c = divmod(i, 5)
        g = cut(rgb, NUM_COLS[c], NUM_ROWS[r])
        if g:
            glyphs[digit] = g

    missing = [s for s in "abcdefghijklmnopqrstuvwxyz0123456789" if s not in glyphs]
    if missing:
        sys.exit(f"missing glyphs: {missing}")
    for symbol, img in glyphs.items():
        img.save(out_dir / f"{symbol}.png")
    print(f"wrote {len(glyphs)} glyphs to {out_dir}")


if __name__ == "__main__":
    main(*sys.argv[1:4])
