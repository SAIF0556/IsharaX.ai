import { frameAt } from '@/lineart/frame';
import type { Chapter } from '@/lineart/lessons';
import type { Lang } from '@/lineart/scene';

const LANGS: Lang[] = ['en', 'hi'];
const DEVANAGARI = /[ऀ-ॿ]/;

/**
 * The checks every chapter's lessons must pass (call inside a Jest file), for any subject:
 * both languages everywhere, pictures inside the frame, size and time limits, unique ids, valid
 * quick checks. Chapter tests add their own assertions on top (printed textbook numbers and so on).
 *
 * Lesson ids start with `chN-` for Maths (its older lessons, chapter 6, pass `idPrefix: ''`) and with
 * `<subject>-chN-` for every other subject (`science-ch4-`).
 */
export function describeChapter(chapter: Chapter, opts: { idPrefix?: string } = {}): void {
  const subject = chapter.subject ?? 'maths';
  const prefix = opts.idPrefix ?? (subject === 'maths' ? `ch${chapter.number}-` : `${subject}-ch${chapter.number}-`);

  describe(`${subject} chapter ${chapter.number} (${chapter.title.en})`, () => {
    it('is wired to its Signs Library topic and has titles in both languages', () => {
      expect(chapter.topicId).toBe(`class6.${subject}.${chapter.number}`);
      LANGS.forEach(lang => expect(chapter.title[lang].trim()).not.toBe(''));
      expect(DEVANAGARI.test(chapter.title.hi)).toBe(true);
    });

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
              expect(s.caption[lang].length).toBeLessThanOrEqual(190);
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
                expect(check.question[lang].length).toBeLessThanOrEqual(120);
                check.options.forEach(o => {
                  expect(o[lang].trim()).not.toBe('');
                  expect(o[lang].length).toBeLessThanOrEqual(40);
                });
                if (check.why) {
                  expect(check.why[lang].trim()).not.toBe('');
                  expect(check.why[lang].length).toBeLessThanOrEqual(160);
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
                    expect(i.size).toBeGreaterThanOrEqual(11);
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
