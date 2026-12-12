import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_17, FACTS } from '@/lineart/lessons/arts/ch17';

describeChapter(CHAPTER_17);

describe('the facts behind the chapter 17 pictures', () => {
  it('matches the book', () => {
    expect(FACTS.areas).toHaveLength(FACTS.stageAreas);
    expect(FACTS.stageAreas).toBe(9);
    expect(FACTS.makeupReasons).toBe(5);
    expect(FACTS.costumeFactors).toBe(6);
    expect(FACTS.stageParts).toBe(4);
  });
});
