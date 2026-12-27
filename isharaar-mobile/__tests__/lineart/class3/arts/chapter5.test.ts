import { describeChapter } from '../../_support/chapterChecks';
import { BRACELET_STEPS, CHAPTER_5, LAMP_STEPS, RANGOLI_LINES, TORAN_STEPS, WAYS } from '@/lineart/lessons/class3/arts/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 3 arts chapter 5 pictures', () => {
  it('lists five ways to celebrate (page 35)', () => expect(WAYS).toHaveLength(5));
  it('makes a toran in three steps (page 38)', () => expect(TORAN_STEPS).toHaveLength(3));
  it('dries the clay lamp before painting it (page 39)', () => expect(LAMP_STEPS.map(s => s.en).indexOf('Dry it in the sun')).toBeLessThan(LAMP_STEPS.map(s => s.en).indexOf('Paint it with colours')));
  it('makes a bracelet in five steps (page 40)', () => expect(BRACELET_STEPS).toHaveLength(5));
  it('joins only dots that exist on a 3 x 3 grid', () => expect(RANGOLI_LINES.flat().every(i => i >= 0 && i < 9)).toBe(true));
});
