#!/usr/bin/env bash
# Builds a standalone, shareable test APK: dev flavour + release build type.
#   - JavaScript is bundled into the APK (no Metro, no laptop needed).
#   - Runs on placeholder content until the real starter pack lands (dev flavour only).
#   - arm64-v8a + armeabi-v7a, so it installs on 32- and 64-bit phones.
#   - Signed with the internal-testing key (NOT the Play upload key). Keep using the same
#     key, or testers must uninstall before installing a newer APK.
# Usage: scripts/build-test-apk.sh [--arm64]
set -euo pipefail

GRADLE_ARGS=()
SUFFIX=""
if [[ "${1:-}" == "--arm64" ]]; then
  GRADLE_ARGS+=("-PreactNativeArchitectures=arm64-v8a")
  SUFFIX="-arm64"
fi

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SIGNING_ENV="${ISHARA_SIGNING_ENV:-$HOME/.isharaar/internal-test-signing.env}"
[[ -f "$SIGNING_ENV" ]] || { echo "Missing signing config: $SIGNING_ENV" >&2; exit 1; }
set -a
# shellcheck disable=SC1090
source "$SIGNING_ENV"
set +a

# React Native needs JDK 17–21; prefer Android Studio's bundled JDK over a newer system JDK.
# Android Studio now bundles JDK 25, which fails the worklets CMake step; use JDK 21 (brew install
# openjdk@21) when it is there, then Android Studio's JDK.
BREW_JDK21=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home
if [[ -x "$BREW_JDK21/bin/java" ]]; then DEFAULT_JDK="$BREW_JDK21"; else DEFAULT_JDK="/Applications/Android Studio.app/Contents/jbr/Contents/Home"; fi
export JAVA_HOME="${ISHARA_JAVA_HOME:-$DEFAULT_JDK}"
export ANDROID_HOME="${ANDROID_HOME:-$HOME/Library/Android/sdk}"

(cd "$ROOT/android" && ./gradlew assembleDevRelease ${GRADLE_ARGS[@]+"${GRADLE_ARGS[@]}"} --console=plain)

VERSION="$(node -p "require('$ROOT/package.json').version")"
OUT="$ROOT/dist/IsharaX.ai-test-v${VERSION}${SUFFIX}.apk"
mkdir -p "$ROOT/dist"
cp "$ROOT/android/app/build/outputs/apk/dev/release/app-dev-release.apk" "$OUT"

"$ROOT/scripts/check-16kb-alignment.sh" "$OUT"
APKSIGNER="$(ls -d "$ANDROID_HOME"/build-tools/* | sort -V | tail -1)/apksigner"
"$APKSIGNER" verify --print-certs "$OUT" | grep -E "Signer #1 certificate DN|SHA-256"

echo
echo "Shareable APK: $OUT ($(du -h "$OUT" | cut -f1))"
