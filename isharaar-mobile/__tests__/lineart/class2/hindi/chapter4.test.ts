import { describeChapter } from '../../_support/chapterChecks';
import { CHANDRABINDU, partsWith } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { CHAPTER_4, KIND_LINES, POEM, WITH_CHANDRA } from '@/lineart/lessons/class2/hindi/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 2 hindi chapter 4 pictures', () => {
  it('keeps the poem’s facts (page 14)', () => {
    expect(POEM.kindWords).toEqual(['भोली-भाली', 'प्यारी-प्यारी', 'दिल से सच्ची', 'जग से न्यारी']);
    expect(POEM.sweetAs).toBe('मिसरी');
    expect(POEM.fromHer.map(f => f.hi)).toEqual(['जोश', 'प्रकाश', 'साहस', 'विश्वास']);
  });

  it('puts the chandrabindu on the right akshar of the picture words (page 15)', () => {
    expect(WITH_CHANDRA).toEqual(['आँख', 'बाँस', 'दाँत', 'बाँसुरी', 'साँप']);
    WITH_CHANDRA.forEach(w => expect(partsWith(w, CHANDRABINDU)).toEqual([0]));
  });

  it('builds the family lines from the poem’s words', () => {
    KIND_LINES.forEach(k => expect(POEM.kindWords.some(w => k.line.includes(w))).toBe(true));
  });
});
