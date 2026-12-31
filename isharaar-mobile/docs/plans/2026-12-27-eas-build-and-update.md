# Connect the app to Expo: EAS Build and EAS Update

_2026-12-27 · branch `feat/eas-build-and-update` (from `main` at `efbb675`) · owner: app owner. Status lines are
updated as work lands._

## Goal

Build the Android app on Expo's cloud build service (EAS Build), submit it to Google Play from there, and ship
JavaScript-only changes (lessons, games, text, fixes) to installed phones as over-the-air updates (EAS Update)
without a new Play release. Today every change needs a local Gradle build and a Play upload, and new lessons reach
learners only through a store update.

## Brief for the implementer

- **Order:** W-1 to W-6 (EAS Build) first and prove one cloud build installs and runs. Then W-7 to W-12 (EAS
  Update). Do not start W-7 before the privacy decision D-3 is made.
- **Android only.** There is no `ios/` folder; do not add one.
- **Keep the existing build working.** The local Gradle commands and the GitHub Actions gates
  (`.github/workflows/mobile-ci.yml:52-79`) must keep passing unchanged. EAS is an extra path, not a replacement.
- **Keep the flavours.** `dev`, `pilot` and `prod` (`android/app/build.gradle:25-45`) keep their application ids
  and names; map each to its own EAS profile.
- **Never commit or upload secrets:** keystores, keystore passwords, Play service-account JSON, `.env` files.
  Secrets live in EAS (as credentials or secret environment variables) or on the owner's machine.
- **Never upload NCERT textbook PDFs** (`android/app/src/main/assets/books/`) or `.local/` content to EAS.
- **Do not hand-write what the CLI generates.** Use `eas init`, `eas build:configure` and `eas update:configure`;
  then review and explain each diff.
- **Publishing an update or a production build changes what users get.** Publish to the preview channel first; to
  production only with the owner's explicit approval.
- **Do not push.** Commit locally; the owner pushes.

## Facts checked for this plan

- Expo SDK 57 (`isharaar-mobile/package.json:28`, `"expo": "57.0.25"`) on React Native 0.86.3 (`:35`).
- Bare project: `android/` is committed; no `ios/`. Expo modules are already wired in
  `android/app/src/main/java/org/isharaar/app/MainApplication.kt:9-37` (`ExpoReactHostFactory`,
  `ApplicationLifecycleDispatcher`), which `expo-updates` needs.
- `app.json` holds only `{"name": "IsharaAR", "displayName": "IsharaX.ai"}`; `index.js:7` reads `name` from it to
  register the app. There is no `expo` block, no EAS project id, no `eas.json`, and `eas-cli` is not installed.
- Release signing reads `ISHARA_UPLOAD_*` environment variables and falls back to the debug key
  (`android/app/build.gradle:47-71`).
- On `main` the version is `versionCode 4`, `versionName "0.1.0"` (`android/app/build.gradle:21-22`). The
  `development` branch is already at `versionCode 5`, `0.2.0` (build 5). See D-7.
- CI builds `bundleProdRelease assembleProdRelease` with JDK 21 and Node 22 (`mobile-ci.yml:54-68`). The build-5
  plan records that JDK 25 fails the `react-native-worklets` CMake step and JDK 21 works.
- **Build inputs that git ignores** (`isharaar-mobile/.gitignore:85-95`): the Signs Library index
  `android/app/src/main/assets/starter/library.db` (made by `scripts/install-library.sh`), the dev starter pack
  under `android/app/src/dev/assets/starter/`, and bundled NCERT PDFs under `android/app/src/main/assets/books/`.
  An EAS build only sees files it is sent, so without W-2 a cloud build ships with no Signs Library.
- Network use is a privacy control: `.eslintrc.js:1-13` bans network imports outside `src/features/online/**` and
  five allowlisted files, and `android/app/src/main/AndroidManifest.xml:8-13` lists every reason the app uses the
  internet.
- The privacy policy (`docs/legal/privacy-policy.md:19`) says the app "connects to the internet only to play sign
  videos and download books", and names each outside service (Sentry at `:96-100`). The same text exists in Hindi
  (`docs/legal/privacy-policy.hi.md`), on the site (`pages-site/isharaAR/privacy/index.html`) and in the app
  (`src/features/legal/privacy.ts`).

Not yet verified (check during W-3): the Java version of the EAS Android build image for SDK 57, and whether EAS
reads `.easignore` from the repo root or from `isharaar-mobile/` in this multi-package repo.

