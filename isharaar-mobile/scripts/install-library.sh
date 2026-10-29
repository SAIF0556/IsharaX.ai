#!/usr/bin/env bash
# Bundles the Signs Library index (library.db, made by the content pipeline) into every flavour.
#   cd ../isharaar-content-pipeline
#   npm run cli -- topics:build --inventory .local/inventory/isl-inventory-ids.csv --textbooks .local/textbooks --out .local/topics
#   npm run cli -- topics:export-app --db .local/topics/isl-topics.db --out .local/topics/library.db
#   cd ../isharaar-mobile && scripts/install-library.sh ../isharaar-content-pipeline/.local/topics/library.db
# The index holds titles and Google Drive file ids only. The copied file is git-ignored; use
# `--clear` to build without a library (its Browse button is then hidden).
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DEST="$ROOT/android/app/src/main/assets/starter"

if [[ "${1:-}" == "--clear" ]]; then
  rm -f "$DEST/library.db"
  echo "Removed library.db from $DEST"
  exit 0
fi

SRC="${1:?usage: install-library.sh <library.db> | --clear}"
[[ -f "$SRC" ]] || { echo "No such file: $SRC" >&2; exit 1; }
mkdir -p "$DEST"
cp "$SRC" "$DEST/library.db"
echo "Installed $(du -h "$DEST/library.db" | cut -f1) library.db into $DEST"

