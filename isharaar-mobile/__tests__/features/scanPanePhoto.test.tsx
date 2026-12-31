/** W-5: scanning words from a gallery photo. The native Books module (picker, OCR, delete) is mocked. */
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { AppState, BackHandler } from 'react-native';
import { ScanPane } from '@/features/scanner/ScanPane';
import { initI18n } from '@/i18n';

const mockCameraProps: Array<{ isActive: boolean }> = [];
let backListener: (() => boolean) | null = null;

jest.mock('react-native-vision-camera', () => {
  const ReactMod = require('react');
  const Camera = ReactMod.forwardRef((props: { isActive: boolean }, ref: React.Ref<unknown>) => {
    mockCameraProps.push(props);
    ReactMod.useImperativeHandle(ref, () => ({
      takeSnapshot: jest.fn(),
      focusTo: jest.fn().mockResolvedValue(undefined),
    }));
    return ReactMod.createElement('Camera', { testID: 'mock-camera', isActive: props.isActive });
  });
  return {
    Camera,
    useCameraPermission: () => ({ hasPermission: true, requestPermission: jest.fn(), status: 'granted' }),
    useCameraDevice: () => ({ minZoom: 1, maxZoom: 8 }),
  };
});
jest.mock('react-native-nitro-image', () => ({
  NitroImage: (props: Record<string, unknown>) => require('react').createElement('NitroImage', props),
}));
jest.mock('expo-image', () => ({
  Image: (props: Record<string, unknown>) => require('react').createElement('Image', props),
}));
jest.mock('@isharaar/ocr', () => ({}));
jest.mock('@/features/scanner/useOcrFrameOutput', () => ({
  useOcrFrameOutput: () => ({ frameOutput: {}, boxes: [], clear: jest.fn() }),
}));
jest.mock('@react-navigation/native', () => ({
  useIsFocused: () => true,
  useFocusEffect: (cb: () => void | (() => void)) => require('react').useEffect(cb, [cb]),
}));
jest.mock('@/data/kv/settings', () => ({
  settings: { getScanScript: () => 'latin', setScanScript: jest.fn() },
}));
jest.mock('@/lib/useOnline', () => ({ readOnline: () => false }));
jest.mock('@/features/studyTime', () => ({ studyTime: () => ({ expectLeave: jest.fn() }) }));
jest.mock('@/features/studyTime/useStudyActive', () => ({ useStudyActive: () => false }));

const mockPick = jest.fn();
const mockRecognize = jest.fn();
const mockDelete = jest.fn();
jest.mock('@/features/books/booksNative', () => ({
  booksNative: {
    pickImageForOcr: () => mockPick(),
    recognizeWords: (path: string, script: string) => mockRecognize(path, script),
    deleteOcrImage: (path: string) => mockDelete(path),
  },
}));

const mockSignSpans = jest.fn();
jest.mock('@/features/books/signSpans', () => ({
  signSpans: (words: unknown) => mockSignSpans(words),
}));

