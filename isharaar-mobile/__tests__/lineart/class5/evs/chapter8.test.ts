import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_8,
  EMBROIDERY,
  HANDLOOM_LAKH,
  NATURAL_FIBRES,
  SILK_CYCLE,
  SYNTHETIC_FIBRES,
  WEAVING_YEARS_AGO,
} from '@/lineart/lessons/class5/evs/ch8';

describeChapter(CHAPTER_8);

describe('Class 5 EVS chapter 8 facts', () => {
  it('keeps the book numbers', () => {
    expect(WEAVING_YEARS_AGO).toBe(4000);
    expect(HANDLOOM_LAKH).toBe(45);
  });
  it('lists natural and synthetic fibres without overlap', () => {
    const natural = NATURAL_FIBRES.map(f => f.en);
    expect(natural).toContain('Silk');
    SYNTHETIC_FIBRES.forEach(f => expect(natural).not.toContain(f.en));
  });
  it('runs the silk moth cycle from eggs to moth', () => {
    expect(SILK_CYCLE.map(s => s.en)).toEqual(['Eggs', 'Caterpillar', 'Cocoon', 'Moth']);
  });
  it('places eight embroideries, with Phulkari in Punjab', () => {
    expect(EMBROIDERY).toHaveLength(8);
    expect(EMBROIDERY[4].name.en).toBe('Phulkari');
    expect(EMBROIDERY[4].place.en).toBe('Punjab');
  });
});
