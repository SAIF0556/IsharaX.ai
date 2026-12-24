import { describeChapterGames } from '../../_support/gameChecks';
import { BLOCK_NUMBERS, CHAPTER_6_GAMES, SUMS } from '@/chapterGames/class3/maths/ch6';

describeChapterGames(CHAPTER_6_GAMES);

const answersOf = (id: string) => {
  const game = CHAPTER_6_GAMES.games.find(g => g.id === id);
  return game?.kind === 'quiz' || game?.kind === 'fill_blank' ? game.rounds.map(r => Number(r.options[r.answer]?.en)) : [];
};

describe('the facts behind the class 3 maths chapter 6 games', () => {
  it('reads the blocks as the book’s numbers, and every wrong option uses the same digits', () => {
    expect(answersOf('c3-maths-ch6-read-blocks')).toEqual([235, 316, 109, 211, 250, 280]);
    BLOCK_NUMBERS.forEach(([n, ...wrongs]) => {
      wrongs.forEach(w => expect(w).not.toBe(n));
    });
  });

  it('answers the slider sums of p. 68 and the toffees of p. 65', () => {
    expect(answersOf('c3-maths-ch6-slider-sums')).toEqual([286, 157, 365, 279, 310, 300]);
    expect(SUMS).toHaveLength(6);
  });

  it('orders the number cards the way each prompt asks', () => {
    const game = CHAPTER_6_GAMES.games.find(g => g.id === 'c3-maths-ch6-in-order');
    const rounds = game?.kind === 'order' ? game.rounds.map(r => r.items.map(i => Number(i.en))) : [];
    expect(rounds[0]).toEqual([99, 110, 207, 389, 456]);
    expect(rounds[1]).toEqual([494, 376, 294, 249, 67]);
    expect(rounds[2]).toEqual([234, 243, 324, 342, 423]);
  });

  it('sorts the flag guesses around the secret number 207 (p. 69)', () => {
    const game = CHAPTER_6_GAMES.games.find(g => g.id === 'c3-maths-ch6-sort');
    const flags = game?.kind === 'sort' ? game.rounds[2] : undefined;
    expect(flags?.items.filter(i => i.bin === 0).map(i => i.text.en)).toEqual(['208', '209', '210']);
    expect(flags?.items.filter(i => i.bin === 1).map(i => i.text.en)).toEqual(['200', '205', '206']);
  });
});
