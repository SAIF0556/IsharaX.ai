import { errorField, log } from '@/lib/logger';
import {
  bookOf,
  chapterTitle,
  parseTopicId,
  subjectForCode,
  subjectsOfClass,
  SUBJECT_IDS,
  SUBJECTS_INFO,
  topicIdOf,
  type Class6Subject,
  type Subject,
} from '@/lineart/lessons/subjects';
import { SECTION_ORDER, type Chapter, type Lesson, type SectionId } from '@/lineart/lessons/types';

export type { Chapter, Check, Lesson, Section, SectionId, Step, Subject } from '@/lineart/lessons/types';
export { SECTIONS } from '@/lineart/lessons/types';
export {
  ALL_SUBJECT_IDS,
  SUBJECT_IDS,
  SUBJECTS_INFO,
  chapterIdPrefix,
  chapterTitle,
  isSubject,
  parseTopicId,
  subjectName,
  subjectsOfClass,
  topicIdOf,
} from '@/lineart/lessons/subjects';

/**
 * Loads one chapter's lessons. A lesson is code that draws from numbers, so a mistake in one chapter
 * (a check whose answer is not among its options, say) throws while the file loads. That must never
 * take the whole app down: the chapter then shows as "coming soon" and the error is logged. The
 * tests import every chapter directly, so such a mistake still fails the build.
 */
function loadChapter(klass: number, subject: Subject, number: number, get: () => Chapter): Chapter {
  try {
    const chapter = get();
    if (!chapter || !Array.isArray(chapter.lessons)) {
      throw new Error('not a chapter');
    }
    return chapter;
  } catch (error) {
    log.error('lineart.chapter_failed', { klass, subject, chapter: number, error: errorField(error) });
    return {
      ...(klass === 6 ? null : { klass }),
      subject,
      number,
      topicId: topicIdOf(klass, subject, number),
      title: chapterTitle(klass, subject, number),
      sections: [],
      lessons: [],
    };
  }
}

/** Class 6 Maths, every chapter, in book order. A chapter with no lessons yet has an empty `lessons` list. */
export const CHAPTERS: readonly Chapter[] = [
  loadChapter(6, 'maths', 1, () => require('@/lineart/lessons/ch1').CHAPTER_1),
  loadChapter(6, 'maths', 2, () => require('@/lineart/lessons/ch2').CHAPTER_2),
  loadChapter(6, 'maths', 3, () => require('@/lineart/lessons/ch3').CHAPTER_3),
  loadChapter(6, 'maths', 4, () => require('@/lineart/lessons/ch4').CHAPTER_4),
  loadChapter(6, 'maths', 5, () => require('@/lineart/lessons/ch5').CHAPTER_5),
  loadChapter(6, 'maths', 6, () => require('@/lineart/lessons/ch6').CHAPTER_6),
  loadChapter(6, 'maths', 7, () => require('@/lineart/lessons/ch7').CHAPTER_7),
  loadChapter(6, 'maths', 8, () => require('@/lineart/lessons/ch8').CHAPTER_8),
  loadChapter(6, 'maths', 9, () => require('@/lineart/lessons/ch9').CHAPTER_9),
  loadChapter(6, 'maths', 10, () => require('@/lineart/lessons/ch10').CHAPTER_10),
];

/**
 * Every Class 6 subject's chapters, in book order (one file per chapter: `lessons/<subject>/chN.ts`;
 * Maths keeps its older `lessons/chN.ts`). Each is loaded defensively, like Maths.
 */
