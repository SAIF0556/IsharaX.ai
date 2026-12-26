import { describeChapter } from '../../_support/chapterChecks';
import { BIN_ITEMS, BIN_NAMES, CHAPTER_12, CLEANLINESS_DAY, EVERYDAY_WASTE, MOTTO, PLACES_OF_PRIDE } from '@/lineart/lessons/class3/evs/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 3 evs chapter 12 pictures', () => {
  it('National Cleanliness Day is 30 January', () => {
    expect(CLEANLINESS_DAY.en).toBe('30 January');
  });

  it('the book lists eight kinds of everyday waste', () => {
    expect(EVERYDAY_WASTE).toHaveLength(8);
    expect(EVERYDAY_WASTE.map(w => w.en)).toContain('Old batteries');
  });

  it('Silluk, Chhota Narena, Indore and Mysuru manage waste well', () => {
    expect(PLACES_OF_PRIDE.map(p => p.en)).toEqual(['Silluk, Arunachal Pradesh', 'Chhota Narena', 'Indore', 'Mysuru']);
  });

  it('things that rot go green; metal, glass, plastic and paper go blue', () => {
    const inBin = (b: string) => BIN_ITEMS.filter(i => i.bin === b).map(i => i.item.en);
    expect(inBin('green')).toEqual(['Dried leaves', 'Fruit peels', 'Vegetable waste', 'Egg shells']);
    expect(inBin('blue')).toEqual(['Metal', 'Glass', 'Plastic', 'Paper']);
    expect(BIN_NAMES.blue.hi).toBe('नीला कूड़ेदान');
  });

  it('the motto is "Want not, waste not"', () => {
    expect(MOTTO.en).toBe('Want not, waste not');
  });
});
