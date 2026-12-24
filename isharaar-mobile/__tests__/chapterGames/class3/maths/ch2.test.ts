import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_2_GAMES, THINGS } from '@/chapterGames/class3/maths/ch2';

describeChapterGames(CHAPTER_2_GAMES);

describe('the facts behind the class 3 maths chapter 2 games', () => {
  it('has a thing for every shape', () => {
    expect(new Set(THINGS.map(t => t.shape)).size).toBe(5);
  });

  it('answers the true-false rounds from the facts', () => {
    const game = CHAPTER_2_GAMES.games.find(g => g.kind === 'true_false');
    expect(game?.kind === 'true_false' && game.rounds.map(r => r.isTrue)).toEqual([true, false, true, false, true, false]);
  });
});
