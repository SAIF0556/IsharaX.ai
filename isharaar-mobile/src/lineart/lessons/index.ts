import { errorField, log } from '@/lib/logger';
import { chapterTitle, parseTopicId, SUBJECT_IDS, SUBJECTS_INFO, subjectForCode, topicIdOf, type Subject } from '@/lineart/lessons/subjects';
import { SECTION_ORDER, type Chapter, type Lesson, type SectionId } from '@/lineart/lessons/types';

export type { Chapter, Check, Lesson, Section, SectionId, Step, Subject } from '@/lineart/lessons/types';
export { SECTIONS } from '@/lineart/lessons/types';
export { SUBJECT_IDS, SUBJECTS_INFO, chapterTitle, isSubject, parseTopicId, topicIdOf } from '@/lineart/lessons/subjects';

/**
 * Loads one chapter's lessons. A lesson is code that draws from numbers, so a mistake in one chapter
 * (a check whose answer is not among its options, say) throws while the file loads. That must never
 * take the whole app down: the chapter then shows as "coming soon" and the error is logged. The
 * tests import every chapter directly, so such a mistake still fails the build.
 */
function loadChapter(subject: Subject, number: number, get: () => Chapter): Chapter {
  try {
    const chapter = get();
    if (!chapter || !Array.isArray(chapter.lessons)) {
      throw new Error('not a chapter');
    }
    return chapter;
  } catch (error) {
    log.error('lineart.chapter_failed', { subject, chapter: number, error: errorField(error) });
    return { subject, number, topicId: topicIdOf(subject, number), title: chapterTitle(subject, number), sections: [], lessons: [] };
  }
}

/** Class 6 Maths, every chapter, in book order. A chapter with no lessons yet has an empty `lessons` list. */
export const CHAPTERS: readonly Chapter[] = [
  loadChapter('maths', 1, () => require('@/lineart/lessons/ch1').CHAPTER_1),
  loadChapter('maths', 2, () => require('@/lineart/lessons/ch2').CHAPTER_2),
  loadChapter('maths', 3, () => require('@/lineart/lessons/ch3').CHAPTER_3),
  loadChapter('maths', 4, () => require('@/lineart/lessons/ch4').CHAPTER_4),
  loadChapter('maths', 5, () => require('@/lineart/lessons/ch5').CHAPTER_5),
  loadChapter('maths', 6, () => require('@/lineart/lessons/ch6').CHAPTER_6),
  loadChapter('maths', 7, () => require('@/lineart/lessons/ch7').CHAPTER_7),
  loadChapter('maths', 8, () => require('@/lineart/lessons/ch8').CHAPTER_8),
  loadChapter('maths', 9, () => require('@/lineart/lessons/ch9').CHAPTER_9),
  loadChapter('maths', 10, () => require('@/lineart/lessons/ch10').CHAPTER_10),
];

/**
 * Every Class 6 subject's chapters, in book order (one file per chapter: `lessons/<subject>/chN.ts`;
 * Maths keeps its older `lessons/chN.ts`). Each is loaded defensively, like Maths.
 */
