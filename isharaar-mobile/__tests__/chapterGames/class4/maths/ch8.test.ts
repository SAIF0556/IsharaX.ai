import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_8_GAMES } from '@/chapterGames/class4/maths/ch8';

describeChapterGames(CHAPTER_8_GAMES);

describe('class 4 maths chapter 8 games', () => {
  const game = (slug: string) => CHAPTER_8_GAMES.games.find(g => g.id === `c4-maths-ch8-${slug}`);

  it('answers the balance quiz the book’s way', () => {
    const quiz = game('balance-quiz');
    if (quiz?.kind !== 'quiz') throw new Error('no balance quiz');
    const picked = quiz.rounds.map(r => r.options[r.answer]?.en);
    expect(picked).toEqual(['500 g', 'The soap side goes down', 'The salt side goes down', 'The salt side goes down', 'It stays level', '2']);
  });

  it('fills in the book’s counts', () => {
    const fill = game('how-many');
    if (fill?.kind !== 'fill_blank') throw new Error('no fill game');
    expect(fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['4', '10', '5', '20', '25', '5', '10']);
  });
});