## Baseline

| Project | Lint | Typecheck | Tests | Notes |
|---|---|---|---|---|
| isharaar-mobile (`main` at `efbb675`) | pass, 0 warnings | pass | 302 suites, 6,826 tests pass | 3 suites and 8 tests skipped; nothing failing |

## How to verify

From `isharaar-mobile/`:

```bash
npm run check
```

Green: lint exits 0 with no warnings, typecheck exits 0, every test suite passes.

Local release build still works (JDK 21), from `isharaar-mobile/android/`:

```bash
JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home ./gradlew assembleDevRelease
```

EAS checks are listed in each item.

## Work items

### W-1 · high · setup — Link the app to an EAS project

- **Status:** Done (`b287d6f`). Linked to the existing project `@saipher256s-team/isharaxai`, id
  `a927459d-b09d-4058-b39d-75a7217d9387` (D-1: the `saipher256s-team` organization). `app.json` now also sets
  `slug: "isharaxai"`, which the existing project requires.
- **Where:** `isharaar-mobile/app.json`
- **Problem:** the app is not known to Expo's services; every EAS command needs a project id.
- **Fix:** the owner logs in, then links the project. From `isharaar-mobile/`:
  ```bash
  npx eas-cli@latest login
  npx eas-cli@latest init
  ```
  `eas init` creates the project on expo.dev and adds an `expo` block with `extra.eas.projectId` (and `owner`,
  `slug`) to `app.json`. Keep the top-level `name` and `displayName`: `index.js:7` and the native app depend on them.
- **Test:** `npx eas-cli@latest project:info` shows the project; `npm run check` still passes; the app still
  registers as `IsharaAR` (run the dev build once).
- **Files:** `app.json`
- **Effort:** small

### W-2 · high · build inputs — Send EAS the files a build needs, and nothing secret

- **Status:** Done (`b287d6f`). EAS reads `.easignore` from the git root, so it lives at the repository root. The
  local archive check passed: `library.db` and the dev starter pack present; only `debug.keystore`; no `.env`,
  no PDFs, no `node_modules`, no `.local/`; the other packages are empty folders (38.8 MB upload).
- **Where:** `.easignore` at the repository root
- **Problem:** EAS uploads what git tracks. `library.db` and the dev starter pack are git-ignored, so a cloud build
  would have no Signs Library. Uploading everything instead would send keystores, `.env` files and NCERT PDFs.
- **Fix:** add `.easignore`. When it exists EAS stops reading `.gitignore`, so copy every rule from `.gitignore`
  (root and `isharaar-mobile/`) and remove only the lines for `assets/starter/library.db` and, for the dev
  profile, `src/dev/assets/starter/`. Keep `assets/books/`, `.local/`, `*.keystore` (except the committed
  `debug.keystore`), `.env*`, `credentials.json` and service-account files excluded.
- **Test:** run `npx eas-cli@latest build:inspect --platform android --profile development --stage archive
  --output <tmp>` and list the archive: `library.db` present; no `*.keystore` other than `debug.keystore`, no
  `.env`, no `assets/books/`, no `.local/`.
- **Files:** `.easignore`
- **Effort:** small

### W-3 · high · build — Build profiles for the three flavours

- **Status:** In progress. `development` built and checked (build `a93f7028-071b-403a-a17d-a7658c6a52f0`:
  `org.isharaar.app.dev`, versionCode 5, `0.2.0-dev`, 130.7 MB, `library.db` inside). `preview` and `production`
  are defined but not built yet. Two fixes were needed:
  - EAS cannot read `applicationIdSuffix`; each flavour now sets its full `applicationId` (`480519f`, ids
    unchanged).
  - `react-native-haptic-feedback` asks for `com.android.tools.build:gradle:8.+`. On EAS, Gradle then lists AGP
    versions from Maven Central, and two builds failed on HTTP 429. `android/build.gradle` now pins such requests
    to the root AGP version (`400807e`; `./gradlew :react-native-haptic-feedback:buildEnvironment` shows
    `8.+ -> 8.12.0`).
  The EAS image uses JDK 17 (`ubuntu-26.04-jdk-17-ndk-r27b-sdk-57`) and the build passed with it.
