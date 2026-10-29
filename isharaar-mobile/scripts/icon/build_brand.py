"""Builds the app logo and launcher icons from the supplied logo artwork.

    python scripts/icon/build_brand.py <logo.png>     # needs Pillow

The artwork is an app icon (a rounded square) on a wider blue backdrop with a corner watermark.
This crops the rounded square, masks its corners, and writes:
  - src/assets/brand/logo.png                      the in-app logo (512 px)
  - android/.../mipmap-*/ic_launcher(.round).png   legacy launcher icons
  - android/.../drawable-nodpi/ic_launcher_foreground.png and the matching background colour
    for the adaptive icon (the artwork is scaled into the safe zone so launcher masks never cut it)
"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
RES = ROOT / "android/app/src/main/res"
# The rounded square inside the 2752 x 1536 artwork (found by eye), inset a little so the
# lighter backdrop at the corners is cut away by the mask below.
BOX = (727, 140, 2028, 1420)
CORNER = 0.215  # corner radius as a share of the icon width


def rounded(img: Image.Image, size: int, radius_share: float = CORNER) -> Image.Image:
    img = img.resize((size, size), Image.LANCZOS).convert("RGBA")
    scale = 4  # draw the mask large, then shrink, for smooth edges
    mask = Image.new("L", (size * scale, size * scale), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size * scale - 1, size * scale - 1), radius=int(size * scale * radius_share), fill=255)
    img.putalpha(mask.resize((size, size), Image.LANCZOS))
    return img


def circle(img: Image.Image, size: int) -> Image.Image:
    img = img.resize((size, size), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size * 4, size * 4), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size * 4 - 1, size * 4 - 1), fill=255)
    img.putalpha(mask.resize((size, size), Image.LANCZOS))
    return img


def main(logo: str) -> None:
    art = Image.open(logo).convert("RGB").crop(BOX)
    side = min(art.size)
    left, top = (art.width - side) // 2, (art.height - side) // 2
    art = art.crop((left, top, left + side, top + side))

    brand = ROOT / "src/assets/brand"
    brand.mkdir(parents=True, exist_ok=True)
    rounded(art, 512).save(brand / "logo.png", optimize=True)

    for density, px in {"mdpi": 48, "hdpi": 72, "xhdpi": 96, "xxhdpi": 144, "xxxhdpi": 192}.items():
        folder = RES / f"mipmap-{density}"
        rounded(art, px).save(folder / "ic_launcher.png", optimize=True)
        # The round icon shows the whole artwork inside a circle, with a small inset so no text is clipped.
        inset = Image.new("RGB", (side, side), art.getpixel((6, side // 2)))
        scaled = art.resize((int(side * 0.86), int(side * 0.86)), Image.LANCZOS)
        inset.paste(scaled, ((side - scaled.width) // 2, (side - scaled.height) // 2))
        circle(inset, px).save(folder / "ic_launcher_round.png", optimize=True)

    # Adaptive icon: 432 px layer (108 dp x 4); keep the artwork inside the 66 dp safe circle.
    layer = Image.new("RGBA", (432, 432), (0, 0, 0, 0))
    inner = rounded(art, int(432 * 0.64))
    layer.paste(inner, ((432 - inner.width) // 2, (432 - inner.height) // 2), inner)
    drawable = RES / "drawable-nodpi"
    drawable.mkdir(exist_ok=True)
    layer.save(drawable / "ic_launcher_foreground.png", optimize=True)

    # Background: the artwork's own edge colour, so the icon reads as one piece.
    edge = art.getpixel((side // 2, 12))
    (RES / "values/ic_launcher_background.xml").write_text(
        '<resources>\n    <color name="ic_launcher_background">#%02X%02X%02X</color>\n</resources>\n' % edge
    )
    print("written; adaptive background", "#%02X%02X%02X" % edge)


if __name__ == "__main__":
    main(sys.argv[1])
