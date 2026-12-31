import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_13_GAMES } from '@/chapterGames/class4/maths/ch13';
import type { FillBlankRound, MatchRound, QuizRound, SortRound, TrueFalseRound } from '@/chapterGames/types';

describeChapterGames(CHAPTER_13_GAMES);

const game = (id: string) => {
  const g = CHAPTER_13_GAMES.games.find(x => x.id === id);
  if (!g) throw new Error(`missing game ${id}`);
  return g;
};
const answers = (id: string) => (game(id).rounds as Array<QuizRound | FillBlankRound>).map(r => r.options[r.answer]?.en);

describe('class 4 maths chapter 13 games: the book’s answers', () => {
  it('multiplies', () => {
    expect(answers('c4-maths-ch13-multiply')).toEqual(['850', '688', '816', '507', '210', '960']);
  });
  it('divides with remainders', () => {
    expect(answers('c4-maths-ch13-divide')).toEqual(['8, remainder 5', '8, remainder 6', '20, no remainder', '28, remainder 4', '33, remainder 15', '22, remainder 6']);
  });
  it('solves the journeys', () => {
    expect(answers('c4-maths-ch13-stories')).toEqual(['32', '1728', '42', '21', '12924', '5394', '150', '100']);
  });
  it('matches full vehicles', () => {
    const v = game('c4-maths-ch13-match').rounds[4] as MatchRound;
    expect(v.pairs.map(p => [p.left.en, p.right.en])).toEqual([
      ['75 cycles', '75'],
      ['52 autos', '156'],
      ['103 cars', '412'],
      ['20 minibuses', '400'],
      ['30 aeroplanes', '4560'],
    ]);
  });
  it('sorts the ticket payers and the remainders', () => {
    const rounds = game('c4-maths-ch13-sort').rounds as SortRound[];
    expect(rounds[0]?.items.filter(i => i.bin === 0).map(i => i.text.en)).toEqual(['440 ÷ 22', '960 ÷ 64', '900 ÷ 15']);
    expect(rounds[2]?.items.filter(i => i.bin === 1).map(i => i.text.en)).toEqual(['Munna, ₹50', 'Chinnu, ₹5', 'Sansu, ₹2']);
  });
  it('marks true and false', () => {
    expect((game('c4-maths-ch13-true-false').rounds as TrueFalseRound[]).map(r => r.isTrue)).toEqual([true, false, true, false, true, false, true]);
  });
});
