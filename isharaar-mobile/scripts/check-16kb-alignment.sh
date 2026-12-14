#!/usr/bin/env bash
# 16 KB page-size gate (Frontend Tech Doc §5, FE-1.1). Play blocks updates without 16 KB
# support from 1 Feb 2027.
#   1. zipalign: uncompressed .so entries must be 16 KB-aligned inside the APK.
#   2. ELF: every PT_LOAD segment of every 64-bit .so (arm64-v8a, x86_64) must be aligned to
#      >= 16 KB (0x4000). 32-bit ABIs are skipped: 16 KB pages exist only on 64-bit Android,
#      so 32-bit phones always use 4 KB pages (same scope as Google's check_elf_alignment.sh).
# Usage: scripts/check-16kb-alignment.sh path/to/app.apk
set -euo pipefail

APK="${1:?usage: $0 <apk>}"
: "${ANDROID_HOME:?ANDROID_HOME must be set}"

BUILD_TOOLS="$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)"
READELF="$(ls "$ANDROID_HOME"/ndk/*/toolchains/llvm/prebuilt/*/bin/llvm-readelf 2>/dev/null | sort -V | tail -1)"
[[ -x "$READELF" ]] || { echo "llvm-readelf not found under \$ANDROID_HOME/ndk" >&2; exit 2; }

echo "zipalign -c -P 16 ..."
"$BUILD_TOOLS/zipalign" -c -P 16 -v 4 "$APK" > /dev/null

WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
rc=0
unzip -q "$APK" 'lib/*' -d "$WORK" || rc=$?
if (( rc != 0 )); then
  if (( rc == 11 )); then
    echo "No native libraries in $APK"
    exit 0
  fi
  echo "unzip failed with exit $rc for $APK" >&2
  exit "$rc"
fi

failed=0
checked=0
arm64_checked=0
while IFS= read -r so; do
  checked=$((checked + 1))
  if [[ "$so" == "$WORK/lib/arm64-v8a/"* ]]; then
    arm64_checked=$((arm64_checked + 1))
  fi
  while read -r align; do
    if (( align < 0x4000 )); then
      echo "FAIL ${so#"$WORK"/}: LOAD segment alignment $(printf '0x%x' "$align") < 0x4000"
      failed=1
    fi
  done < <("$READELF" -lW "$so" | awk '$1 == "LOAD" { print $NF }')
done < <(find "$WORK/lib/arm64-v8a" "$WORK/lib/x86_64" -name '*.so' 2>/dev/null || true)

if [[ -d "$WORK/lib" ]] && (( arm64_checked == 0 )); then
  echo "16 KB alignment check FAILED: $WORK/lib exists but zero arm64-v8a libraries were checked." >&2
  exit 1
fi

if (( failed )); then
  echo "16 KB alignment check FAILED. Rebuild the offending libraries with NDK r28+." >&2
  exit 1
fi
echo "16 KB alignment check passed ($checked libraries)."
