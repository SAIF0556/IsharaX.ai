import type { NewBook } from '@/data/repositories/booksRepo';
import { bundledPathFor, folderName, looksLikePdf, ncertBooks, ncertPath, ncertUrl, type NcertBook } from '@/features/books/ncertCatalog';
import { downloadNcertBooks, folderLabel, KEEP_FREE_BYTES, type NcertDeps } from '@/features/books/ncertDownload';

const PDF = new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d, 0x31]);
const HTML = new Uint8Array([0x3c, 0x21, 0x44, 0x4f, 0x43, 0x54]);
const MB = 1024 * 1024;

const book = (n: number, lang: 'en' | 'hi' = 'hi'): NcertBook => ({
  driveId: `file${String(n).padStart(10, '0')}`,
  file: `fhgp1${String(n).padStart(2, '0')}.pdf`,
  subject: 'Maths',
  title: `Maths – Chapter ${n}`,
  lang,
  medium: lang,
  bytes: 10 * MB,
});
const path = (n: number) => ncertPath(6, book(n));

interface Phone {
  files: Set<string>;
  headers: Map<string, Uint8Array>;
  rows: NewBook[];
  langs: Array<[string, string]>;
  downloads: string[];
  deps: NcertDeps;
}

function phone(opts: { serve?: (url: string, attempt: number) => Uint8Array | 'throw'; free?: number; online?: boolean; badPdf?: boolean; existing?: string[] } = {}): Phone {
  const files = new Set<string>(opts.existing ?? []);
  const headers = new Map<string, Uint8Array>();
  const rows: NewBook[] = [];
  const langs: Array<[string, string]> = [];
  const downloads: string[] = [];
  const attempts = new Map<string, number>();
  let n = 0;
  const deps: NcertDeps = {
    fs: {
      exists: p => files.has(p),
      remove: p => {
        files.delete(p);
        headers.delete(p);
      },
      move: async (from, to) => {
        files.delete(from);
        files.add(to);
        headers.set(to, headers.get(from) ?? PDF);
      },
      header: p => headers.get(p) ?? PDF,
      download: async (url, to) => {
        downloads.push(url);
        const attempt = (attempts.get(url) ?? 0) + 1;
        attempts.set(url, attempt);
        const served = (opts.serve ?? (() => PDF))(url, attempt);
        if (served === 'throw') {
          throw new Error('network');
        }
        files.add(to);
        headers.set(to, served);
      },
    },
    native: {
      describePdf: async () => {
        if (opts.badPdf) {
          throw new Error('not a pdf');
        }
        return { pageCount: 12, sizeBytes: 10 * MB };
      },
      getFreeBytes: () => opts.free ?? 5000 * MB,
    },
    repo: {
      list: async profileId =>
        rows.filter(r => r.profileId === profileId).map(r => ({ ...r, folder: r.folder ?? '', addedAt: r.now, lastPage: 0, pageRatio: 1.4 })),
      create: async b => {
        rows.push(b);
      },
      setLang: async (_p, id, lang) => {
        langs.push([id, lang]);
      },
      remove: async (profileId, id) => {
        const idx = rows.findIndex(r => r.profileId === profileId && r.id === id);
        if (idx === -1) {
          return null;
        }
        const [removed] = rows.splice(idx, 1);
        return removed?.filePath ?? null;
      },
      countByPath: async filePath => rows.filter(r => r.filePath === filePath).length,
    },
    newId: () => `id${++n}`,
    now: () => 1000,
    online: () => opts.online ?? true,
  };
  return { files, headers, rows, langs, downloads, deps };
}

