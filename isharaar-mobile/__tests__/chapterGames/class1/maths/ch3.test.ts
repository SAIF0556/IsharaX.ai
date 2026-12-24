import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_3_GAMES, COMPARE_ROUNDS, compareAnswer, COUNT_ROUNDS, FIVE_ROUNDS } from '@/chapterGames/class1/maths/ch3';

describeChapterGames(CHAPTER_3_GAMES);

describe('the facts behind the class 1 maths chapter 3 games', () => {
  it('answers every counting round with the number of things drawn', () => {
    const quiz = CHAPTER_3_GAMES.games.find(g => g.id === 'c1-maths-ch3-how-many');
    expect(quiz?.kind).toBe('quiz');
    if (quiz?.kind === 'quiz') {
      quiz.rounds.forEach((r, i) => expect(r.options[r.answer]?.en).toBe(String(COUNT_ROUNDS[i]?.n)));
    }
  });

  it('picks the group with more or less, or "Same" when they are equal', () => {
    COMPARE_ROUNDS.forEach(r => {
      const right = compareAnswer(r).en;
      if (r.a.n === r.b.n) {
        expect(right).toBe('Same');
      } else {
        const more = r.a.n > r.b.n ? r.a : r.b;
        const less = r.a.n > r.b.n ? r.b : r.a;
        expect(right).toBe((r.ask === 'more' ? more : less).word.en);
      }
    });
  });

  it('never asks to sort 5 itself into less-than-5 or more-than-5', () => {
    FIVE_ROUNDS.forEach(r => expect(r).not.toContain(5));
  });
});
