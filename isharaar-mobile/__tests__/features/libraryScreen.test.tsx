import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { initI18n } from '@/i18n';

const mockSearch = jest.fn();
const mockVideo = jest.fn();
const mockVariantsOf = jest.fn();
const capturedListProps: Array<{ onEndReached?: () => void; data?: LibraryVideo[] }> = [];

jest.mock('@shopify/flash-list', () => ({
  FlashList: (p: {
    data?: LibraryVideo[];
    onEndReached?: () => void;
    ListHeaderComponent?: React.ReactNode;
    renderItem: (info: { item: LibraryVideo }) => React.ReactNode;
  }) => {
    capturedListProps.push(p);
    const ReactMod = require('react');
    return ReactMod.createElement(
      'View',
      { testID: 'flash-list' },
      p.ListHeaderComponent,
      (p.data ?? []).map(item => ReactMod.createElement('View', { key: item.id }, p.renderItem({ item }))),
    );
  },
}));
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (cb: () => void) => require('react').useEffect(cb, [cb]),
  useIsFocused: () => true,
  useNavigation: () => ({ goBack: jest.fn(), navigate: jest.fn(), push: jest.fn() }),
}));
jest.mock('expo-image', () => ({
  Image: (p: Record<string, unknown>) => require('react').createElement('Image', p),
}));
jest.mock('expo-file-system', () => ({
  Directory: class {
    exists = false;
    list() {
      return [];
    }
  },
  File: class {},
  FileMode: { ReadOnly: 'r' },
  Paths: { document: { uri: 'file:///doc/' }, cache: { uri: 'file:///cache/' } },
}));
jest.mock('@/app/session', () => {
  const { create } = require('zustand');
  return {
    useCurrentProfile: () => ({ id: 'p1' }),
    useSession: create(() => ({ language: 'en', videoSpeed: 1, tier: 'A' })),
  };
});
jest.mock('@/data/kv/settings', () => ({
  settings: {
    getStudyClass: () => null,
    getStudyMedium: () => null,
    getNcertAsked: () => true,
    setNcertAsked: jest.fn(),
    setStudyClass: jest.fn(),
    setStudyMedium: jest.fn(),
    getMirror: () => false,
  },
}));
jest.mock('@/lib/useOnline', () => ({
  useOnline: () => ({ online: true, refresh: jest.fn() }),
  readOnline: () => true,
}));
jest.mock('@/features/books/NcertDownloadCard', () => ({
  useAskNcertDownload: () => jest.fn(),
}));
jest.mock('@/features/library/MyBooks', () => ({ MyBooks: () => null }));
jest.mock('@/features/concepts/PictureLessonsCard', () => ({ PictureLessonsCard: () => null }));
jest.mock('@/features/library/SaveTopic', () => ({ SaveTopic: () => null }));
jest.mock('@/features/library/SignPlayer', () => ({ SignPlayer: () => null }));
jest.mock('@/lib/share', () => ({ canShare: () => false, shareText: jest.fn() }));
const mockLibrary = {
  search: (...args: unknown[]) => mockSearch(...args),
  topic: jest.fn().mockResolvedValue(null),
  topics: jest.fn().mockResolvedValue([]),
  videos: jest.fn().mockResolvedValue([]),
  byLetter: jest.fn().mockResolvedValue([]),
  video: (...args: unknown[]) => mockVideo(...args),
  variantsOf: (...args: unknown[]) => mockVariantsOf(...args),
};
const mockLibraryWords = {
  recordView: jest.fn().mockResolvedValue(undefined),
  get: jest.fn().mockResolvedValue(null),
  setDifficult: jest.fn().mockResolvedValue(undefined),
};
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    library: mockLibrary,
    libraryWords: mockLibraryWords,
  }),
}));

import { appendPage, LibraryScreen } from '@/features/library/LibraryScreen';
import { LibraryVideoScreen } from '@/features/library/LibraryVideoScreen';
import { SeekBar } from '@/features/library/SeekBar';

const makeVideo = (id: number): LibraryVideo => ({
  id,
  title: `Sign ${id}`,
  lang: 'en',
  variant: 1,
  driveId: `drive00000${id}`,
  bytes: 100,
  inBooks: false,
  gloss: '',
});

