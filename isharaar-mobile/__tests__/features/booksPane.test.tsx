import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { Alert } from 'react-native';
import type { Book } from '@/data/repositories/booksRepo';
import { BooksPane } from '@/features/books/BooksPane';
import { initI18n } from '@/i18n';

const mockStore: Record<string, unknown> = {};
let mockBooks: Book[] = [];
let mockCatalogSize = 3;

jest.mock('@/data/kv/settings', () => ({
  settings: {
    getStudyClass: () => mockStore.klass ?? null,
    setStudyClass: (v: number) => {
      mockStore.klass = v;
    },
    getStudyMedium: () => mockStore.medium ?? null,
    setStudyMedium: (v: string) => {
      mockStore.medium = v;
    },
    getNcertAsked: (k: number, m: string) => mockStore[`asked.${k}.${m}`] === true,
    setNcertAsked: (k: number, m: string) => {
      mockStore[`asked.${k}.${m}`] = true;
    },
    getBundledBooks: () => [],
    setBundledBooks: () => {},
    getLessonsDone: () => [],
  },
}));
jest.mock('@/app/session', () => ({ useCurrentProfile: () => ({ id: 'p1' }) }));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ books: { list: async () => mockBooks, create: async () => {}, setLang: async () => {}, countByPath: async () => 0, remove: async () => null } }),
}));
jest.mock('@/features/books/booksNative', () => ({
  booksNative: { listBundledBooks: async () => [], getImportProgress: () => ({ copiedBytes: 0, totalBytes: 0 }) },
  BooksError: class extends Error {},
}));
jest.mock('@/features/books/ncertStore', () => {
  const { create } = require('zustand');
  return { useNcertDownload: create(() => ({ klass: null, progress: null, last: null, start: jest.fn(), stop: jest.fn() })) };
});
jest.mock('@/features/books/ncertCatalog', () => ({
  ...jest.requireActual('@/features/books/ncertCatalog'),
  ncertBooks: () =>
    Array.from({ length: mockCatalogSize }, (_, i) => ({ driveId: `file${i}0000000`, file: `fhgp10${i}.pdf`, subject: 'Maths', title: `Maths – Chapter ${i}`, lang: 'hi', medium: 'hi', bytes: 100 * 1024 * 1024 })),
}));
jest.mock('@/lib/useOnline', () => ({ readOnline: () => true }));
jest.mock('@/features/books/BookCard', () => ({
  BookCard: ({ book }: { book: Book }) => require('react').createElement('Text', { testID: `card-${book.id}` }, book.fileName),
}));
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));

const book = (id: string, fileName: string, folder: string): Book => ({ id, profileId: 'p1', fileName, filePath: `books/${id}.pdf`, pageCount: 3, sizeBytes: 1, lang: 'hi', addedAt: 1, lastPage: 0, pageRatio: 1.4, folder });

beforeAll(() => initI18n('en'));
beforeEach(() => {
  for (const k of Object.keys(mockStore)) {
    delete mockStore[k];
  }
  mockBooks = [];
  mockCatalogSize = 3;
  jest.spyOn(Alert, 'alert').mockImplementation(() => {});
});
afterEach(() => jest.restoreAllMocks());

const open = async () => {
  await render(<BooksPane onOpenBook={jest.fn()} />);
  await act(async () => {});
};

describe('class and medium in the Books tab', () => {
  it('asks which class and medium the learner reads, then asks about downloading their NCERT books', async () => {
    await open();
    expect(screen.getByText('Which class are you in?')).toBeTruthy();
    expect(Alert.alert).not.toHaveBeenCalled();
    await fireEvent.press(screen.getByTestId('study-class-6'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(mockStore).toMatchObject({ klass: 6, medium: 'hi' });
    expect(Alert.alert).toHaveBeenCalledTimes(1);
    const [title, body] = (Alert.alert as jest.Mock).mock.calls[0];
    expect(title).toBe('Download your NCERT books?');
    expect(body).toContain('Do you want to download your Class 6 NCERT books?');
    expect(screen.getByTestId('books-study')).toBeTruthy();
  });

  it('folds the class and medium card away and opens it again', async () => {
    await open();
    await fireEvent.press(screen.getByTestId('study-class-6'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(screen.getByTestId('books-study-change')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('books-study-toggle'));
    expect(screen.queryByTestId('books-study-change')).toBeNull();
    expect(screen.getByTestId('books-study')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('books-study-toggle'));
    expect(screen.getByTestId('books-study-change')).toBeTruthy();
  });

  it('asks only once for a class and medium, but again for another medium', async () => {
    await open();
    await fireEvent.press(screen.getByTestId('study-class-6'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    await fireEvent.press(screen.getByTestId('books-study-change'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(Alert.alert).toHaveBeenCalledTimes(1);
    await fireEvent.press(screen.getByTestId('books-study-change'));
    await fireEvent.press(screen.getByTestId('study-medium-en'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(Alert.alert).toHaveBeenCalledTimes(2);
  });

  it('does not ask when there are no books to download for the choice', async () => {
    mockCatalogSize = 0;
    await open();
    await fireEvent.press(screen.getByTestId('study-class-6'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(Alert.alert).not.toHaveBeenCalled();
    // ...and asks later, once books are listed for it.
    expect(mockStore['asked.6.hi']).toBeUndefined();
  });

  it('shows the saved choice instead of asking again', async () => {
    mockStore.klass = 6;
    mockStore.medium = 'hi';
    await open();
    expect(screen.queryByText('Which class are you in?')).toBeNull();
    expect(screen.getByTestId('books-study').props.children).toBe('Class 6 · Hindi medium');
  });
});

describe('books folder by folder', () => {
  beforeEach(() => {
    mockStore.klass = 6;
    mockStore.medium = 'hi';
  });

  it('shows a folder for each subject with its books, and the learner\'s own books last', async () => {
    mockBooks = [book('m2', 'Maths – Chapter 2', 'Maths'), book('s1', 'Science – Chapter 1', 'Science'), book('m1', 'Maths – Chapter 1', 'Maths'), book('own', 'My notes', '')];
    await open();
    expect(screen.getByLabelText('Maths, 2 books')).toBeTruthy();
    expect(screen.getByLabelText('Science, 1 book')).toBeTruthy();
    expect(screen.getByLabelText('My own books, 1 book')).toBeTruthy();
    expect(screen.getByTestId('card-m1')).toBeTruthy();
    expect(screen.getByTestId('card-own')).toBeTruthy();
  });

  it('opens and closes a folder, and starts with folders closed when there are many books', async () => {
    mockBooks = Array.from({ length: 14 }, (_, i) => book(`b${i}`, `Maths – Chapter ${i + 1}`, i < 7 ? 'Maths' : 'Science'));
    await open();
    expect(screen.queryByTestId('card-b0')).toBeNull();
    await fireEvent.press(screen.getByTestId('folder-Maths'));
    expect(screen.getByTestId('card-b0')).toBeTruthy();
    expect(screen.queryByTestId('card-b8')).toBeNull();
    await fireEvent.press(screen.getByTestId('folder-Maths'));
    expect(screen.queryByTestId('card-b0')).toBeNull();
  });
});
