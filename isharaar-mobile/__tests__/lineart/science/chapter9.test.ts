import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_9, METHODS, passes, REASONS } from '@/lineart/lessons/science/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the science chapter 9 pictures', () => {
  it('names the nine methods with the book terms', () => {
    expect(METHODS.map(m => m.name.hi)).toEqual(['हस्त चयन', 'थ्रेशिंग', 'ओसाई', 'छानना', 'वाष्पीकरण', 'निस्तारण', 'निस्यंदन', 'मथना', 'चुंबकीय पृथक्करण']);
    expect(REASONS).toHaveLength(2);
  });

  it('lets small pieces through a sieve and keeps big ones', () => {
    expect(passes(2, 5)).toBe(true);
    expect(passes(8, 5)).toBe(false);
  });
});
