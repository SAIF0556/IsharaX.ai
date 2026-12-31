import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_8, CHHAPPAN_BHOG, FROM_ANIMALS, GRAINS, LASSI, PLANT_PARTS, SHIRIN_AT_FIRST, SIX_TASTES, SUMMER_DRINKS, SUMMER_FOOD, WINTER_FOOD } from '@/lineart/lessons/class3/evs/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 3 evs chapter 8 pictures', () => {
  it('chhappan bhog has 56 foods and six tastes', () => {
    expect(CHHAPPAN_BHOG).toBe(56);
    expect(SIX_TASTES.map(t => t.en)).toEqual(['Sweet', 'Spicy', 'Astringent', 'Sour', 'Salty', 'Bitter']);
  });

  it('Shirin ate only rice and potatoes; the champion named five grains', () => {
    expect(SHIRIN_AT_FIRST.map(f => f.en)).toEqual(['Rice', 'Potatoes']);
    expect(GRAINS.map(g => g.en)).toEqual(['Rice', 'Ragi', 'Jowar', 'Wheat', 'Bajra']);
  });

  it('mangoes are summer food and apples winter food; six summer drinks', () => {
    expect(SUMMER_FOOD.map(f => f.en)).toContain('Mangoes');
    expect(WINTER_FOOD.map(f => f.en)).toContain('Apples');
    expect(SUMMER_DRINKS).toHaveLength(6);
  });

  it('we eat five plant parts; carrot is a root and potato a stem', () => {
    expect(PLANT_PARTS.map(p => p.part)).toEqual(['leaves', 'fruits', 'roots', 'stems', 'seeds']);
    expect(PLANT_PARTS.find(p => p.part === 'roots')?.foods.map(f => f.name.en)).toContain('Carrot');
    expect(PLANT_PARTS.find(p => p.part === 'stems')?.foods.map(f => f.name.en)).toContain('Potato');
  });

  it('eight foods come from animals; lassi is curd and sugar', () => {
    expect(FROM_ANIMALS).toHaveLength(8);
    expect(LASSI.animal.en).toBe('Curd');
    expect(LASSI.plant.en).toBe('Sugar');
  });
});