export const SUBJECT_CHAPTERS: Readonly<Record<Class6Subject, readonly Chapter[]>> = {
  maths: CHAPTERS,
  science: [
    loadChapter(6, 'science', 1, () => require('@/lineart/lessons/science/ch1').CHAPTER_1),
    loadChapter(6, 'science', 2, () => require('@/lineart/lessons/science/ch2').CHAPTER_2),
    loadChapter(6, 'science', 3, () => require('@/lineart/lessons/science/ch3').CHAPTER_3),
    loadChapter(6, 'science', 4, () => require('@/lineart/lessons/science/ch4').CHAPTER_4),
    loadChapter(6, 'science', 5, () => require('@/lineart/lessons/science/ch5').CHAPTER_5),
    loadChapter(6, 'science', 6, () => require('@/lineart/lessons/science/ch6').CHAPTER_6),
    loadChapter(6, 'science', 7, () => require('@/lineart/lessons/science/ch7').CHAPTER_7),
    loadChapter(6, 'science', 8, () => require('@/lineart/lessons/science/ch8').CHAPTER_8),
    loadChapter(6, 'science', 9, () => require('@/lineart/lessons/science/ch9').CHAPTER_9),
    loadChapter(6, 'science', 10, () => require('@/lineart/lessons/science/ch10').CHAPTER_10),
    loadChapter(6, 'science', 11, () => require('@/lineart/lessons/science/ch11').CHAPTER_11),
    loadChapter(6, 'science', 12, () => require('@/lineart/lessons/science/ch12').CHAPTER_12),
  ],
  social: [
    loadChapter(6, 'social', 1, () => require('@/lineart/lessons/social/ch1').CHAPTER_1),
    loadChapter(6, 'social', 2, () => require('@/lineart/lessons/social/ch2').CHAPTER_2),
    loadChapter(6, 'social', 3, () => require('@/lineart/lessons/social/ch3').CHAPTER_3),
    loadChapter(6, 'social', 4, () => require('@/lineart/lessons/social/ch4').CHAPTER_4),
    loadChapter(6, 'social', 5, () => require('@/lineart/lessons/social/ch5').CHAPTER_5),
    loadChapter(6, 'social', 6, () => require('@/lineart/lessons/social/ch6').CHAPTER_6),
    loadChapter(6, 'social', 7, () => require('@/lineart/lessons/social/ch7').CHAPTER_7),
    loadChapter(6, 'social', 8, () => require('@/lineart/lessons/social/ch8').CHAPTER_8),
    loadChapter(6, 'social', 9, () => require('@/lineart/lessons/social/ch9').CHAPTER_9),
    loadChapter(6, 'social', 10, () => require('@/lineart/lessons/social/ch10').CHAPTER_10),
    loadChapter(6, 'social', 11, () => require('@/lineart/lessons/social/ch11').CHAPTER_11),
    loadChapter(6, 'social', 12, () => require('@/lineart/lessons/social/ch12').CHAPTER_12),
    loadChapter(6, 'social', 13, () => require('@/lineart/lessons/social/ch13').CHAPTER_13),
    loadChapter(6, 'social', 14, () => require('@/lineart/lessons/social/ch14').CHAPTER_14),
  ],
  hindi: [
    loadChapter(6, 'hindi', 1, () => require('@/lineart/lessons/hindi/ch1').CHAPTER_1),
    loadChapter(6, 'hindi', 2, () => require('@/lineart/lessons/hindi/ch2').CHAPTER_2),
    loadChapter(6, 'hindi', 3, () => require('@/lineart/lessons/hindi/ch3').CHAPTER_3),
    loadChapter(6, 'hindi', 4, () => require('@/lineart/lessons/hindi/ch4').CHAPTER_4),
    loadChapter(6, 'hindi', 5, () => require('@/lineart/lessons/hindi/ch5').CHAPTER_5),
    loadChapter(6, 'hindi', 6, () => require('@/lineart/lessons/hindi/ch6').CHAPTER_6),
    loadChapter(6, 'hindi', 7, () => require('@/lineart/lessons/hindi/ch7').CHAPTER_7),
    loadChapter(6, 'hindi', 8, () => require('@/lineart/lessons/hindi/ch8').CHAPTER_8),
    loadChapter(6, 'hindi', 9, () => require('@/lineart/lessons/hindi/ch9').CHAPTER_9),
    loadChapter(6, 'hindi', 10, () => require('@/lineart/lessons/hindi/ch10').CHAPTER_10),
    loadChapter(6, 'hindi', 11, () => require('@/lineart/lessons/hindi/ch11').CHAPTER_11),
    loadChapter(6, 'hindi', 12, () => require('@/lineart/lessons/hindi/ch12').CHAPTER_12),
    loadChapter(6, 'hindi', 13, () => require('@/lineart/lessons/hindi/ch13').CHAPTER_13),
  ],
  english: [
    loadChapter(6, 'english', 1, () => require('@/lineart/lessons/english/ch1').CHAPTER_1),
    loadChapter(6, 'english', 2, () => require('@/lineart/lessons/english/ch2').CHAPTER_2),
    loadChapter(6, 'english', 3, () => require('@/lineart/lessons/english/ch3').CHAPTER_3),
    loadChapter(6, 'english', 4, () => require('@/lineart/lessons/english/ch4').CHAPTER_4),
    loadChapter(6, 'english', 5, () => require('@/lineart/lessons/english/ch5').CHAPTER_5),
  ],
  arts: [
    loadChapter(6, 'arts', 1, () => require('@/lineart/lessons/arts/ch1').CHAPTER_1),
    loadChapter(6, 'arts', 2, () => require('@/lineart/lessons/arts/ch2').CHAPTER_2),
    loadChapter(6, 'arts', 3, () => require('@/lineart/lessons/arts/ch3').CHAPTER_3),
    loadChapter(6, 'arts', 4, () => require('@/lineart/lessons/arts/ch4').CHAPTER_4),
    loadChapter(6, 'arts', 5, () => require('@/lineart/lessons/arts/ch5').CHAPTER_5),
    loadChapter(6, 'arts', 6, () => require('@/lineart/lessons/arts/ch6').CHAPTER_6),
    loadChapter(6, 'arts', 7, () => require('@/lineart/lessons/arts/ch7').CHAPTER_7),
    loadChapter(6, 'arts', 8, () => require('@/lineart/lessons/arts/ch8').CHAPTER_8),
    loadChapter(6, 'arts', 9, () => require('@/lineart/lessons/arts/ch9').CHAPTER_9),
    loadChapter(6, 'arts', 10, () => require('@/lineart/lessons/arts/ch10').CHAPTER_10),
    loadChapter(6, 'arts', 11, () => require('@/lineart/lessons/arts/ch11').CHAPTER_11),
    loadChapter(6, 'arts', 12, () => require('@/lineart/lessons/arts/ch12').CHAPTER_12),
    loadChapter(6, 'arts', 13, () => require('@/lineart/lessons/arts/ch13').CHAPTER_13),
    loadChapter(6, 'arts', 14, () => require('@/lineart/lessons/arts/ch14').CHAPTER_14),
    loadChapter(6, 'arts', 15, () => require('@/lineart/lessons/arts/ch15').CHAPTER_15),
    loadChapter(6, 'arts', 16, () => require('@/lineart/lessons/arts/ch16').CHAPTER_16),
    loadChapter(6, 'arts', 17, () => require('@/lineart/lessons/arts/ch17').CHAPTER_17),
    loadChapter(6, 'arts', 18, () => require('@/lineart/lessons/arts/ch18').CHAPTER_18),
    loadChapter(6, 'arts', 19, () => require('@/lineart/lessons/arts/ch19').CHAPTER_19),
    loadChapter(6, 'arts', 20, () => require('@/lineart/lessons/arts/ch20').CHAPTER_20),
    loadChapter(6, 'arts', 21, () => require('@/lineart/lessons/arts/ch21').CHAPTER_21),
    loadChapter(6, 'arts', 22, () => require('@/lineart/lessons/arts/ch22').CHAPTER_22),
  ],
  physical: [
    loadChapter(6, 'physical', 1, () => require('@/lineart/lessons/physical/ch1').CHAPTER_1),
    loadChapter(6, 'physical', 2, () => require('@/lineart/lessons/physical/ch2').CHAPTER_2),
    loadChapter(6, 'physical', 3, () => require('@/lineart/lessons/physical/ch3').CHAPTER_3),
    loadChapter(6, 'physical', 4, () => require('@/lineart/lessons/physical/ch4').CHAPTER_4),
    loadChapter(6, 'physical', 5, () => require('@/lineart/lessons/physical/ch5').CHAPTER_5),
  ],
  vocational: [
    loadChapter(6, 'vocational', 1, () => require('@/lineart/lessons/vocational/ch1').CHAPTER_1),
    loadChapter(6, 'vocational', 2, () => require('@/lineart/lessons/vocational/ch2').CHAPTER_2),
    loadChapter(6, 'vocational', 3, () => require('@/lineart/lessons/vocational/ch3').CHAPTER_3),
    loadChapter(6, 'vocational', 4, () => require('@/lineart/lessons/vocational/ch4').CHAPTER_4),
    loadChapter(6, 'vocational', 5, () => require('@/lineart/lessons/vocational/ch5').CHAPTER_5),
    loadChapter(6, 'vocational', 6, () => require('@/lineart/lessons/vocational/ch6').CHAPTER_6),
  ],
};