- **Where:** `isharaar-mobile/eas.json`
- **Problem:** EAS has no profiles; the app has flavours that the default `assembleRelease` would not pick.
- **Fix:** run `npx eas-cli@latest build:configure -p android`, then set per profile:
  - `development`: `android.gradleCommand ":app:assembleDevRelease"`, `buildType "apk"`, `distribution "internal"`.
  - `preview`: `":app:assembleProdRelease"` (or `PilotRelease`), `buildType "apk"`, `distribution "internal"`.
  - `production`: `":app:bundleProdRelease"`, `buildType "app-bundle"`.
  - all: `node` matching CI (22), and an `image` whose JDK is 21 if the default image fails the worklets CMake step.
  - `cli.appVersionSource` per D-6.
- **Test:** `npx eas-cli@latest build -p android --profile development` finishes; the APK installs next to the Play
  app, opens offline, and the Signs Library search finds a sign.
- **Files:** `eas.json`
- **Effort:** medium

### W-4 · high · security — Signing credentials

- **Status:** In progress. EAS generated and stores a keystore for `org.isharaar.app.dev` (certificate SHA-256
  `21a315d1…cb4d51`). A dev APK signed this way cannot install over one signed with `debug.keystore`: uninstall
  the old dev app first (this deletes its local data). `prod` waits for D-2.
- **Where:** EAS credentials (not the repo); `android/app/build.gradle:47-71` stays as it is.
- **Problem:** cloud release builds need a keystore. Play App Signing is in use, so `prod` must be signed with the
  existing upload key; losing control of that key is serious.
- **Fix:** per D-2. For `development` and `preview`, let EAS generate its own keystore (those apps use separate ids
  and are side-loaded). For `production`, either upload the upload key to EAS with `eas credentials`, or keep
  signing `prod` locally until the owner decides.
- **Test:** `npx eas-cli@latest credentials -p android` lists the expected keystore per profile; Play accepts an
  internal-track upload of a production build.
- **Files:** none in the repo
- **Effort:** small

### W-5 · medium · release — Submit to Play's internal track

- **Status:** Planned (after W-4)
- **Where:** `eas.json` `submit.production.android`
- **Problem:** uploads to Play are manual.
- **Fix:** the owner creates a Google Play service account with release access and stores its JSON key in EAS
  (never in the repo). Set `track: "internal"`, `releaseStatus: "draft"`.
- **Test:** `npx eas-cli@latest submit -p android --profile production --latest` creates a draft internal release.
- **Files:** `eas.json`
- **Effort:** small

### W-6 · medium · docs — Release guide for EAS builds

- **Status:** Planned
- **Where:** new section in the release docs (next to `docs/plans/2026-12-23-build-5-closed-test.md`)
- **Fix:** write the exact commands for each profile, the archive check from W-2, and that CI gates still run on
  GitHub Actions.
- **Effort:** small

### W-7 · high · native — Add `expo-updates`

- **Status:** Planned (blocked on D-3)
- **Where:** `package.json`, Android native config
- **Problem:** the app cannot receive over-the-air updates.
- **Fix:** from `isharaar-mobile/`: `npx expo install expo-updates`. This is native code: it ships only in a new
  build (W-3), never as an update.
- **Test:** `npm run check` passes; a development build starts offline with no delay.
- **Files:** `package.json`, `package-lock.json`
- **Effort:** small

### W-8 · high · native — Configure updates with the CLI

- **Status:** Planned (D-4, D-5)
- **Where:** `app.json` (`expo.updates`, `expo.runtimeVersion`), `android/app/src/main/AndroidManifest.xml`
  (update URL, runtime version, channel metadata), `eas.json` (`channel` per profile)
- **Fix:** `npx eas-cli@latest update:configure`, then review the diff. Channels: `development`, `preview` and
  `production`, one per build profile. Set `checkAutomatically` per D-4 and keep `fallbackToCacheTimeout` at 0, so
  the app never waits for the network at start-up. A local Gradle build has no EAS channel; record how
  local builds behave (they should keep the embedded bundle).
- **Test:** publish a visible text change to `preview`: `npx eas-cli@latest update --channel preview --message
  "<msg>" --environment preview`. A preview build shows it after up to two cold starts. In airplane mode the app
  starts at once with its current bundle.
- **Files:** `app.json`, `AndroidManifest.xml`, `eas.json`
- **Effort:** medium

### W-9 · medium · privacy — Keep the network ban honest

- **Status:** Planned
- **Where:** `.eslintrc.js:1-13`, `AndroidManifest.xml:8-13`
- **Problem:** the update check is a new network use. The native check is not a JavaScript import, so lint will not
  catch it, and the manifest comment would be wrong.
