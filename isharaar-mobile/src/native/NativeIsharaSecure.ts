/**
 * Codegen spec for the app-local TurboModule implemented in
 * android/app/src/main/java/org/isharaar/keystore/IsharaSecureModule.kt.
 *
 * Do not import this file from features. Use `@/lib/secure` instead, which adds
 * typed errors and keeps the native surface in one place.
 */
import type { TurboModule } from 'react-native';
import { TurboModuleRegistry } from 'react-native';

export type DeviceProfile = {
  totalRamBytes: number;
  isLowRamDevice: boolean;
  sdkInt: number;
  maxHardwareDecoders: number;
};

export interface Spec extends TurboModule {
  /**
   * Resolves with the SQLCipher raw-key literal (`x'<64 hex>'`) for learner.db.
   * Rejects with code `E_KEY_LOST` when a wrapped key exists but cannot be unwrapped.
   */
  getDbKey(): Promise<string>;
  /** Deletes the wrapped key and its Keystore entry ("fresh start"). */
  resetDbKey(): Promise<void>;
  /** PBKDF2-HMAC-SHA256 on a background thread. Returns the derived key as hex. */
  hashPin(pin: string, saltHex: string, iterations: number): Promise<string>;
  /** Cryptographically secure random bytes as hex. */
  randomHex(byteCount: number): string;
  getDeviceProfile(): DeviceProfile;
  /** PowerManager thermal status (0 = none … 6 = shutdown). Always 0 below API 29. */
  getThermalStatus(): number;
  /** Build flavour from BuildConfig.ISHARA_ENV: 'dev' | 'pilot' | 'prod'. */
  getBuildEnv(): string;
  /** Android versionCode (BuildConfig.VERSION_CODE). Goes up with every Play upload. */
  getBuildNumber(): number;
  /** True when the phone has a working internet connection right now. Sends no traffic. */
  isOnline(): boolean;
  /**
   * Lets the screen turn to landscape (true) or locks it back to portrait (false). The manifest
   * keeps the app in portrait; only full-screen sign playback asks for landscape.
   */
  setLandscapeAllowed(allowed: boolean): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('IsharaSecure');
