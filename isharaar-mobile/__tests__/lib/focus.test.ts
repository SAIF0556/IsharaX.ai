/// <reference types="node" />
import fs from 'fs';
import { focusDevice } from '@/lib/focus';

type NativeFocusMock = Record<
  | 'startPinning'
  | 'stopPinning'
  | 'getPinState'
  | 'isDeviceSecure'
  | 'isScreenOn'
  | 'isInCall'
  | 'confirmDeviceCredential',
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
