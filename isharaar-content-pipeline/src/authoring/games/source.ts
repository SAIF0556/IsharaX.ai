/**
 * One chapter's text for drafting games: the English-medium chapter and, when there is one, the Hindi-medium
 * chapter of the same number, so the Hindi in the games uses the book's own terms.
 *
 * Files are found the way the topic build finds them (`loadManifest`, `numberChapters`, `subjectForFolder`,
 * `textPath`), so chapter N here is chapter N of the topic id `class<K>.<subject>.<N>`. Only text the manifest
 * marks `done` is used (a scan or a legacy-font Hindi book has no usable text). The text is copyrighted: it is
 * read here and goes into prompts, never into a tracked file.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { loadManifest, textPath, type ManifestEntry } from '../../topics/books.ts';
import { numberChapters } from '../../topics/chapters.ts';
import { subjectForFolder } from '../../topics/taxonomy.ts';
import { chapterTopicId, type Subject } from './schema.ts';

/** Characters of each medium's text that go into a prompt. Most chapters fit whole. */
export const TEXT_BUDGET = { en: 24_000, hi: 16_000 } as const;

export interface MediumText {
  text: string;
  book: string;
  file: string;
  /** True when the chapter was longer than the budget and its end was cut. */
  trimmed: boolean;
}

export interface ChapterSource {
  klass: number;
  subject: Subject;
  chapter: number;
  topicId: string;
  en?: MediumText;
  hi?: MediumText;
  /** Why a medium has no text, for the summary. */
  missing: { en?: string; hi?: string };
}

/**
 * Page furniture pdftotext leaves in NCERT books: reprint lines, InDesign slugs and print time stamps. Bare
 * numbers stay (in a maths chapter they can be content, not page numbers).
 */
const FURNITURE = [
  /^Reprint\s+\d{4}(?:-\d{2,4})?$/i,
  /\.indd\b/i,
  /^\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\s+\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?$/i,
];

/** Chapter text as a prompt wants it: no page furniture, single spaces, at most one blank line in a row. */
export function cleanChapterText(raw: string): string {
  const lines = raw
    .normalize('NFC')
    .replace(/\r\n?/g, '\n')
    .replace(/\f/g, '\n')
    .split('\n')
    .map((l) => l.replace(/[ \t\u00a0]+/g, ' ').trim())
    .filter((l) => !FURNITURE.some((re) => re.test(l)));
  return lines
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** At most `max` characters, cut at a paragraph (or else a line) break in the last part of the budget. */
export function trimToBudget(text: string, max: number): { text: string; trimmed: boolean } {
  if (text.length <= max) return { text, trimmed: false };
  const floor = Math.floor(max * 0.6);
  let cut = text.lastIndexOf('\n\n', max);
  if (cut < floor) cut = text.lastIndexOf('\n', max);
  if (cut < floor) cut = max;
  return { text: text.slice(0, cut).trimEnd(), trimmed: true };
}

async function readMedium(root: string, entry: ManifestEntry, budget: number): Promise<MediumText> {
  const raw = await readFile(textPath(root, entry), 'utf8');
  const { text, trimmed } = trimToBudget(cleanChapterText(raw), budget);
  return { text, book: entry.book, file: entry.file.replace(/\.pdf$/i, '.txt'), trimmed };
}

/**
 * The text of each asked chapter of one class and subject. A chapter missing from the manifest altogether is
 * left out of the map; a chapter missing in one medium says why in `missing`.
 */
export async function loadChapterSources(
  root: string,
  klass: number,
  subject: Subject,
  chapters: readonly number[],
): Promise<Map<number, ChapterSource>> {
  const manifest = await loadManifest(path.join(root, 'manifest.json'));
  const entries = Object.values(manifest.entries);
  if (entries.length === 0) throw new Error(`no textbook manifest at ${path.join(root, 'manifest.json')}`);
  // Number with every file of the class, as the topic build does, so the numbers match the topic ids.
  const ofClass = entries.filter((e) => e.klass === klass);
  const refs = numberChapters(ofClass).filter((r) => r.subject.id === subject);
  const out = new Map<number, ChapterSource>();
  for (const n of chapters) {
    const ref = refs.find((r) => r.n === n);
    if (!ref) continue;
    const source: ChapterSource = {
      klass,
      subject,
      chapter: n,
      topicId: chapterTopicId(klass, subject, n),
      missing: {},
    };
    for (const medium of ['en', 'hi'] as const) {
      const file = ref.files[medium];
      const entry = ofClass.find(
        (e) => e.medium === medium && e.file === file && subjectForFolder(e.subject).id === subject,
      );
      if (!file || !entry) {
        source.missing[medium] = `no ${medium === 'en' ? 'English' : 'Hindi'}-medium file for this chapter`;
      } else if (entry.status !== 'done') {
        source.missing[medium] = `${entry.file} has no usable text (${entry.status})`;
      } else {
        try {
          source[medium] = await readMedium(root, entry, TEXT_BUDGET[medium]);
        } catch (e) {
          source.missing[medium] =
            `${entry.file} could not be read: ${e instanceof Error ? e.message : String(e)}`;
        }
      }
    }
    out.set(n, source);
  }
  return out;
}
