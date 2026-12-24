import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_8_GAMES, CHIKKI_LEFT, CUTS, SHADED_SHAPES } from '@/chapterGames/class3/maths/ch8';

describeChapterGames(CHAPTER_8_GAMES);

const game = (id: string) => CHAPTER_8_GAMES.games.find(g => g.id === `c3-maths-ch8-${id}`);

describe('the facts behind the class 3 maths chapter 8 games', () => {
  it('fills the half and double blanks as the book does (p. 111)', () => {
    const fill = game('half-double');
    expect(fill?.kind === 'fill_blank' && fill.rounds.map(r => r.options[r.answer]?.en)).toEqual(['half', 'double', 'double', 'half', 'half', 'double']);
  });

  it('names every shaded shape with one of the four part names', () => {
    const quiz = game('which-part');
    expect(quiz?.kind === 'quiz' && quiz.rounds.map(r => r.options[r.answer]?.en)).toEqual([
      'Half',
      'A quarter',
      'Three quarters',
      'Half',
      'The whole',
      'Three quarters',
    ]);
    expect(SHADED_SHAPES.every(s => s.shaded <= s.parts)).toBe(true);
  });

  it('marks only the middle cuts as equal', () => {
    expect(CUTS.filter(c => c.equal).every(c => c.at === 0.5)).toBe(true);
    expect(CUTS.filter(c => !c.equal).every(c => c.at !== 0.5)).toBe(true);
  });

  it('keeps every chikki count within the 24 pieces', () => {
    expect(CHIKKI_LEFT.every(n => n > 0 && n < 24)).toBe(true);
  });

  it('orders the halves and doubles by their values: 7, 8, 10, 12', () => {
    const order = game('order');
    expect(order?.kind === 'order' && order.rounds[4]?.items.map(i => i.en)).toEqual(['Half of 14', 'Double of 4', 'Half of 20', 'Double of 6']);
  });
});
