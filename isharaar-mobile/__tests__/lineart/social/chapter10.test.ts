import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_10, FACTS, PICNIC, picnicWinner } from '@/lineart/lessons/social/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the social chapter 10 pictures', () => {
  it('uses the book’s numbers', () => {
    expect(FACTS.kalam).toEqual({ born: 1931, from: 2002, to: 2007, nth: 11 });
    expect(FACTS.voters).toEqual({ year: 2024, crore: 97 });
    expect(FACTS.votingAge).toBe(18);
    expect(FACTS.moneyOrderYearsAgo).toBe(30);
    expect(FACTS.organs).toBe(3);
    expect(FACTS.levels).toBe(3);
  });

  it('picks the picnic place with the most hands', () => {
    expect(picnicWinner(PICNIC)).toBe('a');
    expect(picnicWinner({ a: 4, b: 9 })).toBe('b');
  });

  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_10.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_10.lessons.length);
  });
});
