import { describeChapter } from '../../_support/chapterChecks';
import { AM, AM_WORDS, amAkshars, ASKED_AT, CHAPTER_7, happyLine, KULFI_DAY, KULFI_READY } from '@/lineart/lessons/class2/hindi/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 2 hindi chapter 7 pictures', () => {
  it('builds the book’s अं words (page 24)', () => {
    expect(AM_WORDS).toEqual(['अंगूर', 'अंजीर', 'अंडा', 'अंदर', 'अंबर']);
    AM_WORDS.forEach((_, i) => expect(amAkshars(i)[0]).toBe(AM));
  });

  it('lets a girl say होती and a boy say होता', () => {
    expect(happyLine('माँ', true)).toBe('माँ को देखकर मैं खुश होती हूँ।');
    expect(happyLine('माँ', false)).toBe('माँ को देखकर मैं खुश होता हूँ।');
  });

  it('keeps the kulfi day in clock order and the joke’s sum (pages 25 and 26)', () => {
    expect(KULFI_DAY.map(k => k.h)).toEqual([9, 10, 11, 1]);
    expect(ASKED_AT[0] + ASKED_AT[1]).toBe(KULFI_READY);
  });
});
