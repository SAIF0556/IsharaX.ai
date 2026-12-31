import { createGrownUpGate } from '@/features/studyTime/grownUpGate';
import { FREE_ATTEMPTS, lockoutMsAfter } from '@/features/pin/pinService';

function setup(o: { secure?: boolean; confirmed?: boolean } = {}) {
  let clock = 1_000;
  const calls: string[] = [];
  const device = {
    isDeviceSecure: jest.fn(() => o.secure ?? false),
    confirmDeviceCredential: jest.fn(async () => {
      calls.push('confirm');
      return o.confirmed ?? true;
    }),
  };
  const gate = createGrownUpGate({
    device,
    text: () => ({ title: 'T', body: 'B' }),
    onBeforeConfirm: () => calls.push('before'),
    now: () => clock,
  });
  return {
    gate,
    device,
    calls,
    advance: (ms: number) => {
      clock += ms;
    },
    now: () => clock,
  };
}

describe('grownUpGate', () => {
  it("secure device passes or fails on the phone's own check", async () => {
    const pass = setup({ secure: true, confirmed: true });
    await expect(pass.gate.check()).resolves.toBe('passed');
    expect(pass.device.confirmDeviceCredential).toHaveBeenCalledWith('T', 'B');

    const fail = setup({ secure: true, confirmed: false });
    fail.gate.setSessionPin('1234');
    await expect(fail.gate.check()).resolves.toBe('failed');
  });

  it("calls onBeforeConfirm before the phone's check", async () => {
    const { gate, calls } = setup({ secure: true });
    await gate.check();
    expect(calls).toEqual(['before', 'confirm']);
  });

  it('insecure device with a session PIN needs the PIN', async () => {
    const { gate, calls, device } = setup();
    gate.setSessionPin('1234');
    await expect(gate.check()).resolves.toBe('needs-pin');
    expect(device.confirmDeviceCredential).not.toHaveBeenCalled();
    expect(calls).toEqual([]);
  });

  it('no-way after restart', async () => {
    await expect(setup().gate.check()).resolves.toBe('no-way');
  });

  it('a cleared PIN is gone', async () => {
    const { gate } = setup();
    gate.setSessionPin('1234');
    gate.clearSessionPin();
    await expect(gate.check()).resolves.toBe('no-way');
    expect(gate.verifyPin('1234')).toEqual({ ok: false, lockedUntil: 0 });
  });

  it('wrong PINs lock out after FREE_ATTEMPTS, and the right PIN is refused while locked', () => {
    const { gate, advance, now } = setup();
    gate.setSessionPin('1234');
    for (let i = 1; i < FREE_ATTEMPTS; i++) {
      expect(gate.verifyPin('0000')).toEqual({ ok: false, lockedUntil: 0 });
    }
    const lockedUntil = now() + lockoutMsAfter(FREE_ATTEMPTS);
    expect(gate.verifyPin('0000')).toEqual({ ok: false, lockedUntil });
    expect(gate.verifyPin('1234')).toEqual({ ok: false, lockedUntil });

    advance(lockoutMsAfter(FREE_ATTEMPTS));
    expect(gate.verifyPin('1234')).toEqual({ ok: true });
    // A right PIN starts the count again.
    expect(gate.verifyPin('0000')).toEqual({ ok: false, lockedUntil: 0 });
  });

  it('setSessionPin rejects anything but 4 digits', () => {
    const { gate } = setup();
    for (const bad of ['', '123', '12345', '12a4', ' 1234', '1234\n']) {
      expect(() => gate.setSessionPin(bad)).toThrow();
    }
    expect(() => gate.setSessionPin('0000')).not.toThrow();
  });
});
