# IsharaAR — Frontend and Backend Technical Documents (Engineering Manager Edition, September 2026)

IsharaAR is buildable as specified, but only if the team swaps four ageing libraries in the PRD and treats the ≤80 MB install, the <150 ms scan-to-sign path and DPDP-grade consent as architecture constraints from day one, not as late-stage polish. The swaps are react-native-fast-image → expo-image, notifee → react-native-notify-kit (or expo-notifications), VisionCamera v4 → v5, and the NNAPI delegate → the LiteRT GPU delegate. The two documents below are what I would hand to a mobile squad and a platform squad on day one. Every task has an owner, dependencies, how-to, acceptance criteria, pitfalls, anti-patterns and a Definition of Done.

## TL;DR

- **The stack still works, but four PRD choices are out of date.** Build on React Native 0.86+ with the New Architecture only, VisionCamera v5 (Nitro), op-sqlite with SQLCipher and MMKV v4. Replace react-native-fast-image with expo-image and notifee (archived 7 April 2026) with react-native-notify-kit. Use the LiteRT GPU delegate, never NNAPI. Ship bundled ML Kit Latin OCR, which Google's ML Kit guide says adds "~4MB per script". Target API 36, which Play Console Help requires for new apps and updates "Starting August 31, 2026".
- **The backend is two separate planes.** The content plane (packs, CDN, review board) never touches learner data and can run anywhere cheap. The learner-data plane (Online Plus) is opt-in, hosted in India and built around DPDP Rule 10 verifiable parental consent, CERT-In's 6-hour reporting and 180-day in-India logs, and safeguarding rules that are enforced when live-video tokens are issued.
- **Sequence against the PRD sign-offs.** Month 3: Scan, See, Save, fully offline, ≤80 MB. Month 6: FSRS review and family features, with sync groundwork. Month 10: chapter packs, Hindi OCR, Teacher Mode and live tutoring behind consent. Month 15: Mirror Mode and Sign Check at ≥85% agreement with Deaf reviewers. DPDP core obligations begin on 13 May 2027, so the consent and deletion plumbing must be production-grade before Online Plus opens to under-18s.

## Key Findings (verified external facts that shape both documents)

| Area | Finding (as of September 2026) | Implication for IsharaAR |
|---|---|---|
| React Native | RN 0.86 shipped 11 June 2026 with no user-facing breaking changes and full edge-to-edge support on Android 15+. The legacy architecture has been removed in current releases. | Pin to the latest 0.86.x/0.87.x patch. Every native dependency must support the New Architecture. |
| VisionCamera | V5 is a Nitro Modules rewrite. V4 is no longer actively maintained. Frame processors now run on `react-native-worklets`. | Use v5 and write the OCR plugin as a Nitro frame-processor plugin. The PRD's "v4+" becomes v5. |
| ML Kit Text Recognition v2 | Google's ML Kit Android guide (updated 17 Sep 2026) says bundled models are "statically linked, adding ~4MB per script". Unbundled models increase "app size by ~260KB per script" but must download before first use. The same page gives API 21+ in one place and API 23 in another, so plan for 23. | Bundle Latin in Phase 1 (≈4 MB). For Devanagari in Phase 3, bundle it too (≈4 MB more) if the budget allows; it still fits in 80 MB. |
| Google Play | Play Console Help: "Starting August 31, 2026: New apps and app updates must target Android 16 (API level 36) or higher", with extensions available to 1 November 2026. Android Developers: "Starting February 1, 2027, if your app updates don't support 16 KB memory page sizes, you won't be able to release these updates." | compileSdk/targetSdk 36 and minSdk 26. Rebuild every `.so` with NDK r28+ and verify 16 KB alignment in CI. |
| MMKV | v4 is a Nitro module. `new MMKV()` becomes `createMMKV()`, `.delete()` becomes `.remove()`, and `react-native-nitro-modules` is a peer dependency. | Wrap MMKV in a small settings service so API churn stays in one file. |
| op-sqlite | SQLCipher is a compile-time option set in `package.json` (`"op-sqlite": {"sqlcipher": true}`), opened with `encryptionKey`. Use exactly one connection per database. | The encryption key goes in Android Keystore, never in JS constants. |
| react-native-video | v6 is maintained. v7 (Nitro, full New Architecture) is in active development and may still break. Offline HLS download comes through a commercial add-on SDK. | Use v6 now and plan a v7 migration. For "save for offline", download a progressive MP4 rendition rather than HLS segments. |
| Images | Tomasz Sapeta (Expo) stated on X that "react-native-fast-image is no longer maintained". expo-image and react-native-turbo-image are the modern alternatives. | Use expo-image, added to the bare app through `install-expo-modules`. |
| Notifications | Invertase archived Notifee on 7 April 2026 (last release v9.1.8, December 2024). Its README says "We recommend that users migrate to expo-notifications", or to the "community-maintained fork react-native-notify-kit which serves as a drop-in replacement". | Use react-native-notify-kit (drop-in replacement), or expo-notifications if the reminder stays simple. |
| FSRS | ts-fsrs 5.x implements FSRS-6 (21 weights) and requires Node ≥20 for tooling. | Pin ts-fsrs exactly and store the parameter version alongside the parameters. |
| On-device ML | NNAPI was deprecated in Android 15. Android's NNAPI Migration Guide points developers to "TensorFlow Lite in Google Play Services and optionally TFLite GPU delegate for hardware acceleration". | fast-tflite gets the GPU delegate with CPU/XNNPACK fallback, and never NNAPI. |
| MediaPipe | Google AI Edge's Holistic guide says the task "outputs a total of 553 landmarks" (33 pose, 478 face including 10 iris, 21 per hand). Some Google docs still say 543/468, and mediapipe issue #6353 reports 478 face landmarks in testing. | Default to Hand + Pose landmarkers on low-end phones and gate Holistic behind a device-tier check. |
| PowerSync | Client SDKs are Apache 2.0/MIT. The server is FSL-1.1-ALv2, with a free self-hosted Open Edition. Configuration now uses Sync Streams (config edition 3), and Supabase JWKS is auto-configured. | Legally fine for a non-profit/CSR-funded app. Self-host in Mumbai if data residency requires it. |
| Cloudflare | R2 costs $0.015/GB-month with zero egress. Stream charges $5 per 1,000 minutes stored and $1 per 1,000 minutes delivered, supports signed URLs, has no DRM, and can produce MP4 downloads. | R2 for packs. Stream for streaming video on demand (VOD). Signed URLs are enough because we don't need DRM. |
| DPDP Rules 2025 | Notified 13 November 2025 (G.S.R. 846(E)). Rules 3 and 5–16 (consent, security, breach, retention, children) take effect 18 months later, on 13 May 2027. Rule 10 verifies that the parent is an "identifiable adult" using details already held, details the parent volunteers, or a "virtual token… issued by an authorised entity", including a DigiLocker service provider. Rule 7 requires notice to the Board "without delay" and a detailed report "within seventy-two hours". | Build the DigiLocker-token flow, the consent ledger and the breach runbook before opening Online Plus to under-18s. A January 2026 consultation on shortening the timeline had not been notified as of September 2026. |
| DPDP education exemption | The Fourth Schedule exempts an "educational institution" only for "tracking and behavioural monitoring" for educational activities or child safety. | It does not cleanly cover a publisher-run app. Plan for full Rule 10 compliance. |
| CERT-In | The 28 April 2022 Directions require reporting within 6 hours of noticing an incident, "logs of all their ICT systems… for a rolling period of 180 days… within the Indian jurisdiction", and clock sync to NIC/NPL NTP. | Put log storage in India and write a 6-hour reporting step into the runbook. |

---

# DOCUMENT 1 — IsharaAR — Frontend Technical Document

**Owner:** Engineering Manager, Mobile & Web · **Repos:** `isharaar-mobile`, `isharaar-web` · **Android applicationId:** `org.isharaar.app` · **Status:** v1.0, 26 Sept 2026

## Table of Contents
1. Overview and architecture
2. Tech stack (versions, licences, PRD deltas)
3. Repo and module structure
4. Coding standards
5. Environments, build flavours and CI/CD
6. Testing strategy and device matrix
7. Release and rollout plan
8. Phase 1 tasks (FE-1.x): Scan, See, Save
9. Phase 2 tasks (FE-2.x): Remember & Play
10. Phase 3 tasks (FE-3.x): Chapter Packs & Story Signs
11. Phase 4 tasks (FE-4.x): Practice Mirror
12. Online Plus client tasks (FE-OP.x)
13. Adult web frontends (FE-WEB.x)
14. Cross-cutting quality tasks (FE-Q.x)
15. Milestone and task index
16. Frontend risk register
17. Open questions

## 1. Overview and architecture

The app is an offline-first shell. Every Phase 1–4 feature must work in airplane mode. Online Plus is an optional layer that plugs into the same local database and never replaces it. My one-sentence rule for the team: **if a screen needs the network to show a sign the learner has already seen, that is a P0 bug.**

```mermaid
flowchart TB
  subgraph Device["Android phone (2–3 GB RAM, API 26+)"]
    UI["React Native UI (Fabric)\nicon-first screens, i18n hi/en"]
    State["Zustand stores + TanStack Query (online only)"]
    Cam["VisionCamera v5\nframe output worklet"]
    OCR["Nitro plugin: ML Kit TextRecognizer\n(Latin bundled / Devanagari)"]
    Lem["Lemmatiser\n(SQLite lemma_map → compromise / Hindi Trie)"]
    Player["Chain Card player\nreact-native-video (ExoPlayer/Media3)"]
    DB[("op-sqlite + SQLCipher\ncontent.db (read-only packs)\nlearner.db (encrypted)")]
    KV[("MMKV v4\nsettings, current profile, FSRS params")]
    Files[("App-private files\n/packs /clips /logs")]
    ML["Phase 4: MediaPipe Hand+Pose (native)\nfast-tflite (GPU delegate)"]
    Sync["Online Plus: PowerSync client (opt-in)"]
  end
  Cam --> OCR --> Lem --> DB
  UI --> State --> DB
  UI --> Player --> Files
  State --> KV
  Cam --> ML
  DB <--> Sync
  Sync -. "only if parent/adult enables" .-> Cloud[(isharaar-backend, India region)]
  Files -. "pack downloads (content only)" .-> CDN[(R2 CDN, signed manifests)]
```

**Key architectural decisions (and why):**
- **Two databases, not one.** `content.db` (plus one attached DB per pack) is read-only, signed and replaceable. `learner.db` is SQLCipher-encrypted and holds everything personal. Keeping them apart means a pack update can never corrupt a child's journal, and keeping learner data in its own file means we can encrypt it (and later sync it) independently. Whether packs also get SQLCipher is decided in FE-1.6.
- **No global Redux.** Zustand for UI state and direct SQL for data. The PRD rejected WatermelonDB for simplicity, and I agree: at 200–5,000 words a well-indexed SQLite query is under 5 ms.
- **The camera pipeline stays native plus worklets.** No OCR result crosses to the JS thread more than about 5 times a second.

## 2. Tech stack

