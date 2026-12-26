import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_2, DAYS_ACROSS, FEATURES, HOURS_BACK, HOURS_IN_DAY, NEW_WORDS, OUTSIDE, SAYINGS, hoursIn } from '@/lineart/lessons/class4/hindi/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 4 hindi chapter 2 pictures', () => {
  it('solves the page 26 puzzle: 2 days and 48 hours are the same time', () => {
    expect(DAYS_ACROSS).toBe(2);
    expect(HOURS_IN_DAY).toBe(24);
    expect(hoursIn(DAYS_ACROSS)).toBe(HOURS_BACK);
  });

  it('meets the things outside in the order of the story (page 22)', () => {
    expect(OUTSIDE[0]).toBe('मैदान');
    expect(OUTSIDE.indexOf('पत्थर')).toBeLessThan(OUTSIDE.indexOf('लाल चींटे'));
    expect(OUTSIDE[OUTSIDE.length - 1]).toBe('बड़ का पेड़');
  });

  it('has the four वाह! sayings of page 24 and the page 23 words', () => {
    expect(SAYINGS).toHaveLength(4);
    expect(NEW_WORDS.map(w => w.word)).toEqual(['आश्चर्य', 'अद्भुत', 'अचानक', 'छोर']);
    NEW_WORDS.forEach(w => expect(w.sentence.hi).toContain(w.word));
    expect(FEATURES.find(f => f.thing === 'मैदान')?.hi).toContain('लंबा-चौड़ा');
  });
});
