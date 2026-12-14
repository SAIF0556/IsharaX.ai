import { act, render } from '@testing-library/react-native';
import React from 'react';
import { BookPageView } from '@/features/books/BookPageView';
import { initI18n } from '@/i18n';

let mockOnline = true;
const mockLoadPage = jest.fn();
const mockSignSpans = jest.fn();
const mockWarmVideos = jest.fn();

jest.mock('expo-image', () => ({
  Image: (p: Record<string, unknown>) => require('react').createElement('Image', p),
}));
jest.mock('@/data/repositories', () => ({ repos: () => ({ books: {} }) }));
jest.mock('@/features/books/booksNative', () => ({ booksNative: {} }));
jest.mock('@/lib/useOnline', () => ({ readOnline: () => mockOnline }));
jest.mock('@/features/books/pageWords', () => ({ loadPage: (...args: unknown[]) => mockLoadPage(...args) }));
jest.mock('@/features/books/signSpans', () => ({ signSpans: (...args: unknown[]) => mockSignSpans(...args) }));
jest.mock('@/features/library/libraryCache', () => ({
  warmVideos: (...args: unknown[]) => mockWarmVideos(...args),
}));

beforeAll(() => initI18n('en'));

beforeEach(() => {
  mockOnline = true;
  mockLoadPage.mockReset().mockResolvedValue({
    imagePath: '/cache/p0.jpg',
    width: 300,
    height: 400,
    words: [{ text: 'Tree', x: 1, y: 1, width: 10, height: 10 }],
  });
  mockSignSpans.mockReset().mockResolvedValue([
    { start: 0, end: 0, videos: [{ id: 1, title: 'Tree', lang: 'en', variant: 1, driveId: 'driveTree001', bytes: 1, inBooks: true, gloss: '' }] },
  ]);
  mockWarmVideos.mockReset().mockResolvedValue(undefined);
});

describe('BookPageView prefetch', () => {
  it('skips sign video prefetch while offline', async () => {
    mockOnline = false;
    await render(
      <BookPageView
        bookId="b1"
        filePath="books/x.pdf"
        lang="en"
        pageCount={2}
        pageRatio={1.4}
        index={0}
        width={300}
        onWord={jest.fn()}
        onUnsupportedTap={jest.fn()}
      />,
    );
    await act(async () => {});
    expect(mockSignSpans).toHaveBeenCalledTimes(1);
    expect(mockWarmVideos).not.toHaveBeenCalled();
  });

  it('passes a cancellation predicate that turns true after unmount', async () => {
    const view = await render(
      <BookPageView
        bookId="b1"
        filePath="books/x.pdf"
        lang="en"
        pageCount={2}
        pageRatio={1.4}
        index={0}
        width={300}
        onWord={jest.fn()}
        onUnsupportedTap={jest.fn()}
      />,
    );
    await act(async () => {});
    expect(mockWarmVideos).toHaveBeenCalledTimes(1);
    const shouldStop = mockWarmVideos.mock.calls[0]?.[1] as (() => boolean) | undefined;
    expect(shouldStop?.()).toBe(false);
    await view.unmount();
    expect(shouldStop?.()).toBe(true);
  });
});