| Concern | Choice | Version guidance (Sept 2026) | Licence | Note vs PRD |
|---|---|---|---|---|
| Framework | React Native (bare, TypeScript strict) | 0.86.x (released 11 Jun 2026) or latest 0.87.x patch; New Architecture only | MIT | Same |
| JS engine | Hermes | Bundled with RN | MIT | — |
| Camera | react-native-vision-camera | **v5.x (Nitro)** + react-native-worklets | MIT | v4 → v5 (v4 unmaintained) |
| OCR | Google ML Kit Text Recognition v2 (bundled `com.google.mlkit:text-recognition`, `text-recognition-devanagari`) | 16.0.x | Free, proprietary ML Kit terms | Same; wrapped as Nitro frame-processor plugin |
| Local DB | @op-engineering/op-sqlite with SQLCipher | Latest stable major | MIT (SQLCipher community: BSD-style) | Same |
| KV | react-native-mmkv + react-native-nitro-modules | **v4.x** | MIT | API changes (createMMKV) |
| Video | react-native-video (ExoPlayer/Media3) | v6.x stable; v7 (Nitro) after it goes GA | MIT | Same; v7 migration planned |
| Images | **expo-image** (via `install-expo-modules`) | Latest stable | MIT | **Replaces react-native-fast-image** |
| Animation | react-native-reanimated | 4.x | MIT | Same |
| Vector animation | lottie-react-native | Latest stable major | Apache-2.0 | Same; strict size budget |
| Haptics | react-native-haptic-feedback | Latest | MIT | Same |
| Notifications | **react-native-notify-kit** (Notifee-compatible) or expo-notifications | Latest | Apache-2.0 / MIT | **Replaces archived notifee** |
| Scheduler | ts-fsrs | **5.x pinned exactly (FSRS-6)** | MIT | "Port FSRS" → use library |
| English NLP | compromise | Latest | MIT | Same |
| Downloads | react-native-blob-util (Range + resume) or a small Kotlin WorkManager module | Latest | MIT | See FE-3.2 |
| Navigation | @react-navigation/native (native-stack) | 7.x | MIT | New |
| State | zustand | 5.x | MIT | New |
| i18n | i18next + react-i18next | Latest | MIT | New |
| Pose | MediaPipe Tasks Vision (Android AAR) — Hand + Pose landmarkers; Holistic on capable devices | Latest | Apache-2.0 | Same, tiered |
| Classifier | react-native-fast-tflite (LiteRT) | Latest | MIT | GPU delegate; **no NNAPI** |
| Sync (Online Plus) | @powersync/react-native + @powersync/op-sqlite | Latest | Apache-2.0 | Same |
| Live video | @livekit/react-native (default) or 100ms RN SDK | Latest | Apache-2.0 / proprietary | Same |
| Crash (opt-in) | Sentry RN SDK, self-hosted or EU/IN region, PII scrubbing | Latest | MIT (SDK) | New, consent-gated |
| Web | Next.js (App Router) + TypeScript + Supabase JS | Latest LTS | MIT | New |
| Testing | Jest, React Native Testing Library, Maestro (E2E), Detox optional | Latest | MIT | New |

## 3. Repo and module structure

```
isharaar-mobile/
  android/                     # applicationId org.isharaar.app, minSdk 26, targetSdk 36
    app/src/main/java/org/isharaar/
      ocr/                     # Nitro frame processor plugin: MlkitTextPlugin.kt
      pose/                    # MediaPipe landmarker plugin (Phase 4)
      keystore/                # SQLCipher key wrap/unwrap (Android Keystore)
  src/
    app/                       # navigation, providers, error boundary
    features/
      profiles/ consent/ scanner/ chaincard/ journal/ browse/
      review/ games/ rewards/ family/ reminders/
      packs/ sentence/ teacher/ mirror/ signcheck/
      online/ (auth, sync, stream, live, homework, wall)
    data/
      db/ (open.ts, migrations/NNN_*.sql, repositories/)
      kv/ (settings.ts)
      content/ (pack loader, manifest verify)
    design/ (tokens.ts, components/, icons/)
    i18n/ (hi.json, en.json)
    lib/ (lemmatiser/, fsrs/, haptics/, logger/, telemetry/)
  assets/starter/ (starter.db, media/*.mp4, *.webp)   # or Play Asset Pack
  e2e/ (maestro flows)
isharaar-web/  (apps/teacher, apps/review, apps/contribute, apps/safeguarding, packages/ui)
```

## 4. Coding standards
- TypeScript `strict: true`, no `any` without a comment explaining it. ESLint (typescript-eslint, react-hooks, react-native-a11y) and Prettier.
- **Feature folders own their SQL.** Repositories return typed objects, and screens never write SQL.
- **No network import in offline features.** An ESLint `no-restricted-imports` rule blocks `fetch`/`axios`/`@supabase/*` outside `features/online/**`. This is the cheapest privacy control you will ever get.
- Every user-visible string goes through i18n. Every icon has an `accessibilityLabel` in both languages.
- Worklets must be pure. No closures over large JS objects, and `frame.dispose()` is always called.
- Conventional Commits, trunk-based development with short-lived branches, and CODEOWNERS covering `data/db/migrations` (Tech Lead) and `features/consent` (Privacy Lead).

## 5. Environments, build flavours and CI/CD

| Flavour | Purpose | Network | Data |
|---|---|---|---|
| `dev` | Engineers | Staging backend | Seed DB |
| `pilot` | Delhi pilot school, internal testing track | Staging/prod content CDN only | Real, on-device |
| `prod` | Play production | Prod CDN; Online Plus behind remote flag | Real |

CI (GitHub Actions): lint → typecheck → unit tests → `assembleRelease` AAB → **size gate** (fail if the download size estimated by `bundletool get-size total` exceeds 80 MB) → **16 KB alignment check** (`zipalign -c -P 16` plus an ELF segment-alignment script on every `.so`) → Maestro smoke tests on a Firebase Test Lab low-end device → upload to the internal track. Signing uses Play App Signing, and the upload key lives in CI secrets.

## 6. Testing strategy and device matrix
- **Unit:** lemmatiser, FSRS wrapper, manifest verification, migrations (each migration tested from every previous schema version).
- **Component:** Chain Card sequencing and consent screens, using React Native Testing Library.
- **E2E (Maestro):** "3 taps to sign", profile creation (under-18 and 18+), offline pack install, QR assignment, delete profile.
- **Performance:** a Perfetto/systrace capture per release on the reference low-end device. Scanner FPS, OCR latency and first video frame are logged to the local perf log.
- **Device matrix (minimum):** (1) 2 GB RAM, Android 8.1 Go-class device; (2) 3 GB RAM Android 10 MediaTek Helio; (3) 3–4 GB Android 12 Unisoc; (4) 4 GB Android 14 Snapdragon 6-series; (5) Android 16 Pixel (16 KB page-size test); (6) one Samsung A-series with aggressive battery management. Buy these in Delhi. Do not rely on emulators for camera work.
- **Deaf-led usability testing** every phase: at least 6 children plus 2 parents, run by a Deaf facilitator, with sessions recorded only with consent.

## 7. Release and rollout plan
Internal track → closed track (pilot school, 20 phones) for 2 weeks → staged production rollout at 5% → 20% → 100%. Halt the rollout if crash-free sessions fall below 99.5% or ANRs exceed 0.47%. Every release includes a DB migration dry run on a copy of real pilot DBs (with consent) or on synthetic DBs at every past schema version.

---

## 8. Phase 1 tasks — "Scan, See, Save" (sign-off Month 3)

### FE-1.1 Project foundation and New Architecture baseline
- **Phase:** 1 · **Owner:** Mobile Tech Lead · **Depends on:** none · **Estimate:** M (1.5 weeks)
- **Context:** Every later metric (cold start <3 s, ≤80 MB, crash-free >99.5%) depends on a clean baseline. Google Play requires targetSdk 36 for new apps from 31 August 2026.
- **How to achieve:**
  1. `npx @react-native-community/cli init IsharaAR --version 0.86.x` (or the latest patch), then set `applicationId "org.isharaar.app"`, `minSdk 26`, `targetSdk 36`, `compileSdk 36`, and NDK r28+.
  2. Enable R8 full mode, `shrinkResources true`, ABI splits through the AAB (arm64-v8a and armeabi-v7a only; drop x86 from release).
  3. Add `install-expo-modules` (needed for expo-image) and verify that autolinking still works in the bare workflow.
  4. Set up Hermes, strict TypeScript, ESLint rules including the network-import ban, and path aliases.
  5. Handle edge-to-edge (RN 0.86 fixes Android 15+ insets). Use `react-native-safe-area-context` everywhere.
- **Expected outcomes:** An empty app cold-starts in under 1.2 s on the 2 GB device. The AAB base download is under 15 MB before content. CI is green, including the 16 KB check.
- **Take care of:** Every native library must be New-Architecture-ready. Keep a `DEPENDENCIES.md` recording each library's architecture support, licence and last release date. Android 8.0 devices run old WebView and GPU drivers, so test Lottie and video early.
- **Do NOT:** Use Expo Go or managed workflow. Leave old-architecture flags in place. Add analytics or ads SDKs, even "just for dev".
- **Test/DoD:** CI pipeline runs end to end, the app installs on all 6 matrix devices, and the size and 16 KB gates are enforced.

