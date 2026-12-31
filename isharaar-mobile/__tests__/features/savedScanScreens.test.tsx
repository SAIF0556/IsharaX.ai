/** My scans in Books (list, rename, delete) and the one-page reader of a saved scan. */
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React, { type ComponentProps } from 'react';
import type { SavedScan, SavedScanSummary } from '@/data/repositories/savedScansRepo';
import { MyScans } from '@/features/scans/MyScans';
import { SavedScanScreen } from '@/features/scans/SavedScanScreen';
import { initI18n } from '@/i18n';

jest.mock('@react-navigation/native', () => {
  const r = require('react');
  return {
    useNavigation: () => ({ navigate: jest.fn(), goBack: jest.fn() }),
    useFocusEffect: (cb: () => void | (() => void)) => {
      r.useEffect(() => cb(), [cb]);
    },
  };
});
jest.mock('@/app/session', () => {
  const { create } = require('zustand');
  return {
    useCurrentProfile: () => ({ id: 'p1' }),
    useSession: create(() => ({ tier: 'A', videoSpeed: 1, setVideoSpeed: jest.fn() })),
  };
});
jest.mock('@/features/play/ClipSequence', () => ({ ClipSequence: () => null }));
jest.mock('@/features/play/clips', () => ({ fingerspellClips: jest.fn().mockResolvedValue([]) }));
jest.mock('@/features/library/SignPlayer', () => ({ SignPlayer: () => null }));

let mockList: SavedScanSummary[] = [];
let mockScan: SavedScan | null = null;
const mockRename = jest.fn();
const mockRemove = jest.fn();
const mockMarkOpened = jest.fn();
const mockRecordJournal = jest.fn();
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    savedScans: {
      list: async () => mockList,
      get: async () => mockScan,
      setWords: async () => undefined,
      rename: (...args: unknown[]) => mockRename(...args),
      remove: (...args: unknown[]) => mockRemove(...args),
      markOpened: (...args: unknown[]) => mockMarkOpened(...args),
    },
    journal: { recordView: (...args: unknown[]) => mockRecordJournal(...args) },
    libraryWords: { recordView: async () => undefined },
  }),
}));
const mockDeleteScanImage = jest.fn();
jest.mock('@/features/books/booksNative', () => ({
  booksNative: {
    deleteScanImage: (path: string) => mockDeleteScanImage(path),
    recognizeWords: jest.fn(),
  },
}));
jest.mock('@/features/scans/scanFiles', () => ({ scanImageAbsolutePath: (rel: string) => `/data/files/${rel}` }));
const mockSignSpans = jest.fn();
jest.mock('@/features/books/signSpans', () => ({ signSpans: (words: unknown) => mockSignSpans(words) }));
jest.mock('@/features/library/libraryCache', () => ({ warmVideos: async () => undefined }));
jest.mock('@/lib/useOnline', () => ({ readOnline: () => false }));
jest.mock('expo-image', () => ({
  Image: (props: Record<string, unknown>) => require('react').createElement('Image', { ...props, testID: 'saved-scan-photo-image' }),
}));
const mockToast = jest.fn();
jest.mock('@/design/components/Toast', () => ({
  useToast: { getState: () => ({ show: (...args: unknown[]) => mockToast(...args) }) },
}));
const mockResolveWord = jest.fn();
jest.mock('@/features/scanner/resolveWord', () => ({ resolveScannedWord: (text: string) => mockResolveWord(text) }));
jest.mock('@/features/chaincard/prefetch', () => ({ prefetchChainCard: jest.fn() }));

const flush = () =>
  act(async () => {
    for (let i = 0; i < 6; i++) {
      await Promise.resolve();
    }
  });

const summary = (over: Partial<SavedScanSummary> = {}): SavedScanSummary => ({
  id: 's1',
  profileId: 'p1',
  kind: 'photo',
  imagePath: 'scans/a.jpg',
  title: 'Plants make food',
  createdAt: new Date(2026, 11, 22).getTime(),
  lastOpenedAt: 1,
  ...over,
});

