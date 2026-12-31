/// <reference types="node" />
import fs from 'fs';
import { createBackgroundTimers, focusDevice } from '@/lib/focus';

type NativeFocusMock = Record<
  | 'startPinning'
  | 'stopPinning'
  | 'getPinState'
  | 'isDeviceSecure'
  | 'isScreenOn'
  | 'isInCall'
  | 'confirmDeviceCredential'
  | 'delay',
  jest.Mock
>;

const native = jest.requireMock<{ default: NativeFocusMock }>('@/native/NativeIsharaFocus').default;

describe('focusDevice', () => {
  it('maps native pin states and unknown values', () => {
    native.getPinState.mockReturnValueOnce('pinned');
    expect(focusDevice.pinState()).toBe('pinned');
    native.getPinState.mockReturnValueOnce('locked');
    expect(focusDevice.pinState()).toBe('locked');
    native.getPinState.mockReturnValueOnce('none');
    expect(focusDevice.pinState()).toBe('none');
    native.getPinState.mockReturnValueOnce('weird');
    expect(focusDevice.pinState()).toBe('none');
  });

  it('passes native values through', async () => {
    expect(focusDevice.isDeviceSecure()).toBe(true);
    expect(focusDevice.isScreenOn()).toBe(true);
    expect(focusDevice.isInCall()).toBe(false);
    await expect(focusDevice.confirmDeviceCredential('t', 'd')).resolves.toBe(true);
    expect(native.confirmDeviceCredential).toHaveBeenLastCalledWith('t', 'd');
    focusDevice.startPinning();
    focusDevice.stopPinning();
    expect(native.startPinning).toHaveBeenCalled();
    expect(native.stopPinning).toHaveBeenCalled();
  });

  it('falls back to safe values when native throws', async () => {
    native.isScreenOn.mockImplementationOnce(() => {
      throw new Error('x');
    });
    expect(focusDevice.isScreenOn()).toBe(true);
    native.isInCall.mockImplementationOnce(() => {
      throw new Error('x');
    });
    expect(focusDevice.isInCall()).toBe(false);
    native.isDeviceSecure.mockImplementationOnce(() => {
      throw new Error('x');
    });
    expect(focusDevice.isDeviceSecure()).toBe(false);
    native.getPinState.mockImplementationOnce(() => {
      throw new Error('x');
    });
    expect(focusDevice.pinState()).toBe('none');
    native.startPinning.mockImplementationOnce(() => {
      throw new Error('x');
    });
    expect(() => focusDevice.startPinning()).not.toThrow();
    native.stopPinning.mockImplementationOnce(() => {
      throw new Error('x');
    });
    expect(() => focusDevice.stopPinning()).not.toThrow();
    native.confirmDeviceCredential.mockRejectedValueOnce(new Error('x'));
    await expect(focusDevice.confirmDeviceCredential('t', 'd')).resolves.toBe(false);
    native.confirmDeviceCredential.mockImplementationOnce(() => {
      throw new Error('x');
    });
    await expect(focusDevice.confirmDeviceCredential('t', 'd')).resolves.toBe(false);
  });

  it('registers the package in MainApplication', () => {
    const src = fs.readFileSync('android/app/src/main/java/org/isharaar/app/MainApplication.kt', 'utf8');
    expect(src).toContain('add(IsharaFocusPackage())');
  });
});

/** A device delay the test settles by hand, standing in for the native timer. */
function manualDelay() {
  let finish: () => void = () => undefined;
  const delay = jest.fn(
    (_ms: number) =>
      new Promise<void>(resolve => {
        finish = resolve;
      }),
  );
  const elapse = async () => {
    finish();
    await Promise.resolve();
  };
  return { delay, elapse };
}

describe('createBackgroundTimers', () => {
  it('createBackgroundTimers runs the callback after the device delay', async () => {
    const { delay, elapse } = manualDelay();
    const fn = jest.fn();
    createBackgroundTimers({ delay }).setTimer(fn, 3000);
    expect(delay).toHaveBeenCalledWith(3000);
    expect(fn).not.toHaveBeenCalled();
    await elapse();
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it('createBackgroundTimers does not run a cleared callback', async () => {
    const { delay, elapse } = manualDelay();
    const fn = jest.fn();
    const timers = createBackgroundTimers({ delay });
    timers.clearTimer(timers.setTimer(fn, 3000));
    await elapse();
    expect(fn).not.toHaveBeenCalled();
  });

  it('createBackgroundTimers sleep waits on the device delay', async () => {
    const { delay, elapse } = manualDelay();
    const done = jest.fn();
    const sleeping = createBackgroundTimers({ delay }).sleep(250).then(done);
    expect(delay).toHaveBeenCalledWith(250);
    await Promise.resolve();
    expect(done).not.toHaveBeenCalled();
    await elapse();
    await sleeping;
    expect(done).toHaveBeenCalledTimes(1);
  });
});

describe('focusDevice.delay', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('waits on the native delay', async () => {
    native.delay.mockResolvedValueOnce(undefined);
    await expect(focusDevice.delay(3000)).resolves.toBeUndefined();
    expect(native.delay).toHaveBeenLastCalledWith(3000);
  });

  it('focusDevice.delay falls back to a JS timer when the native call fails', async () => {
    jest.useFakeTimers();
    const failures = [
      () => native.delay.mockRejectedValueOnce(new Error('x')),
      () =>
        native.delay.mockImplementationOnce(() => {
          throw new Error('x');
        }),
    ];
    for (const fail of failures) {
      fail();
      const done = jest.fn();
      const waiting = focusDevice.delay(3000).then(done);
      await jest.advanceTimersByTimeAsync(2999);
      expect(done).not.toHaveBeenCalled();
      await jest.advanceTimersByTimeAsync(1);
      await waiting;
      expect(done).toHaveBeenCalledTimes(1);
    }
  });
});
