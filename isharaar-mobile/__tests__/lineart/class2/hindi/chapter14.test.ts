import { describeChapter } from '../../_support/chapterChecks';
import { CARE, CHANA_DAYS, CHAPTER_14, MAY_HAVE, NEEDS, WONDERS } from '@/lineart/lessons/class2/hindi/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 2 hindi chapter 14 pictures', () => {
  it('keeps the seed piece’s order and questions', () => {
    // Page 60: found a seed, into a pot, water, lots of sun; then tree? bush? flowers? fruit?
    expect(CARE).toEqual(['बीज मिला', 'गमले में डाला', 'पानी दिया', 'धूप दी']);
    expect(WONDERS.map(w => w.word)).toEqual(['पेड़', 'झाड़ी', 'फूल', 'फल']);
  });

  it('keeps the talk blanks: a seed needs soil, water and sun; a plant may give flowers and fruit', () => {
    // Page 61, बातचीत 5 and 6.
    expect(NEEDS).toEqual(['मिट्टी', 'पानी', 'धूप']);
    expect(MAY_HAVE).toEqual(['फूल', 'फल']);
  });

  it('draws the chana days in order', () => {
    const days = CHANA_DAYS.map(c => c.day);
    expect([...days].sort((a, b) => a - b)).toEqual(days);
  });
});
