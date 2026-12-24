import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_5_GAMES, THING_SHAPE } from '@/chapterGames/class3/maths/ch5';
import { SHAPE2_NAMES } from '@/lineart/lessons/class3/maths/ch5';

describeChapterGames(CHAPTER_5_GAMES);

describe('the facts behind the class 3 maths chapter 5 games', () => {
  it('names each pictured thing by its own shape', () => {
    const quiz = CHAPTER_5_GAMES.games.find(g => g.id === 'c3-maths-ch5-name-shape');
    const answers = quiz?.kind === 'quiz' ? quiz.rounds.map(r => r.options[r.answer]?.en) : [];
    expect(answers).toEqual(Object.values(THING_SHAPE).map(s => SHAPE2_NAMES[s].en));
  });

  it('fills in the book’s counts: 3 sides, 4 corners, 5 squares, 3 squares from 10 sticks, 5 shapes', () => {
    const fill = CHAPTER_5_GAMES.games.find(g => g.id === 'c3-maths-ch5-fill');
    expect(fill?.kind === 'fill_blank' && fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['3', '4', '5', 'centre', '3', '5']);
  });
});