/** Class 1: every subject's chapters in book order (stubs until written). */
export const CLASS1_CHAPTERS: Readonly<Partial<Record<Subject, readonly Chapter[]>>> = {
  maths: [
    loadChapter(1, 'maths', 1, () => require('@/lineart/lessons/class1/maths/ch1').CHAPTER_1),
    loadChapter(1, 'maths', 2, () => require('@/lineart/lessons/class1/maths/ch2').CHAPTER_2),
    loadChapter(1, 'maths', 3, () => require('@/lineart/lessons/class1/maths/ch3').CHAPTER_3),
    loadChapter(1, 'maths', 4, () => require('@/lineart/lessons/class1/maths/ch4').CHAPTER_4),
    loadChapter(1, 'maths', 5, () => require('@/lineart/lessons/class1/maths/ch5').CHAPTER_5),
    loadChapter(1, 'maths', 6, () => require('@/lineart/lessons/class1/maths/ch6').CHAPTER_6),
    loadChapter(1, 'maths', 7, () => require('@/lineart/lessons/class1/maths/ch7').CHAPTER_7),
    loadChapter(1, 'maths', 8, () => require('@/lineart/lessons/class1/maths/ch8').CHAPTER_8),
    loadChapter(1, 'maths', 9, () => require('@/lineart/lessons/class1/maths/ch9').CHAPTER_9),
    loadChapter(1, 'maths', 10, () => require('@/lineart/lessons/class1/maths/ch10').CHAPTER_10),
    loadChapter(1, 'maths', 11, () => require('@/lineart/lessons/class1/maths/ch11').CHAPTER_11),
    loadChapter(1, 'maths', 12, () => require('@/lineart/lessons/class1/maths/ch12').CHAPTER_12),
    loadChapter(1, 'maths', 13, () => require('@/lineart/lessons/class1/maths/ch13').CHAPTER_13),
  ],
  hindi: [
    loadChapter(1, 'hindi', 1, () => require('@/lineart/lessons/class1/hindi/ch1').CHAPTER_1),
    loadChapter(1, 'hindi', 2, () => require('@/lineart/lessons/class1/hindi/ch2').CHAPTER_2),
    loadChapter(1, 'hindi', 3, () => require('@/lineart/lessons/class1/hindi/ch3').CHAPTER_3),
    loadChapter(1, 'hindi', 4, () => require('@/lineart/lessons/class1/hindi/ch4').CHAPTER_4),
    loadChapter(1, 'hindi', 5, () => require('@/lineart/lessons/class1/hindi/ch5').CHAPTER_5),
    loadChapter(1, 'hindi', 6, () => require('@/lineart/lessons/class1/hindi/ch6').CHAPTER_6),
    loadChapter(1, 'hindi', 7, () => require('@/lineart/lessons/class1/hindi/ch7').CHAPTER_7),
    loadChapter(1, 'hindi', 8, () => require('@/lineart/lessons/class1/hindi/ch8').CHAPTER_8),
    loadChapter(1, 'hindi', 9, () => require('@/lineart/lessons/class1/hindi/ch9').CHAPTER_9),
    loadChapter(1, 'hindi', 10, () => require('@/lineart/lessons/class1/hindi/ch10').CHAPTER_10),
    loadChapter(1, 'hindi', 11, () => require('@/lineart/lessons/class1/hindi/ch11').CHAPTER_11),
    loadChapter(1, 'hindi', 12, () => require('@/lineart/lessons/class1/hindi/ch12').CHAPTER_12),
    loadChapter(1, 'hindi', 13, () => require('@/lineart/lessons/class1/hindi/ch13').CHAPTER_13),
    loadChapter(1, 'hindi', 14, () => require('@/lineart/lessons/class1/hindi/ch14').CHAPTER_14),
    loadChapter(1, 'hindi', 15, () => require('@/lineart/lessons/class1/hindi/ch15').CHAPTER_15),
    loadChapter(1, 'hindi', 16, () => require('@/lineart/lessons/class1/hindi/ch16').CHAPTER_16),
    loadChapter(1, 'hindi', 17, () => require('@/lineart/lessons/class1/hindi/ch17').CHAPTER_17),
    loadChapter(1, 'hindi', 18, () => require('@/lineart/lessons/class1/hindi/ch18').CHAPTER_18),
    loadChapter(1, 'hindi', 19, () => require('@/lineart/lessons/class1/hindi/ch19').CHAPTER_19),
  ],
  english: [
    loadChapter(1, 'english', 1, () => require('@/lineart/lessons/class1/english/ch1').CHAPTER_1),
    loadChapter(1, 'english', 2, () => require('@/lineart/lessons/class1/english/ch2').CHAPTER_2),
    loadChapter(1, 'english', 3, () => require('@/lineart/lessons/class1/english/ch3').CHAPTER_3),
    loadChapter(1, 'english', 4, () => require('@/lineart/lessons/class1/english/ch4').CHAPTER_4),
    loadChapter(1, 'english', 5, () => require('@/lineart/lessons/class1/english/ch5').CHAPTER_5),
    loadChapter(1, 'english', 6, () => require('@/lineart/lessons/class1/english/ch6').CHAPTER_6),
    loadChapter(1, 'english', 7, () => require('@/lineart/lessons/class1/english/ch7').CHAPTER_7),
    loadChapter(1, 'english', 8, () => require('@/lineart/lessons/class1/english/ch8').CHAPTER_8),
    loadChapter(1, 'english', 9, () => require('@/lineart/lessons/class1/english/ch9').CHAPTER_9),
  ],
};

/** Class 2: every subject's chapters in book order (stubs until written). */
export const CLASS2_CHAPTERS: Readonly<Partial<Record<Subject, readonly Chapter[]>>> = {
  maths: [
    loadChapter(2, 'maths', 1, () => require('@/lineart/lessons/class2/maths/ch1').CHAPTER_1),
    loadChapter(2, 'maths', 2, () => require('@/lineart/lessons/class2/maths/ch2').CHAPTER_2),
    loadChapter(2, 'maths', 3, () => require('@/lineart/lessons/class2/maths/ch3').CHAPTER_3),
    loadChapter(2, 'maths', 4, () => require('@/lineart/lessons/class2/maths/ch4').CHAPTER_4),
    loadChapter(2, 'maths', 5, () => require('@/lineart/lessons/class2/maths/ch5').CHAPTER_5),
    loadChapter(2, 'maths', 6, () => require('@/lineart/lessons/class2/maths/ch6').CHAPTER_6),
    loadChapter(2, 'maths', 7, () => require('@/lineart/lessons/class2/maths/ch7').CHAPTER_7),
    loadChapter(2, 'maths', 8, () => require('@/lineart/lessons/class2/maths/ch8').CHAPTER_8),
    loadChapter(2, 'maths', 9, () => require('@/lineart/lessons/class2/maths/ch9').CHAPTER_9),
    loadChapter(2, 'maths', 10, () => require('@/lineart/lessons/class2/maths/ch10').CHAPTER_10),
    loadChapter(2, 'maths', 11, () => require('@/lineart/lessons/class2/maths/ch11').CHAPTER_11),
  ],
  hindi: [
    loadChapter(2, 'hindi', 1, () => require('@/lineart/lessons/class2/hindi/ch1').CHAPTER_1),
    loadChapter(2, 'hindi', 2, () => require('@/lineart/lessons/class2/hindi/ch2').CHAPTER_2),
    loadChapter(2, 'hindi', 3, () => require('@/lineart/lessons/class2/hindi/ch3').CHAPTER_3),
    loadChapter(2, 'hindi', 4, () => require('@/lineart/lessons/class2/hindi/ch4').CHAPTER_4),
    loadChapter(2, 'hindi', 5, () => require('@/lineart/lessons/class2/hindi/ch5').CHAPTER_5),
    loadChapter(2, 'hindi', 6, () => require('@/lineart/lessons/class2/hindi/ch6').CHAPTER_6),
    loadChapter(2, 'hindi', 7, () => require('@/lineart/lessons/class2/hindi/ch7').CHAPTER_7),
    loadChapter(2, 'hindi', 8, () => require('@/lineart/lessons/class2/hindi/ch8').CHAPTER_8),
    loadChapter(2, 'hindi', 9, () => require('@/lineart/lessons/class2/hindi/ch9').CHAPTER_9),
    loadChapter(2, 'hindi', 10, () => require('@/lineart/lessons/class2/hindi/ch10').CHAPTER_10),
    loadChapter(2, 'hindi', 11, () => require('@/lineart/lessons/class2/hindi/ch11').CHAPTER_11),
    loadChapter(2, 'hindi', 12, () => require('@/lineart/lessons/class2/hindi/ch12').CHAPTER_12),
    loadChapter(2, 'hindi', 13, () => require('@/lineart/lessons/class2/hindi/ch13').CHAPTER_13),
    loadChapter(2, 'hindi', 14, () => require('@/lineart/lessons/class2/hindi/ch14').CHAPTER_14),
    loadChapter(2, 'hindi', 15, () => require('@/lineart/lessons/class2/hindi/ch15').CHAPTER_15),
    loadChapter(2, 'hindi', 16, () => require('@/lineart/lessons/class2/hindi/ch16').CHAPTER_16),
    loadChapter(2, 'hindi', 17, () => require('@/lineart/lessons/class2/hindi/ch17').CHAPTER_17),
    loadChapter(2, 'hindi', 18, () => require('@/lineart/lessons/class2/hindi/ch18').CHAPTER_18),
    loadChapter(2, 'hindi', 19, () => require('@/lineart/lessons/class2/hindi/ch19').CHAPTER_19),
    loadChapter(2, 'hindi', 20, () => require('@/lineart/lessons/class2/hindi/ch20').CHAPTER_20),
    loadChapter(2, 'hindi', 21, () => require('@/lineart/lessons/class2/hindi/ch21').CHAPTER_21),
    loadChapter(2, 'hindi', 22, () => require('@/lineart/lessons/class2/hindi/ch22').CHAPTER_22),
    loadChapter(2, 'hindi', 23, () => require('@/lineart/lessons/class2/hindi/ch23').CHAPTER_23),
    loadChapter(2, 'hindi', 24, () => require('@/lineart/lessons/class2/hindi/ch24').CHAPTER_24),
    loadChapter(2, 'hindi', 25, () => require('@/lineart/lessons/class2/hindi/ch25').CHAPTER_25),
    loadChapter(2, 'hindi', 26, () => require('@/lineart/lessons/class2/hindi/ch26').CHAPTER_26),
  ],
  english: [
    loadChapter(2, 'english', 1, () => require('@/lineart/lessons/class2/english/ch1').CHAPTER_1),
    loadChapter(2, 'english', 2, () => require('@/lineart/lessons/class2/english/ch2').CHAPTER_2),
    loadChapter(2, 'english', 3, () => require('@/lineart/lessons/class2/english/ch3').CHAPTER_3),
    loadChapter(2, 'english', 4, () => require('@/lineart/lessons/class2/english/ch4').CHAPTER_4),
    loadChapter(2, 'english', 5, () => require('@/lineart/lessons/class2/english/ch5').CHAPTER_5),
    loadChapter(2, 'english', 6, () => require('@/lineart/lessons/class2/english/ch6').CHAPTER_6),
    loadChapter(2, 'english', 7, () => require('@/lineart/lessons/class2/english/ch7').CHAPTER_7),
    loadChapter(2, 'english', 8, () => require('@/lineart/lessons/class2/english/ch8').CHAPTER_8),
    loadChapter(2, 'english', 9, () => require('@/lineart/lessons/class2/english/ch9').CHAPTER_9),
    loadChapter(2, 'english', 10, () => require('@/lineart/lessons/class2/english/ch10').CHAPTER_10),
    loadChapter(2, 'english', 11, () => require('@/lineart/lessons/class2/english/ch11').CHAPTER_11),
    loadChapter(2, 'english', 12, () => require('@/lineart/lessons/class2/english/ch12').CHAPTER_12),
    loadChapter(2, 'english', 13, () => require('@/lineart/lessons/class2/english/ch13').CHAPTER_13),
  ],
};

