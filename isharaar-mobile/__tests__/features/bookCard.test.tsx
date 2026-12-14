import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import type { Book } from '@/data/repositories/booksRepo';
import { BookCard, COVER_WIDTH, forgetCover } from '@/features/books/BookCard';
import { bookCardLabel } from '@/features/books/bookLabel';
import { initI18n } from '@/i18n';

const mockRender = jest.fn();

jest.mock('@/features/books/booksNative', () => ({ booksNative: { renderPage: (...args: unknown[]) => mockRender(...args) } }));
jest.mock('expo-image', () => ({ Image: (p: { testID: string; source: { uri: string } }) => require('react').createElement('Image', { testID: p.testID, uri: p.source.uri }) }));

const book = (over: Partial<Book> = {}): Book => ({
  id: 'b1',
  profileId: 'p1',
  fileName: 'Maths – Chapter 6',
  filePath: 'books/bundled-fhgp106.pdf',
  pageCount: 22,
  sizeBytes: 1,
  lang: 'hi',
  addedAt: 1,
  lastPage: 0,
  pageRatio: 1.414,
  folder: 'Maths',
  ...over,
});

const handlers = () => ({ onOpen: jest.fn(), onAskRemove: jest.fn(), onConfirmRemove: jest.fn(), onCancelRemove: jest.fn() });

beforeAll(() => initI18n('en'));
beforeEach(() => mockRender.mockReset());

describe('BookCard', () => {
  it('shows the first page as a preview over the title and page count, and opens on a tap', async () => {
    mockRender.mockResolvedValue({ imagePath: '/cache/books/abc_0.jpg', width: 360, height: 509 });
    const h = handlers();
    await render(<BookCard book={book()} confirming={false} {...h} />);
    expect(screen.getByText('CH:6 "परिमाप और क्षेत्रफल"')).toBeTruthy();
    expect(screen.getByText('22 pages')).toBeTruthy();
    await act(async () => {});
    expect(mockRender).toHaveBeenCalledWith('books/bundled-fhgp106.pdf', 0, COVER_WIDTH);
    expect(screen.getByTestId('book-cover-image-b1').props.uri).toBe('file:///cache/books/abc_0.jpg');
    await fireEvent.press(screen.getByTestId('book-b1'));
    expect(h.onOpen).toHaveBeenCalled();
  });

  it('shows a book icon, not an error, when the first page cannot be drawn', async () => {
    mockRender.mockRejectedValue(new Error('render'));
    await render(<BookCard book={book({ id: 'b2', filePath: 'books/other.pdf' })} confirming={false} {...handlers()} />);
    await act(async () => {});
    expect(screen.queryByTestId('book-cover-image-b2')).toBeNull();
    expect(screen.getByTestId('book-cover-b2')).toBeTruthy();
  });

  it('draws a book\'s preview only once, even when its card is shown again', async () => {
    mockRender.mockResolvedValue({ imagePath: '/cache/x.jpg', width: 1, height: 1 });
    const b = book({ id: 'b3', filePath: 'books/again.pdf' });
    const first = await render(<BookCard book={b} confirming={false} {...handlers()} />);
    await act(async () => {});
    await first.unmount();
    await render(<BookCard book={b} confirming={false} {...handlers()} />);
    await act(async () => {});
    expect(mockRender).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('book-cover-image-b3')).toBeTruthy();
  });

  it('re-renders the cover after forgetCover clears its cache entry', async () => {
    mockRender.mockResolvedValue({ imagePath: '/cache/x2.jpg', width: 1, height: 1 });
    const b = book({ id: 'b3b', filePath: 'books/forgotten.pdf' });
    const first = await render(<BookCard book={b} confirming={false} {...handlers()} />);
    await act(async () => {});
    await first.unmount();
    forgetCover(b.filePath);
    await render(<BookCard book={b} confirming={false} {...handlers()} />);
    await act(async () => {});
    expect(mockRender).toHaveBeenCalledTimes(2);
  });

  it('asks before removing, and removes or cancels on the answer', async () => {
    mockRender.mockResolvedValue({ imagePath: '/cache/y.jpg', width: 1, height: 1 });
    const h = handlers();
    const view = await render(<BookCard book={book({ id: 'b4', filePath: 'books/rm.pdf' })} confirming={false} {...h} />);
    await fireEvent.press(screen.getByTestId('book-remove-b4'));
    expect(h.onAskRemove).toHaveBeenCalled();
    await view.rerender(<BookCard book={book({ id: 'b4', filePath: 'books/rm.pdf' })} confirming {...h} />);
    expect(screen.getByText('Remove this book?')).toBeTruthy();
    await fireEvent.press(screen.getByLabelText('Yes'));
    expect(h.onConfirmRemove).toHaveBeenCalled();
    await fireEvent.press(screen.getByLabelText('No'));
    expect(h.onCancelRemove).toHaveBeenCalled();
  });
});

describe('bookCardLabel', () => {
  it('gives CH:n and the chapter name, and no subject', () => {
    expect(bookCardLabel(book(), 'en')).toBe('CH:6 "Perimeter and Area"');
    expect(bookCardLabel(book(), 'hi')).toBe('CH:6 "परिमाप और क्षेत्रफल"');
  });
  it('names chapters of every Class 6 subject', () => {
    expect(bookCardLabel(book({ fileName: 'Science – Chapter 4', filePath: 'books/x.pdf' }), 'en')).toBe('CH:4 "Exploring Magnets"');
    expect(bookCardLabel(book({ fileName: 'x', filePath: 'books/ncert/class6/hindi/fhml104.pdf' }), 'hi')).toBe('CH:4 "हार की जीत"');
  });
  it('gives just CH:n when the chapter name is not known, and the file name for other books', () => {
    expect(bookCardLabel(book({ fileName: 'Sanskrit – Chapter 3', filePath: 'books/x.pdf' }), 'en')).toBe('CH:3');
    expect(bookCardLabel(book({ fileName: 'My notes', filePath: 'books/y.pdf' }), 'en')).toBe('My notes');
  });
});
