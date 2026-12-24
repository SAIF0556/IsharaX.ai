import { describeChapter } from '../../_support/chapterChecks';
import { BIRDBATH_MAX_CM, BIRDBATH_STEPS, CHAPTER_7, RAIN_GOES, REUSE, STORED_BUCKETS, VESSELS, WATER_PLACES, WELL_WAYS } from '@/lineart/lessons/class3/evs/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 3 evs chapter 7 pictures', () => {
  it('rainwater soaks in, collects in puddles or flows away, and gathers in five kinds of places', () => {
    expect(RAIN_GOES).toHaveLength(3);
    expect(WATER_PLACES.map(p => p.en)).toEqual(['Puddles', 'Ponds', 'Lakes', 'Seas', 'Oceans']);
  });

  it('wells use a pulley, a hand pump or an electric pump; Surya and Barkha stored 2 buckets', () => {
    expect(WELL_WAYS).toHaveLength(3);
    expect(STORED_BUCKETS).toBe(2);
  });

  it('the book shows nine vessels; the surahi is clay and the bucket is plastic', () => {
    expect(VESSELS).toHaveLength(9);
    expect(VESSELS.find(v => v.kind === 'surahi')?.material.en).toBe('Clay');
    expect(VESSELS.find(v => v.kind === 'bucket')?.material.en).toBe('Plastic');
  });

  it('used water can water plants or flush toilets; a birdbath is under 10 cm deep, cleaned twice a week', () => {
    expect(REUSE).toHaveLength(2);
    expect(BIRDBATH_MAX_CM).toBe(10);
    expect(BIRDBATH_STEPS[4]?.en).toBe('Clean it twice a week');
  });
});
