import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_6_GAMES, CLAIMS, FRAME_ROUNDS, GINLADI_ROUNDS, MATCH_ROUNDS, ORDER_ROUNDS, value } from '@/chapterGames/class1/maths/ch6';

describeChapterGames(CHAPTER_6_GAMES);

describe('the facts behind the class 1 maths chapter 6 games', () => {
  it('keeps every sum and difference within 0 to 20', () => {
    GINLADI_ROUNDS.forEach(([a, b]) => expect(a + b).toBeLessThanOrEqual(20));
    FRAME_ROUNDS.forEach(([a, b]) => expect(a - b).toBeGreaterThanOrEqual(0));
    [...MATCH_ROUNDS, ...ORDER_ROUNDS].flat().forEach(t => {
      expect(value(t)).toBeGreaterThanOrEqual(0);
      expect(value(t)).toBeLessThanOrEqual(20);
    });
  });

  it('gives every match round different answers and lists order rounds smallest first', () => {
    MATCH_ROUNDS.forEach(r => expect(new Set(r.map(value)).size).toBe(r.length));
    ORDER_ROUNDS.forEach(r => r.forEach((t, i) => i > 0 && expect(value(t)).toBeGreaterThan(value(r[i - 1] ?? '0 + 0'))));
  });

  it('has both true and false claims', () => {
    const truth = CLAIMS.map(([l, r]) => value(l) === value(r));
    expect(truth).toContain(true);
    expect(truth).toContain(false);
  });
});
