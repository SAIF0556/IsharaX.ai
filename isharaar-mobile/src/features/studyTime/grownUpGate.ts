/**
 * The grown-up check used while study time runs. A phone with a screen lock is asked to confirm
 * it; a phone without one asks for the 4-digit PIN the parent chose when starting study time.
 * That PIN is held in memory only: never saved, logged or passed through navigation, so after a
 * restart there is no way to check and the child waits for study time to end.
 */
import { constantTimeEqual, lockoutMsAfter } from '@/features/pin/pinService';
import type { StudyDevice } from '@/lib/focus';

/** What a grown-up is needed for while study time runs. */
export type GuardedAction = 'ParentArea' | 'SwitchLearner' | 'AddLearner';

export interface GrownUpGateDeps {
  device: Pick<StudyDevice, 'isDeviceSecure' | 'confirmDeviceCredential'>;
  /** Read at check time, so the phone's screen follows the current UI language. */
  text: () => { title: string; body: string };
  /** Runs right before the phone's own confirm screen takes the app to the background. */
  onBeforeConfirm?: () => void;
  now?: () => number;
}

export function createGrownUpGate(deps: GrownUpGateDeps) {
  const now = deps.now ?? Date.now;
  let sessionPin: string | null = null;
  let failures = 0;
  let lockedUntil = 0;

  function reset(pin: string | null): void {
    sessionPin = pin;
    failures = 0;
    lockedUntil = 0;
  }

  return {
    setSessionPin(pin: string): void {
      if (!/^\d{4}$/.test(pin)) {
        throw new Error('PIN must be 4 digits');
      }
      reset(pin);
    },

    clearSessionPin(): void {
      reset(null);
    },

    async check(): Promise<'passed' | 'failed' | 'needs-pin' | 'no-way'> {
      if (deps.device.isDeviceSecure()) {
        const { title, body } = deps.text();
        deps.onBeforeConfirm?.();
        return (await deps.device.confirmDeviceCredential(title, body)) ? 'passed' : 'failed';
      }
      return sessionPin === null ? 'no-way' : 'needs-pin';
    },

    /** Too many wrong tries lock the check, and even the right PIN waits it out. */
    verifyPin(pin: string): { ok: true } | { ok: false; lockedUntil: number } {
      if (lockedUntil > now()) {
        return { ok: false, lockedUntil };
      }
      if (sessionPin !== null && constantTimeEqual(pin, sessionPin)) {
        failures = 0;
        lockedUntil = 0;
        return { ok: true };
      }
      failures += 1;
      const lockMs = lockoutMsAfter(failures);
      lockedUntil = lockMs > 0 ? now() + lockMs : 0;
      return { ok: false, lockedUntil };
    },
  };
}

export type GrownUpGate = ReturnType<typeof createGrownUpGate>;
