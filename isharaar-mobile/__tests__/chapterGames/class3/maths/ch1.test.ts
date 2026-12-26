import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_1_GAMES, COMPARE_PAIRS, COUNT_MATCH, NAMES_BY_LENGTH, moreLetters } from '@/chapterGames/class3/maths/ch1';
import { aksharCount, letterCount, nameEn, nameHi } from '@/lineart/gen/class3/maths/melaKit';

describeChapterGames(CHAPTER_1_GAMES);

describe('the facts behind the class 3 maths chapter 1 games', () => {
  it('gives every "more letters" statement the same truth in both languages', () => {
    COMPARE_PAIRS.forEach(([a, b]) => {
      const isTrueHi = aksharCount(a.hi) > aksharCount(b.hi);
      expect([a.en, b.en, moreLetters(a, b).isTrue]).toEqual([a.en, b.en, isTrueHi]);
    });
  });

  it('puts number names in a strict order of length, so the order game has one answer', () => {
    const en = NAMES_BY_LENGTH.en.map(n => letterCount(nameEn(n)));
    const hi = NAMES_BY_LENGTH.hi.map(n => aksharCount(nameHi(n)));
    expect(en).toEqual([3, 7, 9, 10, 12]);
    expect(hi).toEqual([1, 2, 3, 4, 5]);
  });

  it('never repeats a letter count in the number match', () => {
    const en = COUNT_MATCH.en.map(n => letterCount(nameEn(n)));
    const hi = COUNT_MATCH.hi.map(n => aksharCount(nameHi(n)));
    expect(new Set(en).size).toBe(en.length);
    expect(new Set(hi).size).toBe(hi.length);
  });
});
