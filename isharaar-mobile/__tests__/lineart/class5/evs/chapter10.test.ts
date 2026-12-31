import { describeChapter } from '../../_support/chapterChecks';
import {
  ADDRESS_LEVELS,
  BRAZIL_BREEDS,
  CHAPTER_10,
  CHILLI_YEARS_AGO,
  DIGIPIN_CHARS,
  FROM_INDIA,
  TO_INDIA,
  YOGA_DAY_YEAR,
  YOGA_YEARS,
} from '@/lineart/lessons/class5/evs/ch10';

describeChapter(CHAPTER_10);

describe('Class 5 EVS chapter 10 facts', () => {
  it('keeps the book numbers', () => {
    expect(YOGA_YEARS).toBe(3000);
    expect(YOGA_DAY_YEAR).toBe(2014);
    expect(CHILLI_YEARS_AGO).toEqual([400, 500]);
    expect(DIGIPIN_CHARS).toBe(10);
  });
  it('names the three Indian cow breeds in Brazil', () => {
    expect(BRAZIL_BREEDS.map(b => b.en)).toEqual(['Gir', 'Kankrej', 'Ongole']);
  });
  it('keeps journeys pointing the right way', () => {
    expect(TO_INDIA[0].thing.en).toBe('Chilli');
    expect(TO_INDIA[1].from.en).toBe('Mexico');
    expect(FROM_INDIA[0].thing.en).toBe('Yoga');
  });
  it('builds an address from house to planet', () => {
    expect(ADDRESS_LEVELS[0].en).toBe('House');
    expect(ADDRESS_LEVELS[6].en).toBe('Planet Earth');
  });
});