describe('NCERT catalog', () => {
  it('keeps only well-formed rows and drops repeated files', () => {
    const good = book(1);
    const source = {
      classes: { '6': [good, good, { ...book(2), driveId: 'bad id!' }, { ...book(3), bytes: 0 }, { ...book(4), lang: 'fr' }, { ...book(5), file: '../x.pdf' }, { ...book(6), subject: ' ' }, { ...book(7), medium: 'fr' }, {}] },
    };
    expect(ncertBooks(6, undefined, source as never)).toEqual([good]);
    expect(ncertBooks(7, undefined, source as never)).toEqual([]);
  });

  it('gives a learner their medium plus the English and Hindi language books', () => {
    const hindi = book(1);
    const english: NcertBook = { ...book(2, 'en'), subject: 'Science' };
    const language: NcertBook = { ...book(3), subject: 'English', medium: 'any' };
    const source = { classes: { '6': [hindi, english, language] } };
    expect(ncertBooks(6, 'hi', source).map(b => b.driveId)).toEqual([hindi.driveId, language.driveId]);
    expect(ncertBooks(6, 'en', source).map(b => b.driveId)).toEqual([english.driveId, language.driveId]);
    expect(ncertBooks(6, undefined, source)).toHaveLength(3);
  });

  it('builds the download link and the on-phone path, and refuses a bad id', () => {
    expect(ncertUrl('abcdefghij1')).toBe('https://drive.usercontent.google.com/download?id=abcdefghij1&export=download&confirm=t');
    expect(() => ncertUrl('x/../y')).toThrow();
    expect(ncertPath(6, { subject: 'Social Science', file: 'fhes101.pdf' })).toBe('books/ncert/class6/social-science/fhes101.pdf');
    expect(folderName('SST')).toBe('sst');
    expect(folderName('  ')).toBe('books');
    expect(bundledPathFor('fhgp106.pdf')).toBe('books/bundled-fhgp106.pdf');
    expect(folderLabel({ title: 'Exploring Society – Chapter 3', subject: 'Social Science' })).toBe('Social Science');
    expect(folderLabel({ title: 'Ganita Prakash – Chapter 3', subject: ' ' })).toBe('Ganita Prakash');
  });

  it('recognises a PDF by its first bytes', () => {
    expect(looksLikePdf(PDF)).toBe(true);
    expect(looksLikePdf(HTML)).toBe(false);
    expect(looksLikePdf(new Uint8Array([0x25]))).toBe(false);
  });
});

