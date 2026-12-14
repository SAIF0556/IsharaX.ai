import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { AppState, BackHandler, type AppStateStatus } from 'react-native';
import { ScanPane } from '@/features/scanner/ScanPane';
import { initI18n } from '@/i18n';

const mockCameraProps: Array<{ isActive: boolean }> = [];
const mockDispose = jest.fn();
const mockTakeSnapshot = jest.fn();
let mockFocused = true;
let appListener: ((state: AppStateStatus) => void) | null = null;
let backListener: (() => boolean) | null = null;

jest.mock('react-native-vision-camera', () => {
  const ReactMod = require('react');
  const Camera = ReactMod.forwardRef((props: { isActive: boolean }, ref: React.Ref<unknown>) => {
    mockCameraProps.push(props);
    ReactMod.useImperativeHandle(ref, () => ({
      takeSnapshot: (...args: unknown[]) => mockTakeSnapshot(...args),
      focusTo: jest.fn().mockResolvedValue(undefined),
    }));
    return ReactMod.createElement('Camera', { testID: 'mock-camera', isActive: props.isActive });
  });
  return {
    Camera,
    useCameraPermission: () => ({ hasPermission: true, requestPermission: jest.fn(), status: 'granted' }),
  };
});
jest.mock('react-native-nitro-image', () => ({
  NitroImage: (props: Record<string, unknown>) => require('react').createElement('NitroImage', props),
}));
jest.mock('@isharaar/ocr', () => ({}));
jest.mock('@/features/scanner/useOcrFrameOutput', () => ({
  useOcrFrameOutput: () => ({ frameOutput: {}, boxes: [], clear: jest.fn() }),
}));
jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => mockFocused,
  useFocusEffect: (cb: () => void | (() => void)) => require('react').useEffect(cb, [cb]),
}));
jest.mock('@/data/kv/settings', () => ({
  settings: { getScanScript: () => 'latin', setScanScript: jest.fn() },
}));
jest.mock('@/features/chaincard/prefetch', () => ({ prefetchChainCard: jest.fn() }));
jest.mock('@/features/scanner/resolveWord', () => ({ resolveScannedWord: jest.fn() }));

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.useFakeTimers();
  mockCameraProps.length = 0;
  mockFocused = true;
  appListener = null;
  backListener = null;
  mockDispose.mockReset();
  mockTakeSnapshot.mockReset().mockResolvedValue({ dispose: mockDispose });
  Object.defineProperty(AppState, 'currentState', { value: 'active', configurable: true });
  jest.spyOn(AppState, 'addEventListener').mockImplementation((_type, fn) => {
    appListener = fn as (state: AppStateStatus) => void;
    return { remove: jest.fn() } as never;
  });
  jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_ev, fn) => {
    backListener = fn as () => boolean;
    return { remove: jest.fn() } as never;
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

const latestCameraActive = () => mockCameraProps[mockCameraProps.length - 1]?.isActive;

describe('ScanPane lifecycle', () => {
  it('pauses camera on blur, background, 60s idle, freeze, and back press, and disposes snapshots', async () => {
    mockFocused = true;
    const view = await render(<ScanPane onOpenWord={jest.fn()} />);
    expect(latestCameraActive()).toBe(true);

    // Blur pauses the camera.
    mockFocused = false;
    await view.rerender(<ScanPane onOpenWord={jest.fn()} />);
    expect(latestCameraActive()).toBe(false);

    mockFocused = true;
    await view.rerender(<ScanPane onOpenWord={jest.fn()} />);
    expect(latestCameraActive()).toBe(true);

    // Backgrounding pauses it.
    await act(async () => {
      appListener?.('background');
    });
    expect(latestCameraActive()).toBe(false);
    await act(async () => {
      appListener?.('active');
    });
    expect(latestCameraActive()).toBe(true);

    // 60s idle timer sleeps the camera.
    await act(async () => {
      jest.advanceTimersByTime(65_000);
    });
    expect(latestCameraActive()).toBe(false);

    // Wake back up, then hardware back sleeps it and returns true.
    await fireEvent.press(screen.getByTestId('scanner-wake'));
    expect(latestCameraActive()).toBe(true);
    let handled = false;
    await act(async () => {
      handled = backListener?.() ?? false;
    });
    expect(handled).toBe(true);
    expect(latestCameraActive()).toBe(false);

    // Wake again, freeze with snapshot, then unmount disposes snapshot.
    await fireEvent.press(screen.getByTestId('scanner-wake'));
    await fireEvent.press(screen.getByTestId('scanner-freeze'));
    await act(async () => {});
    expect(latestCameraActive()).toBe(false);

    await fireEvent.press(screen.getByTestId('scanner-freeze'));
    expect(mockDispose).toHaveBeenCalledTimes(1);

    await fireEvent.press(screen.getByTestId('scanner-freeze'));
    await act(async () => {});
    await view.unmount();
    expect(mockDispose).toHaveBeenCalledTimes(2);
  });
});
