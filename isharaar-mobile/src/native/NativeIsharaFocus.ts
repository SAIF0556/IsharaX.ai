/**
 * Codegen spec for the app-local TurboModule implemented in
 * android/app/src/main/java/org/isharaar/focus/IsharaFocusModule.kt.
 *
 * Do not import this file from features. Use `@/lib/focus` instead, which maps the pin state,
 * logs native errors and returns safe values when the native side fails.
 */
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  /** Asks Android to pin the app (`Activity.startLockTask`). The phone shows its own pin prompt. */
  startPinning(): void;
  /** Unpins the app (`Activity.stopLockTask`). Does nothing when the app is not pinned. */
  stopPinning(): void;
  /** `ActivityManager.lockTaskModeState`: 'none' | 'pinned' | 'locked'. */
  getPinState(): string;
  /** True when the phone has a screen lock (PIN, pattern or password). */
  isDeviceSecure(): boolean;
  /** True when the screen is on (`PowerManager.isInteractive`). */
  isScreenOn(): boolean;
  /** True while the phone rings or a call (phone or VoIP) is in progress. */
  isInCall(): boolean;
  /**
   * Shows the phone's own confirm-credential screen (keyguard) as a grown-up check.
   * Resolves true when it is passed, false when it is cancelled, fails or cannot be shown.
   */
  confirmDeviceCredential(title: string, description: string): Promise<boolean>;
  /** Resolves after `ms` on a native timer, which keeps running while the app is in the background. */
  delay(ms: number): Promise<void>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('IsharaFocus');
