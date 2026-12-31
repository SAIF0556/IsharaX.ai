// The Classes 1 to 5 worked example (docs/line-art-authoring.md section 7) passes the checks every chapter's
// lessons must pass: as Class 3, and re-labelled as Class 1 under the strictest limits. A stub passes as a stub.
import { describeChapter, EARLY_LESSON_LIMITS, lessonLimitsFor, PRIMARY_LESSON_LIMITS } from './_support/chapterChecks';
import { lessonsAsClass, PRIMARY_LESSONS_FIXTURE } from './_support/fixturePrimary';
import { CHAPTER_5 } from '@/lineart/lessons/class3/maths/ch5';

describeChapter(PRIMARY_LESSONS_FIXTURE);
describeChapter(lessonsAsClass(1, 2));
describeChapter({ ...CHAPTER_5, sections: [], lessons: [] });

describe('lesson limits by class', () => {
  it('keeps Class 6 as it was and asks more of a written Class 1 to 5 chapter', () => {
    expect(lessonLimitsFor(6)).toMatchObject({ minLessons: 0, maxSteps: 8, caption: 190, question: 120, option: 40, why: 160, pictureText: 11 });
    expect(lessonLimitsFor(1)).toBe(EARLY_LESSON_LIMITS);
    expect(lessonLimitsFor(2)).toBe(EARLY_LESSON_LIMITS);
    [3, 4, 5].forEach(k => expect(lessonLimitsFor(k)).toBe(PRIMARY_LESSON_LIMITS));
    [EARLY_LESSON_LIMITS, PRIMARY_LESSON_LIMITS].forEach(l => expect(l).toMatchObject({ minLessons: 5, minSteps: 2, checkInEveryLesson: true }));
    expect(EARLY_LESSON_LIMITS.caption).toBeLessThan(PRIMARY_LESSON_LIMITS.caption);
  });

  it('counts the corners it draws', () => {
    const triangle = PRIMARY_LESSONS_FIXTURE.lessons.find(l => l.id === 'c3-maths-ch5-triangle');
    const check = triangle?.steps[1]?.check;
    expect(check?.options[check.answer]?.en).toBe('3');
  });
});
