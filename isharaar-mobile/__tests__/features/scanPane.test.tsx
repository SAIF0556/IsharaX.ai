import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { AppState, BackHandler, type AppStateStatus } from 'react-native';
import { ScanPane } from '@/features/scanner/ScanPane';
import { initI18n } from '@/i18n';

const mockCameraProps: Array<{ isActive: boolean }> = [];
const mockDispose = jest.fn();
const mockTakeSnapshot = jest.fn();
let mockFocused = true;
let mockHasPermission = true;
let mockStatus = 'granted';
let mockStudyActive = false;
const mockRequestPermission = jest.fn();
const mockExpectLeave = jest.fn();
let appListener: ((state: AppStateStatus) => void) | null = null;
let backListener: (() => boolean) | null = null;
let mockBoxes: Array<{ id: number; text: string; x: number; y: number; width: number; height: number }> = [];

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
    useCameraPermission: () => ({ hasPermission: mockHasPermission, requestPermission: mockRequestPermission, status: mockStatus }),
  };
});
jest.mock('@/features/studyTime', () => ({
  studyTime: () => ({ expectLeave: mockExpectLeave }),
}));
jest.mock('@/features/studyTime/useStudyActive', () => ({
  useStudyActive: () => mockStudyActive,
}));
jest.mock('react-native-nitro-image', () => ({
  NitroImage: (props: Record<string, unknown>) => require('react').createElement('NitroImage', props),
}));
jest.mock('@isharaar/ocr', () => ({}));
jest.mock('@/features/scanner/useOcrFrameOutput', () => ({
  useOcrFrameOutput: () => ({ frameOutput: {}, boxes: mockBoxes, clear: jest.fn() }),
}));
jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => mockFocused,
  useFocusEffect: (cb: () => void | (() => void)) => require('react').useEffect(cb, [cb]),
}));
jest.mock('@/data/kv/settings', () => ({
  settings: { getScanScript: () => 'latin', setScanScript: jest.fn() },
}));

const mockPrefetch = jest.fn();
jest.mock('@/features/chaincard/prefetch', () => ({
  prefetchChainCard: (target: unknown) => mockPrefetch(target),
}));

const mockResolveWord = jest.fn();
jest.mock('@/features/scanner/resolveWord', () => ({
  resolveScannedWord: (text: string) => mockResolveWord(text),
}));

const mockResolveLibrary = jest.fn();
jest.mock('@/features/library/librarySigns', () => ({
  resolveLibrarySign: (text: string) => mockResolveLibrary(text),
}));

const mockWarmVideo = jest.fn(async (_id: string) => undefined);
jest.mock('@/features/library/libraryCache', () => ({
  warmVideo: (id: string) => mockWarmVideo(id),
}));

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.useFakeTimers();
  mockCameraProps.length = 0;
  mockFocused = true;
  mockHasPermission = true;
  mockStatus = 'granted';
  mockStudyActive = false;
  mockRequestPermission.mockReset();
  mockExpectLeave.mockReset();
  appListener = null;
  backListener = null;
  mockBoxes = [];
  mockDispose.mockReset();
  mockTakeSnapshot.mockReset().mockResolvedValue({ dispose: mockDispose });
  mockPrefetch.mockReset();
  mockResolveWord.mockReset();
  mockResolveLibrary.mockReset();
  mockWarmVideo.mockReset().mockResolvedValue(undefined);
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

const tapAt = async (x: number, y: number) => {
  const surface = screen.getByTestId('scanner-surface');
  await fireEvent(surface, 'pressIn', { nativeEvent: { locationX: x, locationY: y } });
  await act(async () => {
    await Promise.resolve();
  });
  await fireEvent(surface, 'press');
};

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

  it('pauses the camera when paused prop is true', async () => {
    await render(<ScanPane onOpenWord={jest.fn()} onOpenLibrarySign={jest.fn()} paused />);
    expect(latestCameraActive()).toBe(false);
  });
});

describe('ScanPane tap routing', () => {
  beforeEach(() => {
    mockBoxes = [{ id: 1, text: 'Photosynthesis,', x: 20, y: 20, width: 120, height: 40 }];
  });

  it('opens the library ISL sign popup when contentDb misses but library.db has a sign', async () => {
    const video = { id: 42, title: 'Photosynthesis', lang: 'en', variant: 1, driveId: 'drive-photo-1', bytes: 1000, inBooks: true, gloss: '' };
    mockResolveWord.mockResolvedValue({ kind: 'notFound', text: 'photosynthesis' });
    mockResolveLibrary.mockResolvedValue({ videos: [video] });

    const onOpenWord = jest.fn();
    const onOpenLibrarySign = jest.fn();
    await render(<ScanPane onOpenWord={onOpenWord} onOpenLibrarySign={onOpenLibrarySign} />);

    await tapAt(50, 35);

    expect(mockWarmVideo).toHaveBeenCalledWith('drive-photo-1');
    expect(onOpenLibrarySign).toHaveBeenCalledWith({
      text: 'Photosynthesis',
      videos: [video],
      viaEnglish: undefined,
    });
    expect(onOpenWord).not.toHaveBeenCalled();
  });

  it('opens ChainCard when the word exists in contentDb', async () => {
    mockResolveWord.mockResolvedValue({ kind: 'word', wordId: 'w1' });
    mockResolveLibrary.mockResolvedValue({ videos: [{ id: 1, title: 'Plant', lang: 'en', variant: 1, driveId: 'd1', bytes: 100, inBooks: true, gloss: '' }] });

    const onOpenWord = jest.fn();
    const onOpenLibrarySign = jest.fn();
    await render(<ScanPane onOpenWord={onOpenWord} onOpenLibrarySign={onOpenLibrarySign} />);

    await tapAt(50, 35);

    expect(mockPrefetch).toHaveBeenCalledWith({ kind: 'word', wordId: 'w1' });
    expect(onOpenWord).toHaveBeenCalledWith({ kind: 'word', wordId: 'w1' });
    expect(onOpenLibrarySign).not.toHaveBeenCalled();
  });

  it('falls back to ChainCard notFound fingerspelling when neither database has the word', async () => {
    mockResolveWord.mockResolvedValue({ kind: 'notFound', text: 'photosynthesis' });
    mockResolveLibrary.mockResolvedValue(null);

    const onOpenWord = jest.fn();
    const onOpenLibrarySign = jest.fn();
    await render(<ScanPane onOpenWord={onOpenWord} onOpenLibrarySign={onOpenLibrarySign} />);

    await tapAt(50, 35);

    expect(mockPrefetch).toHaveBeenCalledWith({ kind: 'notFound', text: 'photosynthesis' });
    expect(onOpenWord).toHaveBeenCalledWith({ kind: 'notFound', text: 'photosynthesis' });
    expect(onOpenLibrarySign).not.toHaveBeenCalled();
  });
});

describe('ScanPane camera permission during study time', () => {
  it('scanner hides Open settings during study time and marks an expected leave before asking for the camera', async () => {
    mockStudyActive = true;
    mockHasPermission = false;
    mockStatus = 'denied';
    const view = await render(<ScanPane onOpenWord={jest.fn()} />);
    expect(screen.queryByLabelText('Open settings')).toBeNull();

    mockStatus = 'not-determined';
    await view.rerender(<ScanPane onOpenWord={jest.fn()} />);
    await fireEvent.press(screen.getByTestId('scanner-allow'));
    expect(mockExpectLeave).toHaveBeenCalledTimes(1);
    expect(mockExpectLeave.mock.invocationCallOrder[0]!).toBeLessThan(mockRequestPermission.mock.invocationCallOrder[0]!);
  });
});