beforeAll(() => initI18n('en'));

beforeEach(() => {
  capturedListProps.length = 0;
  mockSearch.mockReset();
  mockVideo.mockReset();
  mockVariantsOf.mockReset().mockResolvedValue([]);
});

describe('LibraryScreen loadMore', () => {
  it('deduplicates pages in appendPage', () => {
    const a = makeVideo(1);
    const b = makeVideo(2);
    expect(appendPage([a], [a, b])).toEqual([a, b]);
  });

  it('ignores concurrent onEndReached calls and drops stale search results', async () => {
    jest.useFakeTimers({ doNotFake: ['setImmediate', 'nextTick', 'queueMicrotask'] });
    try {
      const page1 = Array.from({ length: 60 }, (_, i) => makeVideo(i + 1));
      const stalePage2 = [makeVideo(999)];
      let resolvePage2!: (rows: LibraryVideo[]) => void;

      mockSearch.mockImplementation((query: string, offset?: number) => {
        if (query === 'cat' && offset === undefined) {
          return Promise.resolve(page1);
        }
        if (query === 'cat' && offset === 60) {
          return new Promise<LibraryVideo[]>(resolve => {
            resolvePage2 = resolve;
          });
        }
        if (query === 'dog') {
          return Promise.resolve([makeVideo(200)]);
        }
        return Promise.resolve([]);
      });

      await render(
        <LibraryScreen navigation={{ push: jest.fn(), navigate: jest.fn() } as never} route={{ key: 'l', name: 'Library', params: undefined }} />,
      );
      await fireEvent.changeText(screen.getByTestId('library-search'), 'cat');
      await act(async () => {
        jest.advanceTimersByTime(300);
      });
      await act(async () => {});
      expect(mockSearch).toHaveBeenCalledTimes(1);

      const lastProps = capturedListProps[capturedListProps.length - 1]!;
      let firstCall: Promise<void> | undefined;
      let secondCall: Promise<void> | undefined;
      await act(async () => {
        firstCall = lastProps.onEndReached?.() as unknown as Promise<void>;
        secondCall = lastProps.onEndReached?.() as unknown as Promise<void>;
      });
      expect(mockSearch).toHaveBeenCalledTimes(2);
      expect(mockSearch).toHaveBeenNthCalledWith(2, 'cat', 60);

      // Change query before page 2 resolves: stale response must be ignored.
      await fireEvent.changeText(screen.getByTestId('library-search'), 'dog');
      await act(async () => {
        jest.advanceTimersByTime(300);
      });
      await act(async () => {});
      await act(async () => {
        resolvePage2(stalePage2);
        await Promise.all([firstCall, secondCall]);
      });

      expect(screen.queryByTestId('video-999')).toBeNull();
      expect(screen.getByTestId('video-200')).toBeTruthy();
    } finally {
      jest.useRealTimers();
    }
  });
});

describe('LibraryVideoScreen and SeekBar', () => {
  it('shows unavailable copy when library.video returns null', async () => {
    mockVideo.mockResolvedValue(null);
    await render(
      <LibraryVideoScreen
        navigation={{ replace: jest.fn() } as never}
        route={{ key: 'lv', name: 'LibraryVideo', params: { videoId: 404 } }}
      />,
    );
    await act(async () => {});
    expect(screen.getByText('This sign could not play. Check the internet and try again.')).toBeTruthy();
  });

  it('seeks forward and back by 1s on increment/decrement accessibility actions', async () => {
    const onSeek = jest.fn();
    await render(<SeekBar current={5} duration={10} onSeek={onSeek} label="Video progress" />);
    const bar = screen.getByTestId('seek-bar');
    expect(bar.props.accessibilityValue).toEqual({ min: 0, max: 10, now: 5 });
    await fireEvent(bar, 'accessibilityAction', { nativeEvent: { actionName: 'increment' } });
    expect(onSeek).toHaveBeenCalledWith(6);
    await fireEvent(bar, 'accessibilityAction', { nativeEvent: { actionName: 'decrement' } });
    expect(onSeek).toHaveBeenCalledWith(4);
  });
});
