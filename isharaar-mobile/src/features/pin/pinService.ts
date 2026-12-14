/**
 * Profile PINs (Frontend Tech Doc FE-1.5 step 4).
 *
 * - 4–6 digits, hashed with PBKDF2-HMAC-SHA256 at 310,000 iterations and a per-profile salt,
 *   computed natively off the JS thread. Argon2id is the preferred upgrade once a native
 *   implementation is benchmarked on the 2 GB device; `iterations` is stored per profile so
 *   the cost can be raised without breaking existing PINs.
 * - Exponential back-off after 5 failures, persisted in learner.db so killing the app does
 *   not reset it.
 * - PINs are never stored or logged reversibly.
 */
import type { PinHash, PinRecord } from '@/data/repositories/profilesRepo';

export const PIN_ITERATIONS = 310_000;
export const FREE_ATTEMPTS = 5;
const BASE_LOCKOUT_MS = 30_000;
const MAX_LOCKOUT_MS = 60 * 60_000;
const SALT_BYTES = 16;

export function isValidPin(pin: string): boolean {
  return /^\d{4,6}$/.test(pin);
}

/** Lockout after the n-th consecutive failure: 0 for the first 5, then 30 s, 60 s, 2 min … 1 h. */
export function lockoutMsAfter(failures: number): number {
  if (failures < FREE_ATTEMPTS) {
    return 0;
  }
  return Math.min(BASE_LOCKOUT_MS * 2 ** (failures - FREE_ATTEMPTS), MAX_LOCKOUT_MS);
}

/** Compares two hex digests without an early exit on the first differing character. */
export function constantTimeEqual(a: string, b: string): boolean {
  /* eslint-disable no-bitwise -- XOR/OR accumulation is the point of a constant-time compare */
  let diff = a.length ^ b.length;
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  /* eslint-enable no-bitwise */
  return diff === 0;
}

export interface PinDeps {
  derive: (pin: string, saltHex: string, iterations: number) => Promise<string>;
  randomHex: (bytes: number) => string;
  now: () => number;
  loadRecord: (profileId: string) => Promise<PinRecord | null>;
  saveAttempts: (profileId: string, failures: number, lockedUntil: number) => Promise<void>;
}

export type VerifyResult =
  | { kind: 'ok' }
  | { kind: 'no-pin' }
  | { kind: 'wrong'; attemptsBeforeLock: number; lockedUntil: number }
  | { kind: 'locked'; lockedUntil: number };

export function createPinService(deps: PinDeps) {
  return {
    async hashNewPin(pin: string): Promise<PinHash> {
      if (!isValidPin(pin)) {
        throw new Error('PIN must be 4 to 6 digits');
      }
      const salt = deps.randomHex(SALT_BYTES);
      const hash = await deps.derive(pin, salt, PIN_ITERATIONS);
      return { hash, salt, iterations: PIN_ITERATIONS };
    },

    async verify(profileId: string, pin: string): Promise<VerifyResult> {
      const record = await deps.loadRecord(profileId);
      if (!record || record.hash === '-' || !record.salt || record.salt === '-' || record.iterations < 1) {
        return { kind: 'no-pin' };
      }
      const now = deps.now();
      if (record.lockedUntil > now) {
        return { kind: 'locked', lockedUntil: record.lockedUntil };
      }

      const hash = await deps.derive(pin, record.salt, record.iterations);
      if (constantTimeEqual(hash, record.hash)) {
        if (record.failures !== 0 || record.lockedUntil !== 0) {
          await deps.saveAttempts(profileId, 0, 0);
        }
        return { kind: 'ok' };
      }

      const failures = record.failures + 1;
      const lockMs = lockoutMsAfter(failures);
      const lockedUntil = lockMs > 0 ? deps.now() + lockMs : 0;
      await deps.saveAttempts(profileId, failures, lockedUntil);
      return { kind: 'wrong', attemptsBeforeLock: Math.max(0, FREE_ATTEMPTS - failures), lockedUntil };
    },
  };
}

export type PinService = ReturnType<typeof createPinService>;
