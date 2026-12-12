import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_6, FACTS, harappanYears, reservoirGap } from '@/lineart/lessons/social/ch6';

describeChapter(CHAPTER_6);

describe('the numbers behind the chapter 6 pictures (book)', () => {
  it('keeps the book numbers', () => {
    expect(harappanYears).toBe(700);
    expect(reservoirGap).toBe(40);
    expect(FACTS.bath.long * FACTS.bath.wide).toBe(84);
    expect(FACTS.lothal).toEqual({ long: 217, wide: 36 });
    expect(FACTS.wells).toBe(700);
  });

  it('pairs each city with the right place', () => {
    const where = (n: string) => FACTS.cities.find(c => c.name.en === n)?.where.en;
    expect(where('Dholavira')).toBe('Gujarat');
    expect(where('Rakhigarhi')).toBe('Haryana');
    expect(where('Kalibangan')).toBe('Rajasthan');
    expect(where('Harappa')).toBe('Punjab (Pakistan)');
    expect(where('Mohenjo-daro')).toBe('Sindh (Pakistan)');
  });
});