/** Class 3: every subject's chapters in book order (stubs until written). */
export const CLASS3_CHAPTERS: Readonly<Partial<Record<Subject, readonly Chapter[]>>> = {
  maths: [
    loadChapter(3, 'maths', 1, () => require('@/lineart/lessons/class3/maths/ch1').CHAPTER_1),
    loadChapter(3, 'maths', 2, () => require('@/lineart/lessons/class3/maths/ch2').CHAPTER_2),
    loadChapter(3, 'maths', 3, () => require('@/lineart/lessons/class3/maths/ch3').CHAPTER_3),
    loadChapter(3, 'maths', 4, () => require('@/lineart/lessons/class3/maths/ch4').CHAPTER_4),
    loadChapter(3, 'maths', 5, () => require('@/lineart/lessons/class3/maths/ch5').CHAPTER_5),
    loadChapter(3, 'maths', 6, () => require('@/lineart/lessons/class3/maths/ch6').CHAPTER_6),
    loadChapter(3, 'maths', 7, () => require('@/lineart/lessons/class3/maths/ch7').CHAPTER_7),
    loadChapter(3, 'maths', 8, () => require('@/lineart/lessons/class3/maths/ch8').CHAPTER_8),
    loadChapter(3, 'maths', 9, () => require('@/lineart/lessons/class3/maths/ch9').CHAPTER_9),
    loadChapter(3, 'maths', 10, () => require('@/lineart/lessons/class3/maths/ch10').CHAPTER_10),
    loadChapter(3, 'maths', 11, () => require('@/lineart/lessons/class3/maths/ch11').CHAPTER_11),
    loadChapter(3, 'maths', 12, () => require('@/lineart/lessons/class3/maths/ch12').CHAPTER_12),
    loadChapter(3, 'maths', 13, () => require('@/lineart/lessons/class3/maths/ch13').CHAPTER_13),
    loadChapter(3, 'maths', 14, () => require('@/lineart/lessons/class3/maths/ch14').CHAPTER_14),
  ],
  evs: [
    loadChapter(3, 'evs', 1, () => require('@/lineart/lessons/class3/evs/ch1').CHAPTER_1),
    loadChapter(3, 'evs', 2, () => require('@/lineart/lessons/class3/evs/ch2').CHAPTER_2),
    loadChapter(3, 'evs', 3, () => require('@/lineart/lessons/class3/evs/ch3').CHAPTER_3),
    loadChapter(3, 'evs', 4, () => require('@/lineart/lessons/class3/evs/ch4').CHAPTER_4),
    loadChapter(3, 'evs', 5, () => require('@/lineart/lessons/class3/evs/ch5').CHAPTER_5),
    loadChapter(3, 'evs', 6, () => require('@/lineart/lessons/class3/evs/ch6').CHAPTER_6),
    loadChapter(3, 'evs', 7, () => require('@/lineart/lessons/class3/evs/ch7').CHAPTER_7),
    loadChapter(3, 'evs', 8, () => require('@/lineart/lessons/class3/evs/ch8').CHAPTER_8),
    loadChapter(3, 'evs', 9, () => require('@/lineart/lessons/class3/evs/ch9').CHAPTER_9),
    loadChapter(3, 'evs', 10, () => require('@/lineart/lessons/class3/evs/ch10').CHAPTER_10),
    loadChapter(3, 'evs', 11, () => require('@/lineart/lessons/class3/evs/ch11').CHAPTER_11),
    loadChapter(3, 'evs', 12, () => require('@/lineart/lessons/class3/evs/ch12').CHAPTER_12),
  ],
  hindi: [
    loadChapter(3, 'hindi', 1, () => require('@/lineart/lessons/class3/hindi/ch1').CHAPTER_1),
    loadChapter(3, 'hindi', 2, () => require('@/lineart/lessons/class3/hindi/ch2').CHAPTER_2),
    loadChapter(3, 'hindi', 3, () => require('@/lineart/lessons/class3/hindi/ch3').CHAPTER_3),
    loadChapter(3, 'hindi', 4, () => require('@/lineart/lessons/class3/hindi/ch4').CHAPTER_4),
    loadChapter(3, 'hindi', 5, () => require('@/lineart/lessons/class3/hindi/ch5').CHAPTER_5),
    loadChapter(3, 'hindi', 6, () => require('@/lineart/lessons/class3/hindi/ch6').CHAPTER_6),
    loadChapter(3, 'hindi', 7, () => require('@/lineart/lessons/class3/hindi/ch7').CHAPTER_7),
    loadChapter(3, 'hindi', 8, () => require('@/lineart/lessons/class3/hindi/ch8').CHAPTER_8),
    loadChapter(3, 'hindi', 9, () => require('@/lineart/lessons/class3/hindi/ch9').CHAPTER_9),
    loadChapter(3, 'hindi', 10, () => require('@/lineart/lessons/class3/hindi/ch10').CHAPTER_10),
    loadChapter(3, 'hindi', 11, () => require('@/lineart/lessons/class3/hindi/ch11').CHAPTER_11),
    loadChapter(3, 'hindi', 12, () => require('@/lineart/lessons/class3/hindi/ch12').CHAPTER_12),
    loadChapter(3, 'hindi', 13, () => require('@/lineart/lessons/class3/hindi/ch13').CHAPTER_13),
    loadChapter(3, 'hindi', 14, () => require('@/lineart/lessons/class3/hindi/ch14').CHAPTER_14),
    loadChapter(3, 'hindi', 15, () => require('@/lineart/lessons/class3/hindi/ch15').CHAPTER_15),
    loadChapter(3, 'hindi', 16, () => require('@/lineart/lessons/class3/hindi/ch16').CHAPTER_16),
    loadChapter(3, 'hindi', 17, () => require('@/lineart/lessons/class3/hindi/ch17').CHAPTER_17),
    loadChapter(3, 'hindi', 18, () => require('@/lineart/lessons/class3/hindi/ch18').CHAPTER_18),
  ],
  english: [
    loadChapter(3, 'english', 1, () => require('@/lineart/lessons/class3/english/ch1').CHAPTER_1),
    loadChapter(3, 'english', 2, () => require('@/lineart/lessons/class3/english/ch2').CHAPTER_2),
    loadChapter(3, 'english', 3, () => require('@/lineart/lessons/class3/english/ch3').CHAPTER_3),
    loadChapter(3, 'english', 4, () => require('@/lineart/lessons/class3/english/ch4').CHAPTER_4),
    loadChapter(3, 'english', 5, () => require('@/lineart/lessons/class3/english/ch5').CHAPTER_5),
    loadChapter(3, 'english', 6, () => require('@/lineart/lessons/class3/english/ch6').CHAPTER_6),
    loadChapter(3, 'english', 7, () => require('@/lineart/lessons/class3/english/ch7').CHAPTER_7),
    loadChapter(3, 'english', 8, () => require('@/lineart/lessons/class3/english/ch8').CHAPTER_8),
    loadChapter(3, 'english', 9, () => require('@/lineart/lessons/class3/english/ch9').CHAPTER_9),
    loadChapter(3, 'english', 10, () => require('@/lineart/lessons/class3/english/ch10').CHAPTER_10),
    loadChapter(3, 'english', 11, () => require('@/lineart/lessons/class3/english/ch11').CHAPTER_11),
    loadChapter(3, 'english', 12, () => require('@/lineart/lessons/class3/english/ch12').CHAPTER_12),
  ],
  arts: [
    loadChapter(3, 'arts', 1, () => require('@/lineart/lessons/class3/arts/ch1').CHAPTER_1),
    loadChapter(3, 'arts', 2, () => require('@/lineart/lessons/class3/arts/ch2').CHAPTER_2),
    loadChapter(3, 'arts', 3, () => require('@/lineart/lessons/class3/arts/ch3').CHAPTER_3),
    loadChapter(3, 'arts', 4, () => require('@/lineart/lessons/class3/arts/ch4').CHAPTER_4),
    loadChapter(3, 'arts', 5, () => require('@/lineart/lessons/class3/arts/ch5').CHAPTER_5),
    loadChapter(3, 'arts', 6, () => require('@/lineart/lessons/class3/arts/ch6').CHAPTER_6),
    loadChapter(3, 'arts', 7, () => require('@/lineart/lessons/class3/arts/ch7').CHAPTER_7),
    loadChapter(3, 'arts', 8, () => require('@/lineart/lessons/class3/arts/ch8').CHAPTER_8),
    loadChapter(3, 'arts', 9, () => require('@/lineart/lessons/class3/arts/ch9').CHAPTER_9),
    loadChapter(3, 'arts', 10, () => require('@/lineart/lessons/class3/arts/ch10').CHAPTER_10),
    loadChapter(3, 'arts', 11, () => require('@/lineart/lessons/class3/arts/ch11').CHAPTER_11),
    loadChapter(3, 'arts', 12, () => require('@/lineart/lessons/class3/arts/ch12').CHAPTER_12),
    loadChapter(3, 'arts', 13, () => require('@/lineart/lessons/class3/arts/ch13').CHAPTER_13),
    loadChapter(3, 'arts', 14, () => require('@/lineart/lessons/class3/arts/ch14').CHAPTER_14),
    loadChapter(3, 'arts', 15, () => require('@/lineart/lessons/class3/arts/ch15').CHAPTER_15),
    loadChapter(3, 'arts', 16, () => require('@/lineart/lessons/class3/arts/ch16').CHAPTER_16),
    loadChapter(3, 'arts', 17, () => require('@/lineart/lessons/class3/arts/ch17').CHAPTER_17),
    loadChapter(3, 'arts', 18, () => require('@/lineart/lessons/class3/arts/ch18').CHAPTER_18),
    loadChapter(3, 'arts', 19, () => require('@/lineart/lessons/class3/arts/ch19').CHAPTER_19),
    loadChapter(3, 'arts', 20, () => require('@/lineart/lessons/class3/arts/ch20').CHAPTER_20),
  ],
  physical: [
    loadChapter(3, 'physical', 1, () => require('@/lineart/lessons/class3/physical/ch1').CHAPTER_1),
    loadChapter(3, 'physical', 2, () => require('@/lineart/lessons/class3/physical/ch2').CHAPTER_2),
    loadChapter(3, 'physical', 3, () => require('@/lineart/lessons/class3/physical/ch3').CHAPTER_3),
    loadChapter(3, 'physical', 4, () => require('@/lineart/lessons/class3/physical/ch4').CHAPTER_4),
    loadChapter(3, 'physical', 5, () => require('@/lineart/lessons/class3/physical/ch5').CHAPTER_5),
    loadChapter(3, 'physical', 6, () => require('@/lineart/lessons/class3/physical/ch6').CHAPTER_6),
    loadChapter(3, 'physical', 7, () => require('@/lineart/lessons/class3/physical/ch7').CHAPTER_7),
  ],
};

