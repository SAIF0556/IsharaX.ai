import { describeChapterGames } from '../../_support/gameChecks';
import { BALANCE_ROUNDS, CHAPTER_11_GAMES, LEVEL_ROUNDS, fullest } from '@/chapterGames/class3/maths/ch11';

describeChapterGames(CHAPTER_11_GAMES);

const game = (id: string) => CHAPTER_11_GAMES.games.find(g => g.id === `c3-maths-ch11-${id}`);

describe('the facts behind the class 3 maths chapter 11 games', () => {
  it('names the fullest glass', () => {
    const quiz = game('glasses');
    expect(LEVEL_ROUNDS.map(fullest)).toEqual(['B', 'A', 'C', 'A', 'B', 'C']);
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual(['B', 'A', 'C', 'A', 'B', 'C']);
  });

  it('fills the pouring blanks from the lemonade pictures (p. 142)', () => {
    const fill = game('pour');
    expect(fill?.kind === 'fill_blank' && fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['4', '6', '16', '4', '1', '8']);
  });

  it('picks the pan that went down, or both when level', () => {
    const quiz = game('balance');
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual([
      'Watermelon',
      'School bag',
      'Basketball',
      '3 books',
      'Both weigh the same',
      'Stone',
    ]);
    expect(BALANCE_ROUNDS).toHaveLength(6);
  });
});