const mockToast = jest.fn();
jest.mock('@/design/components/Toast', () => ({
  useToast: { getState: () => ({ show: (...args: unknown[]) => mockToast(...args) }) },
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

jest.mock('@/features/library/libraryCache', () => ({
  warmVideo: async () => undefined,
  warmVideos: async () => undefined,
}));

const PHOTO = { path: '/data/cache/books/picked/photo-1.jpg', width: 1000, height: 1000 };
// In photo pixels. The 400 × 400 preview shows the photo at 0.4 dp per pixel.
const PLANT = { text: 'Plant,', x: 100, y: 100, width: 200, height: 50 };
const VIDEO = { id: 9, title: 'Plant', lang: 'en', variant: 1, driveId: 'drive-plant', bytes: 10, inBooks: true, gloss: '' };

beforeAll(() => initI18n('en'));

beforeEach(() => {
  jest.useFakeTimers();
  mockCameraProps.length = 0;
  backListener = null;
  mockPick.mockReset().mockResolvedValue(PHOTO);
  mockRecognize.mockReset().mockResolvedValue([PLANT]);
  mockDelete.mockReset().mockResolvedValue(undefined);
  mockSignSpans.mockReset().mockResolvedValue([]);
  mockToast.mockReset();
  mockPrefetch.mockReset();
  mockResolveWord.mockReset().mockResolvedValue({ kind: 'word', wordId: 'w-plant' });
  mockResolveLibrary.mockReset().mockResolvedValue(null);
  Object.defineProperty(AppState, 'currentState', { value: 'active', configurable: true });
  jest.spyOn(AppState, 'addEventListener').mockImplementation(() => ({ remove: jest.fn() }) as never);
  jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_ev, fn) => {
    backListener = fn as () => boolean;
    return { remove: jest.fn() } as never;
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  jest.useRealTimers();
});

const flush = () =>
  act(async () => {
    for (let i = 0; i < 5; i++) {
      await Promise.resolve();
    }
  });

const latestCameraActive = () => mockCameraProps[mockCameraProps.length - 1]?.isActive;

async function renderScanner(props: Partial<React.ComponentProps<typeof ScanPane>> = {}) {
  const view = await render(<ScanPane onOpenWord={jest.fn()} {...props} />);
  await fireEvent(screen.getByTestId('scanner-preview'), 'layout', {
    nativeEvent: { layout: { width: 400, height: 400 } },
  });
  return view;
}

async function pickPhoto() {
  await fireEvent.press(screen.getByTestId('scanner-gallery'));
  await flush();
}

/** Taps the photo at a point in dp, as the book page view receives it. */
async function tapPhoto(x: number, y: number) {
  await fireEvent.press(screen.getByTestId('scanner-photo'), {
    nativeEvent: { locationX: x, locationY: y, pageX: x, pageY: y },
  });
  await flush();
}

describe('ScanPane gallery photo (W-5)', () => {
  it('reads the picked photo on the phone and opens a tapped word as a tapped box would', async () => {
    const onOpenWord = jest.fn();
    await renderScanner({ onOpenWord, onOpenLibrarySign: jest.fn() });
    expect(screen.getByTestId('scanner-gallery').props.accessibilityLabel).toBe('Read words in a photo from the gallery');

    await pickPhoto();

    expect(mockPick).toHaveBeenCalledTimes(1);
    expect(mockRecognize).toHaveBeenCalledWith(PHOTO.path, 'latin');
    expect(latestCameraActive()).toBe(false);
    expect(screen.getByText('Tap a word in the photo')).toBeTruthy();

    // The word spans 40–120 × 40–60 dp on screen.
    await tapPhoto(80, 50);

    expect(mockResolveWord).toHaveBeenCalledWith('Plant,');
    expect(onOpenWord).toHaveBeenCalledWith({ kind: 'word', wordId: 'w-plant' });

    // A tap on a blank part opens nothing.
    onOpenWord.mockClear();
    await tapPhoto(350, 350);
    expect(onOpenWord).not.toHaveBeenCalled();
  });

  it('opens the library sign of a word marked as having one, as on a book page', async () => {
    mockSignSpans.mockResolvedValue([{ start: 0, end: 0, videos: [VIDEO] }]);
    const onOpenWord = jest.fn();
    const onOpenLibrarySign = jest.fn();
    await renderScanner({ onOpenWord, onOpenLibrarySign });
    await pickPhoto();

    await tapPhoto(80, 50);

    expect(onOpenLibrarySign).toHaveBeenCalledWith({ text: 'Plant', videos: [VIDEO], viaEnglish: undefined });
    expect(onOpenWord).not.toHaveBeenCalled();
  });

  it('reads the photo again when the scan language changes', async () => {
    await renderScanner();
    await pickPhoto();
    await fireEvent.press(screen.getByTestId('scanner-script'));
    await flush();
    expect(mockRecognize).toHaveBeenLastCalledWith(PHOTO.path, 'devanagari');
  });

  it('says so when the photo has no words', async () => {
    mockRecognize.mockResolvedValue([]);
    await renderScanner();
    await pickPhoto();
    expect(screen.getByText('No words found. Try a clearer photo')).toBeTruthy();
  });

  it('does nothing when the picker is closed without a photo', async () => {
    mockPick.mockResolvedValue(null);
    await renderScanner();
    await pickPhoto();

    expect(mockRecognize).not.toHaveBeenCalled();
    expect(screen.queryByTestId('scanner-photo')).toBeNull();
    expect(latestCameraActive()).toBe(true);
    expect(mockToast).not.toHaveBeenCalled();
    expect(mockDelete).not.toHaveBeenCalled();
  });

  it('shows a message when the photo cannot be opened', async () => {
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    mockPick.mockRejectedValue(new Error('unreadable'));
    await renderScanner();
    await pickPhoto();

    expect(mockToast).toHaveBeenCalledWith('picture', 'Could not read this photo', 'tapConfirm');
    expect(screen.queryByTestId('scanner-photo')).toBeNull();
    expect(latestCameraActive()).toBe(true);
  });

  it('deletes the copy when the photo is closed, on Back, and when the scanner closes', async () => {
    const view = await renderScanner();

    await pickPhoto();
    await fireEvent.press(screen.getByTestId('scanner-photo-close'));
    await flush();
    expect(mockDelete).toHaveBeenCalledTimes(1);
    expect(mockDelete).toHaveBeenLastCalledWith(PHOTO.path);
    expect(screen.queryByTestId('scanner-photo')).toBeNull();
    expect(latestCameraActive()).toBe(true);

    await pickPhoto();
    let handled = false;
    await act(async () => {
      handled = backListener?.() ?? false;
    });
    expect(handled).toBe(true);
    expect(mockDelete).toHaveBeenCalledTimes(2);
    expect(screen.queryByTestId('scanner-photo')).toBeNull();

    await pickPhoto();
    expect(screen.getByTestId('scanner-photo')).toBeTruthy();
    await view.unmount();
    expect(mockDelete).toHaveBeenCalledTimes(3);
    expect(mockDelete).toHaveBeenLastCalledWith(PHOTO.path);
  });

  it('deletes the previous copy when another photo replaces it', async () => {
    await renderScanner();
    await pickPhoto();
    mockPick.mockResolvedValue({ ...PHOTO, path: '/data/cache/books/picked/photo-2.jpg' });
    await pickPhoto();

    expect(mockDelete).toHaveBeenCalledTimes(1);
    expect(mockDelete).toHaveBeenCalledWith(PHOTO.path);
    expect(mockRecognize).toHaveBeenLastCalledWith('/data/cache/books/picked/photo-2.jpg', 'latin');
  });
});

describe('ScanPane gallery photo read like a book page', () => {
  // Two short sentences on one line, in photo pixels (0.4 dp per pixel on screen).
  const WORDS = [
    { text: 'Plants', x: 0, y: 100, width: 150, height: 50 },
    { text: 'grow.', x: 200, y: 100, width: 150, height: 50 },
    { text: 'Trees', x: 400, y: 100, width: 150, height: 50 },
    { text: 'stand.', x: 600, y: 100, width: 150, height: 50 },
  ];
  const IDS: Record<string, string> = { Plants: 'w-plant', grow: 'w-grow', Trees: 'w-tree', stand: 'w-stand' };

  beforeEach(() => {
    mockRecognize.mockResolvedValue(WORDS);
    mockResolveWord.mockImplementation(async (text: string) => {
      const key = text.replace(/[^\p{L}]/gu, '');
      return IDS[key] ? { kind: 'word', wordId: IDS[key] } : { kind: 'notFound', text: key };
    });
  });

  it('opens word help for the tapped sentence in Sentence Mode, in Hindi for a Hindi scan', async () => {
    const onOpenSentence = jest.fn();
    const onOpenWord = jest.fn();
    await renderScanner({ onOpenSentence, onOpenWord });
    expect(screen.queryByTestId('scanner-sentence')).toBeNull();
    await pickPhoto();

    await fireEvent.press(screen.getByTestId('scanner-sentence'));
    // "Trees" spans 160–220 dp.
    await tapPhoto(180, 50);
    expect(onOpenSentence).toHaveBeenCalledWith('Trees stand.', 'en');
    expect(onOpenWord).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByTestId('scanner-script'));
    await flush();
    await tapPhoto(20, 50);
    expect(onOpenSentence).toHaveBeenLastCalledWith('Plants grow.', 'hi');
  });

  it('plays the words in the photo', async () => {
    const onPlayWords = jest.fn();
    await renderScanner({ onPlayWords });
    await pickPhoto();
    await fireEvent.press(screen.getByTestId('scanner-play'));
    await flush();
    expect(onPlayWords).toHaveBeenCalledWith(['w-plant', 'w-grow', 'w-tree', 'w-stand']);
  });

  it('keeps a held word in My Words', async () => {
    const onSaveWord = jest.fn();
    const onOpenWord = jest.fn();
    await renderScanner({ onSaveWord, onOpenWord });
    await pickPhoto();
    await fireEvent(screen.getByTestId('scanner-photo'), 'longPress', { nativeEvent: { locationX: 100, locationY: 50 } });
    await flush();
    // Kept as the word, without the full stop printed after it.
    expect(onSaveWord).toHaveBeenCalledWith('grow');
    expect(onOpenWord).not.toHaveBeenCalled();
  });

  it('saves the photo with its words, and updates the same saved scan after reading it in Hindi', async () => {
    const onSaveScan = jest.fn(async () => 'scan-1');
    await renderScanner({ onSaveScan });
    await pickPhoto();

    await fireEvent.press(screen.getByTestId('scanner-save'));
    await flush();
    expect(onSaveScan).toHaveBeenLastCalledWith({
      id: undefined,
      kind: 'photo',
      imagePath: PHOTO.path,
      script: 'latin',
      width: 1000,
      height: 1000,
      words: WORDS,
    });
    expect(screen.getByTestId('scanner-save').props.accessibilityState?.selected).toBe(true);

    // Read again in the other script: the words changed, so it can be saved again, as the same scan.
    await fireEvent.press(screen.getByTestId('scanner-script'));
    await flush();
    expect(screen.getByTestId('scanner-save').props.accessibilityState?.selected).toBe(false);
    await fireEvent.press(screen.getByTestId('scanner-save'));
    await flush();
    expect(onSaveScan).toHaveBeenLastCalledWith(expect.objectContaining({ id: 'scan-1', kind: 'photo', script: 'devanagari' }));
    // The scanner still deletes only its own cache copy when the photo closes.
    await fireEvent.press(screen.getByTestId('scanner-photo-close'));
    await flush();
    expect(mockDelete).toHaveBeenCalledWith(PHOTO.path);
  });

  it('stays unsaved when saving fails', async () => {
    const onSaveScan = jest.fn(async () => null);
    await renderScanner({ onSaveScan });
    await pickPhoto();
    await fireEvent.press(screen.getByTestId('scanner-save'));
    await flush();
    expect(screen.getByTestId('scanner-save').props.accessibilityState?.selected).toBe(false);
  });

  it('hides the play control and Sentence Mode once the photo is closed', async () => {
    await renderScanner({ onOpenSentence: jest.fn(), onPlayWords: jest.fn() });
    await pickPhoto();
    expect(screen.getByTestId('scanner-play')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('scanner-photo-close'));
    await flush();
    expect(screen.queryByTestId('scanner-play')).toBeNull();
    expect(screen.queryByTestId('scanner-sentence')).toBeNull();
  });
});
