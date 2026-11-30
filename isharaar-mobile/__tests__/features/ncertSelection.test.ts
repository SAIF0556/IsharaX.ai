import { ncertBooks, ncertClasses, type NcertBook } from '@/features/books/ncertCatalog';
import { buildTree, checkOf, restoreSelection, selectedBooks, toggle, totals, visibleRows } from '@/features/books/ncertSelection';

const MB = 1024 * 1024;
const row = (id: string, subject: string, book: string, n: number, extra: Partial<NcertBook> = {}): NcertBook => ({
  driveId: id.padEnd(10, 'x'),
  file: `a${id}${n}.pdf`,
  subject,
  book,
  title: `${book} – Chapter ${n}`,
  lang: 'en',
  medium: 'en',
  bytes: 10 * MB,
  ...extra,
});
const BOOKS = [
  row('m1', 'Maths', 'Ganita', 1),
  row('m2', 'Maths', 'Ganita', 2),
  row('m3', 'Maths', 'Ganita', 3),
  row('s1', 'Science', 'Curiosity', 1, { bytes: 5 * MB }),
  row('s2', 'Science', 'Curiosity', 2, { bytes: 5 * MB }),
  row('e1', 'English', 'Poorvi', 1),
  row('e2', 'English', 'Honeysuckle', 1),
];
const id = (s: string) => s.padEnd(10, 'x');

describe('NCERT selection model', () => {
  it('groups chapters into subject, book, chapter in catalog order', () => {
    const tree = buildTree(BOOKS);
    expect(tree.map(s => s.name)).toEqual(['Maths', 'Science', 'English']);
    expect(tree[2]?.books.map(b => b.name)).toEqual(['Poorvi', 'Honeysuckle']);
    expect(tree[0]?.books[0]?.chapters).toHaveLength(3);
  });

  it('starts with nothing ticked and nothing in the total', () => {
    const tree = buildTree(BOOKS);
    expect(checkOf(tree[0]!, new Set())).toBe('none');
    expect(totals(tree, new Set())).toEqual({ chapters: 0, bytes: 0 });
  });

  it('ticks a whole subject, then clears it', () => {
    const tree = buildTree(BOOKS);
    const on = toggle(tree[1]!, new Set());
    expect([...on].sort()).toEqual([id('s1'), id('s2')]);
    expect(checkOf(tree[1]!, on)).toBe('all');
    expect(totals(tree, on)).toEqual({ chapters: 2, bytes: 10 * MB });
    expect(toggle(tree[1]!, on).size).toBe(0);
  });

  it('ticks a book, and a chapter; a partly ticked node shows partial and ticks fully on tap', () => {
    const tree = buildTree(BOOKS);
    const maths = tree[0]!;
    const one = toggle(maths.books[0]!.chapters[0]!, new Set());
    expect(checkOf(maths, one)).toBe('some');
    expect(checkOf(maths.books[0]!, one)).toBe('some');
    const all = toggle(maths.books[0]!, one);
    expect(checkOf(maths, all)).toBe('all');
    expect(totals(tree, all).chapters).toBe(3);
    // Unticking one chapter of a ticked book leaves the book partial.
    const less = toggle(maths.books[0]!.chapters[1]!, all);
    expect(checkOf(maths.books[0]!, less)).toBe('some');
    expect(totals(tree, less).chapters).toBe(2);
  });

  it('never selects or counts chapters already on the phone', () => {
    const tree = buildTree(BOOKS, new Set([id('m1'), id('m2')]));
    const maths = tree[0]!;
    const on = toggle(maths, new Set());
    expect([...on]).toEqual([id('m3')]);
    expect(toggle(maths.books[0]!.chapters[0]!, new Set()).size).toBe(0);
    expect(totals(tree, on)).toEqual({ chapters: 1, bytes: 10 * MB });
    expect(selectedBooks(tree, new Set([id('m1'), id('m3')])).map(b => b.driveId)).toEqual([id('m3')]);
    // A fully downloaded book has nothing to tick.
    const done = buildTree(BOOKS, new Set(BOOKS.map(b => b.driveId)));
    expect(toggle(done[0]!, new Set()).size).toBe(0);
  });

  it('lists only subjects until opened, then books, then chapters', () => {
    const tree = buildTree(BOOKS);
    expect(visibleRows(tree, new Set())).toHaveLength(3);
    const open = new Set([tree[0]!.key]);
    expect(visibleRows(tree, open).map(r => r.depth)).toEqual([0, 1, 0, 0]);
    open.add(tree[0]!.books[0]!.key);
    expect(visibleRows(tree, open)).toHaveLength(3 + 1 + 3);
  });

  it('drops remembered ids that are downloaded or unknown', () => {
    const tree = buildTree(BOOKS, new Set([id('m1')]));
    expect([...restoreSelection(tree, [id('m1'), id('m2'), 'gone'])]).toEqual([id('m2')]);
  });

  it('filters the catalog by class and medium', () => {
    const source = {
      classes: {
        '3': [row('a', 'Maths', 'X', 1), row('b', 'Maths', 'X', 2, { medium: 'hi', lang: 'hi' })],
        '4': [],
        '7': [row('c', 'Maths', 'Y', 1)],
      },
    };
    expect(ncertBooks(3, 'en', source).map(b => b.driveId)).toEqual([id('a')]);
    expect(ncertBooks(3, 'hi', source).map(b => b.driveId)).toEqual([id('b')]);
    expect(ncertClasses(source)).toEqual([3, 7]);
  });
});
