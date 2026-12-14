import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_2, FACTS } from '@/lineart/lessons/physical/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the physical chapter 2 pictures', () => {
  it('match the book', () => {
    expect(FACTS.warmMinutes).toEqual([5, 10]);
    expect(FACTS.coolMinutes).toEqual([5, 10]);
    expect(FACTS.goals).toBe(4);
    expect(FACTS.area.feet).toEqual([16, 10]);
    expect(FACTS.area.players).toBe(5);
    expect(FACTS.pushUpDistanceMetres).toBe(5);
    expect(FACTS.tictactoeInARow).toBe(3);
  });
});
