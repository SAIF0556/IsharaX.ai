import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_9, DESERT_ANIMALS, DESERT_PLANTS, FOODS, MOUNTAIN_TREES, RATH_DEITIES, SEA_LIFE, TRIPS } from '@/lineart/lessons/class4/evs/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 4 evs chapter 9 pictures', () => {
  it('four friends visit four kinds of land', () => {
    expect(TRIPS.map(t => t.land.en)).toEqual(['Plains', 'Desert', 'Coast', 'Mountains']);
    expect(FOODS).toHaveLength(4);
    expect(FOODS[0].food.map(f => f.en)).toContain('Lassi');
  });

  it('desert plants and animals follow the book', () => {
    expect(DESERT_PLANTS.map(p => p.en)).toEqual(['Cactus', 'Khejri', 'Babool']);
    expect(DESERT_ANIMALS.map(a => a.en)).toEqual(['Camel', 'Lizard', 'Wild cat', 'Python', 'Eagle']);
  });

  it('coast and mountains follow the book', () => {
    expect(RATH_DEITIES).toHaveLength(3);
    expect(SEA_LIFE).toHaveLength(6);
    expect(MOUNTAIN_TREES.map(t => t.en)).toEqual(['Oak', 'Pine', 'Walnut', 'Chestnut']);
  });
});
