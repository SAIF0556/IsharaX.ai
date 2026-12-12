import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_12, FACTS, bodyFor } from '@/lineart/lessons/social/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the social chapter 12 pictures', () => {
  it('uses the book’s years', () => {
    expect(FACTS.madras).toBe(1688);
    expect(FACTS.act).toBe(1792);
    expect(FACTS.bombay).toBe(1865);
    expect(FACTS.indoreYears).toBe(7);
  });

  it('picks the top urban body by population (in lakh)', () => {
    expect(bodyFor(12)).toBe('corporation');
    expect(bodyFor(5)).toBe('council');
    expect(bodyFor(0.5)).toBe('panchayat');
  });

  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_12.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_12.lessons.length);
  });
});
