# Crash and speed reports, and the feedback forms

**Status:** built and tested with fakes; the Android build compiles with Sentry linked. **Not run on a
device**, and **not switched on**: there is no Sentry key and no support email yet (see "To switch it on").

## What it is

- **Crash and speed reports** (`@sentry/react-native`): anonymous reports of crashes, and one speed timing (how
  long the app took to open), **opt-in by a parent and off by default**. A switch, "Send crash and speed reports",
  is in the Parent Area (in the Parent Area) and appears only once a Sentry key is set.
- **Feedback and questions**: two forms (Parent Area → *Help and feedback*): *Feedback* (how is the app: Great /
  OK / Not good, what it is about, a message) and *Question* (a topic and a question). They build an email and open
  the person's **own email app**; the person presses Send. The app sends nothing and keeps no copy.

## How crash reporting stays private

| Rule | Where |
|---|---|
| Nothing runs unless **both** a key is set **and** a parent turned it on. Otherwise the Sentry code is not even loaded. | `src/lib/crash/index.ts` |
| Turning it off stops reporting at once (`Sentry.close()`). | same |
| No user, no IP, no screenshots or view hierarchy, no breadcrumbs, no sessions, no failed-request capture, no screen or tap tracing. | `start()` options |
| **Errors from the app's own code** (JavaScript) are cleaned on the phone before they are sent: user, request, server name, breadcrumbs, extra data, tags and local variables are removed; email addresses, long numbers, paths (even with spaces) and links are hidden; the message is shortened; only the phone model, brand and Android version are kept. | `src/lib/crash/scrub.ts` (`scrubEvent`) |
| **Crashes in the phone's native layer** are *not* passed through that cleaner: the Sentry SDK does not hand JavaScript callbacks to its native side. They rely on the options above (no personal data, no breadcrumbs, no screenshots) and on the server-side scrubbing you must switch on (see "To switch it on"). | limit, see below |
| Native auto-start is off (`io.sentry.auto-init=false` in the merged manifest); Sentry adds **no permissions**. | verified in the merged prod manifest |

The "something went wrong" screen (`ErrorBoundary`) reports through the same switch.

## Speed monitoring (one timing)

When the switch is on, **a quarter of cold starts** (`BOOT_SAMPLE_RATE = 0.25`) send one timing, `app.boot`: how
many milliseconds the app took from launch to being ready, the number of slow and frozen frames during that start, the
phone's speed class (`device.tier` A, B or C, worked out from its memory), and the phone model and Android version.

- **Nothing else is timed.** The sampler gives every other timing a rate of 0 (screens, taps, network, app-start
  and stall tracking are off), and `scrubTransaction` drops any timing that is not `app.boot` and removes user,
  server name, tags, descriptions, URLs and extra data from the one it keeps. No screen names, so it cannot show which
  parts of the app a child uses.
