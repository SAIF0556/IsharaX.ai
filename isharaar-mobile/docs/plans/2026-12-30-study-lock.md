# Study time Implementation Plan

_2026-12-30 · branch `feat/study-lock` (from `main` at `efbb675`) · status lines are updated as work lands_

**Goal:** A parent starts a timed study time; leaving the app during it makes the phone buzz with a "come back" banner, and the parent may also pin the phone to IsharaX.ai until the time ends.

**Architecture:** A pure TypeScript service (`createStudyTimeService`) owns the session, the leave rules and the buzz schedule, with the clock, timers, notifications and native calls injected, like `createReminderService`. A new app-local TurboModule `IsharaFocus` (Kotlin) wraps app pinning, screen/call state and the phone's confirm-credential screen. Thin React components put it in the Parent Area, on Home and at the app root.

**Tech Stack:** React Native 0.86 (New Architecture, TurboModules via codegen in `src/native`), TypeScript, MMKV v4 (`src/data/kv/settings.ts`), `react-native-notify-kit` 10.8.0, i18next (`src/i18n/en.json`, `hi.json`), Jest + `@testing-library/react-native`, Kotlin (Android API 26–36).

**Spec:** `isharaar-mobile/docs/plans/2026-12-30-study-lock-design.md`

Steps use `- [ ]` checkboxes.

## Global Constraints

- Buzz only while a study time a grown-up started is running. Never otherwise (tech doc FE-2.4).
- No notification sound. Vibration and banner only (FE-2.6). In notify-kit, leaving `sound` unset means no sound.
- At most 3 buzzes per leave and 10 per study time (design O-4).
- Study lengths 15, 30, 45, 60 minutes; 30 preselected (O-2). No counter of leaves anywhere (O-3).
- Grown-up check: phone's own screen lock; if the phone has none, a 4-digit PIN chosen when starting, held **in memory only** until study time ends (O-1). Never write that PIN to MMKV or the database (`settings.ts` header rule).
- No new Android permissions, no accessibility service, no overlay, no foreground service, no new npm or Gradle dependency.
- Nothing leaves the phone. No network calls in `src/features/studyTime` (guardrail test `__tests__/app/guardrails.test.ts` enforces offline features).
- Every new string in both `en.json` and `hi.json` with identical keys (guardrail test). Hindi is a draft for the Deaf educator to review.
- Dependencies stay pinned exactly; `npm run check` stays at 0 lint warnings.
- Keep edits to existing screens small (new components plus a few inserted lines): `development` changed `ParentAreaScreen.tsx` and `HomeScreen.tsx`.
- Commits only; the owner pushes.

## Values (used across tasks)

| Name | Value | Where |
|---|---|---|
| `STUDY_LENGTHS_MIN` | `[15, 30, 45, 60] as const` | `studySession.ts` |
| `DEFAULT_LENGTH_MIN` | `30` | `studySession.ts` |
| `GRACE_MS` | `3_000` | `leaveRules.ts` |
| `EXPECTED_LEAVE_MS` | `30_000` | `leaveRules.ts` |
| `FOLLOW_UP_DELAYS_MS` | `[60_000, 180_000]` | `leaveRules.ts` |
| `MAX_BUZZES_PER_LEAVE` | `3` | `leaveRules.ts` |
| `MAX_BUZZES_PER_SESSION` | `10` | `leaveRules.ts` |
| `PIN_POLL_MS` / `PIN_WAIT_MS` | `500` / `10_000` | `studyTimeService.ts` |
| `EXPIRY_CHECK_MS` | `15_000` | `useStudyTimeLifecycle.ts` |
| `STUDY_VIBRATION_PATTERN` | `[1, 500, 250, 500, 250, 500]` (index 0 is an off delay) | `buzzBackend.ts` |
| Channel | id `study-time`, name `Study time`, `AndroidImportance.HIGH`, `vibration: true`, no `sound`, `badge: false` | `buzzBackend.ts` |
| Notification ids | `study-come-back-0` (now or first), `-1`, `-2` (follow-ups) | `buzzBackend.ts` |
| Small icon | `ic_stat_reminder` | `buzzBackend.ts` |
| Confirm request code | `7421` | `IsharaFocusModule.kt` |

## Baseline

