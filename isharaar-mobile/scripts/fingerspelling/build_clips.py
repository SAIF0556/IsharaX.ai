"""
Step 2 of the fingerspelling clip build: turn the extracted line-art glyphs into the
per-letter clips the Chain Card chains together at runtime (FE-1.8).

Writes <out_dir>/<symbol>.mp4 (480p H.264 Main, no audio, fast start, PRD section 9 spec)
and <out_dir>/<symbol>.webp (animated fallback for very low-end devices).

Styles:
  poster  the official drawing eases in (fade + slight scale) and holds.
  draw    the drawing is drawn on from the wrist upward, then holds.

Usage: python build_clips.py <glyph_dir> <out_dir> --style poster|draw
"""
import argparse
import subprocess
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image

W, H, FPS = 640, 480, 30  # 4:3, matches SignVideoFrame's default aspect ratio
MARGIN = 36
DURATION_MS = 2800
ANIM_MS = 200  # quick reveal, then a long hold (2.6 s) so the learner can study the handshape
BACKGROUND = np.array([249, 250, 236], np.float32)  # same cream as the ISLRTC poster
INK = np.array([24, 24, 30], np.float32)
WEBP_FPS = 15


def ease_out(t: float) -> float:
    return 1 - (1 - t) ** 3


def load_glyph(path: Path) -> np.ndarray:
    """Alpha (H, W) float32 in [0, 1], the glyph fitted and centred on the frame."""
    img = Image.open(path).convert("RGBA")
    scale = min((W - 2 * MARGIN) / img.width, (H - 2 * MARGIN) / img.height)
    img = img.resize((round(img.width * scale), round(img.height * scale)), Image.LANCZOS)
    canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    canvas.paste(img, ((W - img.width) // 2, (H - img.height) // 2))
    return np.asarray(canvas)[..., 3].astype(np.float32) / 255


def compose(alpha: np.ndarray) -> np.ndarray:
    a = alpha[..., None]
    return (BACKGROUND * (1 - a) + INK * a).astype(np.uint8)


def poster_frames(alpha: np.ndarray, n: int, anim_n: int):
    glyph = Image.fromarray((alpha * 255).astype(np.uint8))
    for i in range(n):
        p = ease_out(min(1.0, i / max(1, anim_n - 1)))
        scale = 0.94 + 0.06 * p
        scaled = glyph.resize((round(W * scale), round(H * scale)), Image.BILINEAR)
        canvas = Image.new("L", (W, H), 0)
        canvas.paste(scaled, ((W - scaled.width) // 2, (H - scaled.height) // 2))
        yield compose(np.asarray(canvas).astype(np.float32) / 255 * p)


def draw_frames(alpha: np.ndarray, n: int, anim_n: int):
    ys, xs = np.nonzero(alpha > 0.05)
    # Reveal radiates from the bottom centre of the drawing, where the wrists are.
    ax, ay = (xs.min() + xs.max()) / 2, ys.max()
    yy, xx = np.mgrid[0:H, 0:W]
    dist = np.hypot(xx - ax, (yy - ay) * 1.15)
    dist = dist / dist[alpha > 0.05].max()
    soft = 0.06
    for i in range(n):
        p = ease_out(min(1.0, i / max(1, anim_n - 1)))
        front = p * (1 + soft)
        reveal = np.clip((front - dist) / soft, 0, 1)
        yield compose(alpha * reveal)


def encode_mp4(frames, out: Path) -> None:
    cmd = [
        imageio_ffmpeg.get_ffmpeg_exe(), "-y", "-loglevel", "error",
        "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
        "-an", "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p",
        "-crf", "22", "-g", str(FPS), "-movflags", "+faststart", str(out),
    ]
    proc = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for f in frames:
        proc.stdin.write(f.tobytes())
    proc.stdin.close()
    if proc.wait() != 0:
        raise SystemExit(f"ffmpeg failed for {out}")


def encode_webp(frames: list[np.ndarray], out: Path) -> None:
    step = FPS // WEBP_FPS
    imgs = [Image.fromarray(f).resize((W // 2, H // 2), Image.LANCZOS) for f in frames[::step]]
    imgs[0].save(out, save_all=True, append_images=imgs[1:], duration=1000 // WEBP_FPS, loop=0, quality=70, method=6)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("glyph_dir")
    ap.add_argument("out_dir")
    ap.add_argument("--style", choices=["poster", "draw"], required=True)
    args = ap.parse_args()

    out_dir = Path(args.out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    n = DURATION_MS * FPS // 1000
    anim_n = ANIM_MS * FPS // 1000
    make = poster_frames if args.style == "poster" else draw_frames

    for path in sorted(Path(args.glyph_dir).glob("*.png")):
        frames = list(make(load_glyph(path), n, anim_n))
        encode_mp4(frames, out_dir / f"{path.stem}.mp4")
        encode_webp(frames, out_dir / f"{path.stem}.webp")
    print(f"{args.style}: wrote {len(list(out_dir.glob('*.mp4')))} clips to {out_dir}")


if __name__ == "__main__":
    main()
