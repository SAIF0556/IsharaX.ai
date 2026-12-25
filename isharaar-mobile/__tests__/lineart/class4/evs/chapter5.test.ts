import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_5, COOKING, FOOD_GROUPS, HONEY_LABEL, JUNK, MILLET_ROTI, PLATE_PARTS, TASTES, TASTE_EXAMPLES, UGADI_STATES, WATER_OUT } from '@/lineart/lessons/class4/evs/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 4 evs chapter 5 pictures', () => {
  it('Ugadi Pachadi has six tastes and comes from three states', () => {
    expect(TASTES.map(t => t.en)).toEqual(['Sweet', 'Sour', 'Salty', 'Pungent', 'Bitter', 'Astringent']);
    expect(UGADI_STATES.map(s => s.en)).toEqual(['Andhra Pradesh', 'Karnataka', 'Telangana']);
    expect(TASTE_EXAMPLES.map(e => `${e.food.en}:${e.taste.en}`)).toEqual(['Jaggery:Sweet', 'Tamarind:Sour', 'Green chilli:Pungent']);
  });

  it('grandmother ate jowar and bajra in winter and jau in summer', () => {
    expect(MILLET_ROTI.winter.map(m => m.en)).toEqual(['Jowar', 'Bajra']);
    expect(MILLET_ROTI.summer.en).toBe('Jau');
  });

  it('three food groups, and a balanced plate with protective foods the most', () => {
    expect(FOOD_GROUPS.map(g => g.group.en)).toEqual(['Energy-giving', 'Body-building', 'Protective']);
    expect(PLATE_PARTS[0].group.en).toBe('Protective');
    expect(PLATE_PARTS.map(p => p.parts)).toEqual([3, 2, 1]);
    expect(JUNK).toHaveLength(4);
  });

  it('water, cooking methods and the honey label follow the book', () => {
    expect(WATER_OUT.map(w => w.en)).toEqual(['Urine', 'Sweat', 'Faeces']);
    expect(COOKING).toHaveLength(6);
    expect(COOKING[0].en).toBe('Steaming');
    expect([HONEY_LABEL.netGrams, HONEY_LABEL.packed, HONEY_LABEL.bestBefore]).toEqual([400, '08.03.2025', '07.03.2026']);
  });
});