// A camera scan: two lines, in reading order, in the preview's dp.
const CAMERA_WORDS = [
  { text: 'Plants', x: 10, y: 10, width: 60, height: 20 },
  { text: 'make', x: 80, y: 10, width: 50, height: 20 },
  { text: 'food.', x: 140, y: 10, width: 50, height: 20 },
  { text: 'They', x: 10, y: 50, width: 50, height: 20 },
  { text: 'grow.', x: 70, y: 50, width: 50, height: 20 },
];
const IDS: Record<string, string> = { Plants: 'w-plant', make: 'w-make', food: 'w-food', They: 'w-they', grow: 'w-grow' };

beforeAll(() => initI18n('en'));

beforeEach(() => {
  mockList = [];
  mockScan = null;
  mockRename.mockReset().mockResolvedValue(true);
  mockRemove.mockReset().mockResolvedValue({ imagePath: 'scans/a.jpg' });
  mockMarkOpened.mockReset().mockResolvedValue(undefined);
  mockRecordJournal.mockReset().mockResolvedValue(undefined);
  mockDeleteScanImage.mockReset().mockResolvedValue(undefined);
  mockSignSpans.mockReset().mockResolvedValue([]);
  mockToast.mockReset();
  mockResolveWord.mockReset().mockImplementation(async (text: string) => {
    const key = text.replace(/[^\p{L}]/gu, '');
    return IDS[key] ? { kind: 'word', wordId: IDS[key] } : { kind: 'notFound', text: key };
  });
});

describe('My scans', () => {
  it('is hidden until a scan is saved', async () => {
    await render(<MyScans onOpenScan={jest.fn()} />);
    await flush();
    expect(screen.queryByTestId('my-scans-toggle')).toBeNull();
  });

  it('lists the scans and opens one', async () => {
    mockList = [summary(), summary({ id: 's2', kind: 'camera', imagePath: null, title: 'Leaves are green' })];
    const onOpenScan = jest.fn();
    await render(<MyScans onOpenScan={onOpenScan} />);
    await flush();

    expect(screen.getByTestId('my-scans-toggle').props.accessibilityLabel).toBe('My scans, 2 scans');
    expect(screen.getByTestId('scan-s2').props.accessibilityLabel).toBe('Leaves are green, Camera words, 22/12/2026');
    await fireEvent.press(screen.getByTestId('scan-s1'));
    expect(onOpenScan).toHaveBeenCalledWith(mockList[0]);

    // Folding the list hides the scans.
    await fireEvent.press(screen.getByTestId('my-scans-toggle'));
    expect(screen.queryByTestId('scan-s1')).toBeNull();
  });

  it('renames a scan', async () => {
    mockList = [summary()];
    await render(<MyScans onOpenScan={jest.fn()} />);
    await flush();

    await fireEvent.press(screen.getByTestId('scan-rename-s1'));
    const field = screen.getByTestId('scan-name-s1');
    expect(field.props.value).toBe('Plants make food');
    await fireEvent.changeText(field, 'Science page 12');
    await fireEvent.press(screen.getByTestId('scan-name-save-s1'));
    await flush();
    expect(mockRename).toHaveBeenCalledWith('p1', 's1', 'Science page 12');
  });

  it('deletes a scan and its kept photo after asking', async () => {
    mockList = [summary()];
    await render(<MyScans onOpenScan={jest.fn()} />);
    await flush();

    await fireEvent.press(screen.getByTestId('scan-remove-s1'));
    expect(screen.getByText('Delete this scan?')).toBeTruthy();
    expect(mockRemove).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId('scan-remove-yes-s1'));
    await flush();
    expect(mockRemove).toHaveBeenCalledWith('p1', 's1');
    expect(mockDeleteScanImage).toHaveBeenCalledWith('scans/a.jpg');
    expect(mockToast).toHaveBeenCalledWith('check', 'Scan deleted');
  });

  it('deletes a camera scan without touching any file', async () => {
    mockList = [summary({ kind: 'camera', imagePath: null })];
    mockRemove.mockResolvedValue({ imagePath: null });
    await render(<MyScans onOpenScan={jest.fn()} />);
    await flush();
    await fireEvent.press(screen.getByTestId('scan-remove-s1'));
    await fireEvent.press(screen.getByTestId('scan-remove-yes-s1'));
    await flush();
    expect(mockDeleteScanImage).not.toHaveBeenCalled();
  });
});

