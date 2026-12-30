import type { StudySession } from '@/data/kv/settings';
import type { BuzzText } from '@/features/studyTime/buzzBackend';
import { EXPECTED_LEAVE_MS, GRACE_MS, MAX_BUZZES_PER_SESSION } from '@/features/studyTime/leaveRules';
import {
  PIN_POLL_MS,
  PIN_WAIT_MS,
  createStudyTimeService,
  type StudyEvent,
} from '@/features/studyTime/studyTimeService';
import type { PinState } from '@/lib/focus';
import { log } from '@/lib/logger';

const T0 = 1_800_000_000_000;
const MIN = 60_000;
const TEXT: BuzzText = { title: 'Come back', body: 'Your lesson is waiting' };

/** Lets every queued promise callback run (the fakes resolve at once). */
const flush = () => new Promise<void>(resolve => setImmediate(resolve));

/** A service on a fake clock, with timers fired by hand, a fake phone, fake notifications and an in-memory store. */
function setup(initial: StudySession | null = null, startAt = T0) {
  let clock = startAt;
  let saved = initial;
  let nextTimer = 1;
  const timers = new Map<number, { fn: () => void; at: number }>();
  const store = {
    getStudySession: jest.fn(() => saved),
    setStudySession: jest.fn((value: StudySession | null) => {
      saved = value;
    }),
  };
  const device = {
    startPinning: jest.fn(),
    stopPinning: jest.fn(),
    pinState: jest.fn((): PinState => 'none'),
    isDeviceSecure: jest.fn(() => true),
    isScreenOn: jest.fn(() => true),
    isInCall: jest.fn(() => false),
    confirmDeviceCredential: jest.fn(async (_title: string, _description: string) => true),
    delay: jest.fn(async () => undefined),
  };
  const buzz = {
    requestPermission: jest.fn(async () => true),
    showNow: jest.fn(async (_text: BuzzText) => {}),
    scheduleAt: jest.fn(async (_index: 0 | 1 | 2, _timestamp: number, _text: BuzzText) => {}),
    cancelAll: jest.fn(async () => {}),
  };
  const sleep = jest.fn(async (ms: number) => {
    clock += ms;
  });
  const service = createStudyTimeService({
    store,
    device,
    buzz,
    text: () => TEXT,
    now: () => clock,
    setTimer: (fn, ms) => {
      const id = nextTimer++;
      timers.set(id, { fn, at: clock + ms });
      return id;
    },
    clearTimer: handle => {
      timers.delete(handle as number);
    },
    sleep,
  });
  const events: StudyEvent[] = [];
  service.subscribe(event => events.push(event));
  return {
    service,
    device,
    buzz,
    sleep,
    events,
    saved: () => saved,
    now: () => clock,
    advance: (ms: number) => {
      clock += ms;
    },
    armedTimers: () => timers.size,
    /** Runs every armed timer in due order, moving the clock to each one's due time first. */
    fireTimers: () => {
      for (const [id, timer] of [...timers].sort((a, b) => a[1].at - b[1].at)) {
        if (timers.delete(id)) {
          clock = Math.max(clock, timer.at);
          timer.fn();
        }
      }
    },
  };
}

type Harness = ReturnType<typeof setup>;

const start = (h: Harness, o: { minutes?: 15 | 30 | 45 | 60; lock?: boolean } = {}) =>
  h.service.start({ profileId: 'p1', minutes: o.minutes ?? 30, lock: o.lock ?? false });

/** The child leaves the app and stays away past the grace period. */
async function leave(h: Harness) {
  h.service.onAppStateChange('background');
  h.fireTimers();
  await flush();
}

async function comeBack(h: Harness) {
  h.service.onAppStateChange('active');
  await flush();
}

