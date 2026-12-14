/// <reference types="node" />
import { pbkdf2Sync, randomBytes } from 'crypto';
import type { PinRecord } from '@/data/repositories/profilesRepo';
import {
  constantTimeEqual,
  createPinService,
  FREE_ATTEMPTS,
  isValidPin,
  lockoutMsAfter,
  PIN_ITERATIONS,
} from '@/features/pin/pinService';

function makeService(initial: Partial<PinRecord> | null = null) {
  let now = 1_000_000;
  let record: PinRecord | null = null;
  const derive = jest.fn(async (pin: string, salt: string, iterations: number) =>
    // Low cost for speed; the real cost is asserted separately below.
    pbkdf2Sync(pin, Buffer.from(salt, 'hex'), Math.min(iterations, 1000), 32, 'sha256').toString('hex'),
  );
  const service = createPinService({
    derive,
    randomHex: bytes => randomBytes(bytes).toString('hex'),
    now: () => now,
    loadRecord: async () => record,
    saveAttempts: async (_id, failures, lockedUntil) => {
      if (record) {
        record = { ...record, failures, lockedUntil };
      }
    },
  });
  return {
    service,
    derive,
    advance: (ms: number) => {
      now += ms;
    },
    async setPin(pin: string) {
      const hash = await service.hashNewPin(pin);
      record = { ...hash, failures: 0, lockedUntil: 0, ...initial };
    },
    get record() {
      return record;
    },
  };
}

describe('PIN rules', () => {
  it.each([
    ['1234', true],
    ['123456', true],
    ['123', false],
    ['1234567', false],
    ['12a4', false],
    ['', false],
  ])('isValidPin(%s) = %s', (pin, valid) => {
    expect(isValidPin(pin)).toBe(valid);
  });

  it('uses ≥ 310k PBKDF2 iterations and a fresh 16-byte salt per PIN', async () => {
    const t = makeService();
    const a = await t.service.hashNewPin('2468');
    const b = await t.service.hashNewPin('2468');
    expect(a.iterations).toBeGreaterThanOrEqual(310_000);
    expect(a.iterations).toBe(PIN_ITERATIONS);
    expect(a.salt).toHaveLength(32);
    expect(a.salt).not.toBe(b.salt);
    expect(a.hash).not.toBe(b.hash);
    expect(a.hash).not.toContain('2468');
  });

  it('refuses to hash an invalid PIN', async () => {
    await expect(makeService().service.hashNewPin('12')).rejects.toThrow();
  });

  it('back-off: free attempts, then 30 s doubling, capped at 1 h', () => {
    expect(lockoutMsAfter(FREE_ATTEMPTS - 1)).toBe(0);
    expect(lockoutMsAfter(FREE_ATTEMPTS)).toBe(30_000);
    expect(lockoutMsAfter(FREE_ATTEMPTS + 1)).toBe(60_000);
    expect(lockoutMsAfter(FREE_ATTEMPTS + 2)).toBe(120_000);
    expect(lockoutMsAfter(50)).toBe(60 * 60_000);
  });

  it('constantTimeEqual compares full strings', () => {
    expect(constantTimeEqual('abcd', 'abcd')).toBe(true);
    expect(constantTimeEqual('abcd', 'abce')).toBe(false);
    expect(constantTimeEqual('abc', 'abcd')).toBe(false);
  });
});

describe('PIN gate verification', () => {
  it('accepts the right PIN', async () => {
    const t = makeService();
    await t.setPin('2468');
    await expect(t.service.verify('p', '2468')).resolves.toEqual({ kind: 'ok' });
  });

  it('reports no-pin for profiles without one', async () => {
    await expect(makeService().service.verify('p', '0000')).resolves.toEqual({ kind: 'no-pin' });
  });

  it('reports no-pin without calling derive when the NO_PIN marker is loaded', async () => {
    const derive = jest.fn();
    const service = createPinService({
      derive,
      randomHex: bytes => randomBytes(bytes).toString('hex'),
      now: () => 1_000,
      loadRecord: async () => ({ hash: '-', salt: '-', iterations: 0, failures: 0, lockedUntil: 0 }),
      saveAttempts: jest.fn(),
    });
    await expect(service.verify('p', '0000')).resolves.toEqual({ kind: 'no-pin' });
    expect(derive).not.toHaveBeenCalled();
  });

  it('locks after 5 wrong tries and does not even hash while locked', async () => {
    const t = makeService();
    await t.setPin('2468');
    for (let i = 1; i < FREE_ATTEMPTS; i++) {
      await expect(t.service.verify('p', '0000')).resolves.toMatchObject({ kind: 'wrong', lockedUntil: 0 });
    }
    const fifth = await t.service.verify('p', '0000');
    expect(fifth).toMatchObject({ kind: 'wrong', attemptsBeforeLock: 0 });
    expect(t.record?.lockedUntil).toBeGreaterThan(0);

    t.derive.mockClear();
    await expect(t.service.verify('p', '2468')).resolves.toMatchObject({ kind: 'locked' });
    expect(t.derive).not.toHaveBeenCalled();
  });

  it('unlocks after the lockout and resets the failure counter on success', async () => {
    const t = makeService();
    await t.setPin('2468');
    for (let i = 0; i < FREE_ATTEMPTS; i++) {
      await t.service.verify('p', '0000');
    }
    t.advance(lockoutMsAfter(FREE_ATTEMPTS) + 1);
    await expect(t.service.verify('p', '2468')).resolves.toEqual({ kind: 'ok' });
    expect(t.record).toMatchObject({ failures: 0, lockedUntil: 0 });
  });

  it('keeps the back-off state that was persisted before a restart', async () => {
    const t = makeService({ failures: FREE_ATTEMPTS, lockedUntil: 2_000_000 });
    await t.setPin('2468');
    await expect(t.service.verify('p', '2468')).resolves.toEqual({ kind: 'locked', lockedUntil: 2_000_000 });
  });
});
