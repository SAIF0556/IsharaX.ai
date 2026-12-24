import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_1_GAMES, TRAIN_ROUNDS, trainAnswer } from '@/chapterGames/class1/maths/ch1';
import { BOGIES_AFTER_RED, BOGIES_BEFORE_RED } from '@/lineart/gen/class1/maths/pictures1';

describeChapterGames(CHAPTER_1_GAMES);

describe('the facts behind the class 1 maths chapter 1 games', () => {
  it('counts the bogies of every train round from its picture', () => {
    expect(TRAIN_ROUNDS.map(trainAnswer)).toEqual([4, 1, 1, 3, 2]);
    const quiz = CHAPTER_1_GAMES.games.find(g => g.id === 'c1-maths-ch1-train-count');
    expect(quiz?.kind).toBe('quiz');
    if (quiz?.kind === 'quiz') {
      quiz.rounds.forEach((r, i) => expect(r.options[r.answer]?.en).toBe(String(trainAnswer(TRAIN_ROUNDS[i] ?? { bogies: 0, red: 0, ask: 'after-engine' }))));
    }
  });

  it('puts the red bogie of the book train in the middle', () => {
    expect(BOGIES_BEFORE_RED).toBe(BOGIES_AFTER_RED);
  });
});
