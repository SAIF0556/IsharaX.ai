import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_14_GAMES, QUIZ_MALAS } from '@/chapterGames/class3/maths/ch14';
import { isSymmetric } from '@/lineart/lessons/class3/maths/ch14';

describeChapterGames(CHAPTER_14_GAMES);

const game = (id: string) => CHAPTER_14_GAMES.games.find(g => g.id === `c3-maths-ch14-${id}`);
const answers = (id: string) => {
  const g = game(id);
  return g?.kind === 'quiz' || g?.kind === 'fill_blank' ? g.rounds.map(r => r.options[r.answer]?.en) : [];
};

describe('the facts behind the class 3 maths chapter 14 games', () => {
  it('judges each mala picture', () => {
    expect(answers('malas')).toEqual(QUIZ_MALAS.map(m => (isSymmetric(m) ? 'Yes' : 'No')));
    expect(answers('malas')).toEqual(['Yes', 'No', 'Yes', 'No', 'Yes', 'Yes']);
  });

  it('fills the book numbers: 6 and 4 malas, hexagon 6, 3, 2, and 2 exits', () => {
    expect(answers('numbers')).toEqual(['6', '4', '6', '3', '2', '2']);
  });

  it('marks the painter and the teapot statements false', () => {
    const g = game('true-false');
    expect(g?.kind === 'true_false' && g.rounds.map(r => r.isTrue)).toEqual([true, false, false, true, true, false]);
  });
});
