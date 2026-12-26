import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_14_GAMES } from '@/chapterGames/class4/maths/ch14';
import type { FillBlankRound, MatchRound, OrderRound, QuizRound, SortRound, TrueFalseRound } from '@/chapterGames/types';

describeChapterGames(CHAPTER_14_GAMES);

const game = (id: string) => {
  const g = CHAPTER_14_GAMES.games.find(x => x.id === id);
  if (!g) throw new Error(`missing game ${id}`);
  return g;
};
const answers = (id: string) => (game(id).rounds as Array<QuizRound | FillBlankRound>).map(r => r.options[r.answer]?.en);

describe('class 4 maths chapter 14 games: the book’s answers', () => {
  it('reads the tallies', () => {
    expect(answers('c4-maths-ch14-tally')).toEqual(['10', '8', '7', '11', '9', '18']);
  });
  it('reads the Bal Mela pictographs', () => {
    expect(answers('c4-maths-ch14-pictograph')).toEqual(['7', '28', 'Day 1', '16', '6', '46']);
  });
  it('fills the counts', () => {
    expect(answers('c4-maths-ch14-counts')).toEqual(['10', '8', '45', '5', '30', '4', '27', '18']);
  });
  it('matches days to total sales', () => {
    const r = game('c4-maths-ch14-match').rounds[3] as MatchRound;
    expect(r.pairs.map(p => [p.left.en, p.right.en])).toEqual([
      ['Day 1', '19'],
      ['Day 2', '28'],
      ['Day 3', '27'],
    ]);
  });
  it('orders the subjects and the golas', () => {
    const rounds = game('c4-maths-ch14-order').rounds as OrderRound[];
    expect(rounds[0]?.items.map(i => i.en)).toEqual(['Physical Education', 'Mathematics', 'Arts', 'Languages', 'The World Around Us']);
    expect(rounds[1]?.items.map(i => i.en)).toEqual(['yellow', 'red', 'orange', 'blue']);
    expect(rounds[2]?.items.map(i => i.en)).toEqual(['Day 2', 'Day 3', 'Day 1']);
  });
  it('sorts who ate more of each colour and the day that sold more', () => {
    const rounds = game('c4-maths-ch14-sort').rounds as SortRound[];
    const bins = (r: SortRound | undefined, b: number) => r?.items.filter(i => i.bin === b).map(i => i.text.en);
    expect([bins(rounds[2], 0), bins(rounds[2], 1), bins(rounds[2], 2)]).toEqual([['blue', 'yellow'], ['orange'], ['red']]);
    expect([bins(rounds[4], 0), bins(rounds[4], 1)]).toEqual([['fruit chaats', 'both items together'], ['sandwiches']]);
  });
  it('marks true and false', () => {
    expect((game('c4-maths-ch14-true-false').rounds as TrueFalseRound[]).map(r => r.isTrue)).toEqual([true, false, true, false, false, true, false, true]);
  });
});