/** Class 4: every subject's chapters in book order (stubs until written). */
export const CLASS4_CHAPTERS: Readonly<Partial<Record<Subject, readonly Chapter[]>>> = {
  maths: [
    loadChapter(4, 'maths', 1, () => require('@/lineart/lessons/class4/maths/ch1').CHAPTER_1),
    loadChapter(4, 'maths', 2, () => require('@/lineart/lessons/class4/maths/ch2').CHAPTER_2),
    loadChapter(4, 'maths', 3, () => require('@/lineart/lessons/class4/maths/ch3').CHAPTER_3),
    loadChapter(4, 'maths', 4, () => require('@/lineart/lessons/class4/maths/ch4').CHAPTER_4),
    loadChapter(4, 'maths', 5, () => require('@/lineart/lessons/class4/maths/ch5').CHAPTER_5),
    loadChapter(4, 'maths', 6, () => require('@/lineart/lessons/class4/maths/ch6').CHAPTER_6),
    loadChapter(4, 'maths', 7, () => require('@/lineart/lessons/class4/maths/ch7').CHAPTER_7),
    loadChapter(4, 'maths', 8, () => require('@/lineart/lessons/class4/maths/ch8').CHAPTER_8),
    loadChapter(4, 'maths', 9, () => require('@/lineart/lessons/class4/maths/ch9').CHAPTER_9),
    loadChapter(4, 'maths', 10, () => require('@/lineart/lessons/class4/maths/ch10').CHAPTER_10),
    loadChapter(4, 'maths', 11, () => require('@/lineart/lessons/class4/maths/ch11').CHAPTER_11),
    loadChapter(4, 'maths', 12, () => require('@/lineart/lessons/class4/maths/ch12').CHAPTER_12),
    loadChapter(4, 'maths', 13, () => require('@/lineart/lessons/class4/maths/ch13').CHAPTER_13),
    loadChapter(4, 'maths', 14, () => require('@/lineart/lessons/class4/maths/ch14').CHAPTER_14),
  ],
  evs: [
    loadChapter(4, 'evs', 1, () => require('@/lineart/lessons/class4/evs/ch1').CHAPTER_1),
    loadChapter(4, 'evs', 2, () => require('@/lineart/lessons/class4/evs/ch2').CHAPTER_2),
    loadChapter(4, 'evs', 3, () => require('@/lineart/lessons/class4/evs/ch3').CHAPTER_3),
    loadChapter(4, 'evs', 4, () => require('@/lineart/lessons/class4/evs/ch4').CHAPTER_4),
    loadChapter(4, 'evs', 5, () => require('@/lineart/lessons/class4/evs/ch5').CHAPTER_5),
    loadChapter(4, 'evs', 6, () => require('@/lineart/lessons/class4/evs/ch6').CHAPTER_6),
    loadChapter(4, 'evs', 7, () => require('@/lineart/lessons/class4/evs/ch7').CHAPTER_7),
    loadChapter(4, 'evs', 8, () => require('@/lineart/lessons/class4/evs/ch8').CHAPTER_8),
    loadChapter(4, 'evs', 9, () => require('@/lineart/lessons/class4/evs/ch9').CHAPTER_9),
    loadChapter(4, 'evs', 10, () => require('@/lineart/lessons/class4/evs/ch10').CHAPTER_10),
  ],
  hindi: [
    loadChapter(4, 'hindi', 1, () => require('@/lineart/lessons/class4/hindi/ch1').CHAPTER_1),
    loadChapter(4, 'hindi', 2, () => require('@/lineart/lessons/class4/hindi/ch2').CHAPTER_2),
    loadChapter(4, 'hindi', 3, () => require('@/lineart/lessons/class4/hindi/ch3').CHAPTER_3),
    loadChapter(4, 'hindi', 4, () => require('@/lineart/lessons/class4/hindi/ch4').CHAPTER_4),
    loadChapter(4, 'hindi', 5, () => require('@/lineart/lessons/class4/hindi/ch5').CHAPTER_5),
    loadChapter(4, 'hindi', 6, () => require('@/lineart/lessons/class4/hindi/ch6').CHAPTER_6),
    loadChapter(4, 'hindi', 7, () => require('@/lineart/lessons/class4/hindi/ch7').CHAPTER_7),
    loadChapter(4, 'hindi', 8, () => require('@/lineart/lessons/class4/hindi/ch8').CHAPTER_8),
    loadChapter(4, 'hindi', 9, () => require('@/lineart/lessons/class4/hindi/ch9').CHAPTER_9),
    loadChapter(4, 'hindi', 10, () => require('@/lineart/lessons/class4/hindi/ch10').CHAPTER_10),
    loadChapter(4, 'hindi', 11, () => require('@/lineart/lessons/class4/hindi/ch11').CHAPTER_11),
    loadChapter(4, 'hindi', 12, () => require('@/lineart/lessons/class4/hindi/ch12').CHAPTER_12),
    loadChapter(4, 'hindi', 13, () => require('@/lineart/lessons/class4/hindi/ch13').CHAPTER_13),
  ],
  english: [
    loadChapter(4, 'english', 1, () => require('@/lineart/lessons/class4/english/ch1').CHAPTER_1),
    loadChapter(4, 'english', 2, () => require('@/lineart/lessons/class4/english/ch2').CHAPTER_2),
    loadChapter(4, 'english', 3, () => require('@/lineart/lessons/class4/english/ch3').CHAPTER_3),
    loadChapter(4, 'english', 4, () => require('@/lineart/lessons/class4/english/ch4').CHAPTER_4),
    loadChapter(4, 'english', 5, () => require('@/lineart/lessons/class4/english/ch5').CHAPTER_5),
    loadChapter(4, 'english', 6, () => require('@/lineart/lessons/class4/english/ch6').CHAPTER_6),
    loadChapter(4, 'english', 7, () => require('@/lineart/lessons/class4/english/ch7').CHAPTER_7),
    loadChapter(4, 'english', 8, () => require('@/lineart/lessons/class4/english/ch8').CHAPTER_8),
    loadChapter(4, 'english', 9, () => require('@/lineart/lessons/class4/english/ch9').CHAPTER_9),
    loadChapter(4, 'english', 10, () => require('@/lineart/lessons/class4/english/ch10').CHAPTER_10),
    loadChapter(4, 'english', 11, () => require('@/lineart/lessons/class4/english/ch11').CHAPTER_11),
    loadChapter(4, 'english', 12, () => require('@/lineart/lessons/class4/english/ch12').CHAPTER_12),
  ],
  arts: [
    loadChapter(4, 'arts', 1, () => require('@/lineart/lessons/class4/arts/ch1').CHAPTER_1),
    loadChapter(4, 'arts', 2, () => require('@/lineart/lessons/class4/arts/ch2').CHAPTER_2),
    loadChapter(4, 'arts', 3, () => require('@/lineart/lessons/class4/arts/ch3').CHAPTER_3),
    loadChapter(4, 'arts', 4, () => require('@/lineart/lessons/class4/arts/ch4').CHAPTER_4),
    loadChapter(4, 'arts', 5, () => require('@/lineart/lessons/class4/arts/ch5').CHAPTER_5),
    loadChapter(4, 'arts', 6, () => require('@/lineart/lessons/class4/arts/ch6').CHAPTER_6),
    loadChapter(4, 'arts', 7, () => require('@/lineart/lessons/class4/arts/ch7').CHAPTER_7),
    loadChapter(4, 'arts', 8, () => require('@/lineart/lessons/class4/arts/ch8').CHAPTER_8),
    loadChapter(4, 'arts', 9, () => require('@/lineart/lessons/class4/arts/ch9').CHAPTER_9),
    loadChapter(4, 'arts', 10, () => require('@/lineart/lessons/class4/arts/ch10').CHAPTER_10),
    loadChapter(4, 'arts', 11, () => require('@/lineart/lessons/class4/arts/ch11').CHAPTER_11),
    loadChapter(4, 'arts', 12, () => require('@/lineart/lessons/class4/arts/ch12').CHAPTER_12),
    loadChapter(4, 'arts', 13, () => require('@/lineart/lessons/class4/arts/ch13').CHAPTER_13),
    loadChapter(4, 'arts', 14, () => require('@/lineart/lessons/class4/arts/ch14').CHAPTER_14),
    loadChapter(4, 'arts', 15, () => require('@/lineart/lessons/class4/arts/ch15').CHAPTER_15),
    loadChapter(4, 'arts', 16, () => require('@/lineart/lessons/class4/arts/ch16').CHAPTER_16),
    loadChapter(4, 'arts', 17, () => require('@/lineart/lessons/class4/arts/ch17').CHAPTER_17),
    loadChapter(4, 'arts', 18, () => require('@/lineart/lessons/class4/arts/ch18').CHAPTER_18),
  ],
  physical: [
    loadChapter(4, 'physical', 1, () => require('@/lineart/lessons/class4/physical/ch1').CHAPTER_1),
    loadChapter(4, 'physical', 2, () => require('@/lineart/lessons/class4/physical/ch2').CHAPTER_2),
    loadChapter(4, 'physical', 3, () => require('@/lineart/lessons/class4/physical/ch3').CHAPTER_3),
  ],
};

