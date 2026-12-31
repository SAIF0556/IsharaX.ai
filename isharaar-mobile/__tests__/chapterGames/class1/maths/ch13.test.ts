import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_13_GAMES, COMPARE_ROUNDS, GILLU_ROUNDS, PAIR_ROUNDS, RIDDLES } from '@/chapterGames/class1/maths/ch13';
import { evalSum, relation } from '@/lineart/gen/class1/maths/pictures13';

describeChapterGames(CHAPTER_13_GAMES);

describe('the facts behind the class 1 maths chapter 13 games', () => {
  it('answers each riddle with a number that fits its clue', () => {
    const [upside, between, digits, before, add5, after, take8] = RIDDLES.map(r => r.answer);
    expect(upside).toBe(6);
    expect(between).toBe(8 + 3);
    expect(between).toBe(14 - 3);
    expect(Math.floor((digits ?? 0) / 10) + ((digits ?? 0) % 10)).toBe(7);
    expect(before).toBe(39);
    expect((add5 ?? 0) + 5).toBe(24);
    expect(after).toBe(36);
    expect((take8 ?? 0) - 8).toBe(14);
    RIDDLES.forEach(r => expect(r.options).toContain(r.answer));
  });

  it('uses all three comparison words and fills both of Gillu’s bins', () => {
    expect(new Set(COMPARE_ROUNDS.map(([, a, , b]) => relation(a, b))).size).toBe(3);
    GILLU_ROUNDS.forEach(r => {
      expect(r.some(s => evalSum(s) === 8)).toBe(true);
      expect(r.some(s => evalSum(s) !== 8)).toBe(true);
    });
  });

  it('gives every pair round different right-hand numbers', () => {
    PAIR_ROUNDS.forEach(({ total, lefts }) => {
      const rights = lefts.map(n => total - n);
      expect(new Set([...lefts, ...rights]).size).toBe(lefts.length * 2);
    });
  });
});
