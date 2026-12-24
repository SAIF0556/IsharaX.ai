import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_7_GAMES, GROUP_ROUNDS, SHARES } from '@/chapterGames/class3/maths/ch7';

describeChapterGames(CHAPTER_7_GAMES);

const answersOf = (id: string) => {
  const game = CHAPTER_7_GAMES.games.find(g => g.id === id);
  return game?.kind === 'quiz' || game?.kind === 'fill_blank' ? game.rounds.map(r => Number(r.options[r.answer]?.en)) : [];
};

describe('the facts behind the class 3 maths chapter 7 games', () => {
  it('counts each picture of equal groups as groups × each', () => {
    expect(answersOf('c3-maths-ch7-groups-quiz')).toEqual(GROUP_ROUNDS.map(r => r.groups * r.each));
    expect(answersOf('c3-maths-ch7-groups-quiz')).toEqual([12, 10, 12, 10, 18, 18]);
  });

  it('shares the book’s amounts equally (p. 87-91, 100, 102)', () => {
    expect(answersOf('c3-maths-ch7-share-fill')).toEqual([2, 4, 3, 6, 6, 4]);
    SHARES.forEach(s => expect(s.total % s.by).toBe(0));
  });

  it('pairs each envelope with the cards that solve the puzzle (p. 106)', () => {
    const game = CHAPTER_7_GAMES.games.find(g => g.id === 'c3-maths-ch7-match');
    const envelopes = game?.kind === 'match' ? game.rounds[4] : undefined;
    expect(envelopes?.pairs.map(p => `${p.left.en}: ${p.right.en}`)).toEqual(['7: 1 and 7', '18: 3 and 6', '32: 4 and 8', '20: 2 and 10', '45: 5 and 9']);
  });

  it('sorts the only-by-1 numbers apart from the others (p. 97)', () => {
    const game = CHAPTER_7_GAMES.games.find(g => g.id === 'c3-maths-ch7-sort');
    const jumps = game?.kind === 'sort' ? game.rounds[2] : undefined;
    expect(jumps?.items.filter(i => i.bin === 0).map(i => i.text.en)).toEqual(['7', '11', '13', '17']);
  });
});