export const SUBJECT_CHAPTERS: Readonly<Record<Subject, readonly Chapter[]>> = {
  maths: CHAPTERS,
  science: [
    loadChapter('science', 1, () => require('@/lineart/lessons/science/ch1').CHAPTER_1),
    loadChapter('science', 2, () => require('@/lineart/lessons/science/ch2').CHAPTER_2),
    loadChapter('science', 3, () => require('@/lineart/lessons/science/ch3').CHAPTER_3),
    loadChapter('science', 4, () => require('@/lineart/lessons/science/ch4').CHAPTER_4),
    loadChapter('science', 5, () => require('@/lineart/lessons/science/ch5').CHAPTER_5),
    loadChapter('science', 6, () => require('@/lineart/lessons/science/ch6').CHAPTER_6),
    loadChapter('science', 7, () => require('@/lineart/lessons/science/ch7').CHAPTER_7),
    loadChapter('science', 8, () => require('@/lineart/lessons/science/ch8').CHAPTER_8),
    loadChapter('science', 9, () => require('@/lineart/lessons/science/ch9').CHAPTER_9),
    loadChapter('science', 10, () => require('@/lineart/lessons/science/ch10').CHAPTER_10),
    loadChapter('science', 11, () => require('@/lineart/lessons/science/ch11').CHAPTER_11),
    loadChapter('science', 12, () => require('@/lineart/lessons/science/ch12').CHAPTER_12),
  ],
  social: [
    loadChapter('social', 1, () => require('@/lineart/lessons/social/ch1').CHAPTER_1),
    loadChapter('social', 2, () => require('@/lineart/lessons/social/ch2').CHAPTER_2),
    loadChapter('social', 3, () => require('@/lineart/lessons/social/ch3').CHAPTER_3),
    loadChapter('social', 4, () => require('@/lineart/lessons/social/ch4').CHAPTER_4),
    loadChapter('social', 5, () => require('@/lineart/lessons/social/ch5').CHAPTER_5),
    loadChapter('social', 6, () => require('@/lineart/lessons/social/ch6').CHAPTER_6),
    loadChapter('social', 7, () => require('@/lineart/lessons/social/ch7').CHAPTER_7),
    loadChapter('social', 8, () => require('@/lineart/lessons/social/ch8').CHAPTER_8),
    loadChapter('social', 9, () => require('@/lineart/lessons/social/ch9').CHAPTER_9),
    loadChapter('social', 10, () => require('@/lineart/lessons/social/ch10').CHAPTER_10),
    loadChapter('social', 11, () => require('@/lineart/lessons/social/ch11').CHAPTER_11),
    loadChapter('social', 12, () => require('@/lineart/lessons/social/ch12').CHAPTER_12),
    loadChapter('social', 13, () => require('@/lineart/lessons/social/ch13').CHAPTER_13),
    loadChapter('social', 14, () => require('@/lineart/lessons/social/ch14').CHAPTER_14),
  ],
  hindi: [
    loadChapter('hindi', 1, () => require('@/lineart/lessons/hindi/ch1').CHAPTER_1),
    loadChapter('hindi', 2, () => require('@/lineart/lessons/hindi/ch2').CHAPTER_2),
    loadChapter('hindi', 3, () => require('@/lineart/lessons/hindi/ch3').CHAPTER_3),
    loadChapter('hindi', 4, () => require('@/lineart/lessons/hindi/ch4').CHAPTER_4),
    loadChapter('hindi', 5, () => require('@/lineart/lessons/hindi/ch5').CHAPTER_5),
    loadChapter('hindi', 6, () => require('@/lineart/lessons/hindi/ch6').CHAPTER_6),
    loadChapter('hindi', 7, () => require('@/lineart/lessons/hindi/ch7').CHAPTER_7),
    loadChapter('hindi', 8, () => require('@/lineart/lessons/hindi/ch8').CHAPTER_8),
    loadChapter('hindi', 9, () => require('@/lineart/lessons/hindi/ch9').CHAPTER_9),
    loadChapter('hindi', 10, () => require('@/lineart/lessons/hindi/ch10').CHAPTER_10),
    loadChapter('hindi', 11, () => require('@/lineart/lessons/hindi/ch11').CHAPTER_11),
    loadChapter('hindi', 12, () => require('@/lineart/lessons/hindi/ch12').CHAPTER_12),
    loadChapter('hindi', 13, () => require('@/lineart/lessons/hindi/ch13').CHAPTER_13),
  ],
  english: [
    loadChapter('english', 1, () => require('@/lineart/lessons/english/ch1').CHAPTER_1),
    loadChapter('english', 2, () => require('@/lineart/lessons/english/ch2').CHAPTER_2),
    loadChapter('english', 3, () => require('@/lineart/lessons/english/ch3').CHAPTER_3),
    loadChapter('english', 4, () => require('@/lineart/lessons/english/ch4').CHAPTER_4),
    loadChapter('english', 5, () => require('@/lineart/lessons/english/ch5').CHAPTER_5),
  ],
  arts: [
    loadChapter('arts', 1, () => require('@/lineart/lessons/arts/ch1').CHAPTER_1),
    loadChapter('arts', 2, () => require('@/lineart/lessons/arts/ch2').CHAPTER_2),
    loadChapter('arts', 3, () => require('@/lineart/lessons/arts/ch3').CHAPTER_3),
    loadChapter('arts', 4, () => require('@/lineart/lessons/arts/ch4').CHAPTER_4),
    loadChapter('arts', 5, () => require('@/lineart/lessons/arts/ch5').CHAPTER_5),
    loadChapter('arts', 6, () => require('@/lineart/lessons/arts/ch6').CHAPTER_6),
    loadChapter('arts', 7, () => require('@/lineart/lessons/arts/ch7').CHAPTER_7),
    loadChapter('arts', 8, () => require('@/lineart/lessons/arts/ch8').CHAPTER_8),
    loadChapter('arts', 9, () => require('@/lineart/lessons/arts/ch9').CHAPTER_9),
    loadChapter('arts', 10, () => require('@/lineart/lessons/arts/ch10').CHAPTER_10),
    loadChapter('arts', 11, () => require('@/lineart/lessons/arts/ch11').CHAPTER_11),
    loadChapter('arts', 12, () => require('@/lineart/lessons/arts/ch12').CHAPTER_12),
    loadChapter('arts', 13, () => require('@/lineart/lessons/arts/ch13').CHAPTER_13),
    loadChapter('arts', 14, () => require('@/lineart/lessons/arts/ch14').CHAPTER_14),
    loadChapter('arts', 15, () => require('@/lineart/lessons/arts/ch15').CHAPTER_15),
    loadChapter('arts', 16, () => require('@/lineart/lessons/arts/ch16').CHAPTER_16),
    loadChapter('arts', 17, () => require('@/lineart/lessons/arts/ch17').CHAPTER_17),
    loadChapter('arts', 18, () => require('@/lineart/lessons/arts/ch18').CHAPTER_18),
    loadChapter('arts', 19, () => require('@/lineart/lessons/arts/ch19').CHAPTER_19),
    loadChapter('arts', 20, () => require('@/lineart/lessons/arts/ch20').CHAPTER_20),
    loadChapter('arts', 21, () => require('@/lineart/lessons/arts/ch21').CHAPTER_21),
    loadChapter('arts', 22, () => require('@/lineart/lessons/arts/ch22').CHAPTER_22),
  ],
  physical: [
    loadChapter('physical', 1, () => require('@/lineart/lessons/physical/ch1').CHAPTER_1),
    loadChapter('physical', 2, () => require('@/lineart/lessons/physical/ch2').CHAPTER_2),
    loadChapter('physical', 3, () => require('@/lineart/lessons/physical/ch3').CHAPTER_3),
    loadChapter('physical', 4, () => require('@/lineart/lessons/physical/ch4').CHAPTER_4),
    loadChapter('physical', 5, () => require('@/lineart/lessons/physical/ch5').CHAPTER_5),
  ],
  vocational: [
    loadChapter('vocational', 1, () => require('@/lineart/lessons/vocational/ch1').CHAPTER_1),
    loadChapter('vocational', 2, () => require('@/lineart/lessons/vocational/ch2').CHAPTER_2),
    loadChapter('vocational', 3, () => require('@/lineart/lessons/vocational/ch3').CHAPTER_3),
    loadChapter('vocational', 4, () => require('@/lineart/lessons/vocational/ch4').CHAPTER_4),
    loadChapter('vocational', 5, () => require('@/lineart/lessons/vocational/ch5').CHAPTER_5),
    loadChapter('vocational', 6, () => require('@/lineart/lessons/vocational/ch6').CHAPTER_6),
  ],
};

