import { errorField, log } from '@/lib/logger';
import { SECTION_ORDER, type Chapter, type Lesson, type SectionId } from '@/lineart/lessons/types';

export type { Chapter, Check, Lesson, Section, SectionId, Step } from '@/lineart/lessons/types';
export { SECTIONS } from '@/lineart/lessons/types';

const TITLES: ReadonlyArray<{ en: string; hi: string }> = [
  { en: 'Patterns in Mathematics', hi: 'गणित में पैटर्न' },
  { en: 'Lines and Angles', hi: 'रेखाएँ और कोण' },
  { en: 'Number Play', hi: 'संख्याओं का खेल' },
  { en: 'Data Handling and Presentation', hi: 'आँकड़ों का प्रबंधन और प्रस्तुतीकरण' },
  { en: 'Prime Time', hi: 'अभाज्य समय' },
  { en: 'Perimeter and Area', hi: 'परिमाप और क्षेत्रफल' },
  { en: 'Fractions', hi: 'भिन्न' },
  { en: 'Playing with Constructions', hi: 'रचनाओं के साथ खेलना' },
  { en: 'Symmetry', hi: 'सममिति' },
  { en: 'The Other Side of Zero', hi: 'शून्य के दूसरी ओर: पूर्णांक' },
];

/**
 * Loads one chapter's lessons. A lesson is code that draws from numbers, so a mistake in one chapter
 * (a check whose answer is not among its options, say) throws while the file loads. That must never
 * take the whole app down: the chapter then shows as "coming soon" and the error is logged. The
 * tests import every chapter directly, so such a mistake still fails the build.
 */
function loadChapter(number: number, get: () => Chapter): Chapter {
  try {
    return get();
  } catch (error) {
    log.error('lineart.chapter_failed', { chapter: number, error: errorField(error) });
    const title = TITLES[number - 1] ?? { en: `Chapter ${number}`, hi: `अध्याय ${number}` };
    return { number, topicId: `class6.maths.${number}`, title, sections: [], lessons: [] };
  }
}

/** Class 6 Maths, every chapter, in book order. A chapter with no lessons yet has an empty `lessons` list. */
export const CHAPTERS: readonly Chapter[] = [
  loadChapter(1, () => require('@/lineart/lessons/ch1').CHAPTER_1),
  loadChapter(2, () => require('@/lineart/lessons/ch2').CHAPTER_2),
  loadChapter(3, () => require('@/lineart/lessons/ch3').CHAPTER_3),
  loadChapter(4, () => require('@/lineart/lessons/ch4').CHAPTER_4),
  loadChapter(5, () => require('@/lineart/lessons/ch5').CHAPTER_5),
  loadChapter(6, () => require('@/lineart/lessons/ch6').CHAPTER_6),
  loadChapter(7, () => require('@/lineart/lessons/ch7').CHAPTER_7),
  loadChapter(8, () => require('@/lineart/lessons/ch8').CHAPTER_8),
  loadChapter(9, () => require('@/lineart/lessons/ch9').CHAPTER_9),
  loadChapter(10, () => require('@/lineart/lessons/ch10').CHAPTER_10),
];

/** Class 6 Maths, chapter 6 (Perimeter and Area): every concept, in textbook order. */
export const CHAPTER_6: Lesson[] = (CHAPTERS[5] as Chapter).lessons;

/** The topic id of chapter 6 in the Signs Library. */
export const CHAPTER_6_TOPIC = 'class6.maths.6';

export const chapterByNumber = (n: number): Chapter | undefined => CHAPTERS.find(c => c.number === n);

/** The chapter that has picture lessons for a Signs Library topic ("class6.maths.7"), if any. */
export const chapterForTopic = (topicId: string): Chapter | undefined =>
  CHAPTERS.find(c => c.topicId === topicId && c.lessons.length > 0);

/** The chapter a book is, from its stored path ("books/bundled-fhgp106.pdf") or its title ("Maths – Chapter 6"). */
export function chapterForBook(book: { filePath: string; fileName: string }): Chapter | undefined {
  const code = /f[eh]gp1(\d\d)\.pdf$/i.exec(book.filePath);
  const title = /^Maths\s*[–-]\s*Chapter\s+(\d{1,2})$/i.exec(book.fileName.trim());
  const n = code ? Number(code[1]) : title ? Number(title[1]) : NaN;
  return Number.isFinite(n) ? chapterByNumber(n) : undefined;
}

export const lessonById = (id: string): Lesson | undefined => {
  for (const chapter of CHAPTERS) {
    const found = chapter.lessons.find(l => l.id === id);
    if (found) {
      return found;
    }
  }
  return undefined;
};

/** The chapter a lesson belongs to. */
export const chapterOfLesson = (id: string): Chapter | undefined => CHAPTERS.find(c => c.lessons.some(l => l.id === id));

/** Lessons of chapter 6 in one section (its tests; other chapters use `chapterLessonsIn`). */
export const lessonsIn = (section: SectionId): Lesson[] => CHAPTER_6.filter(l => l.section === section);

export const chapterLessonsIn = (chapter: Chapter, section: SectionId): Lesson[] => chapter.lessons.filter(l => l.section === section);

export const SECTIONS_IN_ORDER = SECTION_ORDER;