### FE-1.2 Navigation, state and app shell
- **Phase:** 1 · **Owner:** Senior RN Engineer · **Depends on:** FE-1.1 · **Estimate:** S
- **Context:** Principle 5 is "Three taps to any sign". Principle 6 covers shared phones.
- **How to achieve:** Use a native-stack navigator: `ProfilePicker → Home(Scan | My Words | Browse) → ChainCard`. Put the Scan tab first and make it the default. Hold `currentProfileId` in a Zustand store, persisted to MMKV. Wrap parent/teacher/settings routes in a `PinGate` screen.
- **Expected outcomes:** From a cold launch with the last profile remembered: tap 1 opens the scanner, tap 2 hits a word box, and the Chain Card plays. No route to settings, downloads or sharing without a PIN.
- **Take care of:** Android back-button behaviour in the scanner (pause the camera, don't exit the app). Deep links are disabled in Phase 1.
- **Do NOT:** Use drawer menus or hamburger icons (they are hidden and hard to discover), or tab bars with more than 3–4 icons.
- **DoD:** A Maestro flow measures ≤3 taps. The PIN gate has unit tests.

### FE-1.3 Design system: icon-first, calm, accessible
- **Phase:** 1 · **Owner:** UX Designer (Accessibility) + RN Engineer · **Depends on:** FE-1.1 · **Estimate:** M
- **Context:** PRD §10: no sound, targets ≥48×48 dp, video ≥60% of screen width, calm screens, high contrast, scalable text, TalkBack where feasible.
- **How to achieve:**
  - Tokens: 8-dp spacing grid; minimum touch target 56 dp (the extra margin over 48 helps small hands); primary actions in the bottom 40% of the screen.
  - Components: `IconButton` (icon plus at most 2 words), `SignVideoFrame` (enforces width ≥60% and no overlays inside its bounds), `CalmScreen` (disables edge animations while any `SignVideoFrame` is playing), `Toast` (centre-screen visual plus haptic, never sound).
  - A high-contrast theme and `allowFontScaling` respected up to 200%.
  - A haptics module with named patterns: `tapConfirm` (10 ms), `correct` (two short pulses), `tryAgain` (one soft long pulse). Never an alarming buzz.
- **Expected outcomes:** Every screen passes an automated a11y lint (labels, target sizes) and a manual TalkBack pass on the core flow.
- **Take care of:** Colour-blind-safe palettes. Stars and badges use shape as well as colour. Never convey state by colour alone.
- **Do NOT:** Use sound-only cues, captions over hands, animated borders or confetti at screen edges during playback, or text-only buttons.
- **DoD:** Storybook-style component catalogue reviewed and signed off by the Deaf UX reviewer.

### FE-1.4 Hindi/English i18n
- **Phase:** 1 · **Owner:** RN Engineer · **Depends on:** FE-1.3 · **Estimate:** S
- **How to achieve:** i18next with `hi` and `en` namespaces and ICU plurals. Bundle Noto Sans Devanagari (subset it to cut size). Language toggle in the parent area plus a quick toggle on the Chain Card print row.
- **Expected outcomes:** 100% of strings translated and Devanagari renders correctly (conjuncts, matras) on Android 8.
- **Take care of:** Hindi strings run about 30% longer, so test layouts with the longest strings.
- **Do NOT:** Machine-translate UI copy without review by a Hindi-literate Deaf educator, or use the term "hearing impaired" in user-facing text.
- **DoD:** A pseudo-locale test finds no hard-coded strings.

### FE-1.5 Local learner profiles, age band, consent (incl. ISL consent video) and PINs
- **Phase:** 1 · **Owner:** Senior RN Engineer + Privacy Lead · **Depends on:** FE-1.6 · **Estimate:** L (2.5 weeks)
- **Context:** PRD §11: up to 4 profiles chosen by avatar, no names. An age-band step. Parent consent for under-18s. Adults consent for themselves through an ISL video plus 3-point text (RPwD Act 2016 equal legal capacity). "If uncertain, treat as under 18". One-tap delete.
- **How to achieve:**
  1. Flow: `Pick avatar (12 illustrated avatars)` → `Age band: under 18 / 18+ / not sure` (not sure → treated as under 18) → consent branch.
  2. **Under 18:** a parent-facing screen with a plain Hindi/English notice and pictures (what is saved, that it stays on this phone, how to delete it), then a parent PIN (4–6 digits) and "I am the parent/guardian, I agree". Store `consent_by='parent'`.
  3. **18+:** play the ISL consent video (Deaf signer, about 60–90 s, bundled). The "I agree" button unlocks only after the video ends or the learner taps "I have understood" after at least 20 s. Also show the same 3 points in text and pictures. Offer an optional personal PIN. Store `consent_by='self'`.
  4. PINs: hash with a memory-hard KDF (argon2id through a native library, or PBKDF2-SHA256 with at least 310k iterations if argon2 is too slow on 2 GB devices), with a per-profile salt. Apply exponential back-off after 5 failures.
  5. "Delete this profile" (behind a PIN for under-18s) runs one transaction that deletes every row with this `profile_id` plus practice clips, then `VACUUM` in the background.
- **Expected outcomes:** 4-profile limit enforced. Profile creation takes under 60 s. Deletion leaves zero rows (verified by test). No free-text name field anywhere.
- **Take care of:** A child may tap "18+". Nudge with a picture-based confirmation ("Are you in school with a class teacher?") without asking for ID. Adult learners like Meera (19) are in Class 6, so never assume that "student" means "child". The family Mode link for an adult requires her explicit opt-in.
- **Do NOT:** Collect real names, phone numbers, photos or ID documents. Let a parent or teacher consent on behalf of an adult. Store PINs reversibly.
- **DoD:** Privacy Lead sign-off. A consent-record unit test covers every branch. The ISL video is approved by the Review Board.

### FE-1.6 op-sqlite + SQLCipher database, schema and migrations
- **Phase:** 1 · **Owner:** Mobile Tech Lead · **Depends on:** FE-1.1 · **Estimate:** M
- **Context:** Children's data is encrypted at rest, and "DB migrations tested on upgrade" is an NFR.
- **How to achieve:**
  1. Enable SQLCipher in `package.json`: `"op-sqlite": { "sqlcipher": true, "fts5": true }`.
  2. Key management: on first run generate 32 random bytes, wrap them with an Android Keystore AES-GCM key (a small Kotlin module), store the wrapped blob in app-private storage, and unwrap it at launch.
  3. Open exactly **one** connection per DB and export it as a singleton:
  ```ts
  import { open } from '@op-engineering/op-sqlite';
  export const learnerDb = open({ name: 'learner.db', encryptionKey: await KeyVault.getDbKey() });
  export const contentDb = open({ name: 'content.db' }); // packs signed, not secret
  ```
  4. Schema (learner.db):
  ```sql
  CREATE TABLE schema_version(v INTEGER NOT NULL);
  CREATE TABLE profiles(id TEXT PRIMARY KEY, avatar TEXT NOT NULL, created_at INTEGER NOT NULL,
    grade INTEGER, age_band TEXT CHECK(age_band IN ('u18','18plus')) NOT NULL,
    consent_by TEXT CHECK(consent_by IN ('parent','self')) NOT NULL, consent_at INTEGER NOT NULL,
    pin_hash TEXT, pin_salt TEXT, telemetry_opt_in INTEGER DEFAULT 0);
  CREATE TABLE journal(profile_id TEXT, word_id TEXT, first_seen INTEGER, source TEXT CHECK(source IN ('scan','browse','assignment')),
    is_difficult INTEGER DEFAULT 0, times_viewed INTEGER DEFAULT 1, PRIMARY KEY(profile_id, word_id));
  CREATE TABLE flags(profile_id TEXT, surface_form TEXT, lang TEXT, created_at INTEGER);
  CREATE INDEX idx_journal_profile ON journal(profile_id, first_seen DESC);
  ```
  content.db contains `words`, `lemma_map(surface_form, lang, word_id)` with an index on `(lang, surface_form)`, and `packs`.
  5. Migrations: numbered SQL files, run inside a transaction, forward-only, with a `schema_version` check. Take a pre-migration backup copy and roll back on failure.
- **Expected outcomes:** Lemma lookup takes under 5 ms (p95) on the 2 GB device. Every migration path from v1 to vN passes in CI.
- **Take care of:** SQLCipher adds some overhead, so benchmark the lookup path. Keep content.db unencrypted but signature-verified. Losing the Keystore (factory reset, some OEM bugs) means the learner DB can't be read: detect this, explain it with pictures, and offer a fresh start.
- **Do NOT:** Hard-code the key, open multiple connections, use `DROP TABLE` in migrations without a data-copy step, or put learner rows in content.db.
- **DoD:** Migration test matrix passes. A security review confirms the key never appears in JS logs.

### FE-1.7 MMKV settings service
- **Phase:** 1 · **Owner:** RN Engineer · **Depends on:** FE-1.1 · **Estimate:** XS
- **How to achieve:** `const settings = createMMKV({ id: 'isharaar.settings' });` (v4 API), wrapped in typed getters. Keys: `currentProfileId`, `lang`, `videoSpeed`, `mirror`, `wifiOnly`, `autoFreeLimitMB`, `fsrsParamsVersion`. Use `.remove()` instead of `.delete()`.
- **Take care of:** MMKV isn't encrypted by default. Store nothing personal in it beyond the opaque profile ID.
- **Do NOT:** Store PINs, consent records or journals in MMKV.
- **DoD:** Unit tests with a mocked MMKV.

### FE-1.8 Bundled starter pack and size budget
- **Phase:** 1 · **Owner:** Mobile Tech Lead + Content Ops · **Depends on:** BE-2.6 · **Estimate:** M
- **Context:** 200 Class 6 words plus the fingerspelling alphabet and numbers, and an install of ≤80 MB.
- **How to achieve:** Budget: base code and native libraries ≈18 MB (RN, Hermes, SQLCipher, VisionCamera, ExoPlayer) + ML Kit Latin ≈4 MB + fonts 1 MB + ISL consent video 3 MB + starter media (200 × (sign 0.25 MB + fingerspelling 0.2 MB) ≈ 90 MB raw is **too much**). So:
  - Word clips at 480p H.264 with a 2–3 s target, about 450–600 kbps → ≈0.15–0.2 MB each.
  - **Fingerspelling is composed at runtime from 26 letter clips plus digits** (≈36 clips × 0.1 MB ≈ 3.6 MB) instead of storing one fingerspelling video per word. The saving is large.
  - Concept pictures as WebP at 320 px, about 12 KB each → 2.4 MB.
  - Result: 200 × 0.18 MB ≈ 36 MB sign clips + 3.6 + 2.4 ≈ 42 MB content. Total ≈ 68–72 MB. It fits, with a 10% margin.
  - Delivery: put starter content in an **install-time Play Asset Delivery pack** so the base module stays small and assets are present on first launch. Keep a fallback of bundling in `assets/` for sideloaded pilot APKs.
- **Expected outcomes:** CI reports total download ≤80 MB, and the starter pack works offline from first launch.
- **Take care of:** Fingerspelling by letter-clip concatenation needs smooth transitions. Ask the signer to record each letter from and back to a neutral handshape. Confirm Play Asset Delivery limits (base module and install-time packs) against current Play documentation during sprint 1.
- **Do NOT:** Ship 720p clips, include per-word fingerspelling videos, or use an on-demand pack for starter content (it breaks "works on day one").
- **DoD:** Size gate green. The Review Board signs off 100% of starter items (reviewer_id present).

### FE-1.9 Camera scanner with live word boxes (VisionCamera v5 + ML Kit)
- **Phase:** 1 · **Owner:** Senior Native/RN Engineer · **Depends on:** FE-1.1, FE-1.6 · **Estimate:** XL (4 weeks)
- **Context:** Live boxes at 24–30 FPS preview, OCR frame → box <150 ms, OCR throttled to about 5 recognitions per second, auto-pause after 60 s without a tap.
- **How to achieve:**
  1. **Nitro frame-processor plugin (Kotlin):** hold a single `TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS)` (bundled dependency `com.google.mlkit:text-recognition`). In `call(frame)`, build an `InputImage` from the frame's `Image` with rotation, run `Tasks.await(recognizer.process(img), 120, ms)` on the frame-processor thread, and return only elements (words) with bounding boxes normalised to 0–1, confidence and language.
  2. **JS side (v5 API):**
  ```ts
  const ocr = useMlkitOcrPlugin();                      // Nitro HybridObject
  const words = useSharedValue<WordBox[]>([]);
  const frameOutput = useFrameOutput({
    onFrame(frame) {
      'worklet';
      if (!shouldRun(frame.timestamp, 200)) { frame.dispose(); return; } // ~5/s
      words.value = ocr.recognize(frame, { roi: centerRoi });
      frame.dispose();
    },
  });
  ```
  Draw boxes with a Reanimated/Skia overlay driven by `words` (a SharedValue), so the JS thread isn't involved.
  3. Capture at 720p for OCR and preview at the device's default. Set an FPS constraint of 30 and allow 24 as a fallback. Tap-to-focus and continuous autofocus.
  4. **Tap handling:** hit-test the tap against the latest boxes, normalise the text, and run the lemmatiser (FE-1.12) to open the Chain Card.
  5. **Torch toggle** (big icon, lower half), **freeze frame** (pause the camera and keep the last boxes, so a learner can steady a worn page), and **auto-pause** after 60 s idle behind a "tap to wake" overlay. Stop the camera when the app goes to the background.
  6. Frame skipping adapts to OCR latency: if p95 exceeds 150 ms, drop to 3 per second.
- **Expected outcomes:** Preview ≥24 FPS on the 2 GB device. OCR→box p95 <150 ms. Box jitter under 8 px between frames (use a simple IoU tracker to smooth boxes). Battery use under 3% per 10 minutes of scanning.
- **Take care of:** Rotation and front/back camera orientation. Low light and glossy pages (torch plus exposure bias). Hindi and English mixed on one page (Phase 3). Thermal throttling on cheap SoCs, so watch `PowerManager` thermal status and reduce OCR rate. Frames are never persisted.
- **Do NOT:** Run OCR on the JS thread, send base64 frames over the bridge, run OCR on every frame, save frames to disk, or use the unbundled Play Services model for Latin in Phase 1.
- **DoD:** Perf log shows the targets on the matrix devices. A worn-textbook test set of 50 real NCERT Class 6 pages photographed in Delhi classrooms gives at least 90% word-box recall.

### FE-1.10 Chain Card video player
- **Phase:** 1 · **Owner:** Senior RN Engineer · **Depends on:** FE-1.8 · **Estimate:** L
- **Context:** Sequence: sign → fingerspelling with letter highlight → print (EN+HI) → concept picture → sign. Controls for 0.5/0.75/1× speed, loop, pause, mirror and frame-step. Tap → first frame <150 ms (80 ms target on mid-range).
- **How to achieve:**
  1. A state machine (XState or a hand-written reducer): `SIGN → FINGERSPELL → PRINT → PICTURE → SIGN_REPLAY → IDLE(loop?)`.
  2. **Warm player pool:** keep 2 `react-native-video` instances mounted (one visible, one preloading the next segment). Use local `file://` sources and set `bufferConfig` minBufferMs low (e.g. 500) for local files.
  3. **Fingerspelling:** build a playlist of letter clips. A letter-highlight track shows the printed word with the current letter highlighted, driven by `onProgress` and the cumulative clip boundaries (letters map to clip indices, so sync is exact).
  4. **Mirror:** `transform: [{ scaleX: -1 }]` on the video view. **Speed:** the `rate` prop. **Frame-step:** pause, then `seek(current ± 1/30 s)`.
  5. Pre-warm on tap-down (`onPressIn`) to gain about 50–80 ms.
- **Expected outcomes:** p95 first frame <150 ms on the 2 GB device, and <80 ms on the mid-range device. The whole sequence runs without gaps over 150 ms between segments.
- **Take care of:** The sign video stays ≥60% of screen width, with no controls overlaid on it (put controls in a bar below). Honour `CalmScreen`. Release the decoders on unmount, because low-end devices have 2–4 hardware decoders.
- **Do NOT:** Autoplay sound, create a new player per segment, stream from the network in Phase 1, or show captions over the video.
- **DoD:** An automated timing test (instrumented, in the perf log) and a Deaf reviewer's sign-off on sequencing and pacing.

### FE-1.11 WebP fallback for very low-end devices
- **Phase:** 1 · **Owner:** RN Engineer · **Depends on:** FE-1.10 · **Estimate:** S
- **How to achieve:** At first launch run a device-tier probe (RAM <2.5 GB, or decoder init failure, or measured first frame >300 ms). Tier C shows animated WebP (15 fps, 360p) through expo-image. Settings let a parent switch manually.
- **Take care of:** Animated WebP has no speed control, so pre-render 0.5× variants only for starter words, or show frame-step controls instead.
- **Do NOT:** Use GIF (too big, and poor colour).
- **DoD:** Tier C devices get a functional Chain Card, with crash-free sessions equal to the rest of the fleet.

### FE-1.12 Lemmatisation lite and "not found" path
- **Phase:** 1 · **Owner:** RN Engineer · **Depends on:** FE-1.6 · **Estimate:** S
- **How to achieve:** Normalise the token (lower-case, strip punctuation, map curly quotes), then `SELECT word_id FROM lemma_map WHERE lang='en' AND surface_form=?`. On a miss, apply a suffix-rule fallback (‑s, ‑es, ‑ies→y, ‑ed, ‑ing) and retry. On a second miss, go to the Not Found card, which composes fingerspelling from letter clips and offers "Ask my teacher" (flag saved to `flags`).
- **Expected outcomes:** The lemma hit rate on the pilot Class 6 text is logged locally (Phase 3 target >92%).
- **Do NOT:** Guess a "nearest" sign (showing a wrong sign is worse than showing fingerspelling), or send misses to a server.
- **DoD:** A unit test suite of 500 NCERT tokens.

### FE-1.13 My Words journal
- **Phase:** 1 · **Owner:** RN Engineer · **Depends on:** FE-1.6, FE-1.10 · **Estimate:** S
- **How to achieve:** Upsert on every Chain Card open (`times_viewed = times_viewed + 1`). A grid of concept-picture tiles with a star toggle for "difficult". Filters by date or source using icons. Use FlashList for long lists.
- **Expected outcomes:** Scrolling 500 entries without dropped frames on the 2 GB device. Supports the metric of ≥15 words saved per learner per week.
- **Do NOT:** Show counts that shame ("only 3 words this week").
- **DoD:** E2E: a scan adds the word to the journal and the star persists.

### FE-1.14 Browse by picture category
- **Phase:** 1 · **Owner:** RN Engineer · **Depends on:** FE-1.8 · **Estimate:** S
- **How to achieve:** Category tiles (animals, body, school, science…) → word grid of concept pictures → Chain Card. The source is recorded as `browse`. This is also the fallback when OCR fails.
- **DoD:** All 200 starter words reachable in 3 taps or fewer.

---

## 9. Phase 2 tasks — "Remember & Play" (sign-off Month 6)

### FE-2.1 On-device FSRS scheduler
- **Phase:** 2 · **Owner:** Senior RN Engineer · **Depends on:** FE-1.13 · **Estimate:** M
- **Context:** Scheduler compute <50 ms per session. Difficult-starred words come back sooner. The target is 30-day retention of reviewed words ≥70%.
- **How to achieve:** Use `ts-fsrs` pinned **exactly** (5.x, which implements FSRS-6 with 21 weights). Store the params JSON and `fsrsParamsVersion` in MMKV and set `request_retention: 0.9` and `enable_fuzz: true`. Map game outcomes to ratings: correct first try = Good, correct after a hint = Hard, wrong = Again. Never use Easy for children, to avoid inflating intervals. For starred words, cap the next interval at 50%. Table: `review_state(profile_id, word_id, stability, difficulty, due_at, last_result, reps, lapses, state, learning_steps)`.
- **Expected outcomes:** Scheduling a 20-card session in under 50 ms. A deterministic replay test over the stored review logs.
- **Take care of:** Clock changes on shared phones (a date set backwards): use monotonic checks and clamp `elapsed_days ≥ 0`. If you upgrade ts-fsrs, run a migration that re-derives all state from quiz history.
- **Do NOT:** Hand-port FSRS formulas (the library is maintained and MIT-licensed), float the dependency version, or show "overdue" counters.
- **DoD:** Simulation of 90 days × 100 words shows a sensible load (≤20 reviews per day).

### FE-2.2 Sign Back daily review
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** FE-2.1, FE-2.3 · **Estimate:** M
- **How to achieve:** Pull due cards, chunk them in sets of 4, add at most 3–5 new words, and cap the session at 5 minutes (a soft end screen). Mix recognition tasks from the game modes. Preload media for the next 4 cards. Target session load under 1 s.
- **Do NOT:** Ask for recall of ordered lists, use timers by default, or show red "wrong" screens.
- **DoD:** p95 load under 1 s, and ≥50% of learners complete it 4 or more days a week in the pilot (measured on-device and exported with consent).

### FE-2.3 Five game modes
- **Phase:** 2 · **Owner:** 2 RN Engineers + UX · **Depends on:** FE-1.10 · **Estimate:** L
- **How to achieve:** A shared `GameEngine` (question generator from the SQL journal, distractors from the same category but visually distinct). The five modes are Sign→Picture (4 choices), Print→Sign (3 video thumbnails, looping muted previews at 240p), Fingerspell Catch, Odd One Out (4 signs, category), and Memory Pairs (flip cards using Reanimated). Log to `quiz_history(profile_id, word_id, mode, correct, response_ms, ts)`.
- **Take care of:** Three simultaneous video thumbnails can overload a 2 GB phone. Use a single decoder cycling thumbnails, or pre-rendered WebP thumbnails. Feedback appears in the centre of the screen with haptics.
- **Do NOT:** Add countdown timers, leaderboards, or failure sounds and animations.
- **DoD:** A Deaf-led playtest (children rate enjoyment ≥4/5 on a picture scale) with no crashes.

### FE-2.4 Rewards: stars, sign garden, Deaf-achiever badges, gentle streaks
- **Phase:** 2 · **Owner:** RN Engineer + Illustrator · **Depends on:** FE-2.3 · **Estimate:** M
- **How to achieve:** `rewards(profile_id, stars, badges_json, garden_state_json)`. Lottie garden segments, each under 60 KB, with celebrations under 2 s and skippable. A streak state of `active | paused`: a missed day pauses the streak and it never resets to zero.
- **Do NOT:** Create loss-aversion mechanics, variable-ratio "loot", or push notifications about streaks.
- **DoD:** Child-safety & Privacy Lead reviews for addictive patterns.

### FE-2.5 Family Mode and "Teach Mummy"
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** FE-1.5, FE-2.1 · **Estimate:** M
- **How to achieve:** `family_links(child_profile_id, parent_profile_id)`. A parent profile behind a PIN shows "Meera's words this week" (journal from the last 7 days) and a Chain Card practice mode where the parent marks "I learned it". "Teach Mummy": the child picks a word, the parent signs, and the child gives a self-judged thumbs up or down. For an **adult** child profile, the link requires her own consent screen.
- **Do NOT:** Let a parent see an adult learner's words without her explicit allow toggle. Record video of the parent.
- **DoD:** ≥30% of pilot families have an active parent profile. Consent branches have tests.

### FE-2.6 Local reminders
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** FE-1.7 · **Estimate:** S
- **Context:** The PRD named notifee, but **Notifee was archived by Invertase on 7 April 2026.**
- **How to achieve:** Use `react-native-notify-kit` (a Notifee-compatible fork with the same API, rewritten for New Architecture TurboModules) to schedule one daily trigger at a time the parent chooses, with a visual icon, vibration pattern and no sound channel. Request `POST_NOTIFICATIONS` (API 33+) through the parent area. Use inexact alarms so `SCHEDULE_EXACT_ALARM` isn't needed.
- **Do NOT:** Use a push server, schedule more than one reminder per day, or use a notification sound.
- **DoD:** Survives a reboot (re-schedule on `BOOT_COMPLETED`) and Doze testing on Samsung and Xiaomi.

### FE-2.6a Study time come-back buzz
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** FE-2.6 · **Estimate:** M
- **How to achieve:** While a study time that a grown-up started is running, leaving the app shows a local "come back" notification with a vibration pattern and no sound, on its own `study-time` channel. A grace period of 3 seconds runs first. Allow at most 3 buzzes per leave and 10 per study time. These buzzes are a separate kind of notification from the FE-2.6 daily reminder, so its one-per-day rule does not count them. Everything stays on the phone.
- **Do NOT:** Buzz outside a study time a grown-up started, use a notification sound, use a push server or send any study time data off the phone, or show the child how many times they left.
- **DoD:** Child-safety & Privacy Lead review before release.

### FE-2.7 Gated share, quiz_history retention job, optional Hindi voice-over
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** FE-2.3 · **Estimate:** S
- **How to achieve:** Share a sign's MP4 through the Android share sheet only when the parent toggle is on (off by default, behind a PIN). The retention job runs on app start (at most once a day): aggregate `quiz_history` older than 180 days into `quiz_agg(profile_id, word_id, attempts, correct, last_ts)`, then delete the raw rows in one transaction. The voice-over uses an optional bundled Hindi TTS audio file per word (or Android TTS), off by default and available only in the parent profile.
- **Do NOT:** Share anything containing learner video or data. Turn voice-over on by default.
- **DoD:** Retention job unit test with synthetic 2-year data.

---

## 10. Phase 3 tasks — "Chapter Packs & Story Signs" (sign-off Month 10)

### FE-3.1 Pack model and manifest verification
- **Phase:** 3 · **Owner:** Mobile Tech Lead · **Depends on:** BE-2.7, BE-2.8 · **Estimate:** M
- **How to achieve:** Fetch `manifest.json` together with `manifest.sig` (Ed25519). Verify it against the public key pinned in the app (keep 2 keys to allow rotation). Verify each file's SHA-256 after download and before install. Install atomically: download to `/packs/.staging/<id>`, verify, rename, then `ATTACH DATABASE` or merge into the content index.
- **Do NOT:** Trust TLS alone, install partially verified packs, or accept manifests with a lower version (rollback attack) unless they are signed as a revocation.
- **DoD:** Tampered-byte tests are rejected, and a revoked pack is removed.

### FE-3.2 Pack manager (resumable, Wi-Fi-only default, storage meter, LRU, 500 MB limit)
- **Phase:** 3 · **Owner:** Senior RN Engineer · **Depends on:** FE-3.1 · **Estimate:** L
- **Context:** Pack download success including resume >98%, and the storage quota maintained 100% of the time.
- **How to achieve:** Use HTTP Range requests with ETag validation. My recommendation: a thin Kotlin module using **WorkManager + OkHttp** (constraints: `NetworkType.UNMETERED` by default, `setRequiresStorageNotLow`) so downloads survive the app being killed. react-native-blob-util is an acceptable alternative if the team prefers JS, but it doesn't survive process death as well. Keep a storage meter (packs, clips, cache). Evict least-recently-used packs by `packs.last_used_at` when the total exceeds `autoFreeLimitMB` (default 500), never evicting starter or assigned packs. Show the size before downloading.
- **Take care of:** Low free storage (<2 GB free is typical), so require free space of at least 2× the pack size. The data-limit check applies to Online Plus.
- **Do NOT:** Download over mobile data without an explicit parent/adult toggle, or evict a pack while a Chain Card from it is on screen.
- **DoD:** A chaos test (kill the app and toggle airplane mode 20 times) reaches 100% eventual success.

### FE-3.3 Devanagari OCR alternating with Latin
- **Phase:** 3 · **Owner:** Native Engineer · **Depends on:** FE-1.9 · **Estimate:** M
- **How to achieve:** Add `com.google.mlkit:text-recognition-devanagari` **bundled** (Google's ML Kit guide gives "~4MB per script" for bundled models, which fits the budget). The plugin holds both clients but runs them **alternately** on low-tier devices (even frames Latin, odd frames Devanagari at 2.5 per second each), or runs the script chosen by a toggle when the learner picks "Hindi page". Mid-tier devices may run both concurrently if p95 stays under 150 ms.
- **Do NOT:** Run both recognisers concurrently on tier C devices.
- **DoD:** Hindi textbook test set recall ≥85%.

### FE-3.4 Hindi Trie lemmatiser + compromise for English
- **Phase:** 3 · **Owner:** RN Engineer + Linguist · **Depends on:** BE-2.9 · **Estimate:** M
- **How to achieve:** English: use `compromise` only on the fallback path (`nlp(token).verbs().toInfinitive()`, `nouns().toSingular()`), after the SQL `lemma_map` lookup misses. Load a trimmed build lazily. Hindi: a curated suffix Trie shipped in packs (for example "रहा था", "ती है", "ओं") that maps multi-word verb phrases to the infinitive (दौड़ रहा था → दौड़ना), then a lookup in `lemma_map(lang='hi')`. Apply Unicode NFC normalisation and nukta handling.
- **Expected outcomes:** Under 20 ms per token and a root-sign hit rate over 92% on NCERT Class 6 text.
- **Do NOT:** Load compromise at app start (cold start budget), or lemmatise before normalising.
- **DoD:** A benchmark suite in CI.

### FE-3.5 Sentence Mode with ISL time markers
- **Phase:** 3 · **Owner:** RN Engineer + Deaf ISL linguist · **Depends on:** FE-3.4 · **Estimate:** M
- **How to achieve:** Detect the sentence from the OCR line or block. Remove stop words using the pack's stop list, keep content words in order, and prepend a time marker (PAST or FUTURE) when the tense detector (compromise for English, auxiliary patterns for Hindi) fires. Play the chained Chain Cards. The label says "word help", never "translation".
- **Do NOT:** Present the output as grammatical ISL, or use LLM or avatar generation.
- **DoD:** Deaf Content Review Board approves the labelling and 30 sample sentences.

### FE-3.6 Teacher Mode (PIN) with offline QR assignments
- **Phase:** 3 · **Owner:** RN Engineer · **Depends on:** FE-3.1 · **Estimate:** M
- **How to achieve:** `teacher_profile(pin_hash, class_label)`. Pick a chapter and select words. Generate a QR payload `IA1|<pack_id>|<base36 word ids>|<crc>` using react-native-qrcode-svg. Students scan it with VisionCamera v5's code-scanner output and it's stored in `assignments(source='qr')`. The payload contains word IDs only.
- **Take care of:** QR capacity. Keep it under 300 characters, and split long lists into "1 of 2" codes.
- **Do NOT:** Put names, class rosters or any personal data in the QR, or require the network.
- **DoD:** A 40-word assignment transfers in under 3 s on the 2 GB device.

### FE-3.7 Regional variant toggle
- **Phase:** 3 · **Owner:** RN Engineer · **Depends on:** BE-2.2 · **Estimate:** S
- **How to achieve:** `words.region_tag` plus `variants` table. The Chain Card shows the school default (Delhi/standard) first and an "other signs" chip for alternatives. The school default is set in Teacher Mode.
- **Do NOT:** Label a regional sign as "wrong".
- **DoD:** Board decision documented per variant.

---

## 11. Phase 4 tasks — "Practice Mirror" (sign-off Month 15)

### FE-4.1 Mirror Mode (no AI)
- **Phase:** 4 · **Owner:** RN Engineer · **Depends on:** FE-1.10 · **Estimate:** S
- **How to achieve:** A split screen with the model signer on top (0.5× available) and the front camera mirrored below (a VisionCamera preview). Nothing is recorded by default.
- **DoD:** Runs at ≥24 FPS alongside video playback on the 3 GB device.

### FE-4.2 MediaPipe landmarker native module and hint overlays
- **Phase:** 4 · **Owner:** Native ML Engineer · **Depends on:** FE-4.1 · **Estimate:** L
- **How to achieve:** A Nitro frame-processor plugin wrapping MediaPipe Tasks `HandLandmarker` (2 hands) and `PoseLandmarker` (lite) in `LIVE_STREAM` mode. On capable tier-A devices, offer `HolisticLandmarker` (Google AI Edge's guide says it "outputs a total of 553 landmarks": 33 pose, 478 face, 21 per hand), but only after checking that it is supported on Android at build time. Return only the compact features needed (wrist and fingertip positions relative to the shoulders and chin). Hints: "hand near chin/chest" zones and "both hands used", shown as a soft glow in the centre, never a score.
- **Expected outcomes:** Landmark inference ≥15 FPS on the target device, and 0 bytes leaving the device.
- **Do NOT:** Persist landmarks, show a "wrong" red X, or run face mesh on tier C.
- **DoD:** A network monitor (debug) shows no traffic during Mirror Mode.

### FE-4.3 Sign Check with react-native-fast-tflite
- **Phase:** 4 · **Owner:** ML Engineer · **Depends on:** FE-4.2, BE-OP.12 (model) · **Estimate:** L
- **How to achieve:** A pose-sequence classifier (for example a GRU or transformer over 32 frames of landmarks), trained from OpenHands/INCLUDE weights as a starting point and converted to INT8 TFLite (under 3 MB). Load it with `useTensorflowModel(require('signcheck.tflite'), 'android-gpu')`, with a CPU fallback. **Do not use NNAPI**, which is deprecated in Android 15. Output a top-1 over the curated 50–100 signs with a confidence threshold, shown as "looks right / try again" and labelled "helper".
- **Expected outcomes:** At least 85% agreement with Deaf reviewers before any child sees it, plus a one-tap opt-out.
- **Do NOT:** Release it to children before validation, expand the vocabulary beyond the curated set, or show a percentage score.
- **DoD:** Validation report signed off by the AI Architect and the Board chair.

### FE-4.4 Practice clips with 30-day auto-expiry
- **Phase:** 4 · **Owner:** RN Engineer · **Depends on:** FE-4.1 · **Estimate:** S
- **How to achieve:** Explicit record button → MP4 in `/files/clips/<profile>/`, with the row in `practice_clips`. A daily job deletes clips older than 30 days, and the learner can delete any clip at any time. Clips are excluded from Android backup (`dataExtractionRules`).
- **Do NOT:** Upload clips (except through FE-OP.6, with separate consent), save them to the gallery, or include them in cloud backup.
- **DoD:** Expiry test with the clock advanced.

---

## 12. Online Plus client tasks (Phases 2–4, all off by default)

### FE-OP.1 Auth and consent gating
- **Phase:** 2 · **Owner:** Senior RN Engineer + Privacy Lead · **Depends on:** BE-OP.2, BE-OP.3 · **Estimate:** L
- **How to achieve:** A parent or adult signs in (Supabase Auth with phone OTP or email magic link) through the parent area. For under-18 profiles, launch the **DigiLocker-based verification** flow (a Custom Tab to the backend's OAuth broker). The app receives only a "verified adult" consent token reference. Each feature (sync, tutoring, homework, Class Sign Wall) has its own toggle and a notice in ISL, Hindi and English.
- **Do NOT:** Create child accounts, show a WebView login (use Custom Tabs), or keep DigiLocker data on the device.
- **DoD:** The consent receipt is shown and stored locally, and withdrawal works offline (queued).

### FE-OP.2 PowerSync client sync
- **Phase:** 2 · **Owner:** Mobile Tech Lead · **Depends on:** BE-OP.5 · **Estimate:** L
- **How to achieve:** `@powersync/op-sqlite` with `sqliteOptions: { encryptionKey }` so the synced DB stays SQLCipher-encrypted. Sync only `journal`, `review_state`, `rewards` and `assignments` for opted-in profiles. The upload connector batches changes through Supabase RPC. The disconnect flow deletes the remote copy through an API call.
- **Do NOT:** Sync quiz_history raw rows, practice clips or flags, or break offline-first (all reads stay local).
- **DoD:** A profile restored on a second device matches the original, and conflict tests pass.

### FE-OP.3 HLS streaming library with cache and "save for offline"
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** BE-OP.8 · **Estimate:** M
- **How to achieve:** react-native-video with the HLS signed URL from the backend. Data-saver caps playback at 480p (`maxBitRate`). For "save for offline", download the provider's **MP4 rendition** through the pack downloader instead of HLS segments. This avoids needing a commercial HLS offline SDK. Show the size before downloading.
- **Do NOT:** Autoplay large videos on mobile data.
- **DoD:** Saved items play in airplane mode.

### FE-OP.4 Data-use controls and "needs internet" states
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** FE-OP.3 · **Estimate:** S
- **How to achieve:** A NetInfo-based `ConnectivityGate`. A daily data limit counter (bytes from downloader, player and live stats) resets at local midnight. Show a "needs internet" icon card and keep the offline core accessible behind it.
- **DoD:** Every online screen has an offline state (a snapshot test).

### FE-OP.5 Live tutor, Story Hour and family class UI (LiveKit/100ms)
- **Phase:** 3 · **Owner:** Senior RN Engineer · **Depends on:** BE-OP.9 · **Estimate:** L
- **How to achieve:** `@livekit/react-native`. Publish at 640×480@25–30 fps with simulcast layers. Signer video takes the dominant layout (≥60% width) and captions sit outside the video. The join token comes from the backend, which enforces the rules on who may be present. A pre-call notice about recording is shown before the first call. A report button is always visible.
- **Expected outcomes:** ≥25 fps received on 4G at 480p.
- **Do NOT:** Use one-to-one call UI with no supervision indicator, reveal participant phone numbers, or allow screen recording by participants.
- **DoD:** Safeguarding Lead walkthrough and a 4G field test in Delhi.

### FE-OP.6 Video homework record/upload
- **Phase:** 2 · **Owner:** RN Engineer · **Depends on:** BE-OP.10 · **Estimate:** M
- **How to achieve:** Record up to 30 s at 480p. Upload a resumable TUS/multipart upload to a pre-signed URL (so the file is encrypted at rest on the server). Show "visible only to your teacher/mentor" and a 90-day deletion notice.
- **DoD:** Upload resumes after a network drop.

### FE-OP.7 Class Sign Wall, report button and Cloud AI boost client
- **Phase:** 3–4 · **Owner:** RN Engineer · **Depends on:** BE-OP.11, BE-OP.12 · **Estimate:** M
- **How to achieve:** The Wall is a read-only feed for one class. Posts are pending until the teacher approves them. There are no comments, DMs or profiles. The report button is on every post and call. Cloud AI boost sends landmark sequences (not video) for Sign Check where possible, and a whole-page image only with an explicit tap. If the request fails or takes longer than 3 s, fall back silently to the on-device model.
- **Do NOT:** Add a like/count ranking or public sharing.
- **DoD:** Safeguarding sign-off.

---

## 13. Adult web frontends (`isharaar-web`)

### FE-WEB.1 Teacher dashboard
- **Phase:** 3 · **Owner:** Web Lead · **Depends on:** BE-OP.7 · **Estimate:** L
- **How to achieve:** Next.js with the Supabase JS client under RLS. Views: class mastery heatmap (words × students by pseudonymous avatar/number), assignment builder, signed announcements. It shows mastery, not ranks.
- **Do NOT:** Build leaderboards, per-child time-on-app views or exports of raw quiz logs.
- **DoD:** WCAG 2.2 AA audit, and an RLS penetration test showing a teacher can't see another class.

### FE-WEB.2 Deaf Content Review Board / CMS portal
- **Phase:** 1 (MVP) → 3 · **Owner:** Web Lead · **Depends on:** BE-2.4 · **Estimate:** L
- **How to achieve:** A review queue with side-by-side video, the picture, and the fields for lemma, Hindi and region. Approve/request-change with a signed-video comment option (reviewers can reply in ISL). The UI shows "2 of 3 Deaf approvals" and blocks publishing until the quorum rule is met on the server.
- **Do NOT:** Build a "force publish" button.
- **DoD:** The Board chair signs off on usability.

### FE-WEB.3 Community contributor portal
- **Phase:** 3 · **Owner:** Web Engineer · **Depends on:** BE-2.10 · **Estimate:** M
- **How to achieve:** Adults only (18+ declaration plus identity by email or phone). Upload with a recording brief checklist (framing, background, fps). Credit choice defaults to CC BY-SA 4.0 attribution, with credit name and moral-rights notice.
- **Do NOT:** Link it from the child app.
- **DoD:** Submission appears in the review queue.

### FE-WEB.4 Safeguarding/moderation console
- **Phase:** 3 · **Owner:** Web Engineer + Safeguarding Lead · **Depends on:** BE-OP.13 · **Estimate:** M
- **How to achieve:** A case list with SLA timers, evidence viewer (time-limited signed URLs, watermarked), POCSO escalation checklist and an audit log. Requires MFA.
- **Do NOT:** Allow bulk export or downloading evidence to personal devices.
- **DoD:** A tabletop exercise completed.

---

## 14. Cross-cutting quality tasks

### FE-Q.1 Opt-in crash reporting and exportable local error log
- **Owner:** Mobile Tech Lead · **Estimate:** S
- **How to achieve:** A local ring-buffer log (5 MB, JSON lines, no word text, no profile IDs) exportable by a teacher through the share sheet behind a PIN. Sentry is initialised **only** after consent, with `sendDefaultPii: false` and `beforeSend` stripping device IDs and IP. Self-host or use a region with a DPA.
- **Do NOT:** Auto-upload logs or include Firebase Analytics.

### FE-Q.2 Performance profiling and budgets
- **Budgets:** cold start <3 s, scanner ≥24 FPS, OCR <150 ms, first frame <150 ms, review load <1 s, battery <3% per 10 min, RAM under 350 MB PSS on the 2 GB device. Measure every release with Perfetto and a scripted Maestro run, and block the release on regressions over 10%.

### FE-Q.3 AAB release and size budget enforcement
- Covered by the CI gates in §5. Keep a release checklist covering target API 36, 16 KB alignment, the Data Safety form (declare "no data collected" for the offline core; update it when Online Plus launches) and the Families policy review.

---

## 15. Milestone and task index

| Milestone (PRD sign-off) | Tasks | Exit criteria |
|---|---|---|
| M3: Phase 1 | FE-1.1 – FE-1.14, FE-WEB.2 (MVP), FE-Q.1–Q.3 | ≤80 MB, OCR <150 ms, first frame <150 ms, crash-free >99.5%, 100% offline |
| M6: Phase 2 | FE-2.1 – FE-2.7, FE-OP.1–OP.4, FE-OP.6 (pilot, adults first) | Review load <1 s, scheduler <50 ms, battery <3% |
| M10: Phase 3 | FE-3.1 – FE-3.7, FE-OP.5, FE-OP.7 (Wall), FE-WEB.1, .3, .4 | Pack success >98%, lemma <20 ms, hit rate >92% |
| M15: Phase 4 | FE-4.1 – FE-4.4, FE-OP.7 (Cloud AI) | ≥15 FPS landmarks, ≥85% agreement, 0 bytes media egress |

## 16. Frontend risk register

| Risk | L/I | Mitigation | Owner |
|---|---|---|---|
| Camera + OCR + video too heavy on 2 GB phones | H/H | Device tiers, OCR throttling, WebP tier C, a single decoder pool | Tech Lead |
| VisionCamera v5 API churn / plugin ecosystem immature | M/M | Own the Nitro OCR plugin in-house and pin versions | Native Eng |
| Unmaintained deps (fast-image, notifee) | Realised | Replaced with expo-image and notify-kit; quarterly dependency health review | EM |
| react-native-video v7 instability | M/M | Stay on v6 until v7 is GA; keep the video player behind our own adapter | Tech Lead |
| 16 KB page-size failure blocks updates | M/H | CI alignment gate from sprint 1 | Tech Lead |
| Size creep beyond 80 MB | H/M | CI size gate, runtime fingerspelling composition | EM |
| Keystore loss makes learner DB unreadable | L/M | Detect it and offer a fresh start; optional sync as backup | Tech Lead |
| Child picks "18+" | M/M | Picture-based confirmation, default to under 18 when unsure | Privacy Lead |
| Sign Check discourages learners | M/H | Hint framing, 85% gate, opt-out | AI Architect |

## 17. Open questions (frontend)
1. Ship iOS in Phase 1? My recommendation is no. Android covers the pilot, and VisionCamera v5 and op-sqlite make a later iOS port cheap.
2. Can a DigiLocker consent flow be completed on a shared low-end phone by a parent with limited literacy? This needs field testing.
3. Can Holistic Landmarker be used in production on Android for our device tiers, or do we stay on Hand + Pose?
4. Will the Board accept runtime-composed fingerspelling instead of per-word recordings?

---

# DOCUMENT 2 — IsharaAR — Backend Technical Document

**Owner:** Engineering Manager, Platform · **Repos:** `isharaar-backend`, `isharaar-content-pipeline`, `isharaar-infra` · **Status:** v1.0, 26 Sept 2026

## Table of Contents
1. Overview and architecture (two planes)
2. Tech stack
3. Repo structure, coding standards, environments
4. CI/CD, testing strategy, release plan
5. Content plane tasks (BE-1.x, BE-2.x)
6. Online Plus / learner-data plane tasks (BE-OP.x)
7. Compliance, security and operations tasks (BE-SEC.x, BE-OPS.x)
8. Milestone and task index
9. Backend risk register
10. Open questions

## 1. Overview and architecture

The main rule: **the content plane never sees learner data, and a backend outage never blocks the offline core.** Every backend design review starts with the question: "if this is down for a week, can Meera still scan, see and review?" If the answer is no, the design is rejected.

```mermaid
flowchart LR
  subgraph ContentPlane["Content plane (no learner data)"]
    Studio["Recording studio\n30 fps masters"] --> Ingest["Ingest + transcode workers\n(FFmpeg)"]
    Ingest --> CMS[("Content DB (Postgres)\nwords, lemma_map, signers,\nreviewers, versions, sources")]
    Review["Review Board portal"] --> CMS
    Contrib["Contributor portal (adults)"] --> Ingest
    CMS --> Builder["Pack builder\nSQLite + media, SHA-256,\nEd25519-signed manifest"]
    Builder --> R2[("Cloudflare R2 + CDN")]
    CMS --> Stream["Cloudflare Stream / Mux\nHLS + MP4 renditions"]
  end
  subgraph LearnerPlane["Learner-data plane (opt-in, India region)"]
    Auth["Supabase Auth (ap-south-1)"] --> PG[("Postgres + RLS")]
    Consent["Consent service\nDigiLocker broker, ledger"] --> PG
    PS["PowerSync (self-hosted Open Edition, Mumbai)"] <--> PG
    Live["Token service → LiveKit (India region)"] --> Rec[("Recordings, 30-day TTL")]
    HW["Homework storage\nencrypted, 90-day TTL"]
    Safe["Safeguarding case mgmt"]
    AI["Cloud AI boost (GPU)\nno retention"]
  end
  App["IsharaAR app"] -->|packs, public content| R2
  App -->|opt-in only| Auth
  App <-->|opt-in sync| PS
```

## 2. Tech stack

| Concern | Choice | Licence | Notes |
|---|---|---|---|
| Content DB / CMS backend | PostgreSQL 16+ (Supabase project "content", any region) | PostgreSQL | Separate project from learner data |
| Learner DB, Auth, Storage | Supabase in Mumbai (ap-south-1) or self-hosted on Indian cloud | Apache-2.0 core | Confirm region availability at provisioning |
| Sync | PowerSync Open Edition (self-hosted) or PowerSync Cloud if an India region is confirmed | Service FSL-1.1-ALv2; SDKs Apache-2.0/MIT | Sync Streams (edition 3) |
| Object storage/CDN | Cloudflare R2 + custom domain | Proprietary SaaS | $0.015/GB-month, zero egress |
| VOD | Cloudflare Stream (default) or Mux | Proprietary SaaS | Stream: $5/1,000 min stored, $1/1,000 min delivered, signed URLs, MP4 downloads |
| Live | LiveKit (self-hosted in India, or Cloud) or 100ms | Apache-2.0 / proprietary | Token service enforces safeguarding |
| Workers/API | TypeScript (Node 22 LTS) on Supabase Edge Functions + a small Fastify service on Indian cloud VMs/Kubernetes | MIT | |
| Transcoding | FFmpeg 7.x in containers (job queue: pg-boss or Cloud Tasks-equivalent) | LGPL/GPL (use LGPL build) | |
| IaC | Terraform/OpenTofu + Cloudflare, Supabase providers | MPL-2.0 | |
| Observability | OpenTelemetry → Grafana stack (Loki/Tempo/Prometheus) hosted in India | Apache-2.0/AGPL (self-host) | 180-day log retention |
| Secrets | Cloud KMS in an Indian region + Doppler/Vault | — | |

## 3. Repo structure, coding standards, environments

```
isharaar-backend/        supabase/migrations, supabase/functions, services/token, services/consent, services/safeguarding, services/ai-boost
isharaar-content-pipeline/  ingest/, transcode/, packbuilder/, lemma/, review-rules/
isharaar-infra/          terraform/{cloudflare,supabase,livekit,observability}, runbooks/
```
- SQL migrations are reviewed by 2 people. Every table in the learner plane has RLS enabled in the same migration that creates it. CI fails if any public table has `rowsecurity = false`.
- There is no learner PII in logs. Use structured logging with a redaction middleware.
- Environments: `dev` (synthetic data), `staging` (synthetic, India region), `prod-content` (global CDN), `prod-learner` (India only). There is no production data in non-production environments, ever.

## 4. CI/CD, testing, release
- GitHub Actions: lint → unit tests → pgTAP RLS tests → migration dry run on a staging clone → deploy with manual approval for prod-learner.
- The pack builder is reproducible: the same inputs give the same SHA-256. Signing happens in a separate, protected job using a KMS-held Ed25519 key.
- Load testing with k6: 5,000 concurrent sync clients, 300 concurrent live participants, and 2,000 pack downloads per minute (R2 handles this; test origin fallbacks).
- Releases: content packs go through a staging CDN path and then pilot devices. Backend releases use blue/green, and the learner plane has a change freeze during exam weeks.

---

## 5. Content plane tasks

### BE-1.1 Two-plane architecture, IaC and environments
- **Phase:** 1 · **Owner:** Platform Lead · **Depends on:** none · **Estimate:** M
- **How to achieve:** Terraform modules for the Cloudflare account (R2 buckets `isharaar-packs-prod`, `isharaar-media-masters`), the Supabase `content` project, and a separate `learner` project in Mumbai (created in Phase 2). Separate cloud accounts or organisations, separate IAM, and no network peering between the planes.
- **Expected outcomes:** `terraform plan` shows no drift, and an audit confirms that no credential works across both planes.
- **Do NOT:** Put content and learner tables in one database "for now". That shortcut lasts forever.
- **DoD:** An architecture decision record (ADR) signed by the Tech Lead and Privacy Lead.

### BE-2.1 Content database schema with provenance
- **Phase:** 1 · **Owner:** Backend Engineer · **Depends on:** BE-1.1 · **Estimate:** M
- **How to achieve:**
```sql
create table signers(id uuid primary key, display_name text not null, is_deaf boolean not null,
  is_native_signer boolean not null, region text, contract_id text, credit_consent boolean not null);
create table reviewers(id uuid primary key, display_name text, is_deaf boolean not null,
  is_teacher_of_deaf boolean not null, active boolean default true);
create table licences(id uuid primary key, kind text check (kind in ('ISLRTC_MOU','DIKSHA_CC','CC_BY_SA_4','OTHER')),
  spdx text, source_url text, attribution text, redistribution_offline boolean not null, evidence_uri text);
create table words(id text primary key, lemma_en text, lemma_hi text, category text, region_tag text default 'standard',
  status text check (status in ('draft','in_review','approved','retired')) default 'draft', version int not null default 1);
create table word_assets(word_id text references words, kind text check (kind in ('sign','fs','example','picture','thumb')),
  asset_id uuid, signer_id uuid references signers, licence_id uuid references licences not null, version int);
create table lemma_map(surface_form text, lang text check (lang in ('en','hi')), word_id text references words,
  primary key(lang, surface_form, word_id));
create table variants(word_id text references words, variant_word_id text references words, region text, board_decision_uri text);
create table word_versions(word_id text, version int, snapshot jsonb, approved_at timestamptz, primary key(word_id, version));
```
- **Take care of:** Every asset records its source (kind, origin URL, credit text). The record is provenance and credit only: the pack builder never refuses an asset because of it.
- **Do NOT:** Store an asset without a source record.
- **DoD:** A provenance report lists the source of every attached asset.

### BE-2.2 Media ingestion and transcoding
- **Phase:** 1 · **Owner:** Media Engineer · **Depends on:** BE-2.1 · **Estimate:** L
- **Context:** Record at 30 fps and deliver 480p H.264 at about 500–800 kbps (the PRD cites ITU-T guidance of ≥25 fps and ≥100 kbps for sign language, with >20 fps needed for fingerspelling).
- **How to achieve:** Masters (1080p30, mezzanine) go into a private R2 bucket. The FFmpeg worker then produces:
```bash
ffmpeg -i master.mov -vf "scale=-2:480,fps=30" -c:v libx264 -profile:v main -level 3.1 \
  -preset slow -crf 26 -maxrate 700k -bufsize 1400k -g 30 -keyint_min 30 -sc_threshold 0 \
  -movflags +faststart -an sign_480.mp4
ffmpeg -i sign_480.mp4 -vf "fps=15,scale=-2:360" -loop 0 -c:v libwebp_anim -q:v 55 sign_360.webp
```
Other outputs: letter clips (a neutral→letter→neutral trim), thumbnails (a frame at 40% in WebP 240 px), and concept pictures (WebP 320 px). Automated QC checks fps ≥25, duration 2–4 s, and that the signing space isn't cropped (a pose-detection check that both wrists stay in frame).
- **Take care of:** Strip the audio track (it saves bytes and nothing is lost). Use a GOP of 1 s for fast seeking and frame-step. Keep colour range consistent.
- **Do NOT:** Upscale low-res sources, burn in captions, or use B-frame-heavy presets that hurt low-end decoders.
- **DoD:** Median 3 s clip ≈0.18–0.25 MB, and 100% pass automated QC.

### BE-2.3 Recording brief and signer contracts
- **Phase:** 1 · **Owner:** Content Lead + Legal · **Estimate:** S
- **How to achieve:** A brief covering framing (head to waist with elbow reach), a plain contrasting background, even front lighting and contrasting clothing. Contracts pay signers, credit them on screen, keep their moral rights and license recordings under CC BY-SA 4.0.
- **Do NOT:** Use hearing actors for teaching content.

### BE-2.4 Deaf Content Review Board workflow
- **Phase:** 1 · **Owner:** Backend Engineer · **Depends on:** BE-2.1 · **Estimate:** M
- **How to achieve:** `reviews(word_id, version, reviewer_id, decision, comment_video_uri, ts)`. A database-level publish rule:
```sql
create function can_publish(w text, v int) returns boolean language sql as $$
  select count(*) filter (where r.is_deaf and rv.decision='approve') >= 3
     and bool_or(r.is_teacher_of_deaf and rv.decision='approve')
     and count(*) filter (where rv.decision='request_change') = 0
  from reviews rv join reviewers r on r.id = rv.reviewer_id
  where rv.word_id = w and rv.version = v $$;
```
A trigger blocks `status='approved'` unless `can_publish` is true. The approving reviewer IDs and the version are stamped into the pack.
- **Expected outcomes:** No sign ever ships with fewer than 3 Deaf approvals including a teacher of the deaf. Hearing staff alone can't publish.
- **Do NOT:** Provide admin override paths, or allow approvals from the same person under two accounts (identity is verified at reviewer onboarding).
- **DoD:** pgTAP tests cover every rule, and the Board chair has reviewed the workflow.

### BE-2.5 Source and credit tracking (ISLRTC, DIKSHA, originals)
- **Phase:** 1 · **Owner:** Content Ops · **Estimate:** S
- **How to achieve:** Each DIKSHA item stores its own source URL. ISLRTC items note where they came from. Originals are credited under CC BY-SA 4.0. Attribution strings flow into the pack's `credits` table, which is shown in the app.
- **Do NOT:** Drop the credit text: attribution strings still flow into the pack's `credits` table.
- **DoD:** The pack builder carries every source record and credit into the pack. A build is never blocked by licence status.

### BE-2.6 Starter pack build
- **Phase:** 1 · **Owner:** Media Engineer · **Depends on:** BE-2.2, BE-2.4 · **Estimate:** S
- **How to achieve:** Builder input is the approved words tagged `starter`. Outputs are `starter.db` plus media within a 45 MB content budget, handed to FE-1.8 as a Play Asset Pack directory.
- **DoD:** Size report ≤45 MB, and all items approved.

### BE-2.7 Pack builder and signed manifests
- **Phase:** 3 · **Owner:** Backend Engineer · **Depends on:** BE-2.6 · **Estimate:** L
- **How to achieve:** Per chapter, build `pack.db` (words, chapter_words, stories, lemma_map subset, credits) and media. Enforce ≤40 MB (fail the build if over). The manifest:
```json
{ "pack_id":"sci-6-ch3","version":7,"min_app":"1.3.0","created":"2027-01-10T00:00:00Z",
  "files":[{"path":"pack.db","sha256":"…","bytes":81234},{"path":"m/w123_sign.mp4","sha256":"…","bytes":201234}],
  "reviewers":{"w123":["r1","r4","r9"]},"prev_version":6 }
```
Sign it with Ed25519 (KMS or HSM) to produce `manifest.sig`, and publish to R2 under an immutable versioned path.
- **Do NOT:** Sign on developer laptops, or overwrite a published version path.
- **DoD:** A reproducible build (same inputs, same hashes), and the app verification test passes.

### BE-2.8 Versioning, delta updates and CDN hosting
- **Phase:** 3 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:** Delta manifests list only changed files (content-addressed media by SHA-256, so unchanged clips never re-download). A catalog `index.json` is signed too. R2 has a custom domain with long cache lifetimes for immutable paths and a short TTL for the catalog. R2 egress costs nothing.
- **Do NOT:** Put learner identifiers in download URLs or query strings, or log IPs longer than the CERT-In requirement.
- **DoD:** A version 6→7 update downloads only the changed bytes.

### BE-2.9 Lemma map generation (English and Hindi)
- **Phase:** 1 (EN), 3 (HI) · **Owner:** NLP Engineer + Linguist · **Estimate:** M
- **How to achieve:** English: generate inflections (a morphology lexicon plus rules) for each lemma, then have a human spot-check them. Hindi: a curated verb-paradigm generator (for example दौड़ना → दौड़ता, दौड़ रहा था, दौड़ी…) plus a noun plural/oblique table and a suffix Trie export for the app. Measure hit rate against a tokenised corpus of NCERT Class 6 text.
- **Expected outcomes:** Hit rate >92% on the pilot textbooks.
- **DoD:** A hit-rate report per pack.

### BE-2.10 Community contribution intake (adult-only)
- **Phase:** 3 · **Owner:** Backend Engineer · **Depends on:** BE-2.4 · **Estimate:** M
- **How to achieve:** Separate auth realm for contributors (an 18+ declaration and a verified email or phone). Uploads go to a quarantine bucket, then malware/format checks and automated QC, then the review queue. Contributors sign a licence grant.
- **Do NOT:** Share the auth realm with learner accounts.

### BE-2.11 Content APIs
- **Phase:** 2 · **Owner:** Backend Engineer · **Estimate:** S
- **How to achieve:** Unauthenticated, cacheable GET endpoints: `/catalog`, `/packs/{id}/manifest`, `/search?q=` (full dictionary, for online lookup). Rate-limited at the Cloudflare edge, with no cookies or identifiers.
- **DoD:** p95 under 100 ms from Delhi (edge cache).

---

## 6. Online Plus / learner-data plane tasks

### BE-OP.1 Learner plane provisioning in India
- **Phase:** 2 · **Owner:** Platform Lead · **Estimate:** M
- **How to achieve:** A Supabase project in ap-south-1 (Mumbai), or self-hosted Supabase on an Indian cloud if the hosted region, PITR and support terms don't fit. Storage, logs, backups and PowerSync are all in India. NTP syncs to NIC/NPL-traceable sources, as the CERT-In Directions require.
- **Do NOT:** Use Firebase or other global-default services for learner data unless the Mumbai region is pinned for every component.
- **DoD:** A data-residency audit checklist is signed.

### BE-OP.2 Account model
- **Phase:** 2 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:**
```sql
create table accounts(id uuid primary key references auth.users, role text check (role in ('parent','adult_learner','teacher','tutor','reviewer','safeguarding')) not null,
  created_at timestamptz default now(), closed_at timestamptz);
create table learner_profiles(id uuid primary key, owner_account uuid references accounts not null,
  device_profile_id text not null, age_band text check (age_band in ('u18','18plus')) not null, avatar text);
```
Children never have accounts. A child's profile is always owned by a parent account, and adult learners own their own profile.
- **Do NOT:** Store names or dates of birth for children. The age band is enough.

### BE-OP.3 Verifiable parental consent (DPDP Rule 10) and consent ledger
- **Phase:** 2 (build) → mandatory before under-18 Online Plus · **Owner:** Senior Backend Engineer + Privacy Lead + Counsel · **Estimate:** L
- **Context:** Rule 10 requires "due diligence, for checking that the individual identifying herself as the parent is an adult who is identifiable". It accepts details already held, details the parent volunteers, or a "virtual token mapped to such details, which is issued by an authorised entity", which includes details "verified by a Digital Locker Service Provider". The rule checks adulthood and identifiability. It does not require proof of the parent–child relationship, so don't over-collect.
- **How to achieve:**
  1. A consent broker service integrates with DigiLocker (or an authorised age/identity token provider) through OAuth. It requests the minimum: an age ≥18 assertion and a stable pseudonymous identifier, or a token reference.
  2. Store `consent_records(id, account_id, learner_profile_id, purpose, notice_version, method ('digilocker_token'|'held_details'), token_ref_hash, verified_adult boolean, granted_at, withdrawn_at)`. It is append-only, with a hash chain (`prev_hash`) for tamper evidence.
  3. Each purpose (sync, tutoring, homework, wall) has its own record and notice version.
  4. Withdrawal stops processing immediately and starts the deletion workflow.
- **Expected outcomes:** No under-18 data row exists without a valid `verified_adult` consent record (enforced by a foreign key and RLS).
- **Take care of:** Rule 10 and the other substantive rules apply from 13 May 2027. Build to the rule now. The Fourth Schedule's educational-institution exemption covers only tracking and behavioural monitoring for educational or safety purposes, so don't rely on it.
- **Do NOT:** Store Aadhaar numbers, DigiLocker documents or document images. Use "tick box = parent" consent for under-18 online features.
- **DoD:** Counsel sign-off, and an audit query can prove consent for every synced profile.

### BE-OP.4 Row Level Security
- **Phase:** 2 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:**
```sql
alter table journal enable row level security;
create policy journal_owner on journal for all
  using (profile_id in (select id from learner_profiles where owner_account = (select auth.uid())))
  with check (profile_id in (select id from learner_profiles where owner_account = (select auth.uid())));
create policy journal_teacher_read on journal for select
  using (exists (select 1 from class_members cm join classes c on c.id = cm.class_id
                 where cm.profile_id = journal.profile_id and c.teacher_account = (select auth.uid())
                 and cm.consent_active));
```
Wrap `auth.uid()` in `select` so it is evaluated once per query. Index `profile_id` and `owner_account`. Use `security definer` functions only in a private schema. The service role key never leaves the server.
- **Do NOT:** Put the service role key in the app, or create tables without RLS.
- **DoD:** A pgTAP suite of at least 40 cross-tenant tests.

### BE-OP.5 PowerSync sync rules and data minimisation
- **Phase:** 2 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:** Self-host the PowerSync Open Edition in Mumbai (FSL-1.1-ALv2 permits this use). Config edition 3 with Sync Streams:
```yaml
config:
  edition: 3
streams:
  my_learning:
    auto_subscribe: true
    queries:
      - SELECT * FROM journal WHERE profile_id IN (SELECT id FROM learner_profiles WHERE owner_account = auth.user_id())
      - SELECT * FROM review_state WHERE profile_id IN (SELECT id FROM learner_profiles WHERE owner_account = auth.user_id())
      - SELECT * FROM rewards WHERE profile_id IN (SELECT id FROM learner_profiles WHERE owner_account = auth.user_id())
```
Uploads go through a Supabase RPC that re-checks consent. Only learning-progress tables are synced.
- **Do NOT:** Sync quiz_history raw rows, flags or clips, or write directly to tables without going through validation RPCs.
- **DoD:** A sync load test with 5,000 clients.

### BE-OP.6 Teacher dashboard, class and assignment APIs
- **Phase:** 3 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:** Tables `classes`, `class_members(consent_active)`, `assignments`, `announcements(signed_video_uri)`. A mastery view aggregates review_state into per-word mastery. There is no per-minute activity data.
- **Do NOT:** Build rank or leaderboard endpoints.

### BE-OP.7 Video on demand (Cloudflare Stream or Mux)
- **Phase:** 2 · **Owner:** Media Engineer · **Estimate:** M
- **How to achieve:** Upload approved long-form content (Story Signs, achiever videos, e-content where licensed). Require signed URLs (tokens valid 1–6 hours, generated by an Edge Function). Include a 480p rung for data saver. Enable MP4 downloads for "save for offline". Budget: $1 per 1,000 minutes delivered. A learner watching 20 minutes a day costs about $0.6 a month.
- **Do NOT:** Embed learner IDs in the video token payload. Use an opaque session.

### BE-OP.8 Live video with safeguarding enforced at token issuance
- **Phase:** 3 · **Owner:** Senior Backend Engineer + Safeguarding Lead · **Estimate:** L
- **How to achieve:** The token service is the only way into a room:
```ts
function canJoin(room, joiner) {
  const minors = room.participants.filter(p => p.ageBand === 'u18');
  const adults = room.participants.filter(p => p.role === 'tutor' || p.role === 'presenter');
  const supervisors = room.participants.filter(p => p.role === 'teacher' || p.isLinkedParentOf(minors));
  const next = [...room.participants, joiner];
  const oneToOne = next.filter(p => p.ageBand === 'u18').length === 1 && adults.length >= 1;
  if (oneToOne && supervisors.length === 0 && !joiner.isSupervisor) return deny('supervisor_required');
  if (!joiner.vetting?.cleared && ['tutor','presenter'].includes(joiner.role)) return deny('not_vetted');
  return allow({ ttlSec: 7200, canPublish: true, canPublishData: false });
}
```
Keep a server-side webhook that kicks everyone out of the room if the supervisor leaves. The default room type is a small group (3–8). Room config uses 640×480 at 25–30 fps with simulcast. Egress recording goes to India-region storage with a 30-day lifecycle rule and access limited to the safeguarding role.
- **Do NOT:** Issue client-generated tokens, allow a phone-number or chat DM feature, or keep recordings longer than 30 days except under an open safeguarding case (a legal hold).
- **DoD:** A red-team test tries to form an adult–minor 1:1 room in 10 ways and every attempt is blocked.

### BE-OP.9 Video homework storage
- **Phase:** 2 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:** A private bucket with SSE plus per-object keys (envelope encryption with KMS). An RLS policy allows reads only by the owner and the assigned teacher or mentor. A lifecycle job deletes objects after 90 days unless `saved=true`. Mentor reply videos follow the same rules.
- **DoD:** A deletion job test, and access tests.

### BE-OP.10 Class Sign Wall
- **Phase:** 3 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:** `wall_posts(class_id, author_profile, video_uri, status ('pending','approved','rejected'), approved_by)`. Only `approved` posts are visible to class members. There are no comment or DM tables at all.
- **Do NOT:** Build public URLs, cross-class visibility or reactions with counts.

### BE-OP.11 Report button pipeline and safeguarding case management (POCSO)
- **Phase:** 3 · **Owner:** Backend Engineer + Safeguarding Lead · **Estimate:** L
- **How to achieve:** `reports(id, context (call|post|homework), reporter_account, target_ref, ts)` → `cases(id, severity, status, assigned_to, sla_due, legal_hold)`. Paging to the **named safeguarding lead** within 15 minutes for high severity. The POCSO Act 2012 reporting-duty checklist (report to the Special Juvenile Police Unit or local police) is built into the case workflow. Evidence is placed under legal hold, overriding the 30- and 90-day TTLs.
- **Do NOT:** Route reports to general support email, or let tutors see reports about themselves.
- **DoD:** A tabletop drill each quarter.

### BE-OP.12 Tutor vetting records and scheduling
- **Phase:** 3 · **Owner:** Backend Engineer · **Estimate:** M
- **How to achieve:** `vetting(account_id, police_verification_ref, verified_on, references_ok, safeguarding_training_on, contract_id, expires_on)`. The token service denies access if vetting has expired. Scheduling covers slots, group size limits and a per-family cap on free live hours (a cost control).
- **Do NOT:** Store police verification certificates beyond the reference and expiry date.

### BE-OP.13 Cloud AI boost (no media retention)
- **Phase:** 4 · **Owner:** ML Platform Engineer · **Estimate:** L
- **How to achieve:** A GPU inference service in an Indian region. The request body is processed in memory. Nothing is written to disk, access logs contain no payload, and a load balancer body-logging ban is in place. Whole-page OCR returns a word list only. If it doesn't respond within 3 s the client uses the on-device fallback.
- **Do NOT:** Use inputs for training without separate opt-in consent (none is planned).
- **DoD:** An audit of the storage and log configuration.

### BE-OP.14 Opt-in aggregate telemetry
- **Phase:** 2 · **Owner:** Backend Engineer · **Estimate:** S
- **How to achieve:** An endpoint accepts daily counts (feature → count) with no device or profile IDs. Rotate the random batch ID, drop IPs at the edge, and apply k-anonymity thresholds before dashboards show anything.
- **Do NOT:** Use third-party analytics SDKs.

---

## 7. Compliance, security and operations

### BE-SEC.1 Account closure, deletion and retention jobs
- **How to achieve:** Closing an account deletes the learner rows, storage objects, PowerSync buckets and auth user within 7 days, and keeps the consent record (minimal, as proof) for the legally required period. Scheduled jobs: recordings at 30 days, homework at 90 days, inactive-account notices. The Rules require at least 48 hours' notice before erasure for inactivity, and counsel should confirm the classes this applies to.
- **DoD:** A deletion verification report.

### BE-SEC.2 Breach notification runbook (DPDP + CERT-In)
- **How to achieve:** T+0 detection → T+6h report to CERT-In → notify the Data Protection Board "without delay" → detailed Board report within 72 hours (Rule 7(2)(b)) → notify affected parents and adult learners without delay, in ISL, Hindi and English. Pre-drafted templates.
- **Do NOT:** Wait for a root-cause analysis before sending the first reports.

### BE-SEC.3 Encryption, key management, secrets
- TLS 1.2+ everywhere, with HSTS. At rest: provider encryption plus envelope keys for homework and recordings. KMS in India, keys rotated yearly, pack signing keys in an HSM or KMS with dual control. No secrets in the repo (gitleaks in CI).

### BE-OPS.1 Observability and log retention
- OpenTelemetry to Grafana in India, with a rolling 180-day retention for ICT logs (CERT-In). Alerts: sync lag, token-service denials spike, pack 5xx, recording lifecycle failures.

### BE-OPS.2 Backups and disaster recovery
- Learner DB: point-in-time recovery (PITR) of 7–14 days, plus a daily logical backup to a second Indian region. RPO 1 h, RTO 8 h. The content plane is rebuildable from masters and the database. Restore drills every quarter.

### BE-OPS.3 Cost controls
- Capped free live hours per family per month, R2 for everything static, Stream minutes budget alerts, and self-hosted LiveKit when usage passes the break-even point with Cloud.

### BE-OPS.4 Offline-core independence test
- A quarterly "backend blackout" drill: block every backend domain on pilot devices for a week and confirm that the Phase 1–4 metrics hold.

## 8. Milestone and task index

| Milestone | Backend tasks | Exit criteria |
|---|---|---|
| M3 | BE-1.1, BE-2.1–2.6, BE-2.9 (EN) | Starter pack ≤45 MB content, 100% Board-approved |
| M6 | BE-2.11, BE-OP.1–OP.5, OP.7, OP.9, OP.14, BE-SEC.1–3, BE-OPS.1–2 | RLS suite green, consent ledger audited, India residency verified |
| M10 | BE-2.7, 2.8, 2.9 (HI), 2.10, BE-OP.6, OP.8, OP.10–OP.12, BE-OPS.3 | Signed packs ≤40 MB, safeguarding red-team passed |
| M15 | BE-OP.13, BE-OPS.4 | No media retention audit, blackout drill passed |
| 13 May 2027 (DPDP) | All consent, breach and erasure tasks production-hardened | Counsel sign-off |

## 9. Backend risk register

| Risk | L/I | Mitigation |
|---|---|---|
| Existing clips turn out unsuitable for teaching | M/H | Original Deaf-signer recordings for the starter pack; Review Board approval gate in the builder |
| DigiLocker integration access/cost | M/H | Start the application in Month 2; adults-only Online Plus first |
| Adult–minor harm via live video | L/Very high | Token-level enforcement, vetting expiry, recordings, POCSO workflow |
| PowerSync licence/vendor change | L/M | FSL converts to Apache-2.0 after 2 years; sync tables are plain Postgres |
| Video costs outgrow funding | M/H | Minute budgets, capped live hours, R2 zero egress, MP4 offline saves |
| DPDP timeline shortened | M/M | January 2026 consultation not notified as of September 2026; build to the 13 May 2027 date with slack |
| CERT-In 6-hour miss | M/M | On-call rota, pre-filled forms, logs in India |

## 10. Open questions (backend)
1. Is the publisher a Data Fiduciary for on-device data? The design assumes not for the offline core, but builds as if it were.
2. Which authorised entity (DigiLocker directly or an aggregator) gives the least burdensome Rule 10 check for low-literacy parents?
3. Who employs and vets Deaf tutors (the publisher, a partner NGO or the school)? This decides the contracts and vetting data controller.
4. Hosted Supabase in Mumbai or self-hosted? Decide by Month 5 based on PITR, support and cost.

---

## Caveats
- The RN 0.87.1 version fact comes from a secondary source. The 16 KB date of 1 February 2027 is now confirmed by Android Developers, and fast-image's status by Tomasz Sapeta (Expo). Re-verify versions against primary release notes at kickoff and pin exact versions in `DEPENDENCIES.md`.
- Play Asset Delivery size limits, LiveKit/100ms India-region hosting and Supabase ap-south-1 feature parity were not independently verified in this research pass. Treat them as sprint-1 verification items.
- The ITU-T sign-language video figures (≥25 fps, ≥100 kbps) are taken from the PRD's own citation and were not re-checked against the ITU documents.
- The DPDP text quoted is from the gazette's English section as hosted by a third party and matched against MeitY's official Hindi/English gazette PDF. This is engineering guidance, not legal advice. Counsel must confirm the Data Fiduciary status, the educational exemption and the erasure schedules.