# isharaar-mobile

IsharaX.ai Android app: point the camera at a textbook word and see its Indian Sign Language
sign as a **Chain Card** (sign → fingerspelling → print → picture → sign), save it to an
on-device journal, and learn it offline. Built to *Frontend Technical Document v1.0
(26 Sep 2026)*. This repo currently covers **Phase 1, "Scan, See, Save"**.

> Rule for every change: if a screen needs the network to show a sign the learner has
> already seen, that is a P0 bug.

## Quick start

```bash
nvm use 22                      # Node ≥ 22.11
npm ci
npm run check                   # lint (0 warnings) + typecheck + unit tests

# Device build (dev flavour, one ABI for speed). Use JDK 17 or 21 (Android Studio's bundled JDK is
# now 25, which breaks the native build): brew install openjdk@21
export JAVA_HOME="/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home"
npm start                       # Metro
npm run android                 # installs org.isharaar.app.dev
```

The first Gradle build installs NDK r28 automatically if SDK licences are accepted
(`sdkmanager --licenses`).

Until Content Ops delivers `starter.db` (BE-2.6), **dev** builds create a seed content DB
with 12 words and 4 categories but no media, so Chain Cards show "clip not available" and
still run through their whole sequence. Pilot and prod builds refuse to start without the
real starter pack.

## Shareable test APK

```bash
scripts/build-test-apk.sh        # → dist/IsharaX.ai-test-v<version>.apk
```

This builds a standalone APK (dev flavour, release build type): the JavaScript is bundled in,
it runs on 32- and 64-bit ARM phones, and it needs no laptop, Metro or network. It uses the
12 placeholder words until the real starter pack lands. It is signed with the
**internal-testing key** in `~/.isharaar/` (not the Play upload key). Back that folder up: an
APK signed with a different key cannot update existing installs. Bump `versionCode` in
`android/app/build.gradle` for each APK you share.

## Flavours

| Flavour | applicationId | Purpose |
|---|---|---|
| `dev` | `org.isharaar.app.dev` | Engineers; seed content DB allowed |
| `pilot` | `org.isharaar.app.pilot` | Delhi pilot school, internal testing track |
| `prod` | `org.isharaar.app` | Play production |

Release builds: R8 full mode, resource shrinking, arm64-v8a + armeabi-v7a only, 16 KB-aligned
native libraries, and **`INTERNET` permission** (used for Signs Library streaming/caching, NCERT and
chapter pack downloads, online account/sync, and opt-in crash reports; cleartext traffic is banned
in release).

## Architecture

```
src/
  app/          App root, boot sequence, navigation, session store (Zustand)
  design/       Tokens, theme (calm + high contrast), icons, avatars, components
  data/
    db/         op-sqlite connection lifecycle, migration runner, learner.db migrations
    content/    Content-pack schema contract, media URI resolution, dev seed
    repositories/  Typed SQL access; screens never write SQL
    kv/         MMKV v4 settings service
  features/     profiles, consent, pin, home, scanner, chaincard, journal, browse, parent
  lib/          lemmatiser, haptics, logger, device tier, native wrapper
  native/       Codegen spec for the app's TurboModule
  i18n/         hi.json (draft, needs review) and en.json
modules/isharaar-ocr/   ML Kit text recognition as a VisionCamera v5 Nitro plugin
android/app/src/main/java/org/isharaar/keystore/   Keystore key vault, PIN KDF, device probe
```

Key decisions:

- **Two databases.** `learner.db` is SQLCipher-encrypted. Its random 256-bit key is wrapped by an
  AES-GCM key that never leaves the Android Keystore, and the wrapped blob lives in
  `noBackupFilesDir`. The key is passed in SQLCipher raw-key form (`x'…'`), which skips
  SQLCipher's own KDF and saves cold-start time on 2 GB phones. `starter.db` is read-only
  content; its integrity comes from the APK signature.
- **The camera pipeline stays native.** Frames go straight from VisionCamera to ML Kit on the
  frame thread and are always disposed. Only ≤ 120 normalised word boxes reach JS, at most
  ~5 times a second. The OCR rate drops to 3/s when p95 latency is over 150 ms, and to 2/s
  when the phone gets hot.
- **Chain Card is a pure state machine** (`chainMachine.ts`). Players only report "step
  ended". Two warm `react-native-video` players alternate clips (`playerSlots.ts`), so the
  next clip is always already buffered.