Taken on `main` at `efbb675` (this branch's base), from `isharaar-mobile/`:

| Lint | Typecheck | Tests | Notes |
|---|---|---|---|
| pass, 0 warnings | pass | 302 suites, 6,826 tests pass; 3 suites, 8 tests skipped | no known failures |

## How to verify

From `isharaar-mobile/`:

```bash
npm run check                       # lint (0 warnings) + tsc + jest; green = all pass, skips unchanged
npx jest __tests__/features/studyTime   # this feature's tests only
```

Kotlin compile, from `isharaar-mobile/android/`:

```bash
JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home ./gradlew :app:compileDevDebugKotlin -q
```

Green = exits 0. This is the local check; release Kotlin is checked by the EAS build.

## Review Focus

1. **The pin dialog itself sends the app to the background** on some phones. Expected: no buzz while the parent answers it. Test in Task 5 (`start with lock marks an expected leave`).
2. **The app restarts during study time on a phone with no screen lock**, so the in-memory PIN is gone. Expected: a child cannot end study time by killing the app. "End study time" is refused with "Study time ends at {{time}}". Test in Task 6 (`no-way after restart`).
3. **Leave, come back within the grace period, leave again.** Expected: one pending check, per-leave count reset on return, no double buzz. Test in Task 5 (`quick return cancels the grace check`).
4. **A follow-up would land after the end time**, or the end comes while follow-ups are pending. Expected: no follow-up is scheduled at or after `endsAt`, and ending cancels all. Test in Task 2 (`buzzPlan never schedules at or after endsAt`) and Task 5 (`end cancels pending buzzes`).
5. **The end time passes while the app is in the background or the screen is off.** Expected: no buzz after `endsAt`; on return the session ends with the "well done" message and pinning stops. Test in Task 5 (`returning after endsAt ends with reason time`).

---

### Task 1: Session model, storage and strings

- **Status:** Done

**Files:**
- Create: `src/features/studyTime/studySession.ts`
- Modify: `src/data/kv/settings.ts` (new key `studySession`, type, getter/setter next to `getReminder`, around lines 106–117)
- Modify: `src/i18n/en.json`, `src/i18n/hi.json` (new `study` block)
- Test: `__tests__/features/studyTime/studySession.test.ts`

**Interfaces:**
- Produces, in `settings.ts`:
  - `export type StudySession = { profileId: string; startedAt: number; endsAt: number; lockRequested: boolean; pinned: boolean; buzzCount: number }`
  - `getStudySession(): StudySession | null` (returns `null` for missing or malformed JSON) and `setStudySession(value: StudySession | null): void` (`null` removes the key), on the object `createSettings(store)` returns.
- Produces, in `studySession.ts`:
  - `STUDY_LENGTHS_MIN`, `DEFAULT_LENGTH_MIN`, `type StudyLength = (typeof STUDY_LENGTHS_MIN)[number]`
  - `isActive(session: StudySession | null, now: number): session is StudySession` (true when `now < endsAt`)
  - `minutesLeft(session: StudySession, now: number): number` (ceil of remaining minutes, never below 0)
  - `minutesStudied(session: StudySession, endedAt: number): number` (round of `(min(endedAt, endsAt) - startedAt) / 60_000`)

- [ ] **Step 1: Write the failing tests**

```ts
import { createSettings } from '@/data/kv/settings';
import { isActive, minutesLeft, minutesStudied } from '@/features/studyTime/studySession';
// use the same in-memory MMKV stand-in as __tests__/features/remindersAndMaintenance.test.ts

const s = { profileId: 'p1', startedAt: 0, endsAt: 30 * 60_000, lockRequested: true, pinned: false, buzzCount: 0 };

it('round-trips a study session and clears it with null', () => {
  settings.setStudySession(s);
  expect(settings.getStudySession()).toEqual(s);
  settings.setStudySession(null);
  expect(settings.getStudySession()).toBeNull();
});
it('treats malformed JSON as no session', () => { /* store.set('studySession', '{bad'); */ expect(settings.getStudySession()).toBeNull(); });
it('is active only before endsAt', () => {
  expect(isActive(s, 30 * 60_000 - 1)).toBe(true);
  expect(isActive(s, 30 * 60_000)).toBe(false);
  expect(isActive(null, 0)).toBe(false);
});
it('counts minutes left up and minutes studied to the end time', () => {
  expect(minutesLeft(s, 60_001)).toBe(29);
  expect(minutesLeft(s, 31 * 60_000)).toBe(0);
  expect(minutesStudied(s, 99 * 60_000)).toBe(30);
});
```

- [ ] **Step 2: Run, expect FAIL** — `npx jest __tests__/features/studyTime/studySession.test.ts` fails: `getStudySession is not a function`.
- [ ] **Step 3: Implement** the type, key, getter and setter in `settings.ts`, and `studySession.ts`.
- [ ] **Step 4: Add the strings.** Add this `study` block to `en.json`, and the same keys with Hindi drafts to `hi.json`:

```json
"study": {
  "title": "Study time",
  "intro": "Keep this learner in IsharaX.ai for a while.",
  "length": "{{count}} min",
  "lock": "Also lock the phone to IsharaX.ai",
  "lockHint": "The phone will ask \"Pin this app?\". Tap Pin or Start.",
  "noScreenLockTip": "Tip: this lock is stronger if the phone has a screen lock.",
  "start": "Start study time",
  "waitingForPin": "Waiting for the phone's question…",
  "buzzOff": "Study time started. Notifications are off, so the phone will not buzz.",
  "notPinned": "Study time started without the lock.",
  "timeLeft": "Study time: {{count}} min left",
  "end": "End study time",
  "endsAt": "Study time ends at {{time}}.",
  "doneTitle": "Study time is over",
  "doneBody": "Well done! You studied for {{count}} minutes.",
  "ok": "OK",
  "notifTitle": "Study time isn't over yet",
  "notifBody": "Tap to go back to your lesson.",
  "grownUpTitle": "Grown-up check",
  "grownUpBody": "A grown-up needs to unlock this.",
  "pinChoose": "Choose a 4-digit PIN to end study time early.",
  "pinConfirm": "Type the same PIN again.",
  "pinMismatch": "The PINs did not match. Try again.",
  "pinEnter": "Grown-up: type the study time PIN.",
  "pinWrong": "That PIN is not right.",
  "pinLocked": "Too many tries. Wait until {{time}}."
}
```

- [ ] **Step 5: Run, expect PASS** — the Step 2 command, then `npx jest __tests__/app/guardrails.test.ts` (key parity, no empty strings).
- [ ] **Step 6: Commit** — `feat(mobile): study time session model, storage and strings`.

---

### Task 2: Leave rules (pure)

- **Status:** Done

**Files:**
- Create: `src/features/studyTime/leaveRules.ts`
- Test: `__tests__/features/studyTime/leaveRules.test.ts`

**Interfaces:**
- Produces: the five constants from the Values table, plus:
  - `type LeaveContext = { now: number; endsAt: number; screenOn: boolean; inCall: boolean; expectedLeaveUntil: number; buzzCount: number }`
  - `buzzPlan(c: LeaveContext): { showNow: boolean; at: number[] }`. Returns no buzz (`showNow: false, at: []`) when `now >= endsAt`, the screen is off, a call is on, or `buzzCount >= MAX_BUZZES_PER_SESSION`. Otherwise the first buzz time is `first = max(now, expectedLeaveUntil)`. `showNow` is `first === now`. `at` holds the scheduled times: `first` itself when it is not shown now, then `first + d` for each `FOLLOW_UP_DELAYS_MS`. Total buzzes (shown plus scheduled) are at most `MAX_BUZZES_PER_LEAVE` and at most `MAX_BUZZES_PER_SESSION - buzzCount`. Every scheduled time is `< endsAt`.

- [ ] **Step 1: Write the failing tests**

```ts
const base = { now: 1_000, endsAt: 1_000 + 30 * 60_000, screenOn: true, inCall: false, expectedLeaveUntil: 0, buzzCount: 0 };
it('buzzes now and schedules two follow-ups', () =>
  expect(buzzPlan(base)).toEqual({ showNow: true, at: [61_000, 181_000] }));
it('does not buzz with the screen off, in a call, or after the end', () => {
  expect(buzzPlan({ ...base, screenOn: false }).showNow).toBe(false);
  expect(buzzPlan({ ...base, inCall: true }).showNow).toBe(false);
  expect(buzzPlan({ ...base, now: base.endsAt })).toEqual({ showNow: false, at: [] });
});
it('waits for an expected leave to run out, then schedules instead of buzzing now', () =>
  expect(buzzPlan({ ...base, expectedLeaveUntil: 31_000 })).toEqual({ showNow: false, at: [31_000, 91_000, 211_000] }));
it('buzzPlan never schedules at or after endsAt', () =>
  expect(buzzPlan({ ...base, endsAt: 100_000 })).toEqual({ showNow: true, at: [61_000] }));
it('respects the session cap of 10', () => {
  expect(buzzPlan({ ...base, buzzCount: 8 })).toEqual({ showNow: true, at: [61_000] });
  expect(buzzPlan({ ...base, buzzCount: 10 })).toEqual({ showNow: false, at: [] });
});
```

- [ ] **Step 2: Run, expect FAIL** — `npx jest __tests__/features/studyTime/leaveRules.test.ts`: module not found.
- [ ] **Step 3: Implement** `buzzPlan` and the constants.
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** — `feat(mobile): study time leave rules`.

---

### Task 3: `IsharaFocus` native module

- **Status:** Done

**Files:**
- Create: `src/native/NativeIsharaFocus.ts` (codegen spec; `codegenConfig.jsSrcsDir` is already `src/native`)
- Create: `android/app/src/main/java/org/isharaar/focus/IsharaFocusModule.kt`, `IsharaFocusPackage.kt` (copy the shape of `org/isharaar/keystore/IsharaSecurePackage.kt`)
- Modify: `android/app/src/main/java/org/isharaar/app/MainApplication.kt` (`add(IsharaFocusPackage())` next to `IsharaBooksPackage()`)
- Create: `src/lib/focus.ts` (the only importer of the spec)
- Modify: `jest.setup.ts` (mock `@/native/NativeIsharaFocus`)
- Test: `__tests__/lib/focus.test.ts`

**Interfaces:**
- Spec `Spec extends TurboModule`, registered as `'IsharaFocus'`:
  `startPinning(): void; stopPinning(): void; getPinState(): string; isDeviceSecure(): boolean; isScreenOn(): boolean; isInCall(): boolean; confirmDeviceCredential(title: string, description: string): Promise<boolean>;`
- Produces, in `src/lib/focus.ts`:
  - `export type PinState = 'none' | 'pinned' | 'locked'`
  - `export interface StudyDevice { startPinning(): void; stopPinning(): void; pinState(): PinState; isDeviceSecure(): boolean; isScreenOn(): boolean; isInCall(): boolean; confirmDeviceCredential(title: string, description: string): Promise<boolean> }`
  - `export const focusDevice: StudyDevice`. On a native error, each method logs `log.warn('focus.<method>_failed', { error: errorField(error) })` and returns a safe value: `pinState` → `'none'`, `isScreenOn` → `true`, `isInCall` → `false`, `isDeviceSecure` → `false`, `confirmDeviceCredential` → `false`. An unknown pin-state string maps to `'none'`.

**Kotlin behaviour (the implementer writes the bodies):**
- `startPinning` / `stopPinning`: on the UI thread, `currentActivity?.startLockTask()` / `stopLockTask()`. Catch and ignore `IllegalStateException`/`SecurityException`.
- `getPinState`: `ActivityManager.lockTaskModeState` → `LOCK_TASK_MODE_NONE` `"none"`, `PINNED` `"pinned"`, `LOCKED` `"locked"`.
- `isDeviceSecure`: `KeyguardManager.isDeviceSecure`. `isScreenOn`: `PowerManager.isInteractive`. `isInCall`: `AudioManager.mode` is `MODE_RINGTONE`, `MODE_IN_CALL` or `MODE_IN_COMMUNICATION`.
- `confirmDeviceCredential`: resolve `false` if there is no activity or the device is not secure.
  - Every API level (26–36): `KeyguardManager.createConfirmDeviceCredentialIntent(title, description)` with `startActivityForResult(…, 7421)`, and an `ActivityEventListener` resolving `resultCode == RESULT_OK`, as `IsharaBooksModule.kt:77-113` does. A null intent resolves `false`. The method is deprecated from API 29 but still present at API 36 and needs no permission; on API 29+ the system confirm screen offers biometrics itself.
  - No `BiometricPrompt` (it needs `USE_BIOMETRIC`, and `authenticate` throws `SecurityException` without it). No new permission.
  - No new dependency (platform classes only). Settle each promise exactly once.

- [ ] **Step 1: Write the failing tests** (`__tests__/lib/focus.test.ts`; the mock from `jest.setup.ts` returns `'pinned'`, `true`, `true`, `false`, `true`):

```ts
it('maps native pin states and unknown values', () => {
  native.getPinState.mockReturnValueOnce('pinned'); expect(focusDevice.pinState()).toBe('pinned');
  native.getPinState.mockReturnValueOnce('weird'); expect(focusDevice.pinState()).toBe('none');
});
it('falls back to safe values when native throws', async () => {
  native.isScreenOn.mockImplementationOnce(() => { throw new Error('x'); }); expect(focusDevice.isScreenOn()).toBe(true);
  native.isInCall.mockImplementationOnce(() => { throw new Error('x'); }); expect(focusDevice.isInCall()).toBe(false);
  native.confirmDeviceCredential.mockRejectedValueOnce(new Error('x'));
  await expect(focusDevice.confirmDeviceCredential('t', 'd')).resolves.toBe(false);
});
it('registers the package in MainApplication', () => {
  const src = fs.readFileSync('android/app/src/main/java/org/isharaar/app/MainApplication.kt', 'utf8');
  expect(src).toContain('add(IsharaFocusPackage())');
});
```

- [ ] **Step 2: Run, expect FAIL** — `npx jest __tests__/lib/focus.test.ts`.
- [ ] **Step 3: Implement** the spec, the mock, `focus.ts`, the Kotlin module and package, and the registration.
- [ ] **Step 4: Run, expect PASS**, then the Kotlin compile command from "How to verify". It must exit 0; codegen generates `NativeIsharaFocusSpec`.
- [ ] **Step 5: Commit** — `feat(mobile): IsharaFocus native module (app pinning, screen and call state, confirm credential)`.

---

### Task 4: Buzz notifications

- **Status:** Done

**Files:**
- Create: `src/features/studyTime/buzzBackend.ts`
- Test: `__tests__/features/studyTime/buzzBackend.test.ts` (mock `react-native-notify-kit` in the test file)

**Interfaces:**
- Produces:
  - `export type BuzzText = { title: string; body: string }`
  - `export interface BuzzBackend { requestPermission(): Promise<boolean>; showNow(text: BuzzText): Promise<void>; scheduleAt(index: 0 | 1 | 2, timestamp: number, text: BuzzText): Promise<void>; cancelAll(): Promise<void> }`
  - `export const STUDY_VIBRATION_PATTERN: number[]`
  - `export const notifyKitBuzzBackend: BuzzBackend`
- Behaviour:
  - `showNow` and `scheduleAt` create the channel (Values table) first.
  - `showNow` displays id `study-come-back-0`. `scheduleAt` creates a `TriggerType.TIMESTAMP` trigger (no repeat) with id `study-come-back-${index}`.
  - Every notification has `pressAction: { id: 'default' }`, `autoCancel: true` and `smallIcon: 'ic_stat_reminder'`.
  - `cancelAll` cancels the displayed notification and pending triggers for all three ids.
  - `requestPermission` is `notifee.requestPermission()` with `authorizationStatus >= AUTHORIZED`, as in `src/features/reminders/notifyKitBackend.ts:14-17`.

- [ ] **Step 1: Write the failing tests**

```ts
it('uses a valid vibration pattern that differs from the reminder', () => {
  expect(isValidVibrationPattern(STUDY_VIBRATION_PATTERN)).toBe(true);
  expect(STUDY_VIBRATION_PATTERN).not.toEqual(REMINDER_VIBRATION_PATTERN);
});
it('creates a high-importance channel with no sound', async () => {
  await notifyKitBuzzBackend.showNow({ title: 'T', body: 'B' });
  const channel = notifee.createChannel.mock.calls[0][0];
  expect(channel).toMatchObject({ id: 'study-time', importance: AndroidImportance.HIGH, vibration: true });
  expect(channel.sound).toBeUndefined();
});
it('schedules follow-ups as one-off timestamp triggers', async () => {
  await notifyKitBuzzBackend.scheduleAt(1, 5_000, { title: 'T', body: 'B' });
  const [n, trigger] = notifee.createTriggerNotification.mock.calls[0];
  expect(n.id).toBe('study-come-back-1');
  expect(trigger).toEqual({ type: TriggerType.TIMESTAMP, timestamp: 5_000 });
});
it('cancels all three ids', async () => { await notifyKitBuzzBackend.cancelAll(); /* expect each id cancelled */ });
```

- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement** `buzzBackend.ts`.
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** — `feat(mobile): study time come-back notification`.

---

### Task 5: Study time service

- **Status:** Done

**Files:**
- Create: `src/features/studyTime/studyTimeService.ts`, `src/features/studyTime/index.ts`
- Test: `__tests__/features/studyTime/studyTimeService.test.ts` (fake clock, manual timers, fake `StudyDevice`, fake `BuzzBackend`, in-memory store)

**Interfaces:**
- Consumes: `StudySession`, `getStudySession`/`setStudySession` (Task 1); `buzzPlan`, `GRACE_MS`, `EXPECTED_LEAVE_MS` (Task 2); `StudyDevice` (Task 3); `BuzzBackend`, `BuzzText` (Task 4).
- Produces:
  - `export type StartResult = { buzz: 'on' | 'permission-denied'; lock: 'pinned' | 'not-pinned' | 'off' }`
  - `export type StudyEvent = { type: 'changed' } | { type: 'ended'; reason: 'time' | 'grown-up'; minutes: number }`
  - `export interface StudyTimeDeps { store: { getStudySession(): StudySession | null; setStudySession(v: StudySession | null): void }; device: StudyDevice; buzz: BuzzBackend; text: () => BuzzText; now?: () => number; setTimer?: (fn: () => void, ms: number) => unknown; clearTimer?: (h: unknown) => void; sleep?: (ms: number) => Promise<void> }`
  - `createStudyTimeService(deps)` returns: `current(): StudySession | null` (null when missing or past `endsAt`), `start(o: { profileId: string; minutes: StudyLength; lock: boolean }): Promise<StartResult>`, `end(reason: 'time' | 'grown-up'): Promise<void>`, `checkExpiry(): Promise<boolean>`, `onAppStateChange(state: string): void`, `expectLeave(): void`, `resume(): Promise<void>`, `subscribe(listener: (e: StudyEvent) => void): () => void`
  - `export type StudyTimeService = ReturnType<typeof createStudyTimeService>`
  - In `index.ts`: `studyTime(): StudyTimeService`, a singleton wired to `settings`, `focusDevice`, `notifyKitBuzzBackend` and `i18next.t('study.notifTitle' | 'study.notifBody')`.

**Behaviour:**
- **`start`:**
  - Requests notification permission. A refusal gives `buzz: 'permission-denied'`, but study time still starts.
  - Saves the session with `buzzCount: 0` and `pinned: false`.
  - If `lock` is set: calls `expectLeave()`, then `device.startPinning()`, then polls `device.pinState()` every `PIN_POLL_MS` for up to `PIN_WAIT_MS`. It saves `pinned` and returns `'pinned'` or `'not-pinned'`.
  - Emits `changed`.
- **`onAppStateChange('background')`** with an active session: arms one `GRACE_MS` timer, replacing any armed one. When it fires, it builds a `LeaveContext` from the device and the session and applies `buzzPlan`:
  - `showNow` calls `buzz.showNow(text())`.
  - Each time in `at` calls `scheduleAt(i, t, text())`, numbered from 1 if a buzz was shown now, from 0 otherwise.
  - It adds the shown buzz to `buzzCount` and remembers the scheduled times.
- **`onAppStateChange('active')`:**
  - Clears the grace timer.
  - Adds to `buzzCount` the scheduled times that are now `<= now()`, then `buzz.cancelAll()`.
  - Clears the expected-leave mark.
  - Runs `checkExpiry()`.
  - If `session.pinned` and `device.pinState() === 'none'`, sets `pinned: false` and emits `changed`.
  - Any other state value is ignored.
- **`expectLeave()`:** sets `expectedLeaveUntil = now() + EXPECTED_LEAVE_MS`.
- **`end(reason)`:**
  - `device.stopPinning()` if the session was pinned, then `buzz.cancelAll()`, clear timers, `setStudySession(null)`.
  - Emits `ended` with `minutesStudied`.
  - A no-op when there is no session.
- **`checkExpiry()`:** `end('time')` when a saved session is past `endsAt`, and returns true.
- **`resume()`** at app start:
  - A saved session past `endsAt` is removed silently: `cancelAll`, no `ended` event.
  - An active session is kept with `pinned: false`, because pinning does not survive a restart.

- [ ] **Step 1: Write the failing tests.** Use these names and assertions:
  - `start without lock saves a session and returns buzz on, lock off`
  - `start with permission refused still starts and returns permission-denied`
  - `start with lock returns pinned when the phone reports pinned`
  - `start with lock returns not-pinned after PIN_WAIT_MS when never pinned`
  - `start with lock marks an expected leave`: background right after start, then fire the grace timer. Expect `buzz.showNow` not called.
  - `leaving buzzes after the grace period and schedules follow-ups`: `showNow` called once, `scheduleAt` called with `(1, t+60_000)` and `(2, t+180_000)`.
  - `screen off or a call does not buzz`
  - `quick return cancels the grace check`: background, active before `GRACE_MS`, background again, fire. Expect `showNow` called once in total.
  - `returning cancels buzzes and counts only the ones already due`
  - `end cancels pending buzzes, stops pinning and emits ended with minutes`
  - `returning after endsAt ends with reason time`
  - `resume drops an expired session without an ended event and clears pinned on an active one`
  - `pinning lifted early switches to buzz only`
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement** `studyTimeService.ts` and `index.ts`.
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** — `feat(mobile): study time service`.

---

### Task 6: Grown-up check

- **Status:** Done

**Files:**
- Create: `src/features/studyTime/grownUpGate.ts`, `src/features/studyTime/useGrownUpCheck.ts`, `src/features/studyTime/GrownUpPinScreen.tsx`
- Modify: `src/app/navigation/types.ts` (add `GrownUpPin: { then: GuardedAction }`), `src/app/navigation/RootNavigator.tsx` (register the screen)
- Test: `__tests__/features/studyTime/grownUpGate.test.ts`, `__tests__/features/studyTime/grownUpPinScreen.test.tsx`

**Interfaces:**
- Consumes: `StudyDevice.isDeviceSecure` and `confirmDeviceCredential` (Task 3); `studyTime()` (Task 5); `FREE_ATTEMPTS`, `lockoutMsAfter` and `constantTimeEqual` from `src/features/pin/pinService.ts`.
- Produces:
  - `export type GuardedAction = 'ParentArea' | 'SwitchLearner' | 'AddLearner'`
  - `createGrownUpGate(deps: { device: Pick<StudyDevice, 'isDeviceSecure' | 'confirmDeviceCredential'>; text: () => { title: string; body: string }; now?: () => number })` returns:
    - `setSessionPin(pin: string): void` (exactly 4 digits, else throws)
    - `clearSessionPin(): void`
    - `check(): Promise<'passed' | 'failed' | 'needs-pin' | 'no-way'>`: a secure device returns `'passed'`/`'failed'` from `confirmDeviceCredential(title, body)`; otherwise `'needs-pin'` when a session PIN is held, and `'no-way'` when none is held.
    - `verifyPin(pin: string): { ok: true } | { ok: false; lockedUntil: number }`: constant-time compare; after `FREE_ATTEMPTS` failures, refuse until `now + lockoutMsAfter(failures)`, so even the right PIN is refused while locked.
  - `grownUpGate()` singleton in `index.ts`, wired to `focusDevice` and `study.grownUpTitle`/`study.grownUpBody`.
  - `useGrownUpCheck(): (action: GuardedAction) => Promise<void>`:
    - With no active study time, it performs the action at once.
    - Otherwise `check()` decides: `'passed'` performs the action, `'needs-pin'` navigates to `GrownUpPin` with `{ then: action }`, `'no-way'` shows the toast `study.endsAt` with the end time as `HH:MM`, and `'failed'` does nothing.
  - `performGuarded(navigation, action: GuardedAction): Promise<void>`:
    - `ParentArea` navigates to `ParentArea` and keeps study time.
    - `SwitchLearner` runs `studyTime().end('grown-up')`, clears the session PIN, and resets to `ProfilePicker`.
    - `AddLearner` does the same, then resets the profile draft and navigates to `RoleChoice`.
    - Plan decision: a grown-up who switches or adds a learner takes over the phone, so study time ends.
- `GrownUpPinScreen`:
  - Shows `study.pinEnter` and a `PinPad` with `minLength={4} maxLength={4}`.
  - Submitting calls `verifyPin`. A pass runs `performGuarded(navigation, route.params.then)`.
  - A wrong PIN shows `study.pinWrong`; a lockout shows `study.pinLocked` with the time.

- [ ] **Step 1: Write the failing tests:**
  - `secure device passes or fails on the phone's own check`
  - `insecure device with a session PIN needs the PIN`
  - `no-way after restart`: a new gate with no PIN on an insecure device returns `'no-way'`.
  - `wrong PINs lock out after FREE_ATTEMPTS, and the right PIN is refused while locked`
  - `setSessionPin rejects anything but 4 digits`
  - Screen test: `right PIN performs the guarded action; wrong PIN shows pinWrong`
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** — `feat(mobile): grown-up check for study time`.

---

### Task 7: Study time section in the Parent Area

- **Status:** Done

**Files:**
- Create: `src/features/parent/StudyTimeSection.tsx`
- Modify: `src/features/parent/ParentAreaScreen.tsx`: insert `<Section title={t('study.title')}><StudyTimeSection /></Section>` as the first section, before the language section at line 93. One import plus three lines.
- Test: `__tests__/features/studyTime/studyTimeSection.test.tsx`

**Interfaces:**
- Consumes: `studyTime()` (Task 5), `grownUpGate()` (Task 6), `focusDevice.isDeviceSecure` (Task 3), `STUDY_LENGTHS_MIN`, `DEFAULT_LENGTH_MIN`, `minutesLeft` (Task 1), `useSession(s => s.profile)` (`src/app/session.ts`).
- Behaviour:
  - **With no active study time,** the section shows:
    - one `IconButton` per length (label `study.length`; the selected one has `selected`)
    - the lock toggle (`study.lock`, off by default), with `study.lockHint` under it when it is on
    - `study.noScreenLockTip` when `isDeviceSecure()` is false and the lock is on
    - `study.start`
  - **Start on an insecure phone:** the section first collects a PIN with `PinPad` (4 digits) using `study.pinChoose`, then `study.pinConfirm`. A mismatch shows `study.pinMismatch` and restarts. A match calls `grownUpGate().setSessionPin`.
  - **Start itself:** calls `studyTime().start({ profileId, minutes, lock })` and shows `study.waitingForPin` while the lock is pending.
    - `permission-denied` shows the toast `study.buzzOff`; `not-pinned` shows `study.notPinned`.
    - Then it resets navigation to `Home`.
  - **With an active study time,** the section shows `study.timeLeft` and `study.end`. End calls `studyTime().end('grown-up')` and `grownUpGate().clearSessionPin()`.

- [ ] **Step 1: Write the failing tests:**
  - `preselects 30 minutes and starts with the chosen length`
  - `insecure phone asks for a PIN twice before starting, and a mismatch restarts`
  - `shows buzzOff when permission is refused`
  - `active study time shows time left and End, which ends it`
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** — `feat(mobile): study time section in the parent area`.

---

### Task 8: App lifecycle, Home strip and the end message

- **Status:** Done

**Files:**
- Create: `src/features/studyTime/useStudyTimeLifecycle.ts`, `src/features/studyTime/useStudyActive.ts`, `src/features/studyTime/StudyTimeStrip.tsx`, `src/features/studyTime/StudyDoneModal.tsx`
- Modify: `src/app/App.tsx` (call `useStudyTimeLifecycle()` in `ThemedApp`, render `<StudyDoneModal />` next to `<ToastHost />`)
- Modify: `src/features/home/HomeScreen.tsx` (render `<StudyTimeStrip />` at the top of the screen body)
- Test: `__tests__/features/studyTime/studyTimeUi.test.tsx`

**Interfaces:**
- Consumes: `studyTime()` (Task 5), `minutesLeft` (Task 1).
- Produces:
  - `useStudyActive(): boolean`: true while a session is active. It re-renders on service events and on a 30-second interval.
  - `useStudyTimeLifecycle(): void`:
    - On mount it calls `studyTime().resume()` and subscribes `AppState` changes to `studyTime().onAppStateChange`.
    - While the app is active, it calls `studyTime().checkExpiry()` every `EXPIRY_CHECK_MS`.
    - It cleans up on unmount.
- UI:
  - **`StudyTimeStrip`:** returns `null` when there is no active study time. Otherwise it shows `study.timeLeft` with `minutesLeft` in a plain, static row: no animation and no colour change as time runs down (PRD visual-attention row).
  - **`StudyDoneModal`:** listens for `ended` events with `reason: 'time'` and shows an RN `Modal` with `study.doneTitle`, `study.doneBody` (count = minutes) and an `study.ok` button. Ignores `'grown-up'`.

- [ ] **Step 1: Write the failing tests:**
  - `strip shows minutes left only during study time`
  - `done modal appears on a time end, not on a grown-up end`
  - `lifecycle calls resume on mount and forwards app state changes`
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run, expect PASS.**
- [ ] **Step 5: Commit** — `feat(mobile): study time strip, end message and app lifecycle`.

---

### Task 9: Gates and hidden ways out

- **Status:** Done

**Files:**
- Modify: `src/features/home/HomeScreen.tsx`
  - `openParentArea` (line 69) becomes `guard('ParentArea')`.
  - `switchLearner` (lines 64–66) becomes `guard('SwitchLearner')`.
- Modify: `src/features/profiles/ProfilePickerScreen.tsx`
  - The "+" `onPress` (lines 90–92) becomes `guard('AddLearner')`.
  - Add a cold-start effect: when `studyTime().current()` names a profile in the list, call `open(profile)` once. If the profile no longer exists, `studyTime().end('grown-up')`.
- Modify: `src/lib/share.ts`: `canShare()` also returns false while study time is active. Read `settings.getStudySession()` and compare `endsAt` with `Date.now()`. Do not import `features/` into `lib/`.
- Modify: `src/features/scanner/ScanPane.tsx` (lines 228, 239), `src/features/mirror/MirrorScreen.tsx` (lines 103, 113), `src/features/teacher/ReceiveAssignmentScreen.tsx` (lines 107–108):
  - Hide the "Open settings" buttons while `useStudyActive()` is true.
  - In `ReceiveAssignmentScreen`, skip the automatic `Linking.openSettings()` while study time is active.
  - Call `studyTime().expectLeave()` just before each camera `requestPermission()`.
- Test: `__tests__/features/studyTime/studyTimeGates.test.tsx`; extend `__tests__/features/mirrorScreen.test.tsx` and `scanPane.test.tsx`

**Interfaces:**
- Consumes: `useGrownUpCheck` (Task 6), `useStudyActive` and `studyTime()` (Tasks 5, 8).

- [ ] **Step 1: Write the failing tests:**
  - `canShare is false during study time even with sharing on`
  - `picker opens the study learner on a cold start during study time`
  - `picker + asks for the grown-up check during study time`
  - `home switch learner and parent area ask for the grown-up check during study time`
  - `mirror hides Open settings during study time and marks an expected leave before asking for the camera` (in `mirrorScreen.test.tsx`; the same pair in `scanPane.test.tsx`)
- [ ] **Step 2: Run, expect FAIL.**
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run, expect PASS**, then the full `npm run check`.
- [ ] **Step 5: Commit** — `feat(mobile): study time gates and hidden ways out`.

---

### Task 10: Tech doc rule and docs

- **Status:** Done

**Files:**
- Modify: `IsharaAR — Frontend and Backend Technical Documents .md` (repository root): add a section `### FE-2.6a Study time come-back buzz` right after FE-2.6. It states the rules from the Global Constraints:
  - only during a study time a grown-up started
  - no sound
  - at most 3 per leave and 10 per study time
  - local only
  - DoD: Child-safety & Privacy Lead review before release
- Modify: `isharaar-mobile/docs/plans/2026-12-30-study-lock-design.md`: status line "built on `feat/study-lock`; real-phone test pending".
- Modify: this plan: set every task's **Status**.

- [ ] **Step 1: Write the FE-2.6a section** in the tech doc's existing format (Phase, Owner, Depends on: FE-2.6, How to achieve, Do NOT, DoD).
- [ ] **Step 2: Run `npm run check`.** Expect all green, with skipped counts unchanged from the Baseline.
- [ ] **Step 3: Commit** — `docs: study time rule (FE-2.6a) and status`.

---

### Task 11: Dev build on Expo and the real-phone checklist

- **Status:** Planned

The Expo setup is on `feat/eas-build-and-update`, not on `main`. Build from a throwaway integration worktree. Never push, and never commit the integration result to a named branch.

**Files:** none in the repo. The worktree `.claude/worktrees/eas-build` already exists, detached, and holds the git-ignored starter assets (`library.db`, the dev starter pack).

- [ ] **Step 1: Refresh the integration worktree** (from the repository root):

```bash
git -C .claude/worktrees/eas-build checkout --detach development
git -C .claude/worktrees/eas-build merge --no-ff --no-edit feat/eas-build-and-update
git -C .claude/worktrees/eas-build merge --no-ff --no-edit feat/study-lock
```

Expected: both merges succeed. If `ParentAreaScreen.tsx` or `HomeScreen.tsx` conflict, keep both sides: `development`'s study summary card and this feature's inserted lines. On `development`, the scan pane's photo picker is also hidden during study time. This is done when this branch merges into `development`; it is not built on `feat/study-lock`.
- [ ] **Step 2: Check the merge.** Run `npm run check` in `.claude/worktrees/eas-build/isharaar-mobile`. Expect green. Fix only merge fallout.
- [ ] **Step 3: Start the build** (from `.claude/worktrees/eas-build/isharaar-mobile`):

```bash
npx --yes eas-cli@latest build -p android --profile development --non-interactive --no-wait
```

- [ ] **Step 4: Verify the APK** once the build is FINISHED (`eas build:view <id> --json`). Download it, then:
  - `aapt2 dump badging`: package `org.isharaar.app.dev`
  - `unzip -p app.apk 'classes*.dex' | strings | grep -c IsharaFocusModule` ≥ 1
  - `unzip -l` lists `assets/index.android.bundle`
- [ ] **Step 5: Hand the owner the real-phone checklist** (design doc, "Testing on real phones"):
  - Leaving during study time buzzes within about 5 seconds.
  - Coming back cancels the buzz.
  - Screen off, a call, and the camera permission dialog do not buzz.
  - The lock dialog appears; while pinned, home and recents are blocked; at the end time the lock lifts and "Study time is over" shows.
  - Ending early asks for the phone's screen lock.
  - Switch learner and "+" ask for it too.
  - Grown-up check while pinned: does the confirm screen open and return?
  - Does a pinned end lock the phone?
  - Android 8–11: press Back on Home, then tap the buzz notification. The app opens the study learner.
  - Silence the "Study time" channel from the banner. The next start says the buzz is off.
  - Press the power button off and on within 3 seconds.
  - How the vibration feels.
  - "Add book" is hidden during study time.

## Decisions made while building

Where these differ from a task above, these apply.

- **Native delay (Tasks 3, 5).** React Native pauses JavaScript timers while the app is in the background, so the 3-second grace timer and the pin poll run on `IsharaFocus.delay`, a `Handler` on the Android main looper. The real-phone test must confirm it: start a study time, press Home, and the phone buzzes within a few seconds.
- **Buzz count (Task 5).** Buzzes are counted when they are scheduled, and the count is saved, so the cap of 10 per study time survives an app restart. When the child comes back, only the buzzes not yet due are refunded.
- **Grown-up check (Tasks 3, 6).** It uses the phone's own confirm screen at every Android version (the keyguard confirm-credential intent), because the platform biometric prompt would need a new permission. An expected-leave mark is set just before it, and before every camera permission request.
- **Per-session PIN (Tasks 6, 8).** It is held in memory only and cleared whenever study time ends.
- **Ways out (Task 9).** Share buttons (including the diagnostic log share) and "Open settings" buttons are hidden for all of study time.
- **Photo picker (Task 9).** On `development`, the scan pane's photo picker is also hidden during study time. This is done when this branch merges into `development`; it is not built on `feat/study-lock`.
- **Known limit.** A grown-up who leaves the app from the Parent Area during study time (tutor call or WhatsApp, feedback mail, privacy link, Google sign-in) may get buzzed. End study time first.

## Self-review notes

- **Spec coverage:** goals 1–5 map to Tasks 7, 5/4, 5/3/7, 5/8 and 6/9. The anti-goals are enforced by Global Constraints, Task 4 (no sound), Task 2 (caps) and Task 10 (doc rule). Shared phone is Task 9. Testing on real phones is Task 11. Text and languages are Task 1.
- **Plan decision beyond the spec:** passing the grown-up check to switch or add a learner ends study time (Task 6, `performGuarded`).
