import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_13, FACTS } from '@/lineart/lessons/hindi/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the Hindi chapter 13 pictures', () => {
  it('uses the book facts', () => {
    expect(FACTS.born).toBe(1858);
    expect(FACTS.died).toBe(1937);
    expect(FACTS.parts).toEqual({ down: 'जड़', up: 'तना' });
    expect(FACTS.seasons).toEqual(['सर्दी', 'वसंत', 'वर्षा']);
  });
});