describe('SavedScanScreen', () => {
  const props = () => {
    const navigate = jest.fn();
    return {
      navigate,
      props: {
        route: { params: { scanId: 's1' } },
        navigation: { navigate, goBack: jest.fn() },
      } as unknown as ComponentProps<typeof SavedScanScreen>,
    };
  };

  const cameraScan = (): SavedScan => ({
    ...summary({ kind: 'camera', imagePath: null }),
    width: 400,
    height: 400,
    script: 'latin',
    words: CAMERA_WORDS,
  });

  it('shows a camera scan as a text page, line by line, and says the picture was not kept', async () => {
    mockScan = cameraScan();
    const { props: p } = props();
    await render(<SavedScanScreen {...p} />);
    await flush();

    expect(mockMarkOpened).toHaveBeenCalledWith('p1', 's1', expect.any(Number));
    expect(screen.getByText('Plants make food')).toBeTruthy();
    expect(screen.getByText('Words from the camera. The picture was not kept.')).toBeTruthy();
    for (const [i, word] of CAMERA_WORDS.entries()) {
      expect(screen.getByTestId(`saved-scan-text-word-${i}`).props.accessibilityLabel).toBe(word.text);
    }
  });

  it('opens a tapped word’s card, a sentence’s word help, and a game of the page’s words', async () => {
    mockScan = cameraScan();
    const { props: p, navigate } = props();
    await render(<SavedScanScreen {...p} />);
    await flush();

    await fireEvent.press(screen.getByTestId('saved-scan-text-word-1'));
    await flush();
    expect(navigate).toHaveBeenLastCalledWith('ChainCard', { target: { kind: 'word', wordId: 'w-make' }, source: 'scan' });

    await fireEvent.press(screen.getByTestId('saved-scan-sentence'));
    await fireEvent.press(screen.getByTestId('saved-scan-text-word-4'));
    expect(navigate).toHaveBeenLastCalledWith('Sentence', { text: 'They grow.', lang: 'en' });

    await fireEvent.press(screen.getByTestId('saved-scan-play'));
    await flush();
    expect(navigate).toHaveBeenLastCalledWith('SignBack', { wordIds: ['w-plant', 'w-make', 'w-food', 'w-they', 'w-grow'] });
  });

  it('marks words with a sign and plays the sign in a pop-up; press and hold keeps a word', async () => {
    mockScan = cameraScan();
    const video = { id: 9, title: 'Plants', lang: 'en', variant: 1, driveId: 'drive-plant', bytes: 10, inBooks: true, gloss: '' };
    mockSignSpans.mockResolvedValue([{ start: 0, end: 0, videos: [video] }]);
    const { props: p } = props();
    await render(<SavedScanScreen {...p} />);
    await flush();

    await fireEvent(screen.getByTestId('saved-scan-text-word-1'), 'longPress');
    await flush();
    expect(mockRecordJournal).toHaveBeenCalledWith('p1', 'w-make', 'scan', expect.any(Number));

    await fireEvent.press(screen.getByTestId('saved-scan-text-word-0'));
    await flush();
    expect(screen.getByTestId('sign-popup-close')).toBeTruthy();
    // The starter pack has "Plants" too, so the pop-up offers its word card.
    expect(screen.getByText('Word card')).toBeTruthy();
  });

  it('shows a photo scan from its kept copy, with its saved words', async () => {
    mockScan = { ...summary(), width: 1000, height: 1000, script: 'devanagari', words: [{ text: 'पौधा', x: 100, y: 100, width: 200, height: 50 }] };
    const { props: p } = props();
    await render(<SavedScanScreen {...p} />);
    await flush();
    expect(screen.queryByTestId('saved-scan-photo')).toBeNull();
    await fireEvent(screen.getByTestId('saved-scan-page'), 'layout', { nativeEvent: { layout: { width: 400, height: 400 } } });
    await flush();
    expect(screen.getByTestId('saved-scan-photo')).toBeTruthy();
    expect(screen.getByTestId('saved-scan-photo-image').props.source).toEqual({ uri: 'file:///data/files/scans/a.jpg' });
  });

  it('says so when the scan cannot be opened', async () => {
    mockScan = null;
    const { props: p } = props();
    await render(<SavedScanScreen {...p} />);
    await flush();
    expect(screen.getByTestId('saved-scan-missing')).toBeTruthy();
  });
});