- **Consent is stored explicitly**, in `consentRules.ts` and `learner.db`: under-18 uses parent consent with the inert `NO_PIN` marker documented in `docs/onboarding.md` §5 (the profile PIN and Parent Area gate were removed in onboarding); adults consent for themselves.

## Phase 1 status

| Task | Status |
|---|---|
| FE-1.1 Foundation | Done: RN 0.86.3 New Arch, flavours, R8, ABI filters, strict TS, lint incl. network ban, CI workflow with size + 16 KB gates |
| FE-1.2 Navigation / shell | Done: Picker → Home (Scan default \| My Words \| Browse) → Chain Card, Parent Area (gate removed per `docs/onboarding.md` §5), Android back pauses camera |
| FE-1.3 Design system | Done: tokens, calm/high-contrast themes, IconButton, SignVideoFrame, CalmScreen, Toast, PinPad, haptic patterns. No component catalogue yet |
| FE-1.4 i18n | Done in code: hi/en, typed keys, parity test. **Hindi copy needs review by a Hindi-literate Deaf educator.** Noto Sans Devanagari subset not bundled yet (uses the system font) |
| FE-1.5 Profiles / consent / PINs | Done: 12 avatars, age band + adult nudge, parent and self consent, ISL video gate, PBKDF2-SHA256 310k, persisted back-off, one-transaction delete + VACUUM |
| FE-1.6 SQLCipher DB + migrations | Done: Keystore vault, one connection per DB, transactional forward-only migrations, key-loss "fresh start". pre-migration copy of learner.db (`learner.premigrate.db`, still encrypted), put back if a migration fails |
| FE-1.7 MMKV settings | Done |
| FE-1.8 Starter pack / size | Contract and loader done; **blocked on BE-2.6** for `starter.db` and media. Play Asset Delivery pack not configured yet |
| FE-1.9 Scanner | Verified on the emulator with a printed page: live boxes aligned to words, tap → Chain Card, 60 s auto-pause. Still needs the device matrix (FPS, latency, battery, the 50-page worn-textbook set) |
| FE-1.10 Chain Card | Done: sequence, letter highlight, 0.5/0.75/1×, loop, pause, mirror, frame-step, warm pool, first-frame perf log |
| FE-1.11 WebP tier C | Done: probe + parent override + animated WebP path. Tier C now has pause, speed 0.5/0.75/1× and step-forward as approximations (expo-image can only start/stop an animation: slow speeds run it in bursts, a step runs it about one frame). No step-back on tier C. Not run on a phone; see `src/features/chaincard/webpPacing.ts`. Exact control would need pre-rendered 0.5× WebP or a frame-by-frame decode (not built) |
| FE-1.12 Lemmatiser / Not Found | Done: normalise → exact → suffix rules → Not Found with runtime fingerspelling and "Ask my teacher" |
| FE-1.13 My Words | Done: FlashList grid, star, icon filters, no shaming counts |
| FE-1.14 Browse | Done |
| FE-Q.1 Local log | Done: in-memory ring buffer with file persistence (`logPersist`) and share-sheet export (`LogExportScreen`; legacy-PIN profiles verify their PIN, post-PIN profiles see an adult confirmation matching the Parent Area) |

## Hindi words with no Hindi sign

Highlighted Hindi words try their own title, then their dictionary form, then the sign of their
English meaning (labelled in the pop-up). The meanings are in `lib_hi_en` in `library.db`
(Wiktionary and model-generated, 98.8% of the English titles reached). **Every pair is unreviewed,
and the Wiktionary data needs a credit line in the app.** Full design, data sources, how to rebuild
the table and open items: [docs/hindi-sign-fallback.md](docs/hindi-sign-fallback.md).

## Testing

`npm test` runs the Jest suite. Repositories and migrations run against **real SQLite** (Node's
built-in `node:sqlite`, see `test/sqlite.ts`), not mocks. Guardrail tests fail CI if:

- hi/en keys drift apart, or banned terms appear;
- the network ban stops working;
- a dependency version floats;
- the main manifest drops `INTERNET` (the Signs Library needs it) or allows plain-HTTP traffic in release;
- target/min SDK or NDK regress.

E2E flows for Maestro are in `e2e/`. The scan path needs a real page, so it is verified on
the device matrix, not in CI.

## Deviations from the tech doc (all deliberate)

