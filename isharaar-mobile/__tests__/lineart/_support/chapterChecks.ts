import { frameAt } from '@/lineart/frame';
import type { Chapter } from '@/lineart/lessons';
import { chapterCount, chapterIdPrefix, chapterTitle, CURRICULUM_CLASSES, topicIdOf } from '@/lineart/lessons/subjects';
import type { Lang } from '@/lineart/scene';

const LANGS: Lang[] = ['en', 'hi'];
const DEVANAGARI = /[ऀ-ॿ]/;

/** Everything `describeChapter` checks a chapter's lessons against (text limits are characters, in each language). */
export interface LessonLimits {
  /** Fewest lessons in a written chapter (a Class 1 to 5 stub with none is allowed). */
  readonly minLessons: number;
  readonly minSteps: number;
  readonly maxSteps: number;
  /** Every lesson has at least one quick check. */
  readonly checkInEveryLesson: boolean;
  readonly lessonTitle: number;
  readonly caption: number;
  readonly question: number;
  readonly option: number;
  readonly why: number;
  /** Smallest text size in a picture. */
  readonly pictureText: number;
}

/** Class 6, unchanged since it was written. */
const CLASS6_LESSON_LIMITS: LessonLimits = {
  minLessons: 0,
  minSteps: 1,
  maxSteps: 8,
  checkInEveryLesson: false,
  lessonTitle: Infinity,
  caption: 190,
  question: 120,
  option: 40,
  why: 160,
  pictureText: 11,
};

/** Classes 1 and 2: very short sentences for a child of 6 or 7; the picture carries the idea. */
export const EARLY_LESSON_LIMITS: LessonLimits = {
  minLessons: 5,
  minSteps: 2,
  maxSteps: 5,
  checkInEveryLesson: true,
  lessonTitle: 40,
  caption: 100,
  question: 80,
  option: 30,
  why: 120,
  pictureText: 12,
};

/** Classes 3 to 5. */
export const PRIMARY_LESSON_LIMITS: LessonLimits = {
  minLessons: 5,
  minSteps: 2,
  maxSteps: 6,
  checkInEveryLesson: true,
  lessonTitle: 50,
  caption: 140,
  question: 100,
  option: 35,
  why: 140,
  pictureText: 12,
};

/** The limits a class's lessons are checked against. */
export const lessonLimitsFor = (klass: number): LessonLimits =>
  klass <= 2 ? EARLY_LESSON_LIMITS : klass <= 5 ? PRIMARY_LESSON_LIMITS : CLASS6_LESSON_LIMITS;

/**
 * The checks every chapter's lessons must pass (call inside a Jest file), for any class and subject:
 * both languages everywhere, pictures inside the frame, size and time limits, unique ids, valid
 * quick checks, and the class's limits (`lessonLimitsFor`). Chapter tests add their own assertions on top
 * (printed textbook numbers and so on).
 *
 * Lesson ids start with the chapter's prefix. Class 6: `chN-` for Maths (its older lessons, chapter 6, pass
 * `idPrefix: ''`) and `<subject>-chN-` for every other subject (`science-ch4-`). Classes 1 to 5:
 * `c<K>-<subject>-ch<N>-` for every subject (`c3-maths-ch4-`), the same prefix as the chapter's games.
 *
 * Classes 1 to 5: a stub (no lessons yet) is only checked for its wiring; a written chapter needs at least
 * `minLessons` lessons (5; `opts.minLessons` may lower it to 3 for a very short chapter, such as a four-line poem,
 * with a comment in the test saying why), each with 2 to 6 steps (2 to 5 in Classes 1 and 2) and a quick check.
 */
