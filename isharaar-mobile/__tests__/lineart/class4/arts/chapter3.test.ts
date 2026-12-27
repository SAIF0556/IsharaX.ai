import { describeChapter } from '../../_support/chapterChecks';
import {
  ANIMAL_PATTERNS,
  CHAPTER_3,
  FISH_KOLAM_STEPS,
  JOBS,
  KOLAM_MATERIALS,
  MOBILE_STEPS,
  REFLECTION_STEPS,
  WATER_LINES,
} from '@/lineart/lessons/class4/arts/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 4 arts chapter 3 pictures', () => {
  it('draws drops, ripples and waves (Activity 3.1)', () => expect(WATER_LINES.map(w => w.name.en)).toEqual(['Drops', 'Ripples', 'Waves']));
  it('gives the fish scales (Activity 3.2)', () => expect(ANIMAL_PATTERNS[0]).toMatchObject({ animal: { en: 'Fish' }, pattern: { en: 'Scales' } }));
  it('keeps the book\u2019s six job ideas (Activity 3.4)', () => {
    expect(JOBS).toHaveLength(6);
    expect(JOBS.find(j => j.job.en === 'Chef')?.animal.en).toBe('Tortoise');
    expect(JOBS.find(j => j.job.en === 'Lawyer')?.animal.en).toBe('Shark');
  });
  it('draws kolams with stone powder, rice flour or chalk (Activity 3.5)', () => expect(KOLAM_MATERIALS.map(m => m.en)).toEqual(['Stone powder', 'Rice flour', 'Chalk']));
  it('has four steps each for a reflection, a fish kolam and a mobile', () => {
    expect(REFLECTION_STEPS).toHaveLength(4);
    expect(FISH_KOLAM_STEPS).toHaveLength(4);
    expect(MOBILE_STEPS).toHaveLength(4);
  });
});
