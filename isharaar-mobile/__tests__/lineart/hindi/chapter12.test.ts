import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_12, FACTS } from '@/lineart/lessons/hindi/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the Hindi chapter 12 pictures', () => {
  it('uses the numbers printed in the book', () => {
    expect(FACTS.route.map(r => r.day)).toEqual([15, 16, 17]);
    expect(FACTS.areaSqMiles).toBe(720);
    expect(FACTS.maxMilesFromSea).toBe(15);
    expect(FACTS.indianPercent).toBe(67);
    expect(FACTS.hinduPercent).toBe(53);
    expect(FACTS.flight.hours).toBe(5);
  });
});
