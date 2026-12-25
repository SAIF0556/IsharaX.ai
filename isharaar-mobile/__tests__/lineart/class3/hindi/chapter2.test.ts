import { describeChapter } from '../../_support/chapterChecks';
import { tail } from '@/lineart/gen/class3/hindi/ch1to9-kit';
import { ANT_COUNT, ANT_LEAVES, ANT_LIKES, ANT_LINES, CHAPTER_2, ENDING_PAIRS, HIDE_SEEK, POEM_LINES } from '@/lineart/lessons/class3/hindi/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 3 hindi chapter 2 pictures', () => {
  it('counts the word चींटी in the poem (page 9)', () => {
    expect(POEM_LINES).toBe(14);
    expect(ANT_COUNT).toBe(8);
    ANT_LINES.forEach(n => expect(n).toBeLessThanOrEqual(POEM_LINES));
  });

  it('sorts the page 10 foods', () => {
    expect(ANT_LIKES).toEqual(['लड्डू', 'चीनी', 'शहद', 'गेहूँ के दाने']);
    expect(ANT_LEAVES).toEqual(['करेला']);
  });

  it('pairs words whose written endings match (page 12)', () => {
    ENDING_PAIRS.forEach(([a, c]) => expect(tail(a)).toBe(tail(c)));
    expect(tail('खाना')).toBe(tail('दाना'));
    expect(tail('दाल')).not.toBe(tail('दाना'));
  });

  it('tells the hide-and-seek piece as the book does (page 13)', () => {
    expect(HIDE_SEEK).toEqual({ elephantHidesBehind: 'पेड़', antHidesIn: 'मंदिर', clue: 'चप्पल' });
  });
});
