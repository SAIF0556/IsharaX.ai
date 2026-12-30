import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import type { Book } from '@/data/repositories/booksRepo';
import { BooksPane } from '@/features/books/BooksPane';
import { useNcertPicker } from '@/features/books/NcertDownloadCard';
import { useNcertDownload } from '@/features/books/ncertStore';
import { AVAILABLE_CLASSES } from '@/features/library/studyChoice';
import { initI18n } from '@/i18n';

const mockStore: Record<string, unknown> = {};
let mockBooks: Book[] = [];
let mockCatalogSize = 3;
let mockStudying = false;

jest.mock('@/features/studyTime/useStudyActive', () => ({ useStudyActive: () => mockStudying }));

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
    getNcertSelection: () => [],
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
  mockStudying = false;
  useNcertPicker.setState({ request: null });
});
afterEach(() => jest.restoreAllMocks());

const open = async () => {
  await render(<BooksPane onOpenBook={jest.fn()} />);
  await act(async () => {});
};

describe('Add book during study time', () => {
  it('is hidden while study time runs, because the file picker leaves the app', async () => {
    mockStudying = true;
    await open();
    expect(screen.queryByTestId('books-add')).toBeNull();
    // The empty shelf does not ask for a book the child cannot add now.
    expect(screen.queryByText("Add a PDF book to read it here.")).toBeNull();
  });

  it('is there otherwise', async () => {
    await open();
    expect(screen.getByTestId('books-add')).toBeTruthy();
    expect(screen.getByText("Add a PDF book to read it here.")).toBeTruthy();
  });
});

describe('class and medium in the Books tab', () => {
  it('asks which class and medium the learner reads, then opens the NCERT book picker', async () => {
    await open();
    expect(screen.getByText('Which class are you in?')).toBeTruthy();
    expect(screen.queryByTestId('ncert-picker')).toBeNull();
    await fireEvent.press(screen.getByTestId('study-class-6'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(mockStore).toMatchObject({ klass: 6, medium: 'hi' });
    await act(async () => {});
    expect(screen.getByTestId('ncert-picker')).toBeTruthy();
    expect(screen.getByText('Nothing chosen yet')).toBeTruthy();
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
    await act(async () => {});
    await fireEvent.press(screen.getByTestId('ncert-picker-close'));
    expect(useNcertPicker.getState().request).toBeNull();
    await fireEvent.press(screen.getByTestId('books-study-change'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(useNcertPicker.getState().request).toBeNull();
    await fireEvent.press(screen.getByTestId('books-study-change'));
    await fireEvent.press(screen.getByTestId('study-medium-en'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(useNcertPicker.getState().request).toEqual({ klass: 6, medium: 'en' });
  });

  it('does not ask when there are no books to download for the choice', async () => {
    mockCatalogSize = 0;
    await open();
    await fireEvent.press(screen.getByTestId('study-class-6'));
    await fireEvent.press(screen.getByTestId('study-medium-hi'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(useNcertPicker.getState().request).toBeNull();
    // ...and asks later, once books are listed for it.
    expect(mockStore['asked.6.hi']).toBeUndefined();
  });

  it('lets the learner pick any class the catalog lists and saves it', async () => {
    const last = AVAILABLE_CLASSES[AVAILABLE_CLASSES.length - 1] as number;
    await open();
    await fireEvent.press(screen.getByTestId(`study-class-${last}`));
    await fireEvent.press(screen.getByTestId('study-medium-en'));
    await fireEvent.press(screen.getByTestId('study-save'));
    expect(mockStore).toMatchObject({ klass: last, medium: 'en' });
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

  it('refreshes My Books as NCERT downloads progress and finish', async () => {
    mockBooks = [];
    await open();
    expect(screen.queryByTestId('card-dl1')).toBeNull();

    mockBooks = [book('dl1', 'Maths – Chapter 1', 'Maths')];
    await act(async () => {
      useNcertDownload.setState({ progress: { done: 1, failed: 0, total: 2 } });
    });
    await act(async () => {});
    expect(screen.getByTestId('card-dl1')).toBeTruthy();
  });
});
