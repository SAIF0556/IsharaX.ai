/** The reader actions shared by the book reader, the scanner and saved scans. */
import { act, fireEvent, render, renderHook, screen } from '@testing-library/react-native';
import React from 'react';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { ReaderSignPopup, readerRoutes, useSaveWord, useSignPopup } from '@/features/books/readerActions';
import { usePagePlay } from '@/features/books/usePagePlay';
import { initI18n } from '@/i18n';

const mockRecordLibrary = jest.fn();
const mockRecordJournal = jest.fn();
jest.mock('@/app/session', () => {
  const { create } = require('zustand');
  return {
    useCurrentProfile: () => ({ id: 'p1' }),
    useSession: create(() => ({ tier: 'A', videoSpeed: 1, setVideoSpeed: jest.fn() })),
  };
});
jest.mock('@/data/repositories', () => ({
  repos: () => ({
    libraryWords: { recordView: (...args: unknown[]) => mockRecordLibrary(...args) },
    journal: { recordView: (...args: unknown[]) => mockRecordJournal(...args) },
    words: {},
  }),
}));
const mockToast = jest.fn();
jest.mock('@/design/components/Toast', () => ({
  useToast: { getState: () => ({ show: (...args: unknown[]) => mockToast(...args) }) },
}));
const mockResolveWord = jest.fn();
jest.mock('@/features/scanner/resolveWord', () => ({
  resolveScannedWord: (text: string) => mockResolveWord(text),
}));
jest.mock('@/features/play/ClipSequence', () => ({ ClipSequence: () => null }));
jest.mock('@/features/play/clips', () => ({ fingerspellClips: jest.fn().mockResolvedValue([]) }));
jest.mock('@/features/library/SignPlayer', () => ({ SignPlayer: () => null }));

const VIDEO: LibraryVideo = { id: 1, title: 'Tree', lang: 'en', variant: 1, driveId: 'driveTree001', bytes: 100, inBooks: true, gloss: 'tree' };
const word = (text: string) => ({ text, x: 0, y: 0, width: 10, height: 10 });

beforeAll(() => initI18n('en'));

beforeEach(() => {
  mockRecordLibrary.mockReset().mockResolvedValue(undefined);
  mockRecordJournal.mockReset().mockResolvedValue(undefined);
  mockToast.mockReset();
  mockResolveWord.mockReset();
});

describe('useSaveWord', () => {
  it('keeps a library sign as a library word', async () => {
    const { result } = await renderHook(() => useSaveWord());
    await act(() => result.current('Tree', [VIDEO]));
    expect(mockRecordLibrary).toHaveBeenCalledWith('p1', { driveId: 'driveTree001', title: 'Tree', gloss: 'tree' }, expect.any(Number));
    expect(mockToast).toHaveBeenCalledWith('check', 'Saved to My Words');
  });

  it('keeps a starter-pack word in the journal as a printed word', async () => {
    mockResolveWord.mockResolvedValue({ kind: 'word', wordId: 'w-tree' });
    const { result } = await renderHook(() => useSaveWord());
    await act(() => result.current('trees'));
    expect(mockRecordJournal).toHaveBeenCalledWith('p1', 'w-tree', 'scan', expect.any(Number));
    expect(mockToast).toHaveBeenCalledWith('check', 'Saved to My Words');
  });

  it('says so when the word has no sign to keep', async () => {
    mockResolveWord.mockResolvedValue({ kind: 'notFound', text: 'zzz' });
    const { result } = await renderHook(() => useSaveWord());
    await act(() => result.current('zzz'));
    expect(mockRecordJournal).not.toHaveBeenCalled();
    expect(mockToast).toHaveBeenCalledWith('question', 'This word has no sign yet, so it was not saved.', 'tapConfirm');
  });
});

describe('useSignPopup', () => {
  it('finds the word card for the first word of a signed phrase', async () => {
    mockResolveWord.mockResolvedValue({ kind: 'word', wordId: 'w-tree' });
    const { result } = await renderHook(() => useSignPopup());
    await act(async () => {
      result.current.openSign([VIDEO], 'Tree house');
    });
    expect(mockResolveWord).toHaveBeenCalledWith('Tree');
    expect(result.current.popup).toEqual({ videos: [VIDEO], text: 'Tree house', viaEnglish: undefined, card: { kind: 'word', wordId: 'w-tree' } });
    await act(async () => result.current.closeSign());
    expect(result.current.popup).toBeNull();
  });

  it('shows the "Word card" button only when a card was found', async () => {
    const onOpenCard = jest.fn();
    const onClose = jest.fn();
    const card = { kind: 'word', wordId: 'w-tree' } as const;
    const view = await render(
      <ReaderSignPopup popup={{ videos: [VIDEO], text: 'Tree', card: null }} onClose={onClose} onOpenCard={onOpenCard} />,
    );
    expect(screen.queryByText('Word card')).toBeNull();

    await view.rerender(<ReaderSignPopup popup={{ videos: [VIDEO], text: 'Tree', card }} onClose={onClose} onOpenCard={onOpenCard} />);
    await fireEvent.press(screen.getByText('Word card'));
    expect(onClose).toHaveBeenCalled();
    expect(onOpenCard).toHaveBeenCalledWith(card);
  });
});

describe('usePagePlay and readerRoutes', () => {
  it('plays the page words that have signs, or says there are too few', async () => {
    const ids: Record<string, string> = { Plants: 'w1', grow: 'w2', tall: 'w3' };
    mockResolveWord.mockImplementation(async (text: string) =>
      ids[text] ? { kind: 'word', wordId: ids[text] } : { kind: 'notFound', text },
    );
    const onPlay = jest.fn();
    const { result } = await renderHook(() => usePagePlay(onPlay));

    await act(() => result.current(['Plants', 'grow', 'tall', 'zzz'].map(word)));
    expect(onPlay).toHaveBeenCalledWith(['w1', 'w2', 'w3']);

    onPlay.mockClear();
    await act(() => result.current(['Plants', 'zzz'].map(word)));
    expect(onPlay).not.toHaveBeenCalled();
    expect(mockToast).toHaveBeenCalledWith('question', 'Not enough signs for the words on this page yet.', 'tapConfirm');
  });

  it('opens the reader screens, a printed word recorded like a scanned one', () => {
    const navigate = jest.fn();
    const routes = readerRoutes({ navigate } as unknown as Parameters<typeof readerRoutes>[0]);
    routes.openCard({ kind: 'word', wordId: 'w1' });
    routes.openSentence('Plants grow.', 'hi');
    routes.playWords(['w1', 'w2', 'w3']);
    expect(navigate.mock.calls).toEqual([
      ['ChainCard', { target: { kind: 'word', wordId: 'w1' }, source: 'scan' }],
      ['Sentence', { text: 'Plants grow.', lang: 'hi' }],
      ['SignBack', { wordIds: ['w1', 'w2', 'w3'] }],
    ]);
  });
});
