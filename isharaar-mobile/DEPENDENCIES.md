# Dependencies

Required by Frontend Tech Doc FE-1.1. Every runtime dependency is pinned to an exact version
(enforced by `__tests__/app/guardrails.test.ts`). Review this table every quarter; the risk
register calls out unmaintained libraries as a *realised* risk.

"New Arch" = works with the New Architecture only (Fabric + TurboModules / Nitro / JSI). The
legacy architecture is not used anywhere in this app.

Last reviewed: 26 Sep 2026.

## Runtime

| Package | Version | Licence | Released | New Arch | Why / notes |
|---|---|---|---|---|---|
| react-native | 0.86.3 | MIT | 2026-08-24 | Yes | 0.86.x rather than 0.87.x because Expo SDK 57 (stable, needed for expo-image) targets 0.86.3; SDK 58 is still preview. Move to 0.87 with SDK 58 stable. |
| react | 19.2.3 | MIT | 2025-12-11 | — | Pinned by RN 0.86. |
| expo | 57.0.25 | MIT | 2026-09-24 | Yes | Expo Modules core only (autolinking + `expo-image`). No Expo Go, no managed workflow, no Expo CLI bundling. |
| expo-image | 57.0.5 | MIT | 2026-09-11 | Yes | Replaces the unmaintained react-native-fast-image. Also plays tier-C animated WebP (FE-1.11). |
| react-native-vision-camera | 5.2.3 | MIT | 2026-08-20 | Yes (Nitro) | v5; v4 is unmaintained. |
| react-native-vision-camera-worklets | 5.2.3 | MIT | 2026-08-20 | Yes | Frame-output worklet runtime for VisionCamera v5. |
| react-native-nitro-modules | 0.37.1 | MIT | 2026-08-27 | Yes | Peer of VisionCamera v5, MMKV v4 and `@isharaar/ocr`. |
| react-native-nitro-image | 0.15.2 | MIT | 2026-08-20 | Yes | Peer of VisionCamera; renders the in-memory freeze-frame snapshot (never written to disk). |
| react-native-worklets | 0.10.1 | MIT | 2026-07-01 | Yes | Version aligned with Expo SDK 57 / Reanimated 4.5. |
| react-native-reanimated | 4.5.1 | MIT | 2026-07-02 | Yes | Version aligned with Expo SDK 57. |
| @op-engineering/op-sqlite | 18.2.5 | MIT (SQLCipher community: BSD-style) | 2026-09-20 | Yes (JSI) | Built with `sqlcipher: true`, `fts5: true` (see `package.json` → `op-sqlite`). One connection per DB. |
| react-native-mmkv | 4.3.2 | MIT | 2026-06-22 | Yes (Nitro) | v4 API (`createMMKV`, `.remove`), wrapped in `src/data/kv/settings.ts`. |
| react-native-video | 6.19.3 | MIT | 2026-09-18 | Yes (interop) | v6 until v7 (Nitro) is GA; wrapped by `ChainPlayer` so the migration is local. |
| react-native-haptic-feedback | 3.0.0 | MIT | 2026-03-29 | Yes | Named patterns in `src/lib/haptics.ts`. |
| react-native-svg | 15.15.4 | MIT | 2026-03-18 | Yes | Icon set and avatars. |
| @react-navigation/native | 7.4.1 | MIT | 2026-09-15 | Yes | |
| @react-navigation/native-stack | 7.19.2 | MIT | 2026-09-17 | Yes | |
| react-native-screens | 4.26.0 | MIT | 2026-07-10 | Yes | Aligned with Expo SDK 57. |
| react-native-safe-area-context | 5.7.0 | MIT | 2026-02-24 | Yes | Edge-to-edge insets (Android 15+). |
| @shopify/flash-list | 2.0.2 | MIT | 2025-08-05 | Yes | Aligned with Expo SDK 57. Oldest release in the tree; watch for 2.x updates. |
| zustand | 5.0.15 | MIT | 2026-08-13 | — | UI state only. |
| i18next | 26.4.2 | MIT | 2026-09-03 | — | |
| react-i18next | 17.0.15 | MIT | 2026-09-21 | — | |
| @isharaar/ocr | local | Apache-2.0 (app) | — | Yes (Nitro) | `modules/isharaar-ocr`: ML Kit text recognition as a VisionCamera v5 plugin. |

## Native (Gradle)

| Artifact | Version | Licence | Notes |
|---|---|---|---|
| com.google.mlkit:text-recognition | 16.0.1 | ML Kit terms (free, proprietary) | **Bundled** Latin model, ~4 MB. Never the unbundled Play Services variant in Phase 1. |
| androidx.camera:camera-core | 1.7.0-alpha03 | Apache-2.0 | Same line as VisionCamera 5.2.3; only `ImageProxy` is used by the OCR plugin. |

## Not yet added (by design)

| Package | Phase | Reason it is not in the tree yet |
|---|---|---|
| ts-fsrs 5.x (exact pin) | 2 | FE-2.1. |
| react-native-notify-kit | 2 | FE-2.6. Replaces Notifee, archived 7 Apr 2026. |
| lottie-react-native | 2 | FE-2.4 rewards garden (strict size budget). |
| compromise | 3 | FE-3.4, lazy-loaded on the fallback path only. |
| com.google.mlkit:text-recognition-devanagari | 3 | FE-3.3. |
| @powersync/*, @supabase/*, @livekit/* | Online Plus | Only under `src/features/online/**` (ESLint network ban). |
| react-native-fast-tflite, MediaPipe Tasks | 4 | GPU delegate only, never NNAPI. |

## Dev

`typescript`, `jest`, `@testing-library/react-native` 14, `eslint` 8 + `@react-native/eslint-config`,
`eslint-plugin-react-native-a11y`, `babel-plugin-module-resolver`, `nitrogen` 0.37.1 (OCR bindings).
