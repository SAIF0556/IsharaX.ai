/**
 * Typed wrapper around the IsharaSecure TurboModule. Features import this, never the spec.
 *
 * Nothing in this file may log its inputs or outputs: they are key material, PINs or hashes.
 */
import NativeIsharaSecure, { type DeviceProfile } from '@/native/NativeIsharaSecure';

export type { DeviceProfile };

/** The wrapped learner.db key exists but the Keystore can no longer unwrap it. */
export class KeyLostError extends Error {
  readonly code = 'E_KEY_LOST';
  constructor() {
    super('The learner database key is no longer available on this device.');
    this.name = 'KeyLostError';
  }
}

function hasCode(error: unknown, code: string): boolean {
  return typeof error === 'object' && error !== null && (error as { code?: unknown }).code === code;
}

/** SQLCipher raw-key literal for learner.db. Throws {@link KeyLostError} after Keystore loss. */
export async function getLearnerDbKey(): Promise<string> {
  try {
    return await NativeIsharaSecure.getDbKey();
  } catch (error) {
    if (hasCode(error, 'E_KEY_LOST')) {
      throw new KeyLostError();
    }
    throw error;
  }
}

export function resetLearnerDbKey(): Promise<void> {
  return NativeIsharaSecure.resetDbKey();
}

export function pbkdf2Sha256Hex(secret: string, saltHex: string, iterations: number): Promise<string> {
  return NativeIsharaSecure.hashPin(secret, saltHex, iterations);
}

export function randomHex(byteCount: number): string {
  return NativeIsharaSecure.randomHex(byteCount);
}

export function getDeviceProfile(): DeviceProfile {
  return NativeIsharaSecure.getDeviceProfile();
}

/** Android PowerManager thermal status: 0 none, 1 light, 2 moderate, 3 severe, 4+ critical. */
export function getThermalStatus(): number {
  return NativeIsharaSecure.getThermalStatus();
}

export type BuildEnv = 'dev' | 'pilot' | 'prod';

/** Build flavour (Frontend Tech Doc §5). Unknown values are treated as prod: the strictest. */
export function getBuildEnv(): BuildEnv {
  const env = NativeIsharaSecure.getBuildEnv();
  return env === 'dev' || env === 'pilot' ? env : 'prod';
}

/** Android versionCode. Goes up with every Play upload. */
export function getBuildNumber(): number {
  return NativeIsharaSecure.getBuildNumber();
}

/** True when the phone reports a working internet connection. Sends no traffic. */
export function isOnline(): boolean {
  return NativeIsharaSecure.isOnline();
}

/** Allows landscape (true) or locks the screen back to portrait (false). Full-screen signs only. */
export function setLandscapeAllowed(allowed: boolean): void {
  NativeIsharaSecure.setLandscapeAllowed(allowed);
}