describe('study time service', () => {
  let warn: jest.SpyInstance;

  beforeEach(() => {
    warn = jest.spyOn(log, 'warn').mockImplementation(() => {});
  });

  afterEach(() => warn.mockRestore());

  it('start without lock saves a session and returns buzz on, lock off', async () => {
    const h = setup();

    await expect(start(h)).resolves.toEqual({ buzz: 'on', lock: 'off' });

    const session = { profileId: 'p1', startedAt: T0, endsAt: T0 + 30 * MIN, lockRequested: false, pinned: false, buzzCount: 0 };
    expect(h.saved()).toEqual(session);
    expect(h.service.current()).toEqual(session);
    expect(h.buzz.requestPermission).toHaveBeenCalledTimes(1);
    expect(h.device.startPinning).not.toHaveBeenCalled();
    expect(h.events).toEqual([{ type: 'changed' }]);
  });

  it('start with permission refused still starts and returns permission-denied', async () => {
    const refused = setup();
    refused.buzz.requestPermission.mockResolvedValueOnce(false);

    await expect(start(refused)).resolves.toEqual({ buzz: 'permission-denied', lock: 'off' });
    expect(refused.service.current()).not.toBeNull();

    // A request that fails counts as refused, and is logged.
    const failed = setup();
    failed.buzz.requestPermission.mockRejectedValueOnce(new Error('no activity'));

    await expect(start(failed)).resolves.toEqual({ buzz: 'permission-denied', lock: 'off' });
    expect(failed.service.current()).not.toBeNull();
    expect(warn).toHaveBeenCalledWith('studyTime.requestPermission_failed', { error: 'Error' });
  });

  it('start with lock returns pinned when the phone reports pinned', async () => {
    const h = setup();
    h.device.pinState.mockReturnValueOnce('none').mockReturnValueOnce('none').mockReturnValue('pinned');

    await expect(start(h, { lock: true })).resolves.toEqual({ buzz: 'on', lock: 'pinned' });

    expect(h.device.startPinning).toHaveBeenCalledTimes(1);
    expect(h.sleep.mock.calls).toEqual([[PIN_POLL_MS], [PIN_POLL_MS]]);
    expect(h.saved()).toMatchObject({ lockRequested: true, pinned: true, buzzCount: 0 });
    expect(h.events).toEqual([{ type: 'changed' }]);
  });

  it('start with lock returns not-pinned after PIN_WAIT_MS when never pinned', async () => {
    const h = setup();

    await expect(start(h, { lock: true })).resolves.toEqual({ buzz: 'on', lock: 'not-pinned' });

    expect(h.device.startPinning).toHaveBeenCalledTimes(1);
    expect(h.sleep.mock.calls.every(([ms]) => ms === PIN_POLL_MS)).toBe(true);
    expect(h.sleep.mock.calls.reduce((total, [ms]) => total + ms, 0)).toBe(PIN_WAIT_MS);
    expect(h.saved()).toMatchObject({ lockRequested: true, pinned: false });
    expect(h.events).toEqual([{ type: 'changed' }]);
  });

  it('start with lock marks an expected leave', async () => {
    const h = setup();
    h.device.pinState.mockReturnValue('pinned');
    await start(h, { lock: true });

    await leave(h);

    expect(h.buzz.showNow).not.toHaveBeenCalled();
    // The first buzz waits for the expected leave to run out.
    expect(h.buzz.scheduleAt).toHaveBeenNthCalledWith(1, 0, T0 + EXPECTED_LEAVE_MS, TEXT);
    // Scheduled buzzes count when scheduled.
    expect(h.saved()?.buzzCount).toBe(3);
  });

  it('leaving buzzes after the grace period and schedules follow-ups', async () => {
    const h = setup();
    await start(h);
    h.advance(5 * MIN);

    h.service.onAppStateChange('background');
    await flush();
    expect(h.buzz.showNow).not.toHaveBeenCalled();
    expect(h.armedTimers()).toBe(1);

    h.fireTimers();
    await flush();
    const t = h.now();

    expect(t).toBe(T0 + 5 * MIN + GRACE_MS);
    expect(h.buzz.showNow).toHaveBeenCalledTimes(1);
    expect(h.buzz.showNow).toHaveBeenCalledWith(TEXT);
    expect(h.buzz.scheduleAt.mock.calls).toEqual([
      [1, t + 60_000, TEXT],
      [2, t + 180_000, TEXT],
    ]);
    // The one shown now and the two follow-ups all count at once.
    expect(h.saved()?.buzzCount).toBe(3);
  });

  it('screen off or a call does not buzz', async () => {
    for (const [screenOn, inCall] of [
      [false, false],
      [true, true],
    ] as const) {
      const h = setup();
      h.device.isScreenOn.mockReturnValue(screenOn);
      h.device.isInCall.mockReturnValue(inCall);
      await start(h);

      await leave(h);

      expect(h.buzz.showNow).not.toHaveBeenCalled();
      expect(h.buzz.scheduleAt).not.toHaveBeenCalled();
      expect(h.saved()?.buzzCount).toBe(0);
    }
  });

  it('quick return cancels the grace check', async () => {
    const h = setup();
    await start(h);

    h.service.onAppStateChange('background');
    h.advance(GRACE_MS - 1_000);
    await comeBack(h);
    expect(h.armedTimers()).toBe(0);
    h.service.onAppStateChange('background');
    h.fireTimers();
    await flush();

    expect(h.buzz.showNow).toHaveBeenCalledTimes(1);
  });

  it('returning cancels buzzes and counts only the ones already due', async () => {
    const h = setup();
    await start(h);

    await leave(h);
    expect(h.saved()?.buzzCount).toBe(3); // counted when scheduled
    h.advance(60_000); // the first follow-up is due, the second is not
    await comeBack(h);

    expect(h.buzz.cancelAll).toHaveBeenCalledTimes(1);
    expect(h.saved()?.buzzCount).toBe(2); // the second follow-up is refunded

    // The next leave starts afresh: the earlier follow-ups are not refunded again.
    await leave(h);
    expect(h.saved()?.buzzCount).toBe(5);
    h.advance(10_000);
    await comeBack(h);

    expect(h.buzz.cancelAll).toHaveBeenCalledTimes(2);
    expect(h.saved()?.buzzCount).toBe(3);
  });

  it('end cancels pending buzzes, stops pinning and emits ended with minutes', async () => {
    const h = setup();
    h.device.pinState.mockReturnValue('pinned');
    await start(h, { lock: true });
    h.advance(12 * MIN);
    h.service.onAppStateChange('background');

    await h.service.end('grown-up');

    expect(h.device.stopPinning).toHaveBeenCalledTimes(1);
    expect(h.buzz.cancelAll).toHaveBeenCalledTimes(1);
    expect(h.armedTimers()).toBe(0);
    expect(h.saved()).toBeNull();
    expect(h.service.current()).toBeNull();
    expect(h.events).toEqual([{ type: 'changed' }, { type: 'ended', reason: 'grown-up', minutes: 12 }]);

    // Nothing left to end: a no-op.
    await h.service.end('grown-up');
    expect(h.buzz.cancelAll).toHaveBeenCalledTimes(1);
    expect(h.events).toHaveLength(2);
  });

  it('returning after endsAt ends with reason time', async () => {
    const h = setup();
    await start(h, { minutes: 15 });

    await leave(h);
    h.advance(20 * MIN);
    await comeBack(h);

    expect(h.events).toContainEqual({ type: 'ended', reason: 'time', minutes: 15 });
    expect(h.saved()).toBeNull();
    expect(h.service.current()).toBeNull();
    expect(h.buzz.cancelAll).toHaveBeenCalled();
    await expect(h.service.checkExpiry()).resolves.toBe(false);
  });

  it('resume drops an expired session without an ended event and clears pinned on an active one', async () => {
    const base = { profileId: 'p1', lockRequested: true, pinned: true, buzzCount: 2 };

    const expired = setup({ ...base, startedAt: T0 - 40 * MIN, endsAt: T0 - 10 * MIN });
    await expired.service.resume();

    expect(expired.saved()).toBeNull();
    expect(expired.buzz.cancelAll).toHaveBeenCalledTimes(1);
    expect(expired.events.filter(event => event.type === 'ended')).toEqual([]);

    const session = { ...base, startedAt: T0 - 5 * MIN, endsAt: T0 + 25 * MIN };
    const active = setup(session);
    await active.service.resume();

    expect(active.saved()).toEqual({ ...session, pinned: false });
    expect(active.service.current()).toEqual({ ...session, pinned: false });
    expect(active.events.filter(event => event.type === 'ended')).toEqual([]);
  });

  it('the session cap survives a restart', async () => {
    const before = setup(null);
    await start(before, { minutes: 60 });
    await leave(before); // one shown now, two follow-ups scheduled

    // The app is killed while the child is away. The follow-ups fire anyway, and the child
    // reopens the app, which cold-starts on the saved store.
    const after = setup(before.saved(), before.now() + 200_000);
    await after.service.resume();
    expect(after.saved()?.buzzCount).toBe(3);

    // Leave and stay away until every follow-up has fired, until the cap is reached.
    for (let i = 0; i < 4; i++) {
      await leave(after);
      after.advance(180_000);
      await comeBack(after);
    }

    const buzzes = (h: Harness) => h.buzz.showNow.mock.calls.length + h.buzz.scheduleAt.mock.calls.length;
    expect(buzzes(before) + buzzes(after)).toBe(MAX_BUZZES_PER_SESSION);
    expect(after.saved()?.buzzCount).toBe(MAX_BUZZES_PER_SESSION);

    // At the cap, leaving again makes no buzz.
    const total = buzzes(after);
    await leave(after);
    expect(buzzes(after)).toBe(total);
    expect(after.service.current()).not.toBeNull();
  });

  it('pinning lifted early switches to buzz only', async () => {
    const h = setup();
    h.device.pinState.mockReturnValue('pinned');
    await start(h, { lock: true });
    expect(h.saved()?.pinned).toBe(true);

    h.device.pinState.mockReturnValue('none');
    await comeBack(h);

    expect(h.saved()?.pinned).toBe(false);
    expect(h.events).toEqual([{ type: 'changed' }, { type: 'changed' }]);
    expect(h.service.current()).not.toBeNull();

    await leave(h);
    expect(h.buzz.showNow).toHaveBeenCalledTimes(1);
  });

  it('start() ends a saved expired session first and stops its pinning', async () => {
    const old = { profileId: 'old', startedAt: T0 - 31 * MIN, endsAt: T0 - MIN, lockRequested: true, pinned: true, buzzCount: 2 };
    const h = setup(old);

    await start(h);

    expect(h.device.stopPinning).toHaveBeenCalledTimes(1);
    expect(h.buzz.cancelAll).toHaveBeenCalledTimes(1);
    expect(h.events).toEqual([{ type: 'ended', reason: 'time', minutes: 30 }, { type: 'changed' }]);
    expect(h.saved()).toMatchObject({ profileId: 'p1', pinned: false, buzzCount: 0 });
  });

  it('start() ends a running session first', async () => {
    const h = setup();
    await start(h);
    await leave(h);
    h.advance(5 * MIN);

    await start(h);

    expect(h.buzz.cancelAll).toHaveBeenCalledTimes(1);
    expect(h.events).toEqual([{ type: 'changed' }, { type: 'ended', reason: 'grown-up', minutes: 5 }, { type: 'changed' }]);
    expect(h.saved()).toMatchObject({ startedAt: h.now(), buzzCount: 0 });
  });

  it('a session the clock jumped away from is ended, not kept', async () => {
    const h = setup({ profileId: 'p1', startedAt: T0 + MIN, endsAt: T0 + 31 * MIN, lockRequested: true, pinned: true, buzzCount: 0 });

    expect(h.service.current()).toBeNull();
    await expect(h.service.checkExpiry()).resolves.toBe(true);
    expect(h.device.stopPinning).toHaveBeenCalledTimes(1);
    expect(h.events).toEqual([{ type: 'ended', reason: 'time', minutes: 0 }]);
  });

  it('a failing notification call is logged and study time carries on', async () => {
    const h = setup();
    h.buzz.showNow.mockRejectedValue(new Error('show'));
    h.buzz.scheduleAt.mockRejectedValue(new Error('schedule'));
    h.buzz.cancelAll.mockRejectedValue(new Error('cancel'));
    await start(h);

    await leave(h);
    await comeBack(h);

    expect(warn).toHaveBeenCalledWith('studyTime.showNow_failed', { error: 'Error' });
    expect(warn).toHaveBeenCalledWith('studyTime.scheduleAt_failed', { error: 'Error' });
    expect(warn).toHaveBeenCalledWith('studyTime.cancelAll_failed', { error: 'Error' });
    expect(h.service.current()).not.toBeNull();

    await expect(h.service.end('grown-up')).resolves.toBeUndefined();
    expect(h.saved()).toBeNull();
    expect(h.armedTimers()).toBe(0);
    expect(h.events).toContainEqual({ type: 'ended', reason: 'grown-up', minutes: 0 });
  });
});