- **Why only this:** it answers "is the app slow on cheap phones?" without tracking behaviour, which a children's app
  should not do (India's DPDP Act is understood to forbid behavioural monitoring of children; check the wording).
- **Where to look:** in Sentry, *Performance*, the `app.boot` transactions: `boot_ms` and `device.tier`.
- **Free tier:** Sentry's free plan has monthly limits on errors and timings. At 25% of starts it is a modest
  load, but if you grow, lower `BOOT_SAMPLE_RATE`.
- Google Play's Android vitals (in Play Console) also show start-up time, ANRs and crash rate for free, with no code.

## To switch it on

1. **Crash and speed reports:** create a free project at sentry.io (choose the **EU or US region**). In
   *Settings → Security & Privacy* turn on **Data Scrubber**, **Use Default Scrubbers** and **Prevent Storing of
   IP Addresses**, and set data retention. Under *Advanced Data Scrubbing*, add a rule that removes
   `contexts.device.name` (and any other value you do not want) from all events: this is what protects native crash
   reports, which the on-phone cleaner does not see. Paste the project's DSN into
   `src/lib/crash/config.json` (`{"dsn": "https://…"}`; a DSN is not secret). Rebuild. In the privacy policy, fill
   in the Sentry region and retention.
2. **Readable stack traces:** the release app is minified, so reports show unreadable locations until you upload
   source maps with `sentry-cli` (needs a Sentry auth token on your machine; never put it in the repo).
3. **Feedback forms:** put the address where messages should arrive in `src/features/feedback/supportConfig.json`
   (`{"email": "…"}`). Until then the Send button is disabled and the screen says it is not set up.
4. **Test:** in a dev build with a key set, turn the switch on, force an error, restart the app a few times (a
   quarter of starts are timed), and check in Sentry that the error and an `app.boot` timing arrive with no personal
   details; turn the switch off and check that nothing more arrives.
5. Update the Play **Data safety** answers (see `legal/pre-launch-approvals.md`).

## The saved problem log (FE-Q.1)

Separate from Sentry: the app keeps a short log of what it did (`log.info/warn/error` events such as `db.migrated` or
`share.failed`), **on the phone only**, and a parent can share it by hand.

- **Saved:** `src/lib/logger.ts` keeps a 500-entry ring and saves it to its own MMKV file (`isharaar-log`, via
  `src/lib/logStore.ts`), written at most every 2 seconds, and at once on an error. Debug entries stay in memory.
  It is reloaded at the next launch. Bounds: **14 days**, **500 entries**, **128 KB** (oldest go first). A failing or
  missing store never breaks the app; the log then stays in memory.
- **Private:** every entry goes through `scrubText` (the crash reporter's cleaner) before it is kept, strings are
  shortened, and fields whose names suggest personal data (name, token, pin, email, word, text, path, url ...) are
  dropped. Callers still must never log learner names, words, ids or tokens. MMKV is not encrypted, hence the rule.
- **Export:** Parent Area -> Help and feedback -> *Share problem log* (`features/parent/LogExportScreen.tsx`). It builds a
  text (`src/lib/logExport.ts`: app version, Android, phone model, one line per entry, scrubbed again) and opens the
  **OS share sheet** (email, Drive ...). The app sends nothing itself. A *Delete the saved log* button empties it.
- **Gate:** the Parent Area itself has **no PIN** (`docs/onboarding.md` section 5; the old comment saying "PIN-gated" was
  stale). So the export asks for the existing local PIN (`features/pin`, PinPad) **only if the current profile still
  has a real one** (profiles made before the PIN was removed); every other profile gets an "I am an adult, continue"
  confirmation. No new auth scheme. When the account-server PIN gates the Parent Area, put this screen behind it.
- Not sent to Sentry and not uploaded anywhere. Not run on a device.
- Tests: `__tests__/lib/logPersist.test.ts`, `__tests__/features/logExportScreen.test.tsx`.

## The alternative with no library

Google Play already shows crashes and ANRs in Play Console (Android vitals) for users who share diagnostics, with
no code in the app. If you decide a children's app should send nothing at all, leave `dsn` empty: the app then
cannot send crash reports, and nothing else changes.

## Limits

- Sentry's servers can see a phone's IP address in the network connection; the project setting above stops them
  storing it.
- A crash in the first moments of start-up, before the setting is read, is not reported.
- Native crash reports are cleaned only by the SDK's own options and Sentry's server-side scrubbing (above).
- The timing covers cold starts only, and frame counts only during that start; it does not watch the rest of a session.
- Not verified on a device: that the `app.boot` timing arrives and is valid with no navigation integration.
- The forms rely on the phone having an email app. If there is none, the screen shows the address to copy.
- The forms are in the Parent Area, which has no PIN now, so a learner who finds the lock icon can open them.
- The email's recipient sees the sender's email address and whatever they typed. The forms warn against
  writing a child's name.

## Files

| Part | File |
|---|---|
| Opt-in logic, Sentry options | `src/lib/crash/index.ts`, `config.json` |
| Cleaning a report | `src/lib/crash/scrub.ts` |
| Parent switch | `src/features/feedback/CrashReportingSection.tsx` |
| Forms and the email builder | `src/features/feedback/FeedbackScreen.tsx`, `feedbackEmail.ts`, `supportConfig.json` |
| Saved log and export | `src/lib/logger.ts`, `logStore.ts`, `logExport.ts`, `src/features/parent/LogExportScreen.tsx` |
| Tests | `__tests__/lib/crashScrub.test.ts`, `crashOff.test.ts`, `crashOn.test.ts`, `__tests__/features/feedbackEmail.test.ts`, `feedbackScreen.test.tsx` |
