# Study time: a buzz when the child leaves, and an optional app lock

_2026-12-30 · branch `feat/study-lock` (cut from `main` at `efbb675`) · design approved by the owner on 2026-12-30 · built on `feat/study-lock`; real-phone test pending_

## Why

Children using IsharaX.ai get distracted and switch to another app in the middle of a lesson. A parent wants to set a
study time during which the child stays in IsharaX.ai. The parent wants two strengths:

- **Buzz:** if the child leaves the app, the phone buzzes and shows a banner asking them to come back. The child can
  ignore it. It works on any phone with no setup.
- **Lock (optional):** the parent can also lock the phone to IsharaX.ai for the study time, so the child cannot open
  another app at all.

The owner chose "buzz, plus an optional lock the parent can turn on" over "buzz only".

Buzz and banner, with no sound, suit the app's users: they are Deaf and hard-of-hearing children.

## Goals

1. A parent starts a **study time** of a chosen length from the Parent Area.
2. During study time, leaving the app makes the phone buzz and shows a "come back" banner. Tapping the banner returns to
   the app.
3. The parent may also turn on the **lock** when starting study time. The phone is then pinned to IsharaX.ai until the
   time ends.
4. When the time ends, the buzz stops, the lock lifts by itself, and the child sees a calm "study time is over" message.
5. A grown-up can end study time early. A child cannot.

## Non-goals

- Blocking or limiting other apps outside study time, or tracking how long the child spends in other apps.
- A daily screen-time limit for IsharaX.ai itself.
- Any remote control: a parent's own phone cannot start or stop study time on the child's phone.
- iOS (the app is Android-only).

## Anti-goals (a failure even if it works)

- **An engagement trap.** The tech doc forbids pull-back mechanics (FE-2.4: no loss aversion, no streak pushes; a
  Child-safety & Privacy review checks for addictive patterns). So the app never buzzes outside a study time a grown-up
  started, and study time is off until a grown-up starts it. An earlier idea, "buzz whenever a lesson or game is open",
  was dropped for this reason.
- **Shaming.** No counter of how many times the child left, no red warnings, no "you failed" ending. The end message
  praises the time spent.
