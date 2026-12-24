import { describeChapterGames } from '../../_support/gameChecks';
import { BALANCE_ROUNDS, BOTTLE_ROUNDS, CHAPTER_7_GAMES, COMPARE_ROUNDS, FAMILY_ROUNDS, MEASURE_ROUNDS, familyAnswer } from '@/chapterGames/class1/maths/ch7';
import { memberBy } from '@/lineart/gen/class1/maths/pictures7';

describeChapterGames(CHAPTER_7_GAMES);

describe('the facts behind the class 1 maths chapter 7 games', () => {
  it('has one clear answer in every family and comparison round', () => {
    FAMILY_ROUNDS.forEach(r => {
      const ms = r.keys.map(memberBy);
      expect(new Set(ms.map(m => m.height)).size).toBe(ms.length);
      expect(ms).toContain(familyAnswer(r.ask, ms));
    });
    COMPARE_ROUNDS.forEach(c => expect(new Set(c.sizes).size).toBe(c.sizes.length));
    BOTTLE_ROUNDS.forEach(r => expect(r.a).not.toBe(r.b));
  });

  it('puts the heavier thing down on both sides of the balance and asks both ways', () => {
    expect(new Set(BALANCE_ROUNDS.map(r => r.heavier))).toEqual(new Set(['left', 'right']));
    expect(new Set(BALANCE_ROUNDS.map(r => r.ask))).toEqual(new Set(['heavier', 'lighter']));
  });

  it('uses both bins in every measuring round', () => {
    MEASURE_ROUNDS.forEach(items => expect(new Set(items.map(i => i.bin)).size).toBe(2));
  });
});
