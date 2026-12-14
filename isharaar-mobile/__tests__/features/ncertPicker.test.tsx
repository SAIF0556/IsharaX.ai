import { act, fireEvent, render, screen } from '@testing-library/react-native';
import React from 'react';
import { NcertPicker } from '@/features/books/NcertPicker';
import { ncertPath } from '@/features/books/ncertCatalog';
import { useNcertDownload } from '@/features/books/ncertStore';
import { initI18n, setI18nLanguage } from '@/i18n';

const MB = 1024 * 1024;
const mk = (id: string, subject: string, book: string, n: number) => ({
  driveId: id.padEnd(10, 'x'),
  file: `${id}.pdf`,
  subject,
  book,
  title: `${book} – Chapter ${n}`,
  lang: 'en' as const,
  medium: 'en' as const,
  bytes: 10 * MB,
});
const mockBooks = [mk('m1', 'Maths', 'Ganita', 1), mk('m2', 'Maths', 'Ganita', 2), mk('s1', 'Science', 'Curiosity', 1)];
let mockRegistered: string[] = [];
let mockOnline = true;

jest.mock('@/features/books/ncertCatalog', () => ({
  ...jest.requireActual('@/features/books/ncertCatalog'),
  ncertBooks: () => mockBooks,
}));
jest.mock('@/features/books/ncertStore', () => {
  const { create } = require('zustand');
  return { useNcertDownload: create(() => ({ klass: null, progress: null, last: null, start: jest.fn(), stop: jest.fn() })) };
});
jest.mock('@/lib/useOnline', () => ({ readOnline: () => mockOnline }));
jest.mock('@react-navigation/native', () => ({
  useFocusEffect: (callback: () => void) => require('react').useEffect(callback, [callback]),
}));
jest.mock('@/app/session', () => ({ useCurrentProfile: () => ({ id: 'p1' }) }));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ books: { list: async () => mockRegistered.map(filePath => ({ filePath })) } }),
}));

const id = (s: string) => s.padEnd(10, 'x');
const key = {
  maths: 's:Maths',
  ganita: 'b:Maths/Ganita',
};

beforeAll(() => initI18n('en'));
beforeEach(() => {
  mockRegistered = [];
  mockOnline = true;
  setI18nLanguage('en');
  (useNcertDownload.getState().start as jest.Mock).mockClear();
});

async function open() {
  const onClose = jest.fn();
  await render(<NcertPicker klass={7} medium="en" visible onClose={onClose} />);
  await act(async () => {});
  return onClose;
}

describe('NcertPicker', () => {
  it('opens collapsed with nothing ticked and Download disabled', async () => {
    await open();
    expect(screen.getByTestId(`ncert-row-${key.maths}`)).toBeTruthy();
    expect(screen.queryByTestId(`ncert-row-${id('m1')}`)).toBeNull();
    expect(screen.getByText('Nothing chosen yet')).toBeTruthy();
    expect(screen.getByTestId('ncert-picker-download').props.accessibilityState?.disabled).toBe(true);
  });

  it('ticking a subject ticks its chapters and shows the running total', async () => {
    await open();
    await fireEvent.press(screen.getByTestId(`ncert-check-${key.maths}`));
    expect(screen.getByText('2 chapters, 20 MB')).toBeTruthy();
    expect(screen.getByTestId(`ncert-check-${key.maths}`).props.accessibilityState.checked).toBe(true);
    await fireEvent.press(screen.getByTestId(`ncert-open-${key.maths}`));
    await fireEvent.press(screen.getByTestId(`ncert-open-${key.ganita}`));
    expect(screen.getByTestId(`ncert-check-${id('m1')}`).props.accessibilityState.checked).toBe(true);
    // Untick one chapter: the subject becomes partial.
    await fireEvent.press(screen.getByTestId(`ncert-check-${id('m1')}`));
    expect(screen.getByText('1 chapter, 10 MB')).toBeTruthy();
    expect(screen.getByTestId(`ncert-check-${key.maths}`).props.accessibilityState.checked).toBe('mixed');
  });

  it('shows downloaded chapters as such: not tickable and not counted', async () => {
    mockRegistered = [ncertPath(7, mockBooks[0]!)];
    await open();
    await fireEvent.press(screen.getByTestId(`ncert-open-${key.maths}`));
    await fireEvent.press(screen.getByTestId(`ncert-open-${key.ganita}`));
    expect(screen.getByTestId(`ncert-check-${id('m1')}`).props.accessibilityState.disabled).toBe(true);
    expect(screen.getByTestId(`ncert-check-${id('m1')}`).props.accessibilityLabel).toContain('downloaded');
    await fireEvent.press(screen.getByTestId(`ncert-check-${key.maths}`));
    expect(screen.getByText('1 chapter, 10 MB')).toBeTruthy();
  });

  it('downloads only the chosen chapters, then closes', async () => {
    const onClose = await open();
    await fireEvent.press(screen.getByTestId(`ncert-check-s:Science`));
    await fireEvent.press(screen.getByTestId('ncert-picker-download'));
    const start = useNcertDownload.getState().start as jest.Mock;
    expect(start).toHaveBeenCalledTimes(1);
    expect(start.mock.calls[0]?.slice(0, 3)).toEqual(['p1', 7, 'en']);
    expect((start.mock.calls[0]?.[3] as { driveId: string }[]).map(b => b.driveId)).toEqual([id('s1')]);
    expect(onClose).toHaveBeenCalled();
  });

  it('does not start offline', async () => {
    mockOnline = false;
    await open();
    await fireEvent.press(screen.getByTestId(`ncert-check-${key.maths}`));
    await fireEvent.press(screen.getByTestId('ncert-picker-download'));
    expect(useNcertDownload.getState().start).not.toHaveBeenCalled();
  });

  it('stays open and skips start when another class download is already active', async () => {
    useNcertDownload.setState({ klass: 6, progress: { done: 1, failed: 0, total: 5 } });
    try {
      const onClose = await open();
      await fireEvent.press(screen.getByTestId(`ncert-check-${key.maths}`));
      await fireEvent.press(screen.getByTestId('ncert-picker-download'));
      expect(useNcertDownload.getState().start).not.toHaveBeenCalled();
      expect(onClose).not.toHaveBeenCalled();
    } finally {
      useNcertDownload.setState({ klass: null, progress: null });
    }
  });

  it('works in Hindi', async () => {
    setI18nLanguage('hi');
    await open();
    await fireEvent.press(screen.getByTestId(`ncert-check-${key.maths}`));
    expect(screen.getByText('2 अध्याय, 20 MB')).toBeTruthy();
  });
});
