import { describeChapter } from '../../_support/chapterChecks';
import {
  CENTIPEDE_PAIRS,
  CHAPTER_3,
  FOUR_WORDS,
  KANGAROO_SLOW,
  LEGS,
  NUMBER_NAMES,
  PARTRIDGES,
  PUZZLE_LEGS,
  SHOES_PLANNED,
  antSpiderMixes,
  centipedeLegs,
  deva,
} from '@/lineart/lessons/class3/hindi/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 3 hindi chapter 3 pictures', () => {
  it('gives the legs the lesson names (pages 14 to 18)', () => {
    expect(LEGS.केंचुआ).toBe(0);
    expect([LEGS.मनुष्य, LEGS.चिड़िया, LEGS.कंगारू]).toEqual([2, 2, 2]);
    expect([LEGS.गाय, LEGS.भैंस, LEGS.बकरी]).toEqual([4, 4, 4]);
    expect([LEGS.चींटी, LEGS.मक्खी, LEGS.तितली, LEGS.झींगुर]).toEqual([6, 6, 6, 6]);
    expect(LEGS.मकड़ी).toBe(8);
    expect(KANGAROO_SLOW).toEqual({ legs: 4, withTail: 5 });
  });

  it('turns the centipede’s pairs into the book’s 30 to 382 legs', () => {
    expect(centipedeLegs(CENTIPEDE_PAIRS.min)).toBe(30);
    expect(centipedeLegs(CENTIPEDE_PAIRS.max)).toBe(382);
  });

  it('writes number names and Devanagari digits (page 21)', () => {
    expect(NUMBER_NAMES).toHaveLength(10);
    expect(deva(7)).toBe('७');
    expect(deva(10)).toBe('१०');
    FOUR_WORDS.forEach(([w]) => expect(/^(चौ|चतु)/.test(w)).toBe(true));
  });

  it('solves the leg puzzles (pages 22 and 23)', () => {
    expect(PUZZLE_LEGS.buffaloes / LEGS.भैंस).toBe(8);
    expect(PUZZLE_LEGS.spiders / LEGS.मकड़ी).toBe(4);
    expect(antSpiderMixes(PUZZLE_LEGS.antsAndSpiders)).toEqual([[3, 2]]);
    expect(PARTRIDGES).toBe(3);
  });

  it('has the frog plan one shoe per leg of an insect friend (page 24)', () => {
    expect(SHOES_PLANNED).toBe(6);
  });
});
