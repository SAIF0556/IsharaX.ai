import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_1, FACTS } from '@/lineart/lessons/physical/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the physical chapter 1 pictures', () => {
  it('match the book', () => {
    expect(FACTS.stones).toBe(7);
    expect(FACTS.lineFeet).toBe(15);
    expect(FACTS.chances).toBe(3);
    expect(FACTS.teamNumbers).toBe(10);
    expect(FACTS.parts).toBe(4);
  });
});