1. **RN 0.86.3, not 0.87.x.** Expo SDK 57, the stable SDK that expo-image needs, targets 0.86.3.
2. **OCR frames are 4:3 (960×720), not 720p 16:9,** so text recognition sees the same field of
   view as the preview (CameraX's default preview ratio is 4:3). Boxes are mapped onto the
   preview through CameraX's sensor coordinates. The 16:9 stream put boxes ~15% off on the
   emulator.
3. **OCR has no 120 ms `Tasks.await` timeout.** Timing out would dispose the frame while ML Kit
   is still reading it, which is a use-after-close crash. Latency is measured instead and the
   OCR rate adapts.
4. **The OCR plugin is a local package** (`modules/isharaar-ocr`), not code under `android/app`,
   because Nitro codegen and CMake are shaped for library modules.
5. **Word boxes render at ≤ 5 Hz via React state**, not via Skia. That stays within the doc's
   "≤ ~5 JS crossings/s" rule and avoids adding Skia (~5 MB).
6. **Migrations are TypeScript modules exporting SQL strings**, not `.sql` files. This avoids a
   custom Metro transformer.
7. **The profile picker never auto-opens the last profile.** It is listed first, so opening it
   is one tap. Tap count stays within 3, and a sibling never lands in someone else's words.

## Needed from other teams

| Item | Owner | Blocks |
|---|---|---|
| `starter.db` + media matching `src/data/content/schema.ts` (incl. `sign_duration_ms`, NFC-normalised `lemma_map`) | Content Ops / BE-2.6, BE-2.9 | FE-1.8, real Chain Cards |
| ISL consent video `consent/isl_consent_v1.mp4` | Review Board | FE-1.5 DoD |
| Hindi UI copy review | Hindi-literate Deaf educator | FE-1.4 DoD |
| 12 illustrated avatars (IDs fixed in `avatars.tsx`) | Illustrator | Polish only |
| 500-token NCERT test set | Content Ops | FE-1.12 DoD |
| Upload key + Play Console app | Release | Internal track |

## Picture lessons (Class 6 Maths, chapter 6)

Animated line drawings that explain every concept of *Perimeter and Area*, drawn by the app itself from
data (no video files). Open Library → Class 6 → Mathematics → Chapter 6 → **Picture lessons**. How it is
built, what is covered, and what still needs review: [docs/line-art-lessons.md](docs/line-art-lessons.md).

## NCERT books download

After choosing a class, the app can download its NCERT textbooks into My Books. How it works and how to
switch it on (share the Drive folder, build the file list): [docs/ncert-download.md](docs/ncert-download.md).

## Bundled textbooks

The Class 6 Maths book is built into the app and appears in My Books on first use. How it is bundled
(the PDFs stay out of git), and the size to watch: [docs/bundled-books.md](docs/bundled-books.md).

## Sign Your Name

Play tab → **Sign your name**: type a name in English letters and watch it fingerspelled with the real ISL
letter clips (the same ones the Chain Card uses), the current letter lit up. Tap a letter to practise it
alone; Slow and Again buttons. The name is never saved or shared. Code: `src/features/signname/`.

## Sign language teachers (foundation)

Parents can browse reviewed sign language teachers (subjects, fee, weekly times) and ask to get in touch;
adult teachers manage their own profile and answer requests. Roles: student, parent, teacher, admin.
There is no server yet, so the directory shows sample teachers. See [docs/tutors-and-roles.md](docs/tutors-and-roles.md).

## Launch paperwork

The privacy policy (English and a Hindi draft) and the list of approvals needed before the Play Store
launch are in [docs/legal/](docs/legal/): `privacy-policy.md`, `privacy-policy.hi.md`, `pre-launch-approvals.md`.

## Crash reports and feedback forms

Optional crash reports (Sentry, off unless a parent opts in and a key is set) and feedback and question forms that
open the person's own email app. Details and how to switch them on: [docs/crash-and-feedback.md](docs/crash-and-feedback.md).


## Picture lessons for all subjects (Class 6)

Lessons live in `src/lineart/lessons/<subject>/chN.ts` for science, social, hindi, english, arts, physical and vocational (maths is `src/lineart/lessons/chN.ts`), with helper drawing code in `src/lineart/gen/<subject>/`. Authoring rules: `docs/line-art-authoring.md`. Coverage and the Hindi review list: `docs/line-art-lessons.md` section 8. All Hindi text is a draft pending educator review.

## Chapter games

Each chapter has 5 to 8 authored games (quiz, true/false, match, order, sort, fill in the blank) in `src/chapterGames/class6/<subject>/chN.ts`, plus an automatic sign-matching game. Format and rules: `docs/chapter-games-authoring.md`. Tests: `npx jest __tests__/chapterGames __tests__/lineart`.
