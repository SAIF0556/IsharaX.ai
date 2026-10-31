import type { Book } from '@/data/repositories/booksRepo';
import { groupByFolder } from '@/features/books/folders';

const book = (fileName: string, folder: string, id = fileName): Book => ({
  id,
  profileId: 'p',
  fileName,
  filePath: `books/${id}.pdf`,
  pageCount: 1,
  sizeBytes: 1,
  lang: 'hi',
  addedAt: 1,
  lastPage: 0,
  pageRatio: 1.4,
  folder,
});

describe('groupByFolder', () => {
  it('groups books by subject folder, in alphabetical folder order', () => {
    const groups = groupByFolder([book('Science – Chapter 1', 'Science'), book('Arts – Chapter 1', 'Arts'), book('Maths – Chapter 1', 'Maths'), book('Maths – Chapter 2', 'Maths')]);
    expect(groups.map(g => [g.folder, g.books.length])).toEqual([['Arts', 1], ['Maths', 2], ['Science', 1]]);
  });

  it('lists the chapters of a folder in reading order, not text order', () => {
    const [maths] = groupByFolder([book('Maths – Chapter 10', 'Maths'), book('Maths – Chapter 2', 'Maths'), book('Maths – Chapter 1', 'Maths'), book('Maths – Preface', 'Maths')]);
    expect(maths?.books.map(b => b.fileName)).toEqual(['Maths – Chapter 1', 'Maths – Chapter 2', 'Maths – Chapter 10', 'Maths – Preface']);
  });

  it('puts the learner\'s own books last, in a folder of their own', () => {
    const groups = groupByFolder([book('My notes', ''), book('Maths – Chapter 1', 'Maths'), book('Zoology', 'Zoology')]);
    expect(groups.map(g => g.folder)).toEqual(['Maths', 'Zoology', '']);
  });

  it('is empty for no books', () => {
    expect(groupByFolder([])).toEqual([]);
  });
});
