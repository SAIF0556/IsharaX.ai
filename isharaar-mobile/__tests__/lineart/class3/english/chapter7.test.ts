import { describeChapter } from '../../_support/chapterChecks';
import { ANIMAL_PAIRS, BLENDS, blendOf, CHAPTER_7, FLOATS, KHICHDI, restY, ROUND } from '@/lineart/lessons/class3/english/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 3 english chapter 7 pictures', () => {
  it('floats light things on top and sinks heavy ones to the bottom', () => {
    expect(FLOATS.filter(f => f.floats).map(f => f.thing)).toEqual(['paper', 'leaf', 'pencil', 'feather']);
    expect(restY(true)).toBeLessThan(restY(false));
  });

  it('keeps the blends, the animal pairs and the round things', () => {
    BLENDS.forEach(b => expect(blendOf(b.word)).toBe(b.blend));
    expect(ANIMAL_PAIRS.map(p => p.she)).toEqual(['hen', 'lioness', 'peahen', 'mare', 'cow', 'duck']);
    expect(ROUND.filter(r => r.eat)).toHaveLength(4);
  });

  it('lists seven khichdi names with their states', () => {
    expect(KHICHDI).toHaveLength(7);
    expect(KHICHDI.find(([d]) => d === 'Kichuri')?.[1]).toBe('West Bengal');
  });
});
