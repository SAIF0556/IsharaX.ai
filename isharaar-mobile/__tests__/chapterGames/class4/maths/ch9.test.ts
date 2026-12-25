import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_9_GAMES } from '@/chapterGames/class4/maths/ch9';

describeChapterGames(CHAPTER_9_GAMES);

describe('class 4 maths chapter 9 games', () => {
  const game = (slug: string) => CHAPTER_9_GAMES.games.find(g => g.id === `c4-maths-ch9-${slug}`);

  it('answers the jumps quiz the book’s way', () => {
    const quiz = game('jumps-quiz');
    if (quiz?.kind !== 'quiz') throw new Error('no jumps quiz');
    expect(quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual(['15', '8', '40', '24', '24', '18', '16']);
  });

  it('fills in the book’s products and shares', () => {
    const fill = game('stories');
    if (fill?.kind !== 'fill_blank') throw new Error('no fill game');
    expect(fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['72', '184', '1000', '1044', '1170', '19', '22', '12']);
  });

  it('sorts the book’s statements', () => {
    const sort = game('sort');
    if (sort?.kind !== 'sort') throw new Error('no sort game');
    const first = sort.rounds[0];
    expect(first?.items.filter(i => i.bin === 0).length).toBe(2);
    expect(first?.items.filter(i => i.bin === 1).length).toBe(2);
    expect(first?.items.filter(i => i.bin === 2).length).toBe(2);
  });
});
