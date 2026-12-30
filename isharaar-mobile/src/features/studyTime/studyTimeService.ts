/**
 * Study time: a timed session a grown-up starts. While it runs, leaving the app makes the phone
 * buzz with a "come back" banner, and the parent may also pin the phone to the app until the end
 * (design: docs/plans/2026-12-30-study-lock-design.md). The clock, timers, notifications and
 * native calls are injected, like `createReminderService`, so this logic is unit-tested without
 * native code. Nothing here talks to the network.
 */
import type { StudySession } from '@/data/kv/settings';
import type { BuzzBackend, BuzzText } from '@/features/studyTime/buzzBackend';
import { EXPECTED_LEAVE_MS, GRACE_MS, buzzPlan } from '@/features/studyTime/leaveRules';
import { isActive, minutesStudied, type StudyLength } from '@/features/studyTime/studySession';
import type { StudyDevice } from '@/lib/focus';
import { errorField, log } from '@/lib/logger';

/** How often `start` asks the phone whether pinning took effect. */
export const PIN_POLL_MS = 500;
/** How long `start` waits for the parent to accept the phone's "pin this app?" dialog. */
export const PIN_WAIT_MS = 10_000;

const MINUTE_MS = 60_000;

export type StartResult = { buzz: 'on' | 'permission-denied'; lock: 'pinned' | 'not-pinned' | 'off' };

export type StudyEvent = { type: 'changed' } | { type: 'ended'; reason: 'time' | 'grown-up'; minutes: number };

export interface StudyTimeDeps {
  store: { getStudySession(): StudySession | null; setStudySession(v: StudySession | null): void };
  device: StudyDevice;
  buzz: BuzzBackend;
  /** Read at buzz time, so the banner follows the current UI language. */
  text: () => BuzzText;
  now?: () => number;
  setTimer?: (fn: () => void, ms: number) => unknown;
  clearTimer?: (h: unknown) => void;
  sleep?: (ms: number) => Promise<void>;
}

