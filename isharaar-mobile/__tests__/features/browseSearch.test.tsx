/**
 * Browse search (UX audit W-8) against real on-device SQL: the dev starter content and a small
 * Signs Library, with the scanner's own resolver doing the lemma lookups.
 */
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { seedDevContent } from '@/data/content/devSeed';
import { createLibraryRepo } from '@/data/repositories/libraryRepo';
import { createWordsRepo } from '@/data/repositories/wordsRepo';
import { BrowsePane } from '@/features/browse/BrowsePane';
import { partialWordMatches, searchBrowse } from '@/features/browse/browseSearch';
import { initI18n } from '@/i18n';
import { openTestDb } from '../../test/sqlite';

const mockNavigate = jest.fn();
const mockPrefetch = jest.fn();
let mockRepos: {
  words: ReturnType<typeof createWordsRepo>;
  library: ReturnType<typeof createLibraryRepo> | undefined;
} | null = null;

interface MockListProps<T> {
  data?: readonly T[];
  ListHeaderComponent?: React.ReactNode;
  ListEmptyComponent?: React.ReactNode;
  keyExtractor: (item: T) => string;
  renderItem: (info: { item: T }) => React.ReactNode;
}

jest.mock('@shopify/flash-list', () => ({
  FlashList: <T,>(p: MockListProps<T>) => {
    const ReactMod = require('react');
    const data = p.data ?? [];
    return ReactMod.createElement(
      'View',
      null,
      p.ListHeaderComponent ?? null,
      data.length === 0 ? (p.ListEmptyComponent ?? null) : null,
      data.map(item => ReactMod.createElement('View', { key: p.keyExtractor(item) }, p.renderItem({ item }))),
    );
  },
}));
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (cb: () => void) => require('react').useEffect(cb, [cb]),
  useNavigation: () => ({ navigate: mockNavigate }),
}));
jest.mock('expo-image', () => ({
  Image: (p: Record<string, unknown>) => require('react').createElement('Image', p),
}));
jest.mock('@/app/session', () => {
  const { create } = require('zustand');
  return { useSession: create(() => ({ language: 'en' })) };
});
jest.mock('@/features/study/useStudyScope', () => ({
  useStudyScope: () => ({ scope: null, subjects: [], label: null, setSubject: jest.fn() }),
}));
jest.mock('@/features/chaincard/prefetch', () => ({
  prefetchChainCard: (target: unknown) => mockPrefetch(target),
}));
jest.mock('@/data/repositories', () => ({ repos: () => mockRepos }));

const LIBRARY_SCHEMA = `
CREATE TABLE lib_videos (id INTEGER PRIMARY KEY, title TEXT NOT NULL, lang TEXT NOT NULL, variant INTEGER NOT NULL, drive_id TEXT NOT NULL, bytes INTEGER NOT NULL, in_books INTEGER NOT NULL, gloss TEXT NOT NULL DEFAULT '');
CREATE TABLE lib_hi_en (hindi TEXT NOT NULL, english TEXT NOT NULL, rank INTEGER NOT NULL, source TEXT NOT NULL, PRIMARY KEY (hindi, english)) WITHOUT ROWID;
`;

const SIGNS: ReadonlyArray<[id: number, title: string, lang: 'en' | 'hi', gloss: string]> = [
  [10, 'Plant', 'en', ''],
  [11, 'Plant pot', 'en', ''],
  [12, 'Tree', 'en', ''],
  [13, 'पौधा', 'hi', 'plant'],
];

async function openRepos(withLibrary = true) {
  const content = openTestDb();
  await seedDevContent(content);
  if (!withLibrary) {
    return { words: createWordsRepo(content), library: undefined };
  }
  const libraryDb = openTestDb();
  await libraryDb.execute(LIBRARY_SCHEMA);
  for (const [id, title, lang, gloss] of SIGNS) {
    await libraryDb.execute('INSERT INTO lib_videos VALUES (?, ?, ?, 1, ?, 1, 0, ?)', [id, title, lang, `drive${id}`, gloss]);
  }
  return { words: createWordsRepo(content), library: createLibraryRepo(libraryDb) };
}

const resultIds = () => screen.queryAllByTestId(/^browse-result-/).map(el => String(el.props.testID));

beforeAll(() => initI18n('en'));

beforeEach(async () => {
  mockNavigate.mockReset();
  mockPrefetch.mockReset();
  mockRepos = await openRepos();
});

