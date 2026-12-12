import { describeChapter } from '../_support/chapterChecks';
import { buddhaYearsAgo, CHAPTER_4, FACTS, humanSecondsInADay, leapCenturyYears } from '@/lineart/lessons/social/ch4';
import { centuryBCE, centuryCE, centuryOf, millenniumBCE, millenniumOf, yearsBetween } from '@/lineart/gen/social/ch4-history-kit';

describeChapter(CHAPTER_4);

describe('the numbers behind the chapter 4 pictures (book answers)', () => {
  it('counts years across BCE and CE with no year zero', () => {
    expect(yearsBetween(FACTS.noZero.bce, FACTS.noZero.ce)).toBe(3);
    expect(buddhaYearsAgo).toBe(2583);
  });

  it('finds leap century years', () => {
    expect(leapCenturyYears).toEqual([2000]);
  });

  it('names centuries and millennia as the book does', () => {
    expect(centuryOf(FACTS.today)).toBe(21);
    expect(centuryCE(21)).toEqual([2001, 2100]);
    expect(centuryBCE(3)).toEqual([300, 201]);
    expect(millenniumOf(FACTS.today)).toBe(3);
    expect(millenniumBCE(1)).toEqual([1000, 1]);
    expect(millenniumBCE(8)).toEqual([8000, 7001]);
    expect(centuryOf(FACTS.rani)).toBe(19);
    expect(centuryOf(FACTS.chandragupta)).toBe(4);
  });

  it('squeezes Earth into one day', () => {
    expect(humanSecondsInADay).toBe(6);
  });
});