/** Class 5: every subject's chapters in book order (stubs until written). */
export const CLASS5_CHAPTERS: Readonly<Partial<Record<Subject, readonly Chapter[]>>> = {
  maths: [
    loadChapter(5, 'maths', 1, () => require('@/lineart/lessons/class5/maths/ch1').CHAPTER_1),
    loadChapter(5, 'maths', 2, () => require('@/lineart/lessons/class5/maths/ch2').CHAPTER_2),
    loadChapter(5, 'maths', 3, () => require('@/lineart/lessons/class5/maths/ch3').CHAPTER_3),
    loadChapter(5, 'maths', 4, () => require('@/lineart/lessons/class5/maths/ch4').CHAPTER_4),
    loadChapter(5, 'maths', 5, () => require('@/lineart/lessons/class5/maths/ch5').CHAPTER_5),
    loadChapter(5, 'maths', 6, () => require('@/lineart/lessons/class5/maths/ch6').CHAPTER_6),
    loadChapter(5, 'maths', 7, () => require('@/lineart/lessons/class5/maths/ch7').CHAPTER_7),
    loadChapter(5, 'maths', 8, () => require('@/lineart/lessons/class5/maths/ch8').CHAPTER_8),
    loadChapter(5, 'maths', 9, () => require('@/lineart/lessons/class5/maths/ch9').CHAPTER_9),
    loadChapter(5, 'maths', 10, () => require('@/lineart/lessons/class5/maths/ch10').CHAPTER_10),
    loadChapter(5, 'maths', 11, () => require('@/lineart/lessons/class5/maths/ch11').CHAPTER_11),
    loadChapter(5, 'maths', 12, () => require('@/lineart/lessons/class5/maths/ch12').CHAPTER_12),
    loadChapter(5, 'maths', 13, () => require('@/lineart/lessons/class5/maths/ch13').CHAPTER_13),
    loadChapter(5, 'maths', 14, () => require('@/lineart/lessons/class5/maths/ch14').CHAPTER_14),
    loadChapter(5, 'maths', 15, () => require('@/lineart/lessons/class5/maths/ch15').CHAPTER_15),
  ],
  evs: [
    loadChapter(5, 'evs', 1, () => require('@/lineart/lessons/class5/evs/ch1').CHAPTER_1),
    loadChapter(5, 'evs', 2, () => require('@/lineart/lessons/class5/evs/ch2').CHAPTER_2),
    loadChapter(5, 'evs', 3, () => require('@/lineart/lessons/class5/evs/ch3').CHAPTER_3),
    loadChapter(5, 'evs', 4, () => require('@/lineart/lessons/class5/evs/ch4').CHAPTER_4),
    loadChapter(5, 'evs', 5, () => require('@/lineart/lessons/class5/evs/ch5').CHAPTER_5),
    loadChapter(5, 'evs', 6, () => require('@/lineart/lessons/class5/evs/ch6').CHAPTER_6),
    loadChapter(5, 'evs', 7, () => require('@/lineart/lessons/class5/evs/ch7').CHAPTER_7),
    loadChapter(5, 'evs', 8, () => require('@/lineart/lessons/class5/evs/ch8').CHAPTER_8),
    loadChapter(5, 'evs', 9, () => require('@/lineart/lessons/class5/evs/ch9').CHAPTER_9),
    loadChapter(5, 'evs', 10, () => require('@/lineart/lessons/class5/evs/ch10').CHAPTER_10),
  ],
  hindi: [
    loadChapter(5, 'hindi', 1, () => require('@/lineart/lessons/class5/hindi/ch1').CHAPTER_1),
    loadChapter(5, 'hindi', 2, () => require('@/lineart/lessons/class5/hindi/ch2').CHAPTER_2),
    loadChapter(5, 'hindi', 3, () => require('@/lineart/lessons/class5/hindi/ch3').CHAPTER_3),
    loadChapter(5, 'hindi', 4, () => require('@/lineart/lessons/class5/hindi/ch4').CHAPTER_4),
    loadChapter(5, 'hindi', 5, () => require('@/lineart/lessons/class5/hindi/ch5').CHAPTER_5),
    loadChapter(5, 'hindi', 6, () => require('@/lineart/lessons/class5/hindi/ch6').CHAPTER_6),
    loadChapter(5, 'hindi', 7, () => require('@/lineart/lessons/class5/hindi/ch7').CHAPTER_7),
    loadChapter(5, 'hindi', 8, () => require('@/lineart/lessons/class5/hindi/ch8').CHAPTER_8),
    loadChapter(5, 'hindi', 9, () => require('@/lineart/lessons/class5/hindi/ch9').CHAPTER_9),
    loadChapter(5, 'hindi', 10, () => require('@/lineart/lessons/class5/hindi/ch10').CHAPTER_10),
    loadChapter(5, 'hindi', 11, () => require('@/lineart/lessons/class5/hindi/ch11').CHAPTER_11),
    loadChapter(5, 'hindi', 12, () => require('@/lineart/lessons/class5/hindi/ch12').CHAPTER_12),
  ],
  english: [
    loadChapter(5, 'english', 1, () => require('@/lineart/lessons/class5/english/ch1').CHAPTER_1),
    loadChapter(5, 'english', 2, () => require('@/lineart/lessons/class5/english/ch2').CHAPTER_2),
    loadChapter(5, 'english', 3, () => require('@/lineart/lessons/class5/english/ch3').CHAPTER_3),
    loadChapter(5, 'english', 4, () => require('@/lineart/lessons/class5/english/ch4').CHAPTER_4),
    loadChapter(5, 'english', 5, () => require('@/lineart/lessons/class5/english/ch5').CHAPTER_5),
    loadChapter(5, 'english', 6, () => require('@/lineart/lessons/class5/english/ch6').CHAPTER_6),
    loadChapter(5, 'english', 7, () => require('@/lineart/lessons/class5/english/ch7').CHAPTER_7),
    loadChapter(5, 'english', 8, () => require('@/lineart/lessons/class5/english/ch8').CHAPTER_8),
    loadChapter(5, 'english', 9, () => require('@/lineart/lessons/class5/english/ch9').CHAPTER_9),
    loadChapter(5, 'english', 10, () => require('@/lineart/lessons/class5/english/ch10').CHAPTER_10),
  ],
  arts: [
    loadChapter(5, 'arts', 1, () => require('@/lineart/lessons/class5/arts/ch1').CHAPTER_1),
    loadChapter(5, 'arts', 2, () => require('@/lineart/lessons/class5/arts/ch2').CHAPTER_2),
    loadChapter(5, 'arts', 3, () => require('@/lineart/lessons/class5/arts/ch3').CHAPTER_3),
    loadChapter(5, 'arts', 4, () => require('@/lineart/lessons/class5/arts/ch4').CHAPTER_4),
    loadChapter(5, 'arts', 5, () => require('@/lineart/lessons/class5/arts/ch5').CHAPTER_5),
    loadChapter(5, 'arts', 6, () => require('@/lineart/lessons/class5/arts/ch6').CHAPTER_6),
    loadChapter(5, 'arts', 7, () => require('@/lineart/lessons/class5/arts/ch7').CHAPTER_7),
    loadChapter(5, 'arts', 8, () => require('@/lineart/lessons/class5/arts/ch8').CHAPTER_8),
    loadChapter(5, 'arts', 9, () => require('@/lineart/lessons/class5/arts/ch9').CHAPTER_9),
    loadChapter(5, 'arts', 10, () => require('@/lineart/lessons/class5/arts/ch10').CHAPTER_10),
    loadChapter(5, 'arts', 11, () => require('@/lineart/lessons/class5/arts/ch11').CHAPTER_11),
    loadChapter(5, 'arts', 12, () => require('@/lineart/lessons/class5/arts/ch12').CHAPTER_12),
    loadChapter(5, 'arts', 13, () => require('@/lineart/lessons/class5/arts/ch13').CHAPTER_13),
    loadChapter(5, 'arts', 14, () => require('@/lineart/lessons/class5/arts/ch14').CHAPTER_14),
    loadChapter(5, 'arts', 15, () => require('@/lineart/lessons/class5/arts/ch15').CHAPTER_15),
    loadChapter(5, 'arts', 16, () => require('@/lineart/lessons/class5/arts/ch16').CHAPTER_16),
    loadChapter(5, 'arts', 17, () => require('@/lineart/lessons/class5/arts/ch17').CHAPTER_17),
    loadChapter(5, 'arts', 18, () => require('@/lineart/lessons/class5/arts/ch18').CHAPTER_18),
    loadChapter(5, 'arts', 19, () => require('@/lineart/lessons/class5/arts/ch19').CHAPTER_19),
  ],
  physical: [
    loadChapter(5, 'physical', 1, () => require('@/lineart/lessons/class5/physical/ch1').CHAPTER_1),
    loadChapter(5, 'physical', 2, () => require('@/lineart/lessons/class5/physical/ch2').CHAPTER_2),
    loadChapter(5, 'physical', 3, () => require('@/lineart/lessons/class5/physical/ch3').CHAPTER_3),
  ],
};

