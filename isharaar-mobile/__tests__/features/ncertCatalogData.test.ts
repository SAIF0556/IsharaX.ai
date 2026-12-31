import { chapterForBook } from '@/lineart/lessons';
import { ncertBooks, ncertClasses, ncertPath } from '@/features/books/ncertCatalog';
import { bookCardLabel } from '@/features/books/bookLabel';

const CLASSES = ncertClasses();

describe('the NCERT catalog data', () => {
  it('covers Classes 1 to 10', () => {
    expect(CLASSES).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  it('never lets two chapters of a class share a path on the phone, or a Drive id', () => {
    for (const k of CLASSES) {
      const rows = ncertBooks(k);
      expect(new Set(rows.map(b => ncertPath(k, b))).size).toBe(rows.length);
      expect(new Set(rows.map(b => b.driveId)).size).toBe(rows.length);
    }
  });

  it('keeps the books/ncert/class<N>/<subject>/<file> layout', () => {
    const book = ncertBooks(7)[0]!;
    expect(ncertPath(7, book)).toMatch(/^books\/ncert\/class7\/[a-z0-9-]+\/[A-Za-z0-9_-]+\.pdf$/);
  });

  it('matches picture lessons only to chapters of their own class (Classes 1 to 6), never to another class', () => {
    for (const k of CLASSES) {
      for (const b of ncertBooks(k)) {
        const found = chapterForBook({ filePath: ncertPath(k, b), fileName: b.title });
        if (k > 6) {
          expect(found).toBeUndefined();
        } else if (found) {
          expect(found.klass ?? 6).toBe(k);
        }
      }
    }
    // A Class 6 Maths chapter still finds its lessons.
    const six = ncertBooks(6).find(b => /^f[eh]gp106\.pdf$/.test(b.file))!;
    expect(chapterForBook({ filePath: ncertPath(6, six), fileName: six.title })?.number).toBe(6);
    // A Class 7 title that merely says "Chapter 6" is not a Class 6 Maths lesson.
    expect(bookCardLabel({ filePath: 'books/ncert/class7/mathematics/gegp106.pdf', fileName: 'Ganita Prakash – Chapter 6' }, 'en')).toBe('CH:6');
  });
});
