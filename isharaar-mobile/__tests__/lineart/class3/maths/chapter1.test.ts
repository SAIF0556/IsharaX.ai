import { describeChapter } from '../../_support/chapterChecks';
import {
  BY_FIRST,
  CAPTAINS,
  CHAPTER_1,
  COWS_HOME,
  EXAMPLE_SAME,
  HEMANT,
  KARTIK,
  MAHESH,
  PLACES,
  PUZZLE_NEAR,
  PUZZLE_SHORTEST,
  ROLL,
  SAME_LENGTH,
  WALL_MARKS,
  fives,
} from '@/lineart/lessons/class3/maths/ch1';
import { aksharCount, letterCount, nameEn, nameHi, wordLength } from '@/lineart/gen/class3/maths/melaKit';

describeChapter(CHAPTER_1);

describe('the facts behind the class 3 maths chapter 1 pictures', () => {
  it('counts the wall marks in fives (p. 2)', () => {
    expect(fives(WALL_MARKS)).toEqual({ groups: 9, more: 2 });
    expect(COWS_HOME).toBe(45);
    expect(fives(HEMANT.cows)).toEqual({ groups: 7, more: 1 });
    expect(fives(HEMANT.sheep)).toEqual({ groups: 4, more: 3 });
  });

  it('picks the captains each book picks (p. 3)', () => {
    expect(CAPTAINS.en).toEqual({ first: 'elephant', second: 'ox' });
    expect(CAPTAINS.hi).toEqual({ first: 'चमगादड़', second: 'चूहा' });
    expect(wordLength(MAHESH)).toEqual({ en: 6, hi: 3 });
    expect(wordLength(KARTIK)).toEqual({ en: 6, hi: 3 });
  });

  it('counts letters in number names as the books do (p. 5)', () => {
    expect(nameEn(ROLL.teji)).toBe('forty-three');
    expect(letterCount(nameEn(ROLL.teji))).toBe(10);
    expect(aksharCount(nameHi(ROLL.teji))).toBe(4);
    expect(letterCount(nameEn(ROLL.jojo))).toBe(9);
    expect(aksharCount(nameHi(ROLL.jojo))).toBe(3);
    expect(letterCount(nameEn(EXAMPLE_SAME.en))).toBe(8);
    expect(aksharCount(nameHi(EXAMPLE_SAME.hi))).toBe(4);
    expect(SAME_LENGTH.en).toEqual([13, 14, 18, 19, 41, 42, 46, 51, 52, 56, 61, 62, 66]);
    expect(nameHi(87)).toBe('सतासी');
  });

  it('solves the two puzzles (p. 6)', () => {
    expect(PUZZLE_NEAR).toEqual({ en: 98, hi: 9 });
    expect(PUZZLE_SHORTEST).toEqual({ en: 70, hi: 30 });
  });

  it('counts the place names (p. 6)', () => {
    expect(letterCount(PLACES.longest.en)).toBe(28);
    expect(aksharCount(PLACES.longest.hi)).toBe(13);
    PLACES.shortest.forEach(p => expect(wordLength(p)).toEqual({ en: 2, hi: 2 }));
  });

  it('groups the friends by first letter, the biggest group first', () => {
    expect(BY_FIRST.map(g => [g.letter.en, g.letter.hi, g.names.length])).toEqual([
      ['A', 'अ', 3],
      ['R', 'र', 2],
      ['S', 'स', 1],
    ]);
  });
});
