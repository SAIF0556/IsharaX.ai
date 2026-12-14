import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_1, COMPOST_STEPS, TOOLS } from '@/lineart/lessons/vocational/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the chapter 1 pictures', () => {
  it('lists the six tools drawn from the book table', () => {
    expect(TOOLS).toHaveLength(6);
    expect(new Set(TOOLS.map(t => t.id)).size).toBe(6);
  });
  it('teaches vermicompost in six steps', () => {
    const lesson = CHAPTER_1.lessons.find(l => l.id === 'vocational-ch1-vermicompost');
    expect(lesson?.steps).toHaveLength(COMPOST_STEPS);
  });
  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_1.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_1.lessons.length);
  });
});
