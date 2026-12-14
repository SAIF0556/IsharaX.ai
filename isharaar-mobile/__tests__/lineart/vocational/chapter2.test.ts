import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_2, REGISTER_PARTS } from '@/lineart/lessons/vocational/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the chapter 2 pictures', () => {
  it('has the five parts of the register, as in tables 2.3 to 2.7', () => {
    expect(REGISTER_PARTS).toHaveLength(5);
    expect(new Set(REGISTER_PARTS.map(p => p.id)).size).toBe(5);
  });
  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_2.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_2.lessons.length);
  });
});
