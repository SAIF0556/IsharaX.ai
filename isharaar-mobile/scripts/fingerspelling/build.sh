#!/usr/bin/env bash
# Builds the dev-only fingerspelling clips from the two ISLRTC posters.
# Usage: scripts/fingerspelling/build.sh [draw|poster]   (default: draw)
set -euo pipefail
STYLE="${1:-draw}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
WORK="${FS_WORK_DIR:-$ROOT/.fs-build}"
OUT="$ROOT/android/app/src/dev/assets/starter/fs"
ALPHA_URL="https://cdnbbsr.s3waas.gov.in/s3f7e2b2b75b04175610e5a00c1e221ebb/uploads/2025/06/202506021220778202.pdf"
NUMS_URL="https://cdnbbsr.s3waas.gov.in/s3f7e2b2b75b04175610e5a00c1e221ebb/uploads/2025/06/20250602595994688.pdf"

mkdir -p "$WORK"
[ -d "$WORK/venv" ] || python3 -m venv "$WORK/venv"
"$WORK/venv/bin/pip" install -q -r "$HERE/requirements.txt"
[ -f "$WORK/alpha.pdf" ] || curl -sSL -o "$WORK/alpha.pdf" "$ALPHA_URL"
[ -f "$WORK/nums.pdf" ] || curl -sSL -o "$WORK/nums.pdf" "$NUMS_URL"

"$WORK/venv/bin/python" "$HERE/extract_glyphs.py" "$WORK/alpha.pdf" "$WORK/nums.pdf" "$WORK/glyphs"
rm -rf "$OUT" && mkdir -p "$OUT"
"$WORK/venv/bin/python" "$HERE/build_clips.py" "$WORK/glyphs" "$OUT" --style "$STYLE"
echo "Installed '$STYLE' clips in $OUT (dev flavour only; never shipped in pilot/prod)."
