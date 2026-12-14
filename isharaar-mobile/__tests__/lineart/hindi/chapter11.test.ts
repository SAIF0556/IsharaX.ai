import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_11, FACTS } from '@/lineart/lessons/hindi/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the Hindi chapter 11 pictures', () => {
  it('uses the book facts', () => {
    expect(FACTS.year).toBe(1939);
    expect(FACTS.horseWords).toEqual(['हय', 'अश्व', 'घोड़ा']);
    expect(FACTS.died - FACTS.born).toBe(84);
  });
});