describe('searchBrowse', () => {
  it('puts the resolved starter word first, then library signs, deduplicated', async () => {
    const result = await searchBrowse('Plants');
    expect(result.query).toBe('Plants');
    // "Plants" is not a prefix of any lemma: only the scanner's lemma lookup finds "plant".
    expect(result.words.map(w => w.id)).toEqual(['w_plant']);
    expect(result.signs.map(s => s.id)).toEqual([10]);
  });

  it('finds partial words while the learner is still typing', async () => {
    const result = await searchBrowse('pla');
    expect(result.words.map(w => w.id)).toEqual(['w_plant']);
    // Title matches first, then the Hindi sign whose English meaning matches.
    expect(result.signs.map(s => s.id)).toEqual([10, 11, 13]);
  });

  it('resolves inflected Hindi input to the starter word and the Hindi library sign', async () => {
    const result = await searchBrowse('पौधे');
    expect(result.words.map(w => w.id)).toEqual(['w_plant']);
    expect(result.signs.map(s => s.id)).toEqual([13]);
  });

  it('still returns starter words when there is no Signs Library', async () => {
    mockRepos = await openRepos(false);
    const result = await searchBrowse('plant');
    expect(result.words.map(w => w.id)).toEqual(['w_plant']);
    expect(result.signs).toEqual([]);
  });

  it('ranks prefix matches before matches inside a word, in either script', async () => {
    const words = await (mockRepos as NonNullable<typeof mockRepos>).words.listAll();
    // "teacher" starts with "te"; "water" only contains it.
    expect(partialWordMatches('TE', words).map(w => w.lemmaEn)).toEqual(['teacher', 'water']);
    expect(partialWordMatches('पढ़', words).map(w => w.id)).toEqual(['w_read', 'w_study']);
    expect(partialWordMatches('  ', words)).toEqual([]);
  });
});

describe('BrowsePane search', () => {
  it('lists starter words before Signs Library matches as the learner types', async () => {
    await render(<BrowsePane />);
    expect(await screen.findByTestId('category-animals')).toBeTruthy();

    await fireEvent.changeText(screen.getByTestId('browse-search'), 'plant');
    expect(await screen.findByTestId('browse-result-word-w_plant')).toBeTruthy();
    expect(resultIds()).toEqual([
      'browse-result-word-w_plant',
      'browse-result-sign-10',
      'browse-result-sign-11',
      'browse-result-sign-13',
    ]);
    expect(screen.getByText('Starter words')).toBeTruthy();
    expect(screen.queryByTestId('category-animals')).toBeNull();
  });

  it('finds a starter word typed in Hindi', async () => {
    await render(<BrowsePane />);
    await fireEvent.changeText(screen.getByTestId('browse-search'), 'पौधे');
    expect(await screen.findByTestId('browse-result-word-w_plant')).toBeTruthy();
    expect(screen.getByLabelText('plant, पौधा')).toBeTruthy();
  });

  it('clearing the field brings the categories back', async () => {
    await render(<BrowsePane />);
    await fireEvent.changeText(screen.getByTestId('browse-search'), 'plant');
    await screen.findByTestId('browse-result-word-w_plant');

    await fireEvent.press(screen.getByLabelText('Clear search'));
    expect(screen.getByTestId('browse-search').props.value).toBe('');
    expect(screen.queryByTestId('browse-search-clear')).toBeNull();
    expect(resultIds()).toEqual([]);
    expect(await screen.findByTestId('category-animals')).toBeTruthy();
  });

  it('shows the no-match state when nothing matches', async () => {
    await render(<BrowsePane />);
    await fireEvent.changeText(screen.getByTestId('browse-search'), 'zzzq');
    expect(await screen.findByTestId('browse-search-empty')).toBeTruthy();
    expect(screen.getByText('No word or sign found.')).toBeTruthy();
    expect(resultIds()).toEqual([]);
  });

  it('opens a starter word as a Chain Card and a library sign in the player', async () => {
    await render(<BrowsePane />);
    await fireEvent.changeText(screen.getByTestId('browse-search'), 'plant');
    const word = await screen.findByTestId('browse-result-word-w_plant');

    await fireEvent(word, 'pressIn');
    await fireEvent.press(word);
    const target = { kind: 'word', wordId: 'w_plant' };
    expect(mockPrefetch).toHaveBeenCalledWith(target);
    expect(mockNavigate).toHaveBeenCalledWith('ChainCard', { target, source: 'browse' });

    await fireEvent.press(screen.getByTestId('browse-result-sign-11'));
    expect(mockNavigate).toHaveBeenCalledWith('LibraryVideo', { videoId: 11 });
  });

  it('the keyboard search key shows results without waiting for the typing pause', async () => {
    jest.useFakeTimers({ doNotFake: ['setImmediate', 'nextTick', 'queueMicrotask'] });
    try {
      await render(<BrowsePane />);
      const input = screen.getByTestId('browse-search');
      await fireEvent.changeText(input, 'dog');
      await fireEvent(input, 'submitEditing');
      // Let the local queries settle without moving the clock, so the debounce timer never fires.
      await act(async () => {
        await new Promise<void>(resolve => setImmediate(resolve));
      });
      expect(resultIds()).toEqual(['browse-result-word-w_dog']);
    } finally {
      jest.useRealTimers();
    }
  });

  it('labels the search and clear icons for TalkBack', async () => {
    await render(<BrowsePane />);
    expect(screen.getByLabelText('Type a word to find it')).toBeTruthy();
    expect(screen.queryByLabelText('Clear search')).toBeNull();
    await fireEvent.changeText(screen.getByTestId('browse-search'), 'd');
    expect(screen.getByLabelText('Clear search')).toBeTruthy();
  });
});