- **Sound.** No notification sound (FE-2.6 rule for this app's notifications).
- **Breaking Play policy.** No accessibility service, no drawing over other apps, no device-owner setup, no
  `QUERY_ALL_PACKAGES`, no usage-stats access. Each of these is either restricted for children's apps on Google Play or
  needs a factory reset.
- **Data leaving the phone.** Study time is local only. Nothing is sent anywhere, so the privacy policy does not change.

## Constraints and facts the design rests on

- **A normal app cannot block other apps.** The only built-in way for an app to keep the child inside it is Android
  **app pinning** (screen pinning), started with `Activity.startLockTask()`. Android's lock task mode guide
  (https://developer.android.com/work/dpc/dedicated-devices/lock-task-mode) says an app that is not set up by a device
  administrator gets the system's own "pin this app?" dialog, which also explains how to unpin. The app cannot skip that
  dialog. **Not yet verified on real phones:** phone makers may change the dialog or need a "pin" setting turned on
  first. The design does not depend on the dialog appearing: if pinning does not take effect, study time runs as buzz
  only and the app says so.
- **While pinned,** home, recent apps and notifications are blocked. Unpinning takes a gesture (hold Back and
  Overview, or swipe up and hold). It asks for the phone's screen-lock PIN **only if** the phone has a screen lock and the
  phone's "ask for PIN before unpinning" setting is on. The app cannot change that setting.
- **Whether pinning took effect** can be read with `ActivityManager.getLockTaskModeState()` (API 23+, our minimum is 26),
  which reports `LOCK_TASK_MODE_PINNED`. **Whether the phone has a screen lock** can be read with
  `KeyguardManager.isDeviceSecure()` (API 23+). Neither needs a permission.
- **A background app cannot vibrate directly.** Android ignores `Vibrator` calls from an app in the background unless the
  vibration is a notification, ringtone or alarm. So the buzz is a **notification** with a vibration pattern. The app
  already has `POST_NOTIFICATIONS` and `react-native-notify-kit` 10.8.0 for its daily reminder
  (`src/features/reminders/notifyKitBackend.ts`).
- **No exact alarms.** The manifest removes `SCHEDULE_EXACT_ALARM`. A follow-up buzz scheduled for later may arrive
  late. The first buzz is shown at once, so it is not affected.
- **The Parent Area has no PIN** (`docs/onboarding.md`, section 5; `src/features/parent/ParentAreaScreen.tsx`). A child
  can open it. The old PIN code is kept but unused: `src/features/pin/pinService.ts`, the `PinPad` component.
- **Leaving the app is also normal sometimes.** The app itself opens other screens: the share sheet (sign video, log
  export), links to email or a tutor (`FeedbackScreen`, `TutorDetailScreen`, `LogExportScreen`), system permission
  dialogs (camera, the reminder's notification permission), the file picker ("Add book"), and Google sign-in. The screen
  turning off and an incoming phone call also send the app to the background. A screen off, a call and a permission
  dialog do not buzz. Share buttons and "Add book" are hidden. A tutor call or WhatsApp, feedback mail, privacy link,
  Google sign-in leave may buzz (known limit, below).
- **If the app is killed** (swiped away when not pinned, or killed by the system), it cannot buzz. A foreground service
  could keep it alive, but Android 14 needs a declared service type and Play review for it, and it costs battery. Not
  worth it for this feature.
- **Storage:** device settings live in MMKV through `src/data/kv/settings.ts`. Study time is a device setting.
- **Native code:** app-local TurboModules live in `android/app/src/main/java/org/isharaar/...` with specs in
  `src/native/`. Pinning has to be called on the running `Activity`.
- **`development` has moved on** from `main`: `ParentAreaScreen.tsx` gained a study summary card there, and
  `HomeScreen.tsx` changed too. Keep each change to an existing screen small (a new component plus a few inserted
  lines), so the later merge stays simple.

## Approaches considered

| | Approach | Trade-off | Verdict |
|---|---|---|---|
| A | Buzz only | Works on any phone, no setup. A child who does not care can ignore it. | Not chosen |
| **B** | **Buzz, plus optional app pinning** | **Parent chooses soft or strict. Pinning setup is fiddlier and only strong if the phone has a screen lock the child does not know.** | **Chosen by the owner** |
| C | Device-owner kiosk (lock task mode with an allowlist) | Strongest lock, no dialog. Needs a factory reset or ADB provisioning. No family will do that. | Rejected |
| D | Accessibility service or overlay that pushes the child back | Can block other apps. Restricted by Google Play for children's apps; risks removal. | Rejected |
| E | Foreground service that keeps buzzing while away | Buzzes reliably even if the app is killed. Play service-type review, battery cost, a permanent notification. | Rejected |

## The design

### What the parent sees

A new **Study time** section in the Parent Area:

```
Study time
  [learner's avatar]  Keep this learner in IsharaX.ai for a while.
  How long?   ( 15 min )  ( 30 min )  ( 45 min )  ( 60 min )
  [ ] Also lock the phone to IsharaX.ai
      The phone will ask "Pin this app?". Tap Pin / Start.
      (shown only if the phone has no screen lock:)
      Tip: this lock is stronger if the phone has a screen lock.
  [ Start study time ]
```

The lock box is off by default. Thirty minutes is preselected.

### Starting

1. The parent taps **Start study time**.
2. If notification permission is missing, the app asks for it (the reminder flow already does this). If the parent
   declines, study time still starts, with a short note that the buzz is off.
3. If the lock box is ticked, the app calls `startLockTask()`. Android shows its pin dialog. After the dialog closes,
   the app reads `getLockTaskModeState()`. If the parent cancelled, study time continues as buzz only, and the app says
   so in one line.
4. The app saves the end time, whether the lock was asked for, and the **profile id** of the learner who was open
   (learners have avatars, not names; `ProfilePickerScreen.tsx`). It goes back to that learner's Home screen.

### During study time

- A small, calm strip on the Home screen shows the time left. It does not move or flash (peripheral motion distracts
  Deaf learners; see the PRD's visual-attention row).
- While study time runs, opening the Parent Area first asks for the grown-up check (below). The Parent Area then offers
  **End study time** at the top.
- **Share buttons and "Open settings" buttons are hidden for all of study time**, with or without the lock: sharing a
  sign or the diagnostic log, and "Open settings" after a camera permission was refused (`ScanPane.tsx`,
  `MirrorScreen.tsx`, `ReceiveAssignmentScreen.tsx`). Otherwise a child could go share sheet to WhatsApp, or Settings
  to any app, without a buzz.
- **"Add book" is hidden during study time** (`BooksPane.tsx`): the system file picker leaves the app.
- On `development`, the scan pane's photo picker is also hidden during study time. This is done when this branch merges
  into `development`; it is not built on `feat/study-lock`.
- **Known limit:** a grown-up who leaves the app from the Parent Area during study time (tutor call or WhatsApp,
  feedback mail, privacy link, Google sign-in) may get buzzed, so end study time first.
- **Known limit:** a missed follow-up buzz can fire once after a reboot within about 3 minutes of a leave
  (notify-kit replays missed one-shot triggers on boot).
- **Known limit (to confirm on the real phone):** ending a pinned study time may show the lock screen on phones with a
  screen lock.
- **Shared phone.** Study time belongs to the learner who was open when it started. While it runs, the Home avatar
  button ("switch learner", `HomeScreen.tsx` `switchLearner`) and the picker's "+ add learner" ask for the grown-up
  check first. On a cold start during study time (`MainActivity` always starts at the picker), the app opens that
  learner directly instead of the picker.

### Leaving the app

When the app goes to the background during study time:

1. If the leave is a system permission dialog the app itself opened (camera, or the reminder's notification
   permission), do nothing. The
   permission request marks an "expected leave" just before it asks. The mark clears when the app comes back, and it
   **expires after 30 seconds**: after that the normal rules below apply. (Share, "Open settings" and "Add book" buttons
   are hidden; see above for the known limits.)
2. If the screen is off (`PowerManager.isInteractive()` is false), do nothing. Turning the phone off is not leaving.
3. If a call is ringing or active (`AudioManager.getMode()` is `MODE_RINGTONE`, `MODE_IN_CALL` or
   `MODE_IN_COMMUNICATION`; no permission needed), do nothing.
4. Otherwise wait a few seconds (a grace period, so a quick slip of the thumb does not buzz). If the app is still in the
   background, show the **come-back notification**:
   - Channel "Study time": high importance so it shows as a banner, **no sound**, a strong vibration pattern (distinct
     from the reminder's soft double buzz).
   - Text: "Study time isn't over yet" / "Tap to go back to your lesson." Tapping opens the app where the child left it.
5. Schedule up to two follow-up buzzes (for example one and three minutes later). They may arrive late (no exact
   alarms). Never more than three buzzes per leave, and never more than 10 in one study time (O-4).
6. When the app comes back to the foreground, cancel the notification and any follow-ups.

### When the lock is lifted early

If the app finds pinning has stopped while study time still runs (the child or a grown-up unpinned), study time carries
on as buzz only until the end time. The app cannot tell who unpinned, so it does not guess.

### Ending

- **On time:** at the end time the app stops pinning (`stopLockTask()`), cancels any buzzes, clears the saved session, and
  shows "Study time is over. Well done!" with the minutes studied. If the app is in the background at that moment, it
  does this the next time it comes to the foreground and does not buzz.
- **Early, by a grown-up:** **End study time** in the Parent Area, behind the grown-up check. Same clean-up, no praise
  message.
- **App restarted during study time:** on launch, if the saved end time is still ahead, study time resumes (buzz on).
  Pinning does not survive a restart, so it is not re-asked. If the end time has passed, the session is cleared quietly.

### The grown-up check

Because the Parent Area has no PIN, study time needs its own check. It guards three things while study time runs:
opening the Parent Area (and so **End study time**), switching learner, and adding a learner. **Proposed:** ask for the
phone's own screen lock (PIN, pattern or fingerprint) through Android's confirm-credential screen. It stores nothing
new, and it is the same secret that unpins the phone. If the phone has no screen lock, the parent types a 4-digit PIN
when starting study time, kept only until study time ends. A grown-up question was considered and dropped: it is hard
to find one that stops a Class 1 to 5 child yet suits an adult with low literacy. Decided as O-1 (below).

`docs/onboarding.md` sections 5 and 6 already plan a general Parent Area gate for later. Build this check as one
reusable component so that gate can use it, but use it only for study time now: gating the whole Parent Area at all
times is a separate decision.

### Testing on real phones

Nothing in the app has been tried on a real phone yet (`docs/onboarding.md`). Before merge, test on the owner's phone and,
where available, a Samsung and a Xiaomi (the phones FE-2.6's definition of done names).

- **Must pass:** leaving the app during study time makes the phone vibrate within the grace period plus about 2 seconds;
  coming back cancels it; screen off, a call, and a permission dialog do not buzz; the end time lifts the lock.
- **Acceptable on some phones:** vibration with no banner (some makers hide banners from third-party apps by default),
  and no pin dialog (study time then runs as buzz only). No per-brand settings walkthroughs in this version.

The build adds points these tests must cover:

- **Buzz while in the background.** React Native pauses JavaScript timers then, so the 3-second grace timer and the pin
  poll run on a native delay (`IsharaFocus.delay`, a `Handler` on the main looper). Start a study time, press Home, and
  confirm that the phone buzzes within a few seconds.
- **Cap across restarts.** Buzzes are counted when scheduled and the count is saved, so the limit of 10 per study time
  survives an app restart. Coming back refunds only the buzzes not yet due.
- **Grown-up check.** It uses the phone's own confirm screen at every Android version (the keyguard confirm-credential
  intent), because the platform biometric prompt would need a new permission. An expected-leave mark is set just before
  it, before every camera permission request and before the reminder's notification permission request, so none of
  them should buzz.
- **Per-session PIN.** It is held in memory only and cleared whenever study time ends.

### Text and languages

All new strings in English and Hindi (`src/i18n/en.json`, `hi.json`). The Hindi is a draft for the Hindi-literate Deaf
educator to review, as with other new screens.

## Parts already decided

| Decision | By |
|---|---|
| Buzz plus optional lock (approach B) | Owner |
| Branch `feat/study-lock` from `main` | Owner |
| Buzz only during a study time a grown-up started, never otherwise | Design (FE-2.4) |
| No sound; vibration and banner only | Design (FE-2.6, Deaf users) |
| No new permissions, no accessibility service, no foreground service | Design (Play policy) |
| Local only; privacy policy unchanged | Design |

## Left to the builder

- Module shape: whether pinning, `isInteractive`, call state and `isDeviceSecure` go into the existing `IsharaSecure`
  TurboModule or a new small module. A new module keeps the secure module focused.
- Where study-time logic lives: a pure service with an injected clock and notification backend, like
  `createReminderService` (`src/features/reminders/reminderService.ts`), so it is unit-tested without native code.
- Exact grace period, follow-up timings and vibration pattern, within the limits above.
- How "expected leave" is marked. As built, it covers camera permission requests, the reminder's notification
  permission request, the grown-up check and the pin dialog. It does not cover a tutor call or WhatsApp, feedback mail,
  privacy link, Google sign-in (known limit, above).
- Notification icon: reuse `ic_stat_reminder` unless a new one is cheap.

## Decisions

| ID | Question | Decision | By |
|---|---|---|---|
| O-1 | How does a grown-up prove they are a grown-up (to end study time early, switch or add a learner during it)? | The phone's own screen lock through Android's confirm-credential screen. If the phone has no screen lock, a 4-digit PIN the parent types when starting study time, kept only until it ends (kept `pinService`, `PinPad`). A forgotten per-session PIN needs no recovery: study time ends on its own. | Owner |
| O-2 | Which lengths can the parent pick? | 15/30/45/60 minutes, 30 preselected | Designer |
| O-3 | Should the parent see how many times the child left? | No counter (anti-shaming) | Designer |
| O-4 | Do come-back buzzes fall under FE-2.6's "no more than one reminder per day"? | No: they are a separate kind of notification, only during a study time a grown-up started. At most 3 per leave and 10 per study time. Add this as a new rule in the tech doc (next to FE-2.6), and have the Child-safety & Privacy Lead review it before release. | Owner |

## Out of scope / rejected

- Approaches C, D and E (table above).
- Buzzing during lessons or games without a study time (engagement trap, FE-2.4).
- Re-pinning automatically after the child unpins (Android shows the dialog each time; repeated dialogs would be a
  nuisance and the child can cancel them).
