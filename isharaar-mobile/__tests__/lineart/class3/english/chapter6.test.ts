import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_6, CLUES, PEOPLE, placeBox, PLACES, pronoun, RANGOLI_DOTS, spot } from '@/lineart/lessons/class3/english/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 3 english chapter 6 pictures', () => {
  it('puts each thing in, on or under its furniture', () => {
    PLACES.forEach(p => {
      const b = placeBox(p.place, 160);
      const [, y] = spot(p.place, p.where, 160);
      if (p.where === 'on') expect(y).toBeLessThan(b.top);
      if (p.where === 'under') expect(y).toBeGreaterThan(b.top);
      if (p.where === 'in') expect(y > b.top && y < b.floor).toBe(true);
    });
  });

  it('uses she for girls and he for boys', () => {
    expect(PEOPLE.map(p => pronoun(p.look))).toEqual(['She', 'He', 'She', 'He']);
  });

  it('draws the rangoli on a 5 by 5 grid and keeps the clue answers', () => {
    expect(RANGOLI_DOTS).toHaveLength(25);
    expect(CLUES.map(c => c.word)).toEqual(['top', 'bat', 'marble', 'football', 'ball', 'swing']);
  });
});
