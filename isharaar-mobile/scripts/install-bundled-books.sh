#!/usr/bin/env bash
# Bundles textbook PDFs into the app (assets/books/), so they are in My Books from the first launch.
#   scripts/install-bundled-books.sh ../Class_6_Books/Maths
# The copied PDFs are NCERT material and are git-ignored: never commit them. Each PDF adds its size to
# the app (the Class 6 Maths book is about 39 MB; the install budget is 80 MB, scripts/check-size-budget.sh).
# `--clear` builds without bundled books.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/android/app/src/main/assets/books"

if [[ "${1:-}" == "--clear" ]]; then
  rm -rf "$DEST"
  echo "Removed bundled books from $DEST"
  exit 0
fi

SRC="${1:?usage: install-bundled-books.sh <folder with PDFs> | --clear}"
[[ -d "$SRC" ]] || { echo "No such folder: $SRC" >&2; exit 1; }
rm -rf "$DEST"
mkdir -p "$DEST"
count=0
for f in "$SRC"/*.pdf; do
  [[ -e "$f" ]] || continue
  name="$(basename "$f")"
  # Book file names are NCERT codes (fhgp106.pdf); the app only accepts plain names like these.
  [[ "$name" =~ ^[A-Za-z0-9_-]{1,40}\.pdf$ ]] || { echo "Skipping $name (unsupported file name)" >&2; continue; }
  cp "$f" "$DEST/$name"
  count=$((count + 1))
done
echo "Bundled $count books ($(du -sh "$DEST" | cut -f1)) into $DEST"
