import { describeChapter } from '../../_support/chapterChecks';
import { CH6, CHAPTER_6 } from '@/lineart/lessons/class1/maths/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 1 maths chapter 6 pictures', () => {
  it('uses the book numbers: 7 + 5 tomatoes, 9 + 4 carrots, 8 + 8 radishes, 12 + 4 on the ginladi', () => {
    expect(CH6.tomatoes).toEqual([7, 5]);
    expect(CH6.carrots).toEqual([9, 4]);
    expect(CH6.radishes).toEqual([8, 8]);
    expect(CH6.ginladi).toEqual([12, 4]);
  });

  it('lands Anjali and Renu on the same number, and keeps the stories within 20', () => {
    expect(CH6.anjali[0] + CH6.anjali[1]).toBe(CH6.renu[0] - CH6.renu[1]);
    const [start, sold, made] = CH6.potter;
    expect(start - sold + made).toBe(11);
    expect(CH6.seats[0] - CH6.seats[1]).toBe(9);
    expect(CH6.toffees[0] - CH6.toffees[1]).toBe(8);
    [CH6.tomatoes, CH6.carrots, CH6.radishes, CH6.ginladi, CH6.ginladi2, CH6.hop, CH6.sapna, CH6.laddoos, CH6.bangles].forEach(([a, b]) =>
      expect(a + b).toBeLessThanOrEqual(20),
    );
  });
});
