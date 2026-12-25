import { describeChapterGames } from '../../_support/gameChecks';
import { BRIDGE_GAP, BRIDGE_THINGS, CHAPTER_10_GAMES, HALF_SORT, LONGEST_ROUNDS, longestOf } from '@/chapterGames/class3/maths/ch10';

describeChapterGames(CHAPTER_10_GAMES);

const game = (id: string) => CHAPTER_10_GAMES.games.find(g => g.id === `c3-maths-ch10-${id}`);

describe('the facts behind the class 3 maths chapter 10 games', () => {
  it('names the string with the most flags, wherever it starts', () => {
    expect(LONGEST_ROUNDS.map(longestOf)).toEqual(['B', 'C', 'A', 'B', 'A', 'C']);
    const quiz = game('longest');
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual(['B', 'C', 'A', 'B', 'A', 'C']);
  });

  it('multiplies out the unit changes', () => {
    const fill = game('units');
    expect(fill?.kind === 'fill_blank' && fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['12', '10', '16', '6', '12', '8']);
  });

  it('sorts the bridge things by the gap and the lengths by half a metre', () => {
    const sort = game('sort');
    const bridge = sort?.kind === 'sort' ? sort.rounds[2] : undefined;
    expect(bridge?.items.filter(i => i.bin === 0)).toHaveLength(BRIDGE_THINGS.filter(([, w]) => w < BRIDGE_GAP).length);
    const half = sort?.kind === 'sort' ? sort.rounds[3] : undefined;
    expect(half?.items.map(i => i.bin)).toEqual([0, 0, 1, 1, 2, 2]);
    expect(HALF_SORT).toHaveLength(6);
  });
});
