import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_3, EVEREST, EVEREST_TEXT, FESTIVAL_FOOD, FILL_INS, GARDEN_FLOWERS, NEW_FLOWER, RISHI, ROAD_SIGNS, SEASONS } from '@/lineart/lessons/class3/evs/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 3 evs chapter 3 pictures', () => {
  it('Rishi from Jammu visits Mama, Mami and his two cousins', () => {
    expect(RISHI.from.en).toBe('Jammu');
    expect(RISHI.cousins.map(c => c.en)).toEqual(['Chiya', 'Nonikaa']);
  });

  it('draws the six road signboards of the activity, three "no" signs and three warnings', () => {
    expect(ROAD_SIGNS).toHaveLength(6);
    expect(ROAD_SIGNS.filter(s => s.no).map(s => s.name.en)).toEqual(['No Parking', 'No Horn Please', 'No U-Turn']);
  });

  it('knows rose, marigold and hibiscus; the tulip is new', () => {
    expect(GARDEN_FLOWERS.map(f => f.en)).toEqual(['Rose', 'Marigold', 'Hibiscus']);
    expect(NEW_FLOWER.en).toBe('Tulip');
  });

  it('pairs seven foods with seven festivals, thekua with Chhath Puja first', () => {
    expect(FESTIVAL_FOOD).toHaveLength(7);
    expect(FESTIVAL_FOOD[0]?.food.en).toBe('Thekua');
    expect(FESTIVAL_FOOD[0]?.festival.en).toBe('Chhath Puja');
    expect(new Set(FESTIVAL_FOOD.map(f => f.festival.en)).size).toBe(7);
  });

  it('names four seasons and Mount Everest at about 8,848 m in Nepal', () => {
    expect(SEASONS.map(s => s.en)).toEqual(['Spring', 'Summer', 'Monsoon', 'Winter']);
    expect(EVEREST.metres).toBe(8848);
    expect(EVEREST_TEXT).toBe('8,848');
    expect(EVEREST.country.en).toBe('Nepal');
  });

  it("keeps the book's five fill-in answers", () => {
    expect(Object.values(FILL_INS).map(f => f.en)).toEqual(['mountains', 'hairpin', 'mud', 'buransh', 'haakh']);
  });
});
