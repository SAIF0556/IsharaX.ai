import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_10_GAMES } from '@/chapterGames/class4/maths/ch10';

describeChapterGames(CHAPTER_10_GAMES);

describe('class 4 maths chapter 10 games', () => {
  const game = (slug: string) => CHAPTER_10_GAMES.games.find(g => g.id === `c4-maths-ch10-${slug}`);

  it('plays NIM the book’s way', () => {
    const quiz = game('nim');
    if (quiz?.kind !== 'quiz') throw new Error('no NIM quiz');
    expect(quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual(['add 1', 'add 2', 'I cannot be sure to win', 'add 1', 'add 1', 'add 2']);
  });

  it('fills in the book’s animal and visitor counts', () => {
    const fill = game('animals');
    if (fill?.kind !== 'fill_blank') throw new Error('no fill game');
    expect(fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['9103', '4303', '785', '560', '1754', '8071', '2176', '4828']);
  });

  it('orders the vehicles the book’s way', () => {
    const order = game('order');
    if (order?.kind !== 'order') throw new Error('no order game');
    expect(order.rounds[0]?.items.map(i => i.en)).toEqual(['tractors 1310', 'taxis 2889', 'jeeps 6304', 'buses 6557']);
  });
});
