import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_11_GAMES, CLAIMS, COUNT_ROUNDS, GROUP_ROUNDS, MATCH_ROUNDS, SORT_ROUNDS } from '@/chapterGames/class1/maths/ch11';

describeChapterGames(CHAPTER_11_GAMES);

describe('the facts behind the class 1 maths chapter 11 games', () => {
  it('keeps every total within 20', () => {
    [...COUNT_ROUNDS.map(r => r.g), ...MATCH_ROUNDS.flat(), ...GROUP_ROUNDS, ...SORT_ROUNDS.flatMap(r => r.items)].forEach(([a, b]) =>
      expect(a * b).toBeLessThanOrEqual(20),
    );
  });

  it('gives each match round different totals and puts every sort item in a bin', () => {
    MATCH_ROUNDS.forEach(r => expect(new Set(r.map(([a, b]) => a * b)).size).toBe(r.length));
    SORT_ROUNDS.forEach(({ targets, items }) => items.forEach(([a, b]) => expect(targets).toContain(a * b)));
  });

  it('has true and false claims', () => {
    const truth = CLAIMS.map(([a, b, n]) => a * b === n);
    expect(truth).toContain(true);
    expect(truth).toContain(false);
  });
});