export function describeChapter(chapter: Chapter, opts: { idPrefix?: string; minLessons?: number } = {}): void {
  const subject = chapter.subject ?? 'maths';
  const klass = chapter.klass ?? 6;
  const limits = lessonLimitsFor(klass);
  const prefix =
    opts.idPrefix ??
    (klass !== 6 ? chapterIdPrefix(klass, subject, chapter.number) : subject === 'maths' ? `ch${chapter.number}-` : `${subject}-ch${chapter.number}-`);
  const minLessons = klass === 6 ? 0 : Math.max(3, opts.minLessons ?? limits.minLessons);
  const stub = klass !== 6 && chapter.lessons.length === 0;

  describe(`${klass === 6 ? '' : `class ${klass} `}${subject} chapter ${chapter.number} (${chapter.title.en})`, () => {
    it('is wired to its Signs Library topic and has titles in both languages', () => {
      expect(CURRICULUM_CLASSES).toContain(klass);
      expect(chapter.topicId).toBe(topicIdOf(klass, subject, chapter.number));
      LANGS.forEach(lang => expect(chapter.title[lang].trim()).not.toBe(''));
      expect(DEVANAGARI.test(chapter.title.hi)).toBe(true);
      if (klass !== 6) {
        expect(chapter.number).toBeLessThanOrEqual(chapterCount(klass, subject));
        expect(chapter.title).toEqual(chapterTitle(klass, subject, chapter.number));
      }
    });

    if (stub) {
      it('is still a stub: no sections or lessons yet', () => {
        expect(chapter.lessons).toEqual([]);
        expect(chapter.sections).toEqual([]);
      });
      return;
    }

    if (minLessons > 0) {
      it(`has at least ${minLessons} lessons, each with ${limits.minSteps} to ${limits.maxSteps} steps and a quick check`, () => {
        expect(chapter.lessons.length).toBeGreaterThanOrEqual(minLessons);
        chapter.lessons.forEach(l => {
          if (l.steps.length < limits.minSteps || l.steps.length > limits.maxSteps) {
            throw new Error(`${l.id} has ${l.steps.length} steps; a lesson here has ${limits.minSteps} to ${limits.maxSteps}`);
          }
          if (limits.checkInEveryLesson && !l.steps.some(st => st.check)) {
            throw new Error(`${l.id} has no quick check; every lesson here needs one`);
          }
          LANGS.forEach(lang => {
            if (l.title[lang].length > limits.lessonTitle) {
              throw new Error(`${l.id} title (${lang}) is longer than ${limits.lessonTitle}: "${l.title[lang]}"`);
            }
          });
        });
      });
    }

    it('has unique, prefixed lesson ids and only uses sections it declares, in order', () => {
      const ids = chapter.lessons.map(l => l.id);
      expect(new Set(ids).size).toBe(ids.length);
      if (prefix) {
        ids.forEach(id => expect(id.startsWith(prefix)).toBe(true));
      }
      const sectionIds = chapter.sections.map(s => s.id);
      expect(new Set(sectionIds).size).toBe(sectionIds.length);
      chapter.sections.forEach(s => {
        LANGS.forEach(lang => expect(s.title[lang].trim()).not.toBe(''));
        expect(DEVANAGARI.test(s.title.hi)).toBe(true);
        expect(s.ref).toMatch(/^\d{1,2}(\.\d{1,2})*$/);
        // A declared section must have lessons, or the learner sees an empty heading.
        expect(chapter.lessons.some(l => l.section === s.id)).toBe(true);
      });
      chapter.lessons.forEach(l => expect(sectionIds).toContain(l.section));
      const order = chapter.lessons.map(l => sectionIds.indexOf(l.section));
      expect([...order].sort((a, b) => a - b)).toEqual(order);
    });

    chapter.lessons.forEach(lesson => {
      describe(lesson.id, () => {
        it('has a title, captions and checks in both languages', () => {
          expect(lesson.steps.length).toBeGreaterThan(0);
          expect(lesson.steps.length).toBeLessThanOrEqual(8);
          LANGS.forEach(lang => expect(lesson.title[lang].trim()).not.toBe(''));
          expect(DEVANAGARI.test(lesson.title.hi)).toBe(true);
          const stepIds = lesson.steps.map(s => s.id);
          expect(new Set(stepIds).size).toBe(stepIds.length);
          lesson.steps.forEach(s => {
            LANGS.forEach(lang => {
              expect(s.caption[lang].trim()).not.toBe('');
              if (s.caption[lang].length > limits.caption) {
                throw new Error(`${lesson.id} step ${s.id} caption (${lang}) is longer than ${limits.caption}: "${s.caption[lang]}"`);
              }
              expect(s.caption[lang]).not.toMatch(/undefined|NaN|\[object|Infinity/);
            });
            expect(DEVANAGARI.test(s.caption.hi)).toBe(true);
            s.terms.forEach(term => expect(term).toBe(term.toLowerCase().trim()));
            if (s.check) {
              const { check } = s;
              expect(check.options.length).toBeGreaterThanOrEqual(2);
              expect(check.options.length).toBeLessThanOrEqual(4);
              expect(Number.isInteger(check.answer)).toBe(true);
              expect(check.answer).toBeGreaterThanOrEqual(0);
              expect(check.answer).toBeLessThan(check.options.length);
              LANGS.forEach(lang => {
                expect(check.question[lang].trim()).not.toBe('');
                expect(check.question[lang].length).toBeLessThanOrEqual(limits.question);
                check.options.forEach(o => {
                  expect(o[lang].trim()).not.toBe('');
                  expect(o[lang].length).toBeLessThanOrEqual(limits.option);
                });
                if (check.why) {
                  expect(check.why[lang].trim()).not.toBe('');
                  expect(check.why[lang].length).toBeLessThanOrEqual(limits.why);
                }
              });
              // A purely numeric question ("99 − 10 = ?") has no words to translate.
              if (/[A-Za-z]/.test(check.question.en)) {
                expect(DEVANAGARI.test(check.question.hi)).toBe(true);
              }
              // Two options that read the same would make the question unfair.
              const texts = check.options.map(o => o.en);
              expect(new Set(texts).size).toBe(texts.length);
            }
          });
        });

        it('draws every step inside the picture, within a sensible size and time', () => {
          lesson.steps.forEach(s => {
            const { scene } = s;
            expect(scene.items.length).toBeGreaterThan(0);
            expect(scene.items.length).toBeLessThanOrEqual(420);
            expect(scene.duration).toBeLessThanOrEqual(14);
            const times = [0, scene.duration / 3, (2 * scene.duration) / 3, scene.duration + 1];
            times.forEach(t => {
              LANGS.forEach(lang => {
                frameAt(scene, t, lang).items.forEach(i => {
                  i.pts.forEach(([x, y]) => {
                    expect(Number.isFinite(x) && Number.isFinite(y)).toBe(true);
                    expect(x).toBeGreaterThanOrEqual(-2);
                    expect(x).toBeLessThanOrEqual(scene.w + 2);
                    expect(y).toBeGreaterThanOrEqual(-2);
                    expect(y).toBeLessThanOrEqual(scene.h + 2);
                  });
                  if (i.kind === 'text') {
                    expect(i.text.trim()).not.toBe('');
                    expect(i.size).toBeGreaterThanOrEqual(limits.pictureText);
                  }
                });
              });
            });
          });
        });

        it('shows its finished picture in the end', () => {
          lesson.steps.forEach(s => {
            const final = frameAt(s.scene, s.scene.duration + 1, 'en');
            expect(final.items.length).toBeGreaterThan(0);
          });
        });
      });
    });
  });
}
