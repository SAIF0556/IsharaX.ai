#!/usr/bin/env bash
# Install-size gate (Frontend Tech Doc §5, FE-1.8): total download incl. install-time asset
# packs must be <= 80 MB. Uses bundletool's worst-case (MAX) download estimate.
# Usage: scripts/check-size-budget.sh path/to/app.aab [budget_mb]
set -euo pipefail

AAB="${1:?usage: $0 <aab> [budget_mb]}"
BUDGET_MB="${2:-80}"
BUNDLETOOL="${BUNDLETOOL:-bundletool}"

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

$BUNDLETOOL build-apks --bundle="$AAB" --output="$WORK/app.apks" --overwrite
# Output: "MIN,MAX" header then byte counts.
MAX_BYTES="$($BUNDLETOOL get-size total --apks="$WORK/app.apks" | tail -1 | cut -d, -f2 | tr -d '\r')"
MAX_MB=$(( MAX_BYTES / 1024 / 1024 ))

echo "Estimated max download: ${MAX_MB} MB (budget ${BUDGET_MB} MB)"
if (( MAX_BYTES > BUDGET_MB * 1024 * 1024 )); then
  echo "Size budget exceeded." >&2
  exit 1
fi