describe('downloadNcertBooks', () => {
  it('downloads each book, records it, and marks Hindi books as Hindi', async () => {
    const p = phone();
    const progress: number[] = [];
    const result = await downloadNcertBooks('p1', 6, [book(1), book(2, 'en')], p.deps, { onProgress: x => progress.push(x.done) });
    expect(result).toMatchObject({ added: 2, done: 2, failed: 0, total: 2 });
    expect(result.stopped).toBeUndefined();
    expect(p.rows.map(r => [r.fileName, r.filePath, r.lang, r.pageCount])).toEqual([
      ['Maths – Chapter 1', path(1), 'other', 12],
      ['Maths – Chapter 2', path(2), 'en', 12],
    ]);
    expect(p.langs).toEqual([['id1', 'hi']]);
    expect(p.files.has(`${path(1)}.part`)).toBe(false);
    expect(progress).toEqual([0, 1, 2]);
  });

  it('skips books already in My Books and registers a file already on the phone without downloading it', async () => {
    const p = phone({ existing: [path(2)] });
    await downloadNcertBooks('p1', 6, [book(1)], p.deps);
    p.downloads.length = 0;
    const result = await downloadNcertBooks('p1', 6, [book(1), book(2), book(3)], p.deps);
    expect(result.added).toBe(2);
    expect(p.downloads).toHaveLength(1);
    expect(p.rows).toHaveLength(3);
    // A third run finds everything done and does nothing.
    p.downloads.length = 0;
    expect(await downloadNcertBooks('p1', 6, [book(1), book(2), book(3)], p.deps)).toMatchObject({ added: 0, done: 3, failed: 0 });
    expect(p.downloads).toHaveLength(0);
  });

  it('tries a book twice, and treats a web page from Drive as a failure', async () => {
    const flaky = phone({ serve: (_u, attempt) => (attempt === 1 ? 'throw' : PDF) });
    expect(await downloadNcertBooks('p1', 6, [book(1)], flaky.deps)).toMatchObject({ added: 1, failed: 0 });

    const blocked = phone({ serve: () => HTML });
    const result = await downloadNcertBooks('p1', 6, [book(1)], blocked.deps);
    expect(result).toMatchObject({ added: 0, failed: 1 });
    expect(blocked.files.size).toBe(0);
    expect(blocked.rows).toHaveLength(0);
  });

  it('gives up after three books in a row fail, keeping what it already has', async () => {
    const p = phone({ serve: url => (url.includes(book(1).driveId) ? PDF : HTML) });
    const result = await downloadNcertBooks('p1', 6, [book(1), book(2), book(3), book(4), book(5)], p.deps);
    expect(result).toMatchObject({ added: 1, failed: 3, stopped: 'failing' });
    expect(p.rows).toHaveLength(1);
  });

  it('does not start without internet or without room, and says why', async () => {
    const offline = phone({ online: false });
    expect(await downloadNcertBooks('p1', 6, [book(1)], offline.deps)).toMatchObject({ stopped: 'offline', added: 0 });
    expect(offline.downloads).toHaveLength(0);

    const full = phone({ free: 10 * MB + KEEP_FREE_BYTES - 1 });
    expect(await downloadNcertBooks('p1', 6, [book(1)], full.deps)).toMatchObject({ stopped: 'noSpace' });
    const enough = phone({ free: 10 * MB + KEEP_FREE_BYTES });
    expect(await downloadNcertBooks('p1', 6, [book(1)], enough.deps)).toMatchObject({ added: 1 });
  });

  it('works offline for books whose file is already on the phone', async () => {
    const p = phone({ online: false, existing: [path(1)] });
    expect(await downloadNcertBooks('p1', 6, [book(1)], p.deps)).toMatchObject({ added: 1 });
  });

  it('stops between books when asked', async () => {
    const p = phone();
    let calls = 0;
    const result = await downloadNcertBooks('p1', 6, [book(1), book(2), book(3)], p.deps, { shouldStop: () => ++calls > 1 });
    expect(result).toMatchObject({ added: 1, stopped: 'cancelled' });
  });

  it('removes a file the books module cannot read', async () => {
    const p = phone({ badPdf: true });
    const result = await downloadNcertBooks('p1', 6, [book(1)], p.deps);
    expect(result).toMatchObject({ added: 0, failed: 1 });
    expect(p.files.size).toBe(0);
    expect(p.rows).toHaveLength(0);
  });

  it('keeps books folder by folder: on the phone and in My Books', async () => {
    const p = phone();
    const science: NcertBook = { ...book(5), driveId: 'sci0000001', file: 'fhcu101.pdf', subject: 'Science', title: 'Science – Chapter 1' };
    await downloadNcertBooks('p1', 6, [book(1), science], p.deps);
    expect(p.rows.map(r => [r.folder, r.filePath])).toEqual([
      ['Maths', 'books/ncert/class6/maths/fhgp101.pdf'],
      ['Science', 'books/ncert/class6/science/fhcu101.pdf'],
    ]);
  });

  it('does not add a textbook that already ships inside the app', async () => {
    const p = phone();
    await p.deps.repo.create({ id: 'bundled', profileId: 'p1', fileName: 'Maths – Chapter 1', filePath: bundledPathFor('fhgp101.pdf'), pageCount: 5, sizeBytes: 1, lang: 'other', now: 1 });
    const result = await downloadNcertBooks('p1', 6, [book(1), book(2)], p.deps);
    expect(result).toMatchObject({ added: 1, done: 2, total: 2 });
    expect(p.downloads).toHaveLength(1);
    expect(p.rows.filter(r => r.fileName === 'Maths – Chapter 1')).toHaveLength(1);
  });

  it('aborts an in-flight download cleanly when signal aborts', async () => {
    const p = phone();
    const controller = new AbortController();
    p.deps.fs.download = async (_url, _to, signal) => {
      controller.abort();
      if (signal?.aborted) {
        throw new Error('Aborted');
      }
    };
    const result = await downloadNcertBooks('p1', 6, [book(1), book(2)], p.deps, { signal: controller.signal });
    expect(result).toMatchObject({ added: 0, failed: 0, stopped: 'cancelled' });
  });

  it('reports offline instead of failing when the network drops mid-run', async () => {
    let isOnline = true;
    const p = phone({
      serve: () => {
        isOnline = false;
        return 'throw';
      },
    });
    p.deps.online = () => isOnline;
    const result = await downloadNcertBooks('p1', 6, [book(1), book(2)], p.deps);
    expect(result).toMatchObject({ added: 0, failed: 0, stopped: 'offline' });
  });

  it('keeps a file another profile uses when describePdf fails', async () => {
    const p = phone({ badPdf: true, existing: [path(1)] });
    await p.deps.repo.create({
      id: 'other-row',
      profileId: 'p2',
      fileName: 'Maths – Chapter 1',
      filePath: path(1),
      pageCount: 12,
      sizeBytes: 10 * MB,
      lang: 'hi',
      now: 1,
    });
    const result = await downloadNcertBooks('p1', 6, [book(1)], p.deps);
    expect(result).toMatchObject({ added: 0, failed: 1 });
    expect(p.files.has(path(1))).toBe(true);
    expect(p.rows.filter(r => r.profileId === 'p1')).toHaveLength(0);
  });

  it('does not leave a row when setLang fails', async () => {
    const p = phone();
    p.deps.repo.setLang = async () => {
      throw new Error('db fail');
    };
    const result = await downloadNcertBooks('p1', 6, [book(1)], p.deps);
    expect(result).toMatchObject({ added: 0, failed: 1 });
    expect(p.rows).toHaveLength(0);
    expect(p.files.has(path(1))).toBe(false);
  });
});
