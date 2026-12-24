import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_12_GAMES, PAY_55, STORY_ROUNDS } from '@/chapterGames/class3/maths/ch12';

describeChapterGames(CHAPTER_12_GAMES);

const game = (id: string) => CHAPTER_12_GAMES.games.find(g => g.id === `c3-maths-ch12-${id}`);
const answers = (id: string) => {
  const g = game(id);
  return g?.kind === 'quiz' || g?.kind === 'fill_blank' ? g.rounds.map(r => r.options[r.answer]?.en) : [];
};

describe('the facts behind the class 3 maths chapter 12 games', () => {
  it("answers the book's word problems (p. 154, 161-162)", () => {
    expect(STORY_ROUNDS).toHaveLength(8);
    expect(answers('stories')).toEqual(['393', '389', '234', '390', '218', '95', '900', '725']);
  });

  it('solves the equations on p. 164', () => {
    expect(answers('equations')).toEqual(['274', '461', '1000', '518', '563', '297']);
  });

  it('estimates to the nearest hundred (p. 162)', () => {
    expect(answers('nearest')).toEqual(['200', '100', '300', '400', '100', '200', '900']);
  });

  it('marks the comparison rows the way the book circles them (p. 163)', () => {
    const g = game('true-false');
    expect(g?.kind === 'true_false' && g.rounds.slice(0, 5).map(r => r.isTrue)).toEqual([false, true, false, true, true]);
  });

  it('sorts the ways to pay ₹55 and the swap cards', () => {
    expect(PAY_55.filter(m => m.reduce((a, b) => a + b, 0) === 55)).toHaveLength(4);
    const g = game('sort');
    expect(g?.kind === 'sort' && g.rounds.map(r => r.items.length)).toEqual([8, 5, 8, 8, 6]);
  });
});
