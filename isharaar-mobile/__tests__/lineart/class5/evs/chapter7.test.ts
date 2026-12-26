import { describeChapter } from '../../_support/chapterChecks';
import { CHAINS, CHAPTER_7, ENERGY_DOES, SAFETY, SOURCES } from '@/lineart/lessons/class5/evs/ch7';

describeChapter(CHAPTER_7);

describe('Class 5 EVS chapter 7 facts', () => {
  it('names four things energy does and six sources', () => {
    expect(ENERGY_DOES).toHaveLength(4);
    expect(SOURCES.map(s => s.en)).toEqual(['Sun', 'Wind', 'Water', 'Food', 'Fuel', 'Electricity']);
  });
  it('pairs the Sun with heat and drying clothes', () => {
    expect(CHAINS[0].source.en).toBe('Sun');
    expect(CHAINS[0].type.en).toBe('Heat');
    expect(CHAINS[0].use.en).toBe('Dries clothes');
  });
  it('keeps five electrical safety rules, ending with telling an adult', () => {
    expect(SAFETY).toHaveLength(5);
    expect(SAFETY[4].en).toContain('adult');
  });
});
