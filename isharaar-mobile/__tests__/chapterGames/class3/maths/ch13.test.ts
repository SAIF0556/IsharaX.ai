import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_13_GAMES } from '@/chapterGames/class3/maths/ch13';

describeChapterGames(CHAPTER_13_GAMES);

const game = (id: string) => CHAPTER_13_GAMES.games.find(g => g.id === `c3-maths-ch13-${id}`);
const answers = (id: string) => {
  const g = game(id);
  return g?.kind === 'quiz' || g?.kind === 'fill_blank' ? g.rounds.map(r => r.options[r.answer]?.en) : [];
};

describe('the facts behind the class 3 maths chapter 13 games', () => {
  it('reads the clocks', () => {
    expect(answers('clocks')).toEqual(["7 o'clock", 'quarter past 8', 'half past 8', "4 o'clock", 'half past 9', 'quarter past 1']);
  });

  it("answers the calendar questions from both books' months (p. 166)", () => {
    expect(answers('calendar')).toEqual(['4', 'Monday', '25 July, Thursday', 'Wednesday', '5', '22 September']);
  });

  it('fills the time numbers, with the book answers 15 minutes, 52 weeks, 3 months and 16 days', () => {
    expect(answers('numbers')).toEqual(['15', '30', '60', '7', '12', '52', '3', '16']);
  });

  it('marks Hetal wrong about 53 weeks (p. 167)', () => {
    const g = game('true-false');
    expect(g?.kind === 'true_false' && g.rounds[0]?.isTrue).toBe(false);
  });
});
