import { describeChapter } from '../_support/chapterChecks';
import {
  ANTARCTICA_INDIA,
  CHAPTER_2,
  COUNTINGS,
  EARTH_PARTS,
  OLYMPIC,
  TSUNAMI,
  continentsBySize,
  indianBases,
  oceansBySize,
  squaresOf,
  tsunamiCountries,
} from '@/lineart/lessons/social/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the chapter 2 pictures', () => {
  it('keeps three parts water to one part land', () => {
    expect(EARTH_PARTS).toEqual({ water: 3, land: 1, of: 4 });
  });

  it('orders the oceans and continents as the book does', () => {
    expect(oceansBySize).toEqual(['pacific', 'atlantic', 'indian', 'southern', 'arctic']);
    expect(continentsBySize[0]).toBe('asia');
    expect(continentsBySize[6]).toBe('australia');
    expect(squaresOf('asia')).toBeGreaterThan(squaresOf('africa'));
  });

  it('counts continents, rings, tsunami countries and Indian bases', () => {
    expect(COUNTINGS).toEqual([4, 5, 6, 7]);
    expect(OLYMPIC).toHaveLength(5);
    expect(TSUNAMI.year).toBe(2004);
    expect(tsunamiCountries).toBe(14);
    expect(indianBases).toBe(3);
    expect(ANTARCTICA_INDIA.firstBase).toBe(1983);
  });
});