/** Every Class 6 chapter of every subject. (Every class: `ALL_CLASS_CHAPTERS`.) */
export const ALL_CHAPTERS: readonly Chapter[] = SUBJECT_IDS.flatMap(s => SUBJECT_CHAPTERS[s]);

/** Each class's chapters, by subject (Classes 1 to 5 are stubs until their lessons are written). */
const LESSONS_BY_CLASS: Readonly<Record<number, Readonly<Partial<Record<Subject, readonly Chapter[]>>>>> = {
  1: CLASS1_CHAPTERS,
  2: CLASS2_CHAPTERS,
  3: CLASS3_CHAPTERS,
  4: CLASS4_CHAPTERS,
  5: CLASS5_CHAPTERS,
  6: SUBJECT_CHAPTERS,
};

/** The classes that have picture lessons (or stubs for them), in order. */
export const LESSON_CLASSES: readonly number[] = Object.keys(LESSONS_BY_CLASS).map(Number);

/** Every chapter of every class, Class 1 first. */
export const ALL_CLASS_CHAPTERS: readonly Chapter[] = LESSON_CLASSES.flatMap(k => subjectsOfClass(k).flatMap(s => LESSONS_BY_CLASS[k]?.[s] ?? []));

/** The class of a chapter (Class 6 chapters do not say). */
export const classOfChapter = (chapter: Chapter): number => chapter.klass ?? 6;

