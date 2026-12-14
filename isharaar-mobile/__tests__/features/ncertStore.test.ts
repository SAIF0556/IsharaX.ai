import type { NcertBook } from '@/features/books/ncertCatalog';
import type { NcertResult } from '@/features/books/ncertDownload';

const mockSetNcertSelection = jest.fn();
const mockDownloadNcertBooks = jest.fn();

jest.mock('expo-file-system', () => ({
  Directory: class {},
  File: class {},
  FileMode: { ReadOnly: 0 },
  Paths: { document: { uri: 'file:///doc/' } },
}));
jest.mock('@/data/kv/settings', () => ({
  settings: {
    setNcertSelection: (...args: unknown[]) => mockSetNcertSelection(...args),
  },
}));
jest.mock('@/data/repositories', () => ({
  repos: () => ({ books: {} }),
}));
jest.mock('@/features/books/booksNative', () => ({ booksNative: {} }));
jest.mock('@/lib/useOnline', () => ({ readOnline: () => true }));
jest.mock('@/features/books/ncertDownload', () => ({
  downloadNcertBooks: (...args: unknown[]) => mockDownloadNcertBooks(...args),
}));

import { useNcertDownload } from '@/features/books/ncertStore';

const BOOK: NcertBook = {
  driveId: 'abcdefghij1',
  file: 'fhgp101.pdf',
  subject: 'Maths',
  title: 'Maths – Chapter 1',
  lang: 'en',
  medium: 'en',
  bytes: 1024,
};

beforeEach(() => {
  mockSetNcertSelection.mockReset();
  mockDownloadNcertBooks.mockReset();
  useNcertDownload.setState({ klass: null, progress: null, last: null });
});

describe('useNcertDownload', () => {
  it('saves the selection on start and clears it after a clean finish', async () => {
    const clean: NcertResult = { done: 1, failed: 0, total: 1, added: 1 };
    mockDownloadNcertBooks.mockResolvedValue(clean);

    const out = await useNcertDownload.getState().start('p1', 6, 'en', [BOOK]);
    expect(out).toEqual(clean);
    expect(mockSetNcertSelection).toHaveBeenNthCalledWith(1, 6, 'en', [BOOK.driveId]);
    expect(mockSetNcertSelection).toHaveBeenNthCalledWith(2, 6, 'en', []);
    expect(useNcertDownload.getState()).toMatchObject({ klass: null, progress: null, last: { klass: 6, failed: 0 } });
  });

  it('keeps the saved selection when cancelled or when any book fails', async () => {
    mockDownloadNcertBooks.mockResolvedValue({ done: 0, failed: 0, total: 1, added: 0, stopped: 'cancelled' });
    await useNcertDownload.getState().start('p1', 6, 'en', [BOOK]);
    expect(mockSetNcertSelection).toHaveBeenCalledTimes(1);

    mockSetNcertSelection.mockClear();
    mockDownloadNcertBooks.mockResolvedValue({ done: 0, failed: 1, total: 1, added: 0 });
    await useNcertDownload.getState().start('p1', 6, 'en', [BOOK]);
    expect(mockSetNcertSelection).toHaveBeenCalledTimes(1);
  });

  it('rejects a second concurrent start with null and signals shouldStop on stop()', async () => {
    let release!: (value: NcertResult) => void;
    let capturedHooks: { shouldStop?: () => boolean } | undefined;
    mockDownloadNcertBooks.mockImplementation((_p, _k, _b, _deps, hooks) => {
      capturedHooks = hooks;
      return new Promise<NcertResult>(resolve => {
        release = resolve;
      });
    });

    const first = useNcertDownload.getState().start('p1', 6, 'en', [BOOK]);
    expect(await useNcertDownload.getState().start('p1', 7, 'en', [BOOK])).toBeNull();
    expect(capturedHooks?.shouldStop?.()).toBe(false);

    useNcertDownload.getState().stop();
    expect(capturedHooks?.shouldStop?.()).toBe(true);

    release({ done: 0, failed: 0, total: 1, added: 0, stopped: 'cancelled' });
    await first;
  });

  it('resets state to failing when downloadNcertBooks throws', async () => {
    mockDownloadNcertBooks.mockRejectedValue(new Error('boom'));
    const out = await useNcertDownload.getState().start('p1', 8, 'hi', [BOOK]);
    expect(out).toBeNull();
    expect(useNcertDownload.getState()).toMatchObject({
      klass: null,
      progress: null,
      last: { klass: 8, stopped: 'failing', failed: 0 },
    });
  });
});
