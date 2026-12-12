import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_7, FACTS, mahaviraKnowledgeAge } from '@/lineart/lessons/social/ch7';
import { yearsBetween } from '@/lineart/gen/social/ch7-9-kit';

describeChapter(CHAPTER_7);

describe('the facts behind the chapter 7 pictures (book answers)', () => {
  it('has the four Vedas', () => {
    expect(FACTS.vedas.map(v => v.hi)).toEqual(['ऋग्वेद', 'यजुर्वेद', 'सामवेद', 'अथर्ववेद']);
  });

  it('keeps the book numbers', () => {
    expect(FACTS.unescoYear).toBe(2008);
    expect(FACTS.gurukulYears).toBe(12);
    expect(FACTS.tribes2011).toBe(705);
    expect(mahaviraKnowledgeAge).toBe(42);
  });

  it('counts years across BCE and CE with no year zero', () => {
    expect(yearsBetween(-1, 1)).toBe(1);
    expect(yearsBetween(-500, 500)).toBe(999);
  });
});
