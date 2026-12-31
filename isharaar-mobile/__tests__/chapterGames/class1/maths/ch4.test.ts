import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_4_GAMES, DOT_ROUNDS, DOWN_ROUNDS, FRAME_ROUNDS, PAIR_ROUNDS, TEN_SORT_ROUNDS } from '@/chapterGames/class1/maths/ch4';

describeChapterGames(CHAPTER_4_GAMES);

describe('the facts behind the class 1 maths chapter 4 games', () => {
  it('answers each picture round with the number drawn', () => {
    const quick = CHAPTER_4_GAMES.games.find(g => g.id === 'c1-maths-ch4-quick-look');
    const frames = CHAPTER_4_GAMES.games.find(g => g.id === 'c1-maths-ch4-ten-frames');
    if (quick?.kind !== 'quiz' || frames?.kind !== 'quiz') {
      throw new Error('expected quiz games');
    }
    quick.rounds.forEach((r, i) => expect(r.options[r.answer]?.en).toBe(String(DOT_ROUNDS[i]?.n)));
    frames.rounds.forEach((r, i) => expect(r.options[r.answer]?.en).toBe(String(FRAME_ROUNDS[i])));
    FRAME_ROUNDS.forEach(n => expect(n).toBeGreaterThan(10));
  });

  it('keeps every match round unambiguous: no number on both sides', () => {
    PAIR_ROUNDS.forEach(r => {
      const right = r.map(n => 10 - n);
      r.forEach(n => expect(right).not.toContain(n));
    });
  });

  it('lists order rounds biggest first and never sorts 10 itself', () => {
    DOWN_ROUNDS.forEach(r => r.forEach((n, i) => i > 0 && expect(n).toBeLessThan(r[i - 1] ?? 0)));
    TEN_SORT_ROUNDS.forEach(r => expect(r).not.toContain(10));
  });
});
