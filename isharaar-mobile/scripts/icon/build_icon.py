"""Builds the launcher icon: an original vector hand with the index finger raised (the sign for "I",
for Ishara). Drawn from simple shapes, not from the ISLRTC posters, so it carries no licence
restriction. Run from isharaar-mobile with a Python that has Pillow:

    .fs-build/venv/bin/python scripts/icon/build_icon.py

NOTE: the Deaf Content Review Board must confirm the handshape reads as ISL "I" before release.
"""
from pathlib import Path
from PIL import Image, ImageDraw

RES = Path(__file__).resolve().parents[2] / "android/app/src/main/res"
BG, HAND, LINE = "#1D4ED8", "#F7F4EE", "#1D4ED8"

# (x1, y1, x2, y2, radius) in a 108 x 108 adaptive-icon viewport; the safe zone is 21..87.
INDEX = (47, 22, 60, 66, 6.5)
FIST = (36, 52, 74, 84, 12)
THUMB = (38, 62, 58, 72, 5)
DIVIDERS = [(61, 55, 61, 68), (67.5, 55, 67.5, 68)]
LINE_W = 1.8


def rrect_path(x1, y1, x2, y2, r):
    return (f"M{x1 + r},{y1} H{x2 - r} A{r},{r} 0 0 1 {x2},{y1 + r} V{y2 - r} "
            f"A{r},{r} 0 0 1 {x2 - r},{y2} H{x1 + r} A{r},{r} 0 0 1 {x1},{y2 - r} "
            f"V{y1 + r} A{r},{r} 0 0 1 {x1 + r},{y1} Z")


def vector(name, shapes_xml, bg=None):
    return (f'<vector xmlns:android="http://schemas.android.com/apk/res/android"\n'
            f'    android:width="108dp" android:height="108dp"\n'
            f'    android:viewportWidth="108" android:viewportHeight="108">\n{shapes_xml}</vector>\n')


def path(d, fill=None, stroke=None, width=None):
    out = f'    <path android:pathData="{d}"'
    if fill:
        out += f' android:fillColor="{fill}"'
    if stroke:
        out += f' android:strokeColor="{stroke}" android:strokeWidth="{width}" android:strokeLineCap="round"'
    return out + " />\n"


def write_vectors():
    d = RES / "drawable"
    fg = path(rrect_path(*INDEX), fill=HAND) + path(rrect_path(*FIST), fill=HAND)
    fg += path(rrect_path(*THUMB), fill=HAND, stroke=LINE, width=LINE_W)
    for x1, y1, x2, y2 in DIVIDERS:
        fg += path(f"M{x1},{y1} L{x2},{y2}", stroke=LINE, width=LINE_W)
    (d / "ic_launcher_foreground.xml").write_text(vector("fg", fg))
    mono = path(rrect_path(*INDEX), fill="#000000") + path(rrect_path(*FIST), fill="#000000")
    (d / "ic_launcher_monochrome.xml").write_text(vector("mono", mono))
    (RES / "values/ic_launcher_background.xml").write_text(
        f'<resources>\n    <color name="ic_launcher_background">{BG}</color>\n</resources>\n')
    adaptive = ('<?xml version="1.0" encoding="utf-8"?>\n<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
                '    <background android:drawable="@color/ic_launcher_background" />\n'
                '    <foreground android:drawable="@drawable/ic_launcher_foreground" />\n'
                '    <monochrome android:drawable="@drawable/ic_launcher_monochrome" />\n</adaptive-icon>\n')
    any_dir = RES / "mipmap-anydpi-v26"
    any_dir.mkdir(exist_ok=True)
    for n in ("ic_launcher.xml", "ic_launcher_round.xml"):
        (any_dir / n).write_text(adaptive)


def render(size, shape):
    ss = 4
    s = size * ss
    k = s / 72.0  # legacy icons: show the 72-unit centre of the viewport across the whole icon
    def sc(v):
        return (v - 18) * k
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    dr = ImageDraw.Draw(img)
    if shape == "round":
        dr.ellipse((0, 0, s - 1, s - 1), fill=BG)
    else:
        dr.rounded_rectangle((0, 0, s - 1, s - 1), radius=int(s * 0.22), fill=BG)
    for box in (INDEX, FIST):
        x1, y1, x2, y2, r = box
        dr.rounded_rectangle((sc(x1), sc(y1), sc(x2), sc(y2)), radius=r * k, fill=HAND)
    x1, y1, x2, y2, r = THUMB
    dr.rounded_rectangle((sc(x1), sc(y1), sc(x2), sc(y2)), radius=r * k, fill=HAND, outline=LINE, width=int(LINE_W * k))
    for x1, y1, x2, y2 in DIVIDERS:
        dr.line((sc(x1), sc(y1), sc(x2), sc(y2)), fill=LINE, width=int(LINE_W * k))
    return img.resize((size, size), Image.LANCZOS)


def write_legacy():
    for dens, px in (("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)):
        render(px, "square").save(RES / f"mipmap-{dens}/ic_launcher.png")
        render(px, "round").save(RES / f"mipmap-{dens}/ic_launcher_round.png")
    render(512, "square").save(Path(__file__).parent / "preview.png")


if __name__ == "__main__":
    write_vectors()
    write_legacy()
    print("icon written")