/** Every chapter of every subject. */
export const ALL_CHAPTERS: readonly Chapter[] = SUBJECT_IDS.flatMap(s => SUBJECT_CHAPTERS[s]);

/** A subject's chapters in book order. */
export const chaptersOf = (subject: Subject): readonly Chapter[] => SUBJECT_CHAPTERS[subject] ?? [];

/** Class 6 Maths, chapter 6 (Perimeter and Area): every concept, in textbook order. */
export const CHAPTER_6: Lesson[] = (CHAPTERS[5] as Chapter).lessons;

/** The topic id of chapter 6 in the Signs Library. */
export const CHAPTER_6_TOPIC = 'class6.maths.6';

/** Chapter `n` of a subject (Maths when no subject is given, as before subjects existed). */
export const chapterByNumber = (n: number, subject: Subject = 'maths'): Chapter | undefined => chaptersOf(subject).find(c => c.number === n);

/** The chapter that has picture lessons for a Signs Library topic ("class6.science.4"), if any. */
export const chapterForTopic = (topicId: string): Chapter | undefined =>
  ALL_CHAPTERS.find(c => c.topicId === topicId && c.lessons.length > 0);

/** The subject of a Class 6 chapter topic ("class6.science.4" -> science), if it is one. */
export const subjectOfTopic = (topicId: string): Subject | undefined => {
  const parsed = parseTopicId(topicId);
  return parsed && parsed.klass === 6 ? parsed.subject : undefined;
};

