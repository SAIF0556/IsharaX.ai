# Build 5 for a second closed-test round

_2026-12-23 · branch `release/build-5`, cut from `main` at `efbb675` · owner: S M Saif. Status lines are updated as
work lands._

## Goal

Google Play refused production access on 2026-12-01 ("your app requires more testing"). The closed test still
serves build 4 (`versionCode 4`, `0.1.0`, uploaded 2026-11-06), so none of the later work has reached testers,
and tester activity has faded (installed audience 9–11 devices in late November, 7–9 in December, against 26
testers on the list). Build 5 restarts the closed test with a newer build that (a) matches the published privacy
policy and the Play declarations, (b) lets testers send feedback from inside the app, and (c) comes with
release notes and a two-week task list so testers stay active. After at least 12 testers have been active for
14 days on build 5, the owner applies for production again.

Build 5 is cut from `main`, which the owner has tested on a phone. `development` is 16 commits ahead (gallery
photo scan, "My scans", scanner zoom and torch, Browse search, Study Coach, the weekly practice plan, "Simplify &
explain", an accessibility pass); those wait for a later build.

## Brief for the implementer

- **Scope, in order:** W-1 to W-5 (small code, config and policy changes), then W-6 (build and gates), then W-7
  (tester material). W-2 does not apply to `main`.
- **Hard constraints**
  - Work only in this worktree on `release/build-5`. Do not switch branches in the main checkout; another tool
    commits there.
  - No new npm dependency and no `npm install`. `isharaar-mobile/node_modules` in this worktree is an APFS
    copy-on-write clone of the main checkout's copy (`cp -cR`); a symlink is not enough, because Metro cannot
    resolve packages through it and the release bundle step fails. Never stage `node_modules`.
  - Do not touch Cloudflare R2 scripts, buckets or uploads (`isharaar-content-pipeline` media tools); another
    process owns them. Reading `src/features/library/driveUrl.ts` is fine.
  - The ESLint network ban applies: offline features must not import network clients.
  - Every `t()` key must exist in both `src/i18n/en.json` and `src/i18n/hi.json`. Hindi copy is a draft until a
    Hindi-literate Deaf educator reviews it.
  - Lint runs with `--max-warnings 0`; no inline literal styles.
  - Never put the upload keystore path, alias or passwords in a file, a commit or a log. The owner supplies them
    as environment variables when building.
  - The learner API (`isharaar-learner-api`) is out of scope; leave it unchanged.
- Commit locally only. Never push.

## Baseline (before this work)

| Project | Lint | Typecheck | Tests | Notes |
|---|---|---|---|---|
| isharaar-mobile | `npm run lint`: exit 0 | `npm run typecheck`: exit 0 | `npm test -- --ci`: 328 suites passed, 3 skipped; 7,078 tests passed, 8 skipped | Run on `development` at `4916a2b`, before build 5 moved to `main`. `main` itself was checked after the changes (see W-6) |

Known failures that already existed before this work: none.

## How to verify

From `isharaar-mobile/` in this worktree:

```bash
npm run lint
```

```bash
npm run typecheck
```

```bash
npm test -- --ci
```

Green means: lint exit 0 with no warnings, typecheck exit 0, every test suite passes.

Release bundle (owner runs; the four variables come from the owner's own key store, never from a file in this
repo). Build with JDK 21: JDK 25 (the system default here, and what Android Studio now bundles) fails the
`react-native-worklets` CMake configure step with "A restricted method in java.lang.System has been called".
From `isharaar-mobile/android/`:

```bash
JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home ISHARA_UPLOAD_STORE_FILE="$HOME/.isharaar/isharaar-upload.keystore" ISHARA_UPLOAD_KEY_ALIAS="<alias>" ISHARA_UPLOAD_STORE_PASSWORD="<store password>" ISHARA_UPLOAD_KEY_PASSWORD="<key password>" ./gradlew bundleProdRelease assembleProdRelease --no-daemon
```

Without those variables the release build is signed with the debug key (`android/app/build.gradle:70`), which
proves it compiles but Play will refuse the upload.

Gates (from `isharaar-mobile/`, the same ones CI runs in `.github/workflows/mobile-ci.yml:66-74`):

```bash
BUNDLETOOL="java -jar /path/to/bundletool-all-1.18.1.jar" scripts/check-size-budget.sh android/app/build/outputs/bundle/prodRelease/app-prod-release.aab 80
```

```bash
scripts/check-16kb-alignment.sh android/app/build/outputs/apk/prod/release/app-prod-release.apk
```

If `bundletool` is not installed, the universal `app-prod-release.apk` (every ABI and density in one file) is an
upper bound on any phone's download: under 80 MB means the size gate passes.

On a phone or emulator, install `app-prod-release.apk` and check: onboarding completes offline; scanning a
textbook word opens its sign; a chapter game plays; Parent Area → Feedback opens the email app addressed to the
support address; nothing asks to connect to the account server.

## Work items

### W-1 · blocker · policy — Keep the account server switched off

- **Status:** Done 2026-12-23 (`2e3f587`). On `main` the URL was already empty; a guard test and a comment now
  keep it that way.
- **Where:** `src/features/online/account/config.ts:11` (`export const ACCOUNT_API_BASE_URL: string = '';`)
- **Problem:** `development` sets this URL (commit `61d55c0`), which would make the app send account data and
  Drive-fallback play counts to the account server (`src/app/bootstrap.ts:82-84`,
  `src/features/library/fallbackPlays.ts:89-90`).
- **Impact:** the published privacy policy (`pages-site/isharaAR/privacy/index.html`, "Account service (not
  switched on yet)") says the app sends nothing to it and promises an updated policy and in-app agreement first.
- **Fix:** keep it empty; comment says what must happen before it is set; `__tests__/features/accountServerOff.test.ts`
  fails if it is set.
- **Test:** `accountServerOff.test.ts` passes.
- **Files:** `src/features/online/account/config.ts`, `__tests__/features/accountServerOff.test.ts` (new)
- **Effort:** small

### W-2 · high · policy — Online AI study help off

- **Status:** Not needed on `main`: "Simplify & explain" and the online weekly plan (Gemini API through the learner
  API) exist only on `development`. The fix for that branch is commit `a37d709` on
  `release/build-5-from-development`: a separate `ONLINE_STUDY_HELP_ENABLED = false` switch and no Simplify card.
  Bring it along when `development` is released.
- **Why it matters:** the Gemini API terms do not allow use in an app directed at or likely used by people under
  18, and this is a children's app.

### W-3 · high · testing — Give the in-app feedback form an address

- **Status:** Done 2026-12-23 (`f369884`)
- **Where:** `src/features/feedback/supportConfig.json:2`, read at `src/features/feedback/FeedbackScreen.tsx:69`
- **Problem:** the address was empty, so the Parent Area feedback form could not open an email to anyone.
- **Fix:** set to the address the published privacy policy already gives for feedback.
- **Test:** `__tests__/features/feedbackScreen.test.tsx` mocks this file; check by hand on the device.
- **Files:** `src/features/feedback/supportConfig.json`
- **Effort:** small

### W-4 · medium · release — Version 5

- **Status:** Done 2026-12-23 (`f369884`): `versionCode 5`, `0.2.0` in `android/app/build.gradle`, `package.json`,
  `package-lock.json` and `src/app/version.ts` (a guardrail test keeps the last three in step). The two
  feedback-screen expectations and the Sentry release expectation that quote the version now say `0.2.0`.
- **Problem:** Play refuses a bundle whose version code is not higher than every code already uploaded (1–4).
- **Test:** `aapt2 dump badging android/app/build/outputs/apk/prod/release/app-prod-release.apk | head -1` shows
  `versionCode='5'`.
- **Files:** `android/app/build.gradle`, `package.json`, `package-lock.json`, `src/app/version.ts`,
  `__tests__/features/feedbackScreen.test.tsx`, `__tests__/lib/crashOn.test.ts`
- **Effort:** small

### W-5 · medium · policy — Name Cloudflare as the video host in the privacy policy

- **Status:** Done 2026-12-23 (`a8afbd0`); the wording waits for the owner's approval; not published.
- **Where:** `src/features/library/driveUrl.ts:8,21-24` streams sign videos from a Cloudflare R2 public bucket
  first, with Google Drive as the fallback (also on `main`). The policy named only Google Drive.
- **Impact:** Cloudflare sees each phone's internet address and the file requested; an undeclared third party
  is a policy-accuracy problem in a children's app.
- **Fix:** `pages-site/isharaAR/privacy/index.html`: new date (23 December 2026); "In short", "What goes over the
  internet", "Third-party services", "Sharing and disclosure" and "Children's privacy" now name Cloudflare and
  what it can see. Publishing the site is the owner's step.
- **Not changed:** `docs/legal/privacy-policy.md` and `privacy-policy.hi.md` are older drafts (dated 1 November
  2026, no Google sign-in section, `[CONTACT EMAIL]` still a placeholder) that already differ from the published
  page; bringing them in line is a separate task.
- **Files:** `pages-site/isharaAR/privacy/index.html`
- **Effort:** small

### W-6 · medium · release — Build the release bundle and pass the gates

- **Status:** Done 2026-12-23 for the unsigned check, on `2e3f587` with JDK 21: `bundleProdRelease assembleProdRelease`
  succeeded (debug-signed, about 28 minutes from clean). APK badging: `versionCode='5' versionName='0.2.0'`, target
  SDK 36. 16 KB gate: passed (35 libraries). Size: no asset packs; an arm64 phone downloads about 34 MiB (base
  17.6 MiB + arm64 libraries 16.3 MiB, compressed, from the bundle's entries), well under the 80 MB budget. This is
  an estimate, not the `bundletool` gate, which CI runs. Lint, typecheck and tests on this commit: exit 0, exit 0,
  303 suites passed, 3 skipped; 6,827 tests passed, 8 skipped. Not yet done: the owner's signed build with the
  upload key, a check on a phone, and the upload. Two traps hit on the way, both build-environment only: JDK 25
  fails the worklets CMake step (use JDK 21), and a symlinked `node_modules` leaves an autolinking cache
  (`android/build/generated/autolinking/autolinking.json`) pointing at the main checkout, which duplicates
  `libworklets.so`; delete `android/build` after replacing the symlink
- **Where:** `android/app/build.gradle:47-70` (release signing from `ISHARA_UPLOAD_*` variables),
  `scripts/check-size-budget.sh`, `scripts/check-16kb-alignment.sh`
- **Fix:** build once without the upload variables to prove it compiles and passes both gates; the owner then
  builds the signed bundle with the upload key and uploads it to the closed testing track "Closed testing -
  Alpha" as a new release, with the notes in W-7. The existing draft release on that track (build 4) is replaced,
  not published.
- **Files:** none (build outputs are git-ignored)
- **Effort:** medium

### W-7 · medium · testing — Release notes and a two-week task list for testers

- **Status:** Drafted 2026-12-23 (appendix), for `main`'s features; the owner adjusts and sends them.
- **Fix:** paste the release notes into the Play release form (500 characters per language). Send the task list
  to every tester on the list, not only the active ones, with the opt-in link and a reminder at the start of each
  week.
- **Effort:** small

## Decisions (answered by the owner, 2026-12-23)

| ID | Question | Answer |
|---|---|---|
| D-1 | Version name | `0.2.0` |
| D-2 | Account server in build 5 | Off |
| D-3 | Online AI study help | Separate switch, off (only relevant to `development`) |
| D-4 | Address for in-app feedback | The address the published privacy policy already gives |
| D-5 | Update the privacy policy for Cloudflare before upload | Yes, with the owner approving the wording |
| D-6 | Android 16 ignores `screenOrientation="portrait"` on large screens | Keep portrait for build 5 |
| D-7 | Which branch build 5 comes from | `main`, which the owner has tested on a phone |

## Out of scope / rejected

- **Play's "deprecated APIs for edge-to-edge" notice.** Play traces the calls (`Window.setStatusBarColor`,
  `setNavigationBarColor`, `LAYOUT_IN_DISPLAY_CUTOUT_MODE_*`) to React Native core (`StatusBarModule`,
  `WindowUtilKt.enableEdgeToEdge`) and the Material date picker, not to app code; the app only sets `barStyle`
  (`src/app/App.tsx:30`) and already runs edge-to-edge (`android/gradle.properties:45`). It clears when those
  libraries drop the calls; it does not block review.
- **Crash reporting key.** `src/lib/crash/config.json` keeps an empty DSN for build 5, as
  `docs/legal/pre-launch-approvals.md` advises for a children's app; Play Console's Android vitals shows crashes
  and ANRs from testers who share diagnostics.
- **The `development` features.** They go in a later build, with W-2.

## Appendix: tester material (drafts)

### Release notes (en-IN)

```
Build 5 for testers:
• New chapter games for Class 6 subjects
• Updated book reader, practice and Signs Library screens
• Faster sign videos and a smaller download
• Saved progress is protected during app updates
• More reliable Google sign-in for parents and teachers
• Accessibility and reliability fixes
• Feedback form now works
Please try this week's tasks and send feedback from Parent Area → Feedback.
```

### Two-week task list (send to all testers)

Please keep the app installed for the whole 14 days and open it on at least 3 days each week.

**Week 1**
1. Update to build 5 from the Play Store (or open the test link again).
2. Go through onboarding as a Student, in Hindi or English.
3. Point the camera at 5 words on a textbook page and watch each sign and its fingerspelling.
4. Save 3 words and play one game.
5. Tell us one thing that was confusing (Parent Area → Feedback).

**Week 2**
1. Play a chapter game for your class and subject.
2. Open the book that comes with the app and tap words on a page to see their signs.
3. Watch 3 videos in the Signs Library.
4. Do a review session of your saved words.
5. As a parent or teacher, open the Parent Area and look at the learner's progress.
6. Send feedback: what worked, what did not, and what phone you used.
