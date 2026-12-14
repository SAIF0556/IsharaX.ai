// Chapter numbering for the NCERT textbooks. A chapter's topic id is
// `class{N}.{subjectId}.{chapterNumber}` (the mobile app depends on it, so it must stay stable).
//
// NCERT file codes look like `gegp107`: class letter `g`, language letter `e`|`h`, two-letter
// book code `gp`, part digit `1`, chapter `07`. Files that end in letters (`ps` preface, `gl`
// glossary, `ax`/`a1` appendix ...) are not chapters. A subject that has several parts or books
// (Mathematics I/II, Social Science parts, the Hindi readers) is numbered continuously: part 2
// starts after the highest chapter number of part 1. Parts are told apart by the code with the
// language letter removed, so the English and Hindi medium editions get the same numbers.

import { subjectForFolder, type SubjectDef } from './taxonomy.ts';

export interface ChapterFile {
  klass: number;
  medium: 'en' | 'hi';
  /** Drive subject folder, e.g. "Mathematics". */
  subject: string;
  /** Drive book folder, e.g. "Ganita Prakash II". */
  book: string;
  /** e.g. "gegp201.pdf". */
  file: string;
}

export interface FileCode {
  /** Medium-independent identity of the part: class letter + book code + part digit ("ggp2"). */
  partKey: string;
  /** Part digit as a number. */
  part: number;
  /** Chapter number inside its part, or null for a preface, glossary or appendix. */
  chapter: number | null;
}

const CODE = /^([a-z])([eh])([a-z]{2})(\d)([a-z0-9]{2})(?:\.pdf|\.txt)?$/i;

export function parseFileCode(file: string): FileCode | null {
  const m = CODE.exec(file.trim());
  if (!m) return null;
  const tail = m[5] as string;
  return {
    partKey: `${(m[1] as string).toLowerCase()}${(m[3] as string).toLowerCase()}${m[4]}`,
    part: Number(m[4]),
    chapter: /^\d\d$/.test(tail) ? Number(tail) : null,
  };
}

export interface ChapterRef {
  klass: number;
  subject: SubjectDef;
  /** The number in the topic id. */
  n: number;
  /** Chapter number printed in its own book. */
  inBook: number;
  partKey: string;
  /** Book name as on Drive, per medium (a medium may be missing). */
  book: { en?: string; hi?: string };
  /** The chapter file in each medium. */
  files: { en?: string; hi?: string };
  topicId: string;
}

export const subjectTopicId = (klass: number, subjectId: string) => `class${klass}.${subjectId}`;
export const chapterTopicId = (klass: number, subjectId: string, n: number) =>
  `class${klass}.${subjectId}.${n}`;

interface Part {
  partKey: string;
  part: number;
  max: number;
  chapters: Map<number, ChapterRef>;
  book: { en?: string; hi?: string };
}

/**
 * Numbers every chapter of every class. The input may mix media; a chapter present in both media
 * becomes one ChapterRef holding both files.
 */
export function numberChapters(files: readonly ChapterFile[]): ChapterRef[] {
  const groups = new Map<string, { klass: number; subject: SubjectDef; parts: Map<string, Part> }>();
  for (const f of files) {
    const code = parseFileCode(f.file);
    if (!code) continue;
    const subject = subjectForFolder(f.subject);
    const gk = `${f.klass}/${subject.id}`;
    const g = groups.get(gk) ?? { klass: f.klass, subject, parts: new Map<string, Part>() };
    groups.set(gk, g);
    const p = g.parts.get(code.partKey) ?? {
      partKey: code.partKey,
      part: code.part,
      max: 0,
      chapters: new Map<number, ChapterRef>(),
      book: {},
    };
    g.parts.set(code.partKey, p);
    p.book[f.medium] ??= f.book;
    if (code.chapter === null) continue;
    p.max = Math.max(p.max, code.chapter);
    const ref = p.chapters.get(code.chapter) ?? {
      klass: f.klass,
      subject,
      n: 0,
      inBook: code.chapter,
      partKey: code.partKey,
      book: p.book,
      files: {},
      topicId: '',
    };
    ref.files[f.medium] = f.file;
    p.chapters.set(code.chapter, ref);
  }
  const out: ChapterRef[] = [];
  for (const g of [...groups.values()].sort(
    (a, b) => a.klass - b.klass || a.subject.id.localeCompare(b.subject.id),
  )) {
    // Folders that share one subject id (physical education has two spellings) are one subject.
    let offset = 0;
    const parts = [...g.parts.values()].sort((a, b) => a.part - b.part || a.partKey.localeCompare(b.partKey));
    for (const p of parts) {
      for (const ref of [...p.chapters.values()].sort((a, b) => a.inBook - b.inBook)) {
        ref.n = offset + ref.inBook;
        ref.topicId = chapterTopicId(g.klass, g.subject.id, ref.n);
        ref.book = p.book;
        out.push(ref);
      }
      offset += p.max;
    }
  }
  return out;
}

/** True when the subject of this class has more than one part or book. */
export function isMultiPart(refs: readonly ChapterRef[], klass: number, subjectId: string): boolean {
  return (
    new Set(refs.filter((r) => r.klass === klass && r.subject.id === subjectId).map((r) => r.partKey)).size >
    1
  );
}

/** "Social Science jess1" -> null (a code is not a title); "Ganita Prakash II" -> as is. */
export function bookLabel(book: string | undefined, subject: SubjectDef): string | null {
  if (!book) return null;
  const clean = book
    .replace(/\b[a-z]{4}\d\b/gi, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (
    !clean ||
    clean.toLowerCase() === subject.en.toLowerCase() ||
    clean.toLowerCase() === subject.folder.toLowerCase()
  )
    return null;
  return clean;
}

/** Topic names for a chapter that has no curated title. */
export function chapterNames(ref: ChapterRef, multiPart: boolean): { en: string; hi: string } {
  const en = bookLabel(ref.book.en ?? ref.book.hi, ref.subject);
  const hi = bookLabel(ref.book.hi ?? ref.book.en, ref.subject);
  const part = multiPart && ref.partKey ? ` · भाग ${ref.partKey.slice(-1)}` : '';
  const partEn = multiPart ? ` · Part ${ref.partKey.slice(-1)}` : '';
  return {
    en: `Chapter ${ref.inBook}${en ? ` · ${en}` : multiPart ? partEn : ''}`,
    hi: `अध्याय ${ref.inBook}${hi ? ` · ${hi}` : multiPart ? part : ''}`,
  };
}
