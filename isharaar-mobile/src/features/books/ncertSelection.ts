/**
 * The selection model behind the NCERT picker: Subject -> Book -> Chapters, pure and testable.
 *
 * Chapters are NcertBook rows (one PDF each), identified by their Drive id. A chapter already on the phone is
 * "downloaded": it cannot be ticked, and never counts toward the total. Ticking a subject or a book ticks every
 * chapter below it that is not downloaded yet; ticking it again clears them.
 */
import type { NcertBook } from '@/features/books/ncertCatalog';

export interface ChapterNode {
  kind: 'chapter';
  key: string;
  book: NcertBook;
  downloaded: boolean;
}
export interface BookNode {
  kind: 'book';
  key: string;
  name: string;
  chapters: ChapterNode[];
}
export interface SubjectNode {
  kind: 'subject';
  key: string;
  name: string;
  books: BookNode[];
}

export type Check = 'none' | 'some' | 'all';

/** Groups a class's chapters by subject, then book, in catalog order. `have` holds the downloaded Drive ids. */
export function buildTree(books: readonly NcertBook[], have: ReadonlySet<string> = new Set()): SubjectNode[] {
  const subjects: SubjectNode[] = [];
  for (const row of books) {
    let subject = subjects.find(s => s.name === row.subject);
    if (!subject) {
      subject = { kind: 'subject', key: `s:${row.subject}`, name: row.subject, books: [] };
      subjects.push(subject);
    }
    const bookName = row.book ?? row.title.split(' – ')[0] ?? row.subject;
    let book = subject.books.find(b => b.name === bookName);
    if (!book) {
      book = { kind: 'book', key: `b:${row.subject}/${bookName}`, name: bookName, chapters: [] };
      subject.books.push(book);
    }
    book.chapters.push({ kind: 'chapter', key: row.driveId, book: row, downloaded: have.has(row.driveId) });
  }
  return subjects;
}

export type Node = SubjectNode | BookNode | ChapterNode;

/** Every chapter under a node (the node itself for a chapter). */
export function chaptersOf(node: Node): ChapterNode[] {
  if (node.kind === 'chapter') {
    return [node];
  }
  return node.kind === 'book' ? node.chapters : node.books.flatMap(b => b.chapters);
}

/** Chapters under a node that can still be chosen. */
export const selectable = (node: Node): ChapterNode[] => chaptersOf(node).filter(c => !c.downloaded);

export function checkOf(node: Node, selected: ReadonlySet<string>): Check {
  const rows = selectable(node);
  const n = rows.filter(c => selected.has(c.key)).length;
  return n === 0 ? 'none' : n === rows.length ? 'all' : 'some';
}

/** True when everything under the node is already on the phone. */
export const isDone = (node: Node): boolean => chaptersOf(node).every(c => c.downloaded);

/** Tick or untick a node: a partly ticked one becomes fully ticked; a fully ticked one is cleared. */
export function toggle(node: Node, selected: ReadonlySet<string>): Set<string> {
  const next = new Set(selected);
  const rows = selectable(node);
  const clear = rows.length > 0 && checkOf(node, selected) === 'all';
  for (const c of rows) {
    if (clear) {
      next.delete(c.key);
    } else {
      next.add(c.key);
    }
  }
  return next;
}

export interface Totals {
  chapters: number;
  bytes: number;
}

export function totals(tree: readonly SubjectNode[], selected: ReadonlySet<string>): Totals {
  let chapters = 0;
  let bytes = 0;
  for (const s of tree) {
    for (const c of selectable(s)) {
      if (selected.has(c.key)) {
        chapters++;
        bytes += c.book.bytes;
      }
    }
  }
  return { chapters, bytes };
}

/** Size of the chapters still to download under a node. */
export const nodeBytes = (node: Node): number => selectable(node).reduce((s, c) => s + c.book.bytes, 0);

/** The chosen chapters, in catalog order, ready for downloadNcertBooks. */
export function selectedBooks(tree: readonly SubjectNode[], selected: ReadonlySet<string>): NcertBook[] {
  return tree.flatMap(s => selectable(s)).filter(c => selected.has(c.key)).map(c => c.book);
}

/** The rows the list shows: a subject, its books when open, a book's chapters when open. Collapsed by default. */
export function visibleRows(tree: readonly SubjectNode[], expanded: ReadonlySet<string>): { node: Node; depth: 0 | 1 | 2 }[] {
  const rows: { node: Node; depth: 0 | 1 | 2 }[] = [];
  for (const s of tree) {
    rows.push({ node: s, depth: 0 });
    if (!expanded.has(s.key)) {
      continue;
    }
    for (const b of s.books) {
      rows.push({ node: b, depth: 1 });
      if (expanded.has(b.key)) {
        for (const c of b.chapters) {
          rows.push({ node: c, depth: 2 });
        }
      }
    }
  }
  return rows;
}

/** Drops ids that are no longer chosable (downloaded meanwhile, or gone from the catalog): for a remembered selection. */
export function restoreSelection(tree: readonly SubjectNode[], ids: readonly string[]): Set<string> {
  const ok = new Set(tree.flatMap(s => selectable(s)).map(c => c.key));
  return new Set(ids.filter(id => ok.has(id)));
}