/** A subject's chapters in a class, in book order: `classChapters(3, 'maths')`. */
export const classChapters = (klass: number, subject: Subject): readonly Chapter[] => LESSONS_BY_CLASS[klass]?.[subject] ?? [];

/** Chapter `n` of a subject in a class: `classChapter(3, 'maths', 4)`. */
export const classChapter = (klass: number, subject: Subject, n: number): Chapter | undefined => classChapters(klass, subject).find(c => c.number === n);

/** A subject's Class 6 chapters in book order. */
export const chaptersOf = (subject: Subject): readonly Chapter[] => classChapters(6, subject);

/** Class 6 Maths, chapter 6 (Perimeter and Area): every concept, in textbook order. */
export const CHAPTER_6: Lesson[] = (CHAPTERS[5] as Chapter).lessons;

/** The topic id of chapter 6 in the Signs Library. */
export const CHAPTER_6_TOPIC = 'class6.maths.6';

/** Class 6 chapter `n` of a subject (Maths when no subject is given, as before subjects existed). */
export const chapterByNumber = (n: number, subject: Subject = 'maths'): Chapter | undefined => classChapter(6, subject, n);

/** The chapter that has picture lessons for a Signs Library topic ("class6.science.4", "class3.maths.4"), if any. */
export const chapterForTopic = (topicId: string): Chapter | undefined =>
  ALL_CLASS_CHAPTERS.find(c => c.topicId === topicId && c.lessons.length > 0);

/** The subject of a chapter topic of a class that has picture lessons ("class6.science.4" -> science), if it is one. */
export const subjectOfTopic = (topicId: string): Subject | undefined => {
  const parsed = parseTopicId(topicId);
  return parsed && LESSON_CLASSES.includes(parsed.klass) ? parsed.subject : undefined;
};

/**
 * An NCERT chapter file name: class letter (a..f for Classes 1..6) + e|h (medium) + book code + part + chapter,
 * e.g. fhcu104.pdf (Class 6 Science 4), chmm104.pdf (Class 3 Maths 4).
 */
const NCERT_FILE = /(?:^|[/-])([a-z])([eh])([a-z]{2})(\d)([a-z0-9]{2})\.pdf$/i;
const CLASS_LETTERS = 'abcdef';
/** "Maths – Chapter 6" (bundled books) or "Jigyasa – Chapter 4" (NCERT download). */
const TITLE = /^(.+?)\s*[–-]\s*Chapter\s+(\d{1,2})$/i;

/**
 * The chapter a book is, from its stored path ("books/bundled-fhcu104.pdf", "books/ncert/class3/mathematics/chmm104.pdf")
 * or, when the path carries no NCERT file name, from its title ("Science – Chapter 4", "Jigyasa – Chapter 4"; a title
 * of Classes 1 to 5 only inside its class folder, since their books share names across classes). A book of a class
 * with no picture lessons (g.. for Class 7, a class7 folder) is never matched, though its titles look alike.
 */
export function chapterForBook(book: { filePath: string; fileName: string }): Chapter | undefined {
  const file = NCERT_FILE.exec(book.filePath);
  if (file) {
    const [, letter, , code, part, chapter] = file;
    const klass = CLASS_LETTERS.indexOf((letter ?? '').toLowerCase()) + 1;
    const subject = klass > 0 ? subjectForCode(code ?? '', klass) : undefined;
    if (!subject || part !== '1' || !/^\d\d$/.test(chapter ?? '')) {
      return undefined;
    }
    return classChapter(klass, subject, Number(chapter));
  }
  const folder = /\/class(\d{1,2})\//.exec(book.filePath);
  const klass = folder ? Number(folder[1]) : 6;
  if (!LESSON_CLASSES.includes(klass)) {
    return undefined;
  }
  const title = TITLE.exec(book.fileName.trim());
  if (!title) {
    return undefined;
  }
  const name = (title[1] ?? '').trim().toLowerCase();
  const subject = subjectsOfClass(klass).find(s => {
    const bundled = klass === 6 ? SUBJECTS_INFO[s as Class6Subject].bundledLabel.toLowerCase() === name : false;
    return bundled || (bookOf(klass, s)?.downloadNames ?? []).some(n => n.toLowerCase() === name);
  });
  return subject ? classChapter(klass, subject, Number(title[2])) : undefined;
}

export const lessonById = (id: string): Lesson | undefined => {
  for (const chapter of ALL_CLASS_CHAPTERS) {
    const found = chapter.lessons.find(l => l.id === id);
    if (found) {
      return found;
    }
  }
  return undefined;
};

/** The chapter a lesson belongs to (any class). */
export const chapterOfLesson = (id: string): Chapter | undefined => ALL_CLASS_CHAPTERS.find(c => c.lessons.some(l => l.id === id));

/** Lessons of chapter 6 in one section (its tests; other chapters use `chapterLessonsIn`). */
export const lessonsIn = (section: SectionId): Lesson[] => CHAPTER_6.filter(l => l.section === section);

export const chapterLessonsIn = (chapter: Chapter, section: SectionId): Lesson[] => chapter.lessons.filter(l => l.section === section);

export const SECTIONS_IN_ORDER = SECTION_ORDER;
