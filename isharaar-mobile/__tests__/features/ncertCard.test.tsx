import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { NcertDownloadCard, useNcertPicker } from '@/features/books/NcertDownloadCard';
import { ncertPath } from '@/features/books/ncertCatalog';
import { useNcertDownload } from '@/features/books/ncertStore';
import { settings } from '@/data/kv/settings';
import { initI18n } from '@/i18n';

const BOOKS = [1, 2, 3].map(n => ({ driveId: `file${String(n).padStart(10, '0')}`, file: `fhgp10${n}.pdf`, subject: 'Maths', title: `Maths – Chapter ${n}`, lang: 'hi' as const, medium: 'hi' as const, bytes: 100 * 1024 * 1024 }));
let mockCatalog: typeof BOOKS = BOOKS;
let mockOnline = true;
let mockRegistered: string[] = [];

jest.mock('@/features/books/ncertCatalog', () => ({
  ...jest.requireActual('@/features/books/ncertCatalog'),
  ncertBooks: () => mockCatalog,
}));
jest.mock('@/features/books/ncertStore', () => {
  const { create } = require('zustand');
  return {
    useNcertDownload: create(() => ({ klass: null, progress: null, last: null, start: jest.fn(), stop: jest.fn() })),
  };
});
jest.mock('@/data/kv/settings', () => ({ settings: { getNcertSelection: jest.fn(() => []) } }));
jest.mock('@/lib/useOnline', () => ({ readOnline: () => mockOnline }));
jest.mock('@/app/session', () => ({ useCurrentProfile: () => ({ id: 'p1' }) }));
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ books: { list: async () => mockRegistered.map(filePath => ({ filePath })) } }),
}));

beforeAll(() => initI18n('en'));
beforeEach(() => {
  mockCatalog = BOOKS;
  mockOnline = true;
  mockRegistered = [];
  (settings.getNcertSelection as jest.Mock).mockReturnValue([]);
  useNcertPicker.setState({ request: null });
  useNcertDownload.setState({ klass: null, progress: null, last: null });
  (useNcertDownload.getState().start as jest.Mock).mockClear();
});
afterEach(() => jest.restoreAllMocks());

describe('NcertDownloadCard', () => {
  it('shows nothing for a class with no books listed', async () => {
    mockCatalog = [];
    await render(<NcertDownloadCard klass={6} medium="hi" />);
    expect(screen.queryByTestId('ncert-card')).toBeNull();
  });

  it('opens the picker (nothing ticked) instead of asking to download everything', async () => {
    await render(<NcertDownloadCard klass={6} medium="hi" />);
    await act(async () => {});
    expect(screen.queryByTestId('ncert-picker')).toBeNull();
    await fireEvent.press(screen.getByTestId('ncert-download'));
    await act(async () => {});
    expect(screen.getByTestId('ncert-picker')).toBeTruthy();
    expect(screen.getByText('Nothing chosen yet')).toBeTruthy();
    expect(useNcertDownload.getState().start).not.toHaveBeenCalled();
  });

  it('offers to continue an interrupted choice with only the chapters still missing', async () => {
    (settings.getNcertSelection as jest.Mock).mockReturnValue([BOOKS[0]!.driveId, BOOKS[1]!.driveId]);
    mockRegistered = [ncertPath(6, BOOKS[0] as (typeof BOOKS)[number])];
    await render(<NcertDownloadCard klass={6} medium="hi" />);
    await act(async () => {});
    await fireEvent.press(screen.getByTestId('ncert-resume'));
    const call = (useNcertDownload.getState().start as jest.Mock).mock.calls[0];
    expect(call?.slice(0, 3)).toEqual(['p1', 6, 'hi']);
    expect((call?.[3] as { driveId: string }[]).map(b => b.driveId)).toEqual([BOOKS[1]!.driveId]);
  });

  it('has no resume button when nothing was left over', async () => {
    await render(<NcertDownloadCard klass={6} medium="hi" />);
    await act(async () => {});
    expect(screen.queryByTestId('ncert-resume')).toBeNull();
  });

  it('shows progress with a stop button while downloading', async () => {
    useNcertDownload.setState({ klass: 6, progress: { done: 1, failed: 0, total: 3 } });
    await render(<NcertDownloadCard klass={6} medium="hi" />);
    await act(async () => {});
    expect(screen.getByText('Downloading books 1 of 3')).toBeTruthy();
    await fireEvent.press(screen.getByTestId('ncert-stop'));
    expect(useNcertDownload.getState().stop).toHaveBeenCalled();
  });

  it('says the books are on the phone once all are in My Books', async () => {
    mockRegistered = BOOKS.map(b => ncertPath(6, b));
    await render(<NcertDownloadCard klass={6} medium="hi" />);
    await act(async () => {});
    expect(screen.getByText('NCERT books of Class 6 are on this phone')).toBeTruthy();
    expect(screen.queryByTestId('ncert-download')).toBeNull();
  });

  it('explains how the last run ended, next to the button to try again', async () => {
    mockRegistered = [ncertPath(6, BOOKS[0] as (typeof BOOKS)[number])];
    useNcertDownload.setState({ last: { klass: 6, stopped: 'noSpace', failed: 0 } });
    await render(<NcertDownloadCard klass={6} medium="hi" />);
    await act(async () => {});
    expect(screen.getByTestId('ncert-message').props.children).toBe('Not enough space on the phone for these books.');
    expect(screen.getByTestId('ncert-download')).toBeTruthy();
  });
});
