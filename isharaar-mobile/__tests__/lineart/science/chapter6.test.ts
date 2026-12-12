import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_6, MATERIALS } from '@/lineart/lessons/science/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the science chapter 6 pictures', () => {
  it('lets only sugar and salt dissolve (activity 6.7)', () => {
    expect(MATERIALS.dissolves.filter(m => m.dissolves).map(m => m.name.en)).toEqual(['Sugar', 'Salt']);
  });

  it('classes glass and water as transparent, butter paper and frosted glass as translucent, wood as opaque', () => {
    const kind = (en: string) => MATERIALS.light.find(m => m.name.en === en)?.kind;
    expect(kind('Glass')).toBe('transparent');
    expect(kind('Water')).toBe('transparent');
    expect(kind('Butter paper')).toBe('translucent');
    expect(kind('Frosted glass')).toBe('translucent');
    expect(kind('Wood')).toBe('opaque');
  });

  it('keeps the units: g, kg for mass; mL, L for volume; 1 m3 = 1000 L', () => {
    expect([...MATERIALS.massUnits]).toEqual(['g', 'kg']);
    expect([...MATERIALS.volumeUnits]).toEqual(['mL', 'L']);
    expect(MATERIALS.litresPerCubicMetre).toBe(1000);
  });
});
