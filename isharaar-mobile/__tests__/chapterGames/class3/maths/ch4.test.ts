import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_4_GAMES, LEAF_STRIPS, stripOf } from '@/chapterGames/class3/maths/ch4';

describeChapterGames(CHAPTER_4_GAMES);

describe('the facts behind the class 3 maths chapter 4 games', () => {
  it('answers the seed quiz with the book’s hidden seeds (p. 29)', () => {
    const quiz = CHAPTER_4_GAMES.games.find(g => g.id === 'c3-maths-ch4-hidden-seeds');
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => Number(r.options[r.answer]?.en))).toEqual([3, 7, 11, 11, 16, 15]);
  });

  it('hides a number inside each leaf strip, never the first one', () => {
    LEAF_STRIPS.forEach(s => {
      expect(s.hide).toBeGreaterThan(0);
      expect(stripOf(s).every(v => v >= 1 && v <= 100)).toBe(true);
    });
  });

  it('answers the ginladi sums of p. 34 and the tens frame sums of p. 31', () => {
    const fill = CHAPTER_4_GAMES.games.find(g => g.id === 'c3-maths-ch4-ginladi-sums');
    expect(fill?.kind === 'fill_blank' && fill.rounds.map(r => Number(r.options[r.answer]?.en))).toEqual([40, 35, 28, 27, 14, 9]);
  });
});