export function createStudyTimeService(deps: StudyTimeDeps) {
  const { store, device, buzz, text } = deps;
  const now = deps.now ?? Date.now;
  const setTimer = deps.setTimer ?? ((fn: () => void, ms: number) => setTimeout(fn, ms));
  const clearTimer = deps.clearTimer ?? ((h: unknown) => clearTimeout(h as ReturnType<typeof setTimeout>));
  const sleep = deps.sleep ?? ((ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms)));

  const listeners = new Set<(e: StudyEvent) => void>();
  /** The armed grace-period timer; undefined when none is armed. */
  let graceTimer: unknown;
  let inBackground = false;
  /** Until this time a leave the app itself asked for (a system screen) does not buzz. */
  let expectedLeaveUntil = 0;
  /**
   * Times of the buzzes scheduled since the child last left. They are already counted in
   * `buzzCount`; a return refunds the ones not yet due.
   */
  let scheduled: number[] = [];
  /** Notification calls run one after another, so a cancel never overtakes a schedule still in flight. */
  let notifications: Promise<void> = Promise.resolve();

  /** Queues a notification call. A failure is logged and never reaches study time. */
  function notify(what: string, call: () => Promise<void>): Promise<void> {
    notifications = notifications.then(call).catch(error => {
      log.warn(`studyTime.${what}_failed`, { error: errorField(error) });
    });
    return notifications;
  }

  async function askPermission(): Promise<boolean> {
    try {
      return await buzz.requestPermission();
    } catch (error) {
      log.warn('studyTime.requestPermission_failed', { error: errorField(error) });
      return false;
    }
  }

  function emit(event: StudyEvent): void {
    for (const listener of [...listeners]) {
      listener(event);
    }
  }

  /** Saves a change to the session, if one is still saved. */
  function save(patch: Partial<Pick<StudySession, 'pinned' | 'buzzCount'>>): void {
    const session = store.getStudySession();
    if (session !== null) {
      store.setStudySession({ ...session, ...patch });
    }
  }

  function current(): StudySession | null {
    const session = store.getStudySession();
    return isActive(session, now()) ? session : null;
  }

  function disarm(): void {
    if (graceTimer !== undefined) {
      clearTimer(graceTimer);
      graceTimer = undefined;
    }
  }

  function expectLeave(): void {
    expectedLeaveUntil = now() + EXPECTED_LEAVE_MS;
  }

  /** Polls until the phone reports the app pinned, for up to PIN_WAIT_MS. */
  async function waitForPinning(): Promise<boolean> {
    let waited = 0;
    while (device.pinState() === 'none') {
      if (waited >= PIN_WAIT_MS) {
        return false;
      }
      await sleep(PIN_POLL_MS);
      waited += PIN_POLL_MS;
    }
    return true;
  }

  /** The grace period ran out. It can race with a return or an end, so it checks both again. */
  function graceOver(): void {
    graceTimer = undefined;
    const session = current();
    if (session === null || !inBackground) {
      return;
    }
    const plan = buzzPlan({
      now: now(),
      endsAt: session.endsAt,
      screenOn: device.isScreenOn(),
      inCall: device.isInCall(),
      expectedLeaveUntil,
      buzzCount: session.buzzCount,
    });
    // Scheduled buzzes count now, not when they fire: their triggers outlive the app, so if it is
    // killed before the child returns, the saved count still keeps the session cap.
    const planned = (plan.showNow ? 1 : 0) + plan.at.length;
    if (planned > 0) {
      save({ buzzCount: session.buzzCount + planned });
    }
    if (plan.showNow) {
      notify('showNow', () => buzz.showNow(text()));
    }
    // Notification ids study-come-back-0..2: the one shown now is 0, so follow-ups start at 1.
    const first = plan.showNow ? 1 : 0;
    plan.at.forEach((at, i) => {
      scheduled.push(at);
      notify('scheduleAt', () => buzz.scheduleAt((first + i) as 0 | 1 | 2, at, text()));
    });
  }

  function left(): void {
    disarm();
    if (current() !== null) {
      graceTimer = setTimer(graceOver, GRACE_MS);
    }
  }

  async function returned(): Promise<void> {
    disarm();
    // The buzzes not yet due are about to be cancelled, so they give their count back.
    const notDue = scheduled.filter(at => at > now()).length;
    scheduled = [];
    expectedLeaveUntil = 0;
    const session = store.getStudySession();
    if (session === null) {
      return;
    }
    if (notDue > 0) {
      save({ buzzCount: Math.max(0, session.buzzCount - notDue) });
    }
    await notify('cancelAll', () => buzz.cancelAll());
    if (await checkExpiry()) {
      return;
    }
    // The child or a grown-up unpinned: study time carries on as buzz only.
    if (store.getStudySession()?.pinned && device.pinState() === 'none') {
      save({ pinned: false });
      emit({ type: 'changed' });
    }
  }

  async function end(reason: 'time' | 'grown-up'): Promise<void> {
    const session = store.getStudySession();
    if (session === null) {
      return;
    }
    // Also when the lock was asked for but not seen in time: the phone may have pinned later.
    if (session.pinned || session.lockRequested) {
      device.stopPinning();
    }
    disarm();
    scheduled = [];
    expectedLeaveUntil = 0;
    // Cleared before the first await, so a second end (time and grown-up at once) is a no-op.
    store.setStudySession(null);
    const minutes = minutesStudied(session, now());
    await notify('cancelAll', () => buzz.cancelAll());
    emit({ type: 'ended', reason, minutes });
  }

  async function checkExpiry(): Promise<boolean> {
    const session = store.getStudySession();
    if (session === null || isActive(session, now())) {
      return false;
    }
    await end('time');
    return true;
  }

  return {
    /** The running study time, or null when there is none or its end time has passed. */
    current,

    async start(o: { profileId: string; minutes: StudyLength; lock: boolean }): Promise<StartResult> {
      // A saved session, run out or not, is ended properly first: overwriting it would leave its
      // pinning and buzzes behind, and its `ended` event would be lost.
      const old = store.getStudySession();
      if (old !== null) {
        await end(isActive(old, now()) ? 'grown-up' : 'time');
      }
      const permitted = await askPermission();
      const startedAt = now();
      store.setStudySession({
        profileId: o.profileId,
        startedAt,
        endsAt: startedAt + o.minutes * MINUTE_MS,
        lockRequested: o.lock,
        pinned: false,
        buzzCount: 0,
      });
      let lock: StartResult['lock'] = 'off';
      if (o.lock) {
        // The phone's "pin this app?" dialog may send the app to the background.
        expectLeave();
        device.startPinning();
        const pinned = await waitForPinning();
        if (pinned) {
          save({ pinned: true });
        }
        lock = pinned ? 'pinned' : 'not-pinned';
      }
      emit({ type: 'changed' });
      return { buzz: permitted ? 'on' : 'permission-denied', lock };
    },

    end,

    /** Ends study time with reason 'time' when it is no longer running by the clock. True when it did. */
    checkExpiry,

    /** Feed React Native's AppState here. Only 'background' and 'active' matter on Android. */
    onAppStateChange(state: string): void {
      if (state === 'background') {
        inBackground = true;
        left();
      } else if (state === 'active') {
        inBackground = false;
        returned().catch(error => log.warn('studyTime.return_failed', { error: errorField(error) }));
      }
    },

    /** Call right before the app itself opens a system screen, so that leave does not buzz. */
    expectLeave,

    /**
     * App start. An expired session is removed quietly (no `ended` event). An active one is kept,
     * but not as pinned: pinning does not survive a restart. Buzzes left from before the restart
     * are cancelled either way, because the child is back in the app. They are not refunded:
     * which of them fired is unknown, so the count errs toward fewer buzzes.
     */
    async resume(): Promise<void> {
      const session = store.getStudySession();
      if (session === null) {
        return;
      }
      const expired = !isActive(session, now());
      if (expired) {
        store.setStudySession(null);
      } else if (session.pinned) {
        save({ pinned: false });
      }
      await notify('cancelAll', () => buzz.cancelAll());
      if (!expired && session.pinned) {
        emit({ type: 'changed' });
      }
    },

    subscribe(listener: (e: StudyEvent) => void): () => void {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

export type StudyTimeService = ReturnType<typeof createStudyTimeService>;
