#!/usr/bin/env bash
# Installs a starter pack exported by the content pipeline into the dev flavour's assets, so the
# next build opens real pipeline content instead of the dev seed.
#   cd ../isharaar-content-pipeline
#   npm run cli -- pack:export-app-db --dir out/starter-1/pack --out out/starter-1/app [--key <id>=<b64>]
#   cd ../isharaar-mobile && scripts/install-starter-pack.sh ../isharaar-content-pipeline/out/starter-1/app
# The copied files are git-ignored. Remove them (scripts/install-starter-pack.sh --clear) to go back
# to the dev seed.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/android/app/src/dev/assets/starter"

if [[ "${1:-}" == "--clear" ]]; then
  rm -rf "$DEST/starter.db" "$DEST/m"
  echo "Cleared pipeline starter pack from $DEST"
  exit 0
fi

SRC="${1:?usage: install-starter-pack.sh <dir with starter.db and m/> | --clear}"
[[ -f "$SRC/starter.db" ]] || { echo "No starter.db in $SRC" >&2; exit 1; }

rm -rf "$DEST/starter.db" "$DEST/m"
cp "$SRC/starter.db" "$DEST/starter.db"
[[ -d "$SRC/m" ]] && cp -R "$SRC/m" "$DEST/m"

# The pipeline's dev seed media are ~75-byte text stubs, not video, so every letter would fail to
# play. Overlay the playable dev clips (fs/<symbol>, wp/w_<lemma>) onto the paths starter.db uses.
if command -v sqlite3 >/dev/null; then
  while IFS='|' read -r symbol video webp; do
    [[ -f "$DEST/fs/$symbol.mp4" ]] && cp "$DEST/fs/$symbol.mp4" "$DEST/$video"
    [[ -n "$webp" && -f "$DEST/fs/$symbol.webp" ]] && cp "$DEST/fs/$symbol.webp" "$DEST/$webp"
  done < <(sqlite3 "$DEST/starter.db" "SELECT symbol, video, COALESCE(webp, '') FROM fs_clips")
  while IFS='|' read -r lemma video webp; do
    [[ -f "$DEST/wp/w_$lemma.mp4" ]] && cp "$DEST/wp/w_$lemma.mp4" "$DEST/$video"
    [[ -n "$webp" && -f "$DEST/wp/w_$lemma.webp" ]] && cp "$DEST/wp/w_$lemma.webp" "$DEST/$webp"
  done < <(sqlite3 "$DEST/starter.db" "SELECT lemma_en, sign_video, COALESCE(sign_webp, '') FROM words")
fi

echo "Installed $(du -h "$DEST/starter.db" | cut -f1) starter.db and $(find "$DEST/m" -type f 2>/dev/null | wc -l | tr -d ' ') media files into $DEST"
