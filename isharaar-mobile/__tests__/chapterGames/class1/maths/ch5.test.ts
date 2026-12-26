import { describeChapterGames } from '../../_support/gameChecks';
import { ADD_ROUNDS, CHAPTER_5_GAMES, CLAIMS, EIGHT_ROUNDS, LEFT_ROUNDS, MATCH_ROUNDS } from '@/chapterGames/class1/maths/ch5';

describeChapterGames(CHAPTER_5_GAMES);

const evalText = (t: string): number => {
  const [a, sign, b] = t.split(' ');
  return sign === '+' ? Number(a) + Number(b) : Number(a) - Number(b);
};

describe('the facts behind the class 1 maths chapter 5 games', () => {
  it('answers picture rounds with the sum or what is left', () => {
    const add = CHAPTER_5_GAMES.games.find(g => g.id === 'c1-maths-ch5-altogether');
    const left = CHAPTER_5_GAMES.games.find(g => g.id === 'c1-maths-ch5-how-many-left');
    if (add?.kind !== 'quiz' || left?.kind !== 'quiz') {
      throw new Error('expected quiz games');
    }
    add.rounds.forEach((r, i) => expect(r.options[r.answer]?.en).toBe(String((ADD_ROUNDS[i]?.a ?? 0) + (ADD_ROUNDS[i]?.b ?? 0))));
    left.rounds.forEach((r, i) => expect(r.options[r.answer]?.en).toBe(String((LEFT_ROUNDS[i]?.a ?? 0) - (LEFT_ROUNDS[i]?.b ?? 0))));
  });

  it('matches each sum to its real value, with different values inside a round', () => {
    MATCH_ROUNDS.forEach(r => {
      r.forEach(([t, v]) => expect(evalText(t)).toBe(v));
      expect(new Set(r.map(([, v]) => v)).size).toBe(r.length);
    });
  });

  it('has both true and false claims, and both bins in every "makes 8" round', () => {
    const truth = CLAIMS.map(([a, s, b, c]) => (s === '+' ? a + b : a - b) === c);
    expect(truth).toContain(true);
    expect(truth).toContain(false);
    EIGHT_ROUNDS.forEach(r => {
      const yes = r.filter(([a, b]) => a + b === 8).length;
      expect(yes).toBeGreaterThan(0);
      expect(yes).toBeLessThan(r.length);
    });
  });
});
