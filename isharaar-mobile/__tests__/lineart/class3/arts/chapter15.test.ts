import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_15, FOOD_WORDS, PIT_PAIRS, SPEED } from '@/lineart/lessons/class3/arts/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the class 3 arts chapter 15 pictures', () => {
  it('puts the normal walking speed between the slowest and the fastest', () => {
    expect(SPEED.slowest).toBeLessThan(SPEED.normal);
    expect(SPEED.normal).toBeLessThan(SPEED.fastest);
    expect([SPEED.slowest, SPEED.normal, SPEED.fastest]).toEqual([1, 5, 10]);
  });

  it('gives each food word a different action', () => {
    expect(new Set(FOOD_WORDS.map(f => f.means.en)).size).toBe(FOOD_WORDS.length);
    expect(FOOD_WORDS.map(f => f.word.en)).toEqual(['IDLI', 'VADA', 'SAMBHAR']);
  });

  it('pairs two objects in each advanced magic pit round', () => {
    PIT_PAIRS.forEach(p => expect(p).toHaveLength(2));
  });
});
