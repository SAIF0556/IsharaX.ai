import type { NewBook } from '@/data/repositories/booksRepo';
import { bundledBookInfo, installBundledBooks, type BundledDeps } from '@/features/books/bundledBooks';

const MATHS = ['fhgp101.pdf', 'fhgp102.pdf', 'fhgp110.pdf', 'fhgp1ps.pdf'];

function setup(names: string[] = MATHS, failing: string[] = []) {
  const rows: NewBook[] = [];
  const langs: Array<[string, string]> = [];
  const store = new Map<string, string[]>();
  const installed: string[] = [];
  const deps: BundledDeps = {
    native: {
      listBundledBooks: async () => names,
      installBundledBook: async name => {
        installed.push(name);
        if (failing.includes(name)) {
          throw new Error('no space');
        }
        return { path: `books/bundled-${name}`, pageCount: 20, sizeBytes: 1000 };
      },
    },
    repo: {
      list: async () => rows.map(r => ({ ...r, folder: r.folder ?? '', addedAt: r.now, lastPage: 0, pageRatio: 1.4 })),
      create: async b => {
        rows.push(b);
      },
      setLang: async (_p, id, lang) => {
        langs.push([id, lang]);
      },
    },
    done: { get: p => store.get(p) ?? [], set: (p, n) => {
        store.set(p, [...n]);
      },
    },
    newId: (() => {
      let n = 0;
      return () => `id${++n}`;
    })(),
    now: () => 5000,
  };
  return { deps, rows, langs, store, installed };
}

describe('bundledBookInfo', () => {
  it('names a book from its NCERT file code', () => {
    expect(bundledBookInfo('fhgp106.pdf')).toEqual({ title: 'Maths – Chapter 6', lang: 'hi' });
    expect(bundledBookInfo('fhgp1ps.pdf')).toEqual({ title: 'Maths – Preface', lang: 'hi' });
    expect(bundledBookInfo('fepr101.pdf')).toEqual({ title: 'English – Chapter 1', lang: 'en' });
    expect(bundledBookInfo('fhes1gl.pdf').title).toBe('Social Science – Glossary');
    expect(bundledBookInfo('mynotes.pdf')).toEqual({ title: 'mynotes', lang: 'hi' });
  });
});

describe('installBundledBooks', () => {
  it('adds every bundled book as a Hindi book, with chapter 1 listed first', async () => {
    const s = setup();
    expect(await installBundledBooks('p1', s.deps)).toBe(4);
    expect(s.rows.map(r => r.fileName)).toEqual(['Maths – Preface', 'Maths – Chapter 10', 'Maths – Chapter 2', 'Maths – Chapter 1']);
    // Newest first in My Books means Chapter 1 has the latest added time.
    const newest = [...s.rows].sort((a, b) => b.now - a.now)[0];
    expect(newest?.fileName).toBe('Maths – Chapter 1');
    expect(s.rows.every(r => r.filePath.startsWith('books/bundled-fhgp'))).toBe(true);
    // Every bundled textbook is filed in its subject folder.
    expect(s.rows.every(r => r.folder === 'Maths')).toBe(true);
    expect(s.langs).toHaveLength(4);
    expect(s.langs.every(([, l]) => l === 'hi')).toBe(true);
  });

  it('adds them only once per learner, so a deleted book stays deleted', async () => {
    const s = setup();
    await installBundledBooks('p1', s.deps);
    s.rows.length = 0; // the learner deleted everything
    s.installed.length = 0;
    expect(await installBundledBooks('p1', s.deps)).toBe(0);
    expect(s.installed).toHaveLength(0);
    // A different learner still gets them.
    expect(await installBundledBooks('p2', s.deps)).toBe(4);
  });

  it('adds only the new books when a later version bundles more', async () => {
    const s = setup(MATHS.slice(0, 2));
    await installBundledBooks('p1', s.deps);
    const again = setup(MATHS);
    again.store.set('p1', s.store.get('p1') ?? []);
    expect(await installBundledBooks('p1', again.deps)).toBe(2);
    expect(again.installed.sort()).toEqual(['fhgp110.pdf', 'fhgp1ps.pdf']);
  });

  it('retries a book that failed next time, and keeps the others', async () => {
    const s = setup(MATHS, ['fhgp102.pdf']);
    expect(await installBundledBooks('p1', s.deps)).toBe(3);
    expect(s.store.get('p1')).not.toContain('fhgp102.pdf');
    const retry = setup(MATHS);
    retry.store.set('p1', s.store.get('p1') ?? []);
    expect(await installBundledBooks('p1', retry.deps)).toBe(1);
    expect(retry.installed).toEqual(['fhgp102.pdf']);
  });

  it('does nothing when the build bundles no books', async () => {
    const s = setup([]);
    expect(await installBundledBooks('p1', s.deps)).toBe(0);
  });

  it('deduplicates concurrent runs for the same learner so no duplicate rows are created', async () => {
    const s = setup(MATHS.slice(0, 2));
    const origInstall = s.deps.native.installBundledBook;
    s.deps.native.installBundledBook = async name => {
      await new Promise(resolve => setTimeout(resolve, 10));
      return origInstall(name);
    };
    const [a, b] = await Promise.all([installBundledBooks('p1', s.deps), installBundledBooks('p1', s.deps)]);
    expect(a).toBe(2);
    expect(b).toBe(2);
    expect(s.installed).toHaveLength(2);
    expect(s.rows).toHaveLength(2);
  });
});
