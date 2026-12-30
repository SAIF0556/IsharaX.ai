/**
 * Typed wrapper around the IsharaFocus TurboModule (study time: app pinning, screen and call
 * state, and the phone's own unlock screen as a grown-up check). Features import this, never the spec.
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
};
