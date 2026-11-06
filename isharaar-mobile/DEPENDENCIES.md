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
| expo-keep-awake | 57.0.2 | MIT | 2026-09-11 | Yes | Keeps the screen on while a picture lesson is open (a window flag; no permission). |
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
| ts-fsrs | 5.4.2 | MIT | 2026-09 | — (pure TS) | FE-2.1 scheduler (FSRS-6). Pinned exactly; parameters + `fsrsParamsVersion` live in MMKV. Upgrading requires re-deriving `review_state` from `quiz_history`. |
| react-native-notify-kit | 10.8.0 | Apache-2.0 | 2026-09 | Yes | FE-2.6 daily reminder. Replaces archived Notifee. Its manifest requests INTERNET and SCHEDULE_EXACT_ALARM; the app manifest strips both (`tools:node="remove"`, guarded by `guardrails.test.ts`). |
| @sentry/react-native | 8.33.0 | MIT | 2026 | Yes | Optional crash reports. **Off unless a Sentry key is set in `src/lib/crash/config.json` and a parent opts in**; loaded lazily so it never runs otherwise. Native auto-init is off (`io.sentry.auto-init=false`); no extra permissions. Options and scrubbing: `src/lib/crash/`. |
| @noble/curves | 2.4.0 | MIT | 2026-09 | — (pure JS) | FE-3.1 Ed25519 verification of pack manifests. Hermes has no WebCrypto. ESM-only; Jest transforms it (`jest.config.js`). |
| @noble/hashes | 2.4.0 | MIT | 2026-09 | — (pure JS) | FE-3.1 streaming SHA-256 of every downloaded pack file. |
| react-native-qrcode-svg | 6.3.26 | MIT | 2026-09 | Yes (uses react-native-svg) | FE-3.6 teacher assignment QR codes. |
| expo-file-system | 57.0.7 | MIT | 2026-09 | Yes | FE-3.1/3.2 pack files under the private document directory. Interim downloader only (restarts a file after interruption); `PACK_BASE_URL` is empty, so downloads are off. |
| IsharaBooks (app-local TurboModule) | local | Apache-2.0 (app) | — | Yes (codegen TurboModule) | `android/app/.../books`: document picker, Android `PdfRenderer` page renders, ML Kit OCR on rendered pages. No new third-party library. |
| @isharaar/ocr | local | Apache-2.0 (app) | — | Yes (Nitro) | `modules/isharaar-ocr`: ML Kit text recognition as a VisionCamera v5 plugin. |

## Native (Gradle)

| Artifact | Version | Licence | Notes |
|---|---|---|---|
| com.google.mlkit:text-recognition | 16.0.1 | ML Kit terms (free, proprietary) | **Bundled** Latin model, ~4 MB. Never the unbundled Play Services variant in Phase 1. |
| androidx.camera:camera-core | 1.7.0-alpha03 | Apache-2.0 | Same line as VisionCamera 5.2.3; only `ImageProxy` is used by the OCR plugin. |

## Not yet added (by design)

| Package | Phase | Reason it is not in the tree yet |
|---|---|---|
| compromise | 3 (deferred) | FE-3.4 English fallback. An irregular-form table plus suffix rules cover the common cases today; add `compromise` lazily only if the Class 6 hit-rate benchmark needs it. |
| lottie-react-native | 2 (deferred) | FE-2.4 garden. The garden is drawn with react-native-svg until an illustrator supplies Lottie segments (< 60 KB each); swap `GardenView` then. |
| compromise | 3 | FE-3.4, lazy-loaded on the fallback path only. |
| com.google.mlkit:text-recognition-devanagari | 3 | FE-3.3. |
| @powersync/*, @supabase/*, @livekit/* | Online Plus | Only under `src/features/online/**` (ESLint network ban). |
| react-native-fast-tflite, MediaPipe Tasks | 4 | GPU delegate only, never NNAPI. |

## Dev

`typescript`, `jest`, `@testing-library/react-native` 14, `eslint` 8 + `@react-native/eslint-config`,
`eslint-plugin-react-native-a11y`, `babel-plugin-module-resolver`, `nitrogen` 0.37.1 (OCR bindings).