/** An NCERT chapter file name: f (Class 6) + e|h (medium) + book code + part + chapter, e.g. fhcu104.pdf. */
const NCERT_FILE = /(?:^|[/-])([a-z])([eh])([a-z]{2})(\d)([a-z0-9]{2})\.pdf$/i;
/** "Maths – Chapter 6" (bundled books) or "Jigyasa – Chapter 4" (NCERT download). */
const TITLE = /^(.+?)\s*[–-]\s*Chapter\s+(\d{1,2})$/i;

/**
 * The chapter a book is, from its stored path ("books/bundled-fhcu104.pdf", "books/ncert/class6/science/fhcu104.pdf")
 * or, when the path carries no NCERT file name, from its title ("Science – Chapter 4", "Jigyasa – Chapter 4").
 * A book of another class (g.. for Class 7, a class7 folder) is never matched, though its titles look alike.
 */
export function chapterForBook(book: { filePath: string; fileName: string }): Chapter | undefined {
  const file = NCERT_FILE.exec(book.filePath);
  if (file) {
    const [, klass, , code, part, chapter] = file;
    const subject = subjectForCode(code ?? '');
    if ((klass ?? '').toLowerCase() !== 'f' || part !== '1' || !subject || !/^\d\d$/.test(chapter ?? '')) {
      return undefined;
    }
    return chapterByNumber(Number(chapter), subject);
  }
  const folder = /\/class(\d{1,2})\//.exec(book.filePath);
  if (folder && folder[1] !== '6') {
    return undefined;
  }
  const title = TITLE.exec(book.fileName.trim());
  if (!title) {
    return undefined;
  }
  const name = (title[1] ?? '').trim().toLowerCase();
  const subject = SUBJECT_IDS.find(s => {
    const info = SUBJECTS_INFO[s];
    return info.bundledLabel.toLowerCase() === name || info.downloadNames.some(n => n.toLowerCase() === name);
  });
  return subject ? chapterByNumber(Number(title[2]), subject) : undefined;
}

export const lessonById = (id: string): Lesson | undefined => {
  for (const chapter of ALL_CHAPTERS) {
    const found = chapter.lessons.find(l => l.id === id);
    if (found) {
      return found;
    }
  }
  return undefined;
};

/** The chapter a lesson belongs to. */
export const chapterOfLesson = (id: string): Chapter | undefined => ALL_CHAPTERS.find(c => c.lessons.some(l => l.id === id));

/** Lessons of chapter 6 in one section (its tests; other chapters use `chapterLessonsIn`). */
export const lessonsIn = (section: SectionId): Lesson[] => CHAPTER_6.filter(l => l.section === section);

export const chapterLessonsIn = (chapter: Chapter, section: SectionId): Lesson[] => chapter.lessons.filter(l => l.section === section);

export const SECTIONS_IN_ORDER = SECTION_ORDER;
