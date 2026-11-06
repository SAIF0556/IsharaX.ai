import type { Book } from '@/data/repositories/booksRepo';
import { chapterForBook } from '@/lineart/lessons';

/**
 * What a card calls a book: `CH:3 "Chapter name"` for a chapter book, with the name when the app knows it.
 * Other books keep their file name. The subject is not repeated: the folder above already says it.
 */
export function bookCardLabel(book: Pick<Book, 'filePath' | 'fileName'>, language: 'en' | 'hi'): string {
  const number = /Chapter\s+(\d{1,2})\s*$/i.exec(book.fileName)?.[1];
  const chapter = chapterForBook(book);
  const n = chapter ? String(chapter.number) : number;
  if (!n) {
    return book.fileName;
  }
  return chapter ? `CH:${n} "${chapter.title[language]}"` : `CH:${n}`;
}
