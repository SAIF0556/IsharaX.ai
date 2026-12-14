import { describeChapter } from '../_support/chapterChecks';
import { ARTEFACT_QUESTIONS, CHAPTER_5, EXHIBITION_STEPS, FIVE } from '@/lineart/lessons/vocational/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the chapter 5 pictures', () => {
  it('chooses five artefacts and answers four questions about each (table 5.1)', () => {
    expect(FIVE).toBe(5);
    expect(ARTEFACT_QUESTIONS).toHaveLength(4);
  });

  it('keeps the exhibition steps in order', () => {
    expect(EXHIBITION_STEPS[0]?.en).toBe('Choose a place');
    expect(EXHIBITION_STEPS[EXHIBITION_STEPS.length - 1]?.en).toBe('Hold the exhibition');
  });

  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_5.lessons.filter(l => l.steps.some(s => s.check));
    expect(withCheck.length * 3).toBeGreaterThanOrEqual(CHAPTER_5.lessons.length);
  });
});
