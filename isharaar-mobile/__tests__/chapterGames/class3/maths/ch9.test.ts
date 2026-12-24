import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_9_GAMES, FROM_3_AND_8, NEXT_ROUNDS, TILE_ROUNDS } from '@/chapterGames/class3/maths/ch9';

describeChapterGames(CHAPTER_9_GAMES);

const game = (id: string) => CHAPTER_9_GAMES.games.find(g => g.id === `c3-maths-ch9-${id}`);

describe('the facts behind the class 3 maths chapter 9 games', () => {
  it('asks for the driver number and the six tile numbers of p. 118', () => {
    const quiz = game('tiles');
    expect(TILE_ROUNDS).toEqual([632, 832, 947, 726, 504, 620, 700]);
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual(TILE_ROUNDS.map(String));
  });

  it('fills the neighbour blanks with the lower neighbour', () => {
    const fill = game('neighbours');
    expect(fill?.kind === 'fill_blank' && fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['100', '300', '690', '700', '850', '460']);
  });

  it('continues the Skip and Solve patterns (p. 121)', () => {
    const quiz = game('next');
    expect(NEXT_ROUNDS.map(r => r.by)).toEqual([10, 100, 25, 30, 15]);
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual(['760', '850', '980', '950', '905']);
  });

  it('only puts numbers made of 3 and 8 in the "yes" bin', () => {
    const sort = game('sort');
    const round = sort?.kind === 'sort' ? sort.rounds[3] : undefined;
    round?.items.forEach(it => expect(FROM_3_AND_8.includes(Number(it.text.en))).toBe(it.bin === 0));
  });

  it('matches the detective clues to the book answers (p. 123)', () => {
    const match = game('match');
    const round = match?.kind === 'match' ? match.rounds[0] : undefined;
    expect(round?.pairs.map(p => p.right.en)).toEqual(['100', '367', '400', '150', '425']);
  });
});
