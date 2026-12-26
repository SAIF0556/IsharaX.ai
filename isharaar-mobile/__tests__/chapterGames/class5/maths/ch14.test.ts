import { describeChapterGames } from '../../_support/gameChecks';
import { CHAPTER_14_GAMES, FIND } from '@/chapterGames/class5/maths/ch14';
import { animalAt } from '@/lineart/lessons/class5/maths/ch14';

describeChapterGames(CHAPTER_14_GAMES);

describe('class 5 maths chapter 14 game facts', () => {
  it('every zoo position to find holds an animal', () => {
    expect(FIND.map(p => animalAt(p)?.en)).toEqual(['elephant', 'tiger', 'zebra', 'flamingo', 'snake', 'deer']);
  });
});