- **Fix:** add EAS Update to the manifest's list of internet uses. If an in-app "check for new lessons" control
  imports `expo-updates`, put it in one file and add that file to the lint allowlist with a comment.
- **Test:** `npm run lint` passes; the comment lists the update check.
- **Files:** `AndroidManifest.xml`, `.eslintrc.js` (only if a control is added)
- **Effort:** small

### W-10 · high · legal — Privacy policy names the update service

- **Status:** Planned (blocked on D-3; content and legal review)
- **Where:** `docs/legal/privacy-policy.md:19` and `:55-100`, `docs/legal/privacy-policy.hi.md`,
  `pages-site/isharaAR/privacy/index.html`, `src/features/legal/privacy.ts`
- **Problem:** the policy says the app connects only for sign videos and books. EAS Update makes it contact Expo's
  servers, which see the phone's internet address, the platform, the app's runtime version, its channel, and a
  random install id that `expo-updates` creates.
- **Fix:** add a section naming Expo (650 Industries, Inc.) as the update host: what is sent, when (per D-4), where
  it is stored, and that no learner data is sent. Update all four copies together. Ship the new policy before or
  with the first build that contains `expo-updates`.
- **Test:** `__tests__/features/privacyLink.test.tsx` and the policy tests pass; the four copies match.
- **Effort:** medium

### W-11 · medium · process — Update release rules

- **Status:** Planned
- **Fix:** document in the release guide: only JavaScript and asset changes go out as updates; anything that
  touches native code, `app.json` native fields, or SDK versions needs a new build; publish to `preview` and test on
  a phone before promoting to `production`; record each production update in the release log.
- **Effort:** small

### W-12 · low · ops — Watch update health

- **Status:** Planned
- **Fix:** after the first production update, check adoption and crash rate in the EAS dashboard
  (`eas update:view`) and keep the default roll-back-on-crash behaviour.
- **Effort:** small

## Open decisions

| ID | Question | Options | Recommended |
|---|---|---|---|
| D-1 | Which Expo account owns the project? | Personal account; an Expo organization | An organization, so access can be shared and handed over |
| D-2 | Where does the Play upload key live for cloud builds? | (a) upload it to EAS; (b) keep it on the owner's machine and send it per build (`credentials.json`); (c) EAS keys for dev and preview, keep `prod` signed locally for now | (c) first, then (a) once a cloud production build is proven |
| D-3 | May the app contact Expo's update servers, and how is that told to families? | Yes, with the policy change in W-10; no (drop EAS Update) | Yes, after a legal look at India's DPDP Act 2023 rules for children's data, with W-10 shipped first |
| D-4 | When does the app check for updates? | Every start (`ON_LOAD`); only on Wi-Fi (`WIFI_ONLY`); never on its own, only from a "check for new lessons" button in the parent area (`NEVER`) | `WIFI_ONLY`: lessons still arrive, mobile data is spared, and the app never waits at start-up |
| D-5 | Runtime version policy (which builds may take which updates) | `fingerprint` (from native files); `appVersion` (from `versionName`) | `fingerprint`: an update can never reach a build with different native code |
| D-6 | Who owns `versionCode`? | Local (`build.gradle`, as today); remote (EAS, auto-increment) | Local while CI and local builds still ship; revisit when EAS builds every release |
| D-7 | Which branch do the first EAS builds come from? | `main` (`versionCode 4`); `development` (build 5, Class 1–5 lessons) | Merge this branch into `development` for testing; production builds from whatever branch the owner releases |
| D-8 | Which EAS plan? | Free (limited builds and update users per month); paid | Start on Free; check limits at https://expo.dev/pricing before the first production update |
| D-9 | May `library.db` (Signs Library index from the content pipeline) and the dev starter pack be uploaded to EAS for builds? | Yes; no (cloud builds then lack the Signs Library) | Yes, if the content licence allows storing it with a build service; NCERT PDFs stay excluded either way |

## Out of scope / rejected

- **iOS builds and App Store:** there is no iOS app.
- **Expo Go:** the app needs its own native modules (OCR, camera, SQLite), so it cannot run in Expo Go.
- **Moving CI to EAS Workflows:** GitHub Actions keeps the gates; revisit after W-12.
- **Moving lessons out of the JavaScript bundle:** tracked separately (Class 1–5 plan, improvement item 56). It
  would make updates smaller but is not needed for this work.
