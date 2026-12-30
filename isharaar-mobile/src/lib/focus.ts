/**
 * Typed wrapper around the IsharaFocus TurboModule (study time: app pinning, screen and call
 * state, the phone's own unlock screen as a grown-up check, and a delay that runs in the background). Features import this, never the spec.
 *
 * A native failure never reaches the caller: each method logs it and returns a safe value.
 */
import { errorField, log } from '@/lib/logger';
import NativeIsharaFocus from '@/native/NativeIsharaFocus';

export type PinState = 'none' | 'pinned' | 'locked';

export interface StudyDevice {
  startPinning(): void;
  stopPinning(): void;
  pinState(): PinState;
  isDeviceSecure(): boolean;
  isScreenOn(): boolean;
  isInCall(): boolean;
  confirmDeviceCredential(title: string, description: string): Promise<boolean>;
  /** Waits `ms`, also while the app is in the background. Never rejects. */
  delay(ms: number): Promise<void>;
}

function toPinState(value: string): PinState {
  return value === 'pinned' || value === 'locked' ? value : 'none';
}

function safely<T>(method: string, fallback: T, call: () => T): T {
  try {
    return call();
  } catch (error) {
    log.warn(`focus.${method}_failed`, { error: errorField(error) });
    return fallback;
  }
}

export const focusDevice: StudyDevice = {
  startPinning() {
    safely('startPinning', undefined, () => NativeIsharaFocus.startPinning());
  },
  stopPinning() {
    safely('stopPinning', undefined, () => NativeIsharaFocus.stopPinning());
  },
  pinState() {
    return safely<PinState>('pinState', 'none', () => toPinState(NativeIsharaFocus.getPinState()));
  },
  isDeviceSecure() {
    return safely('isDeviceSecure', false, () => NativeIsharaFocus.isDeviceSecure());
  },
  isScreenOn() {
    return safely('isScreenOn', true, () => NativeIsharaFocus.isScreenOn());
  },
  isInCall() {
    return safely('isInCall', false, () => NativeIsharaFocus.isInCall());
  },
  async confirmDeviceCredential(title, description) {
    try {
      return await NativeIsharaFocus.confirmDeviceCredential(title, description);
    } catch (error) {
      log.warn('focus.confirmDeviceCredential_failed', { error: errorField(error) });
      return false;
    }
  },
  async delay(ms) {
    try {
      await NativeIsharaFocus.delay(ms);
    } catch (error) {
      log.warn('focus.delay_failed', { error: errorField(error) });
      await new Promise<void>(resolve => setTimeout(resolve, ms));
    }
  },
};

/**
 * Timers on the device delay. React Native pauses JS timers while the app is in the background, so
 * study time, which has to buzz a child who has left, cannot use `setTimeout`.
 */
export function createBackgroundTimers(device: Pick<StudyDevice, 'delay'>) {
  return {
    setTimer(fn: () => void, ms: number): unknown {
      const handle = { cancelled: false };
      device.delay(ms).then(() => {
        if (!handle.cancelled) {
          fn();
        }
      });
      return handle;
    },
    clearTimer(handle: unknown): void {
      (handle as { cancelled: boolean }).cancelled = true;
    },
    sleep(ms: number): Promise<void> {
      return device.delay(ms);
    },
  };
}
