import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { ScanPane } from '@/features/scanner/ScanPane';
import { initI18n } from '@/i18n';

let mockCameraActiveHistory: boolean[] = [];
let mockBoxes: Array<{ id: number; text: string; x: number; y: number; width: number; height: number }> = [];

jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => true,
  useFocusEffect: (cb: () => void) => require('react').useEffect(cb, [cb]),
}));

jest.mock('react-native-vision-camera', () => {
  const ReactActual = require('react');
  return {
    useCameraPermission: () => ({ hasPermission: true, requestPermission: jest.fn(), status: 'granted' }),
    Camera: ReactActual.forwardRef(function MockCamera({ isActive }: { isActive: boolean }, _ref: unknown) {
      mockCameraActiveHistory.push(isActive);
      return ReactActual.createElement('View', { testID: 'mock-camera', isActive });
    }),
  };
});

jest.mock('react-native-nitro-image', () => ({
  NitroImage: () => null,
}));

jest.mock('@/data/kv/settings', () => ({
  settings: {
    getScanScript: () => 'latin',
    setScanScript: jest.fn(),
  },
}));

jest.mock('@/design/theme', () => ({
  useTheme: () => ({
    colors: {
      primary: '#1E88E5',
      videoBackdrop: '#111111',
      scrim: 'rgba(0,0,0,0.6)',
      scanBox: 'rgba(88,204,2,0.22)',
      scanBoxBorder: '#FFFFFF',
      surface: '#FFFFFF',
      border: '#CCCCCC',
      text: '#111111',
      textMuted: '#666666',
      infoTint: '#E3F2FD',
      infoBorder: '#1E88E5',
      infoText: '#1E88E5',
    },
  }),
}));

jest.mock('@/features/scanner/useOcrFrameOutput', () => ({
  useOcrFrameOutput: () => ({
    frameOutput: {},
    boxes: mockBoxes,
    clear: jest.fn(),
  }),
}));

const mockResolveWord = jest.fn();
jest.mock('@/features/scanner/resolveWord', () => ({
  resolveScannedWord: (text: string) => mockResolveWord(text),
}));

const mockPrefetch = jest.fn();
jest.mock('@/features/chaincard/prefetch', () => ({
  prefetchChainCard: (target: unknown) => mockPrefetch(target),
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
  jest.clearAllMocks();
  mockCameraActiveHistory = [];
  mockBoxes = [{ id: 1, text: 'Photosynthesis,', x: 20, y: 20, width: 120, height: 40 }];
});

const tapAt = async (x: number, y: number) => {
  const surface = screen.getByTestId('scanner-surface');
  await fireEvent(surface, 'pressIn', { nativeEvent: { locationX: x, locationY: y } });
  await act(async () => {
    await Promise.resolve();
  });
  await fireEvent(surface, 'press');
};

describe('ScanPane tap routing', () => {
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

  it('pauses the camera when paused prop is true', async () => {
    await render(<ScanPane onOpenWord={jest.fn()} onOpenLibrarySign={jest.fn()} paused />);
    expect(mockCameraActiveHistory[mockCameraActiveHistory.length - 1]).toBe(false);
  });
});
