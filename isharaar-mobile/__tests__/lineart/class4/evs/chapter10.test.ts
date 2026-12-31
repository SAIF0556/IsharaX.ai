import { describeChapter } from '../../_support/chapterChecks';
import { CHANDRAYAAN, CHAPTER_10, JANTAR_MANTAR, MOON_FESTIVALS, MOON_SHAPES, SHADOWS, SKY_TIMES } from '@/lineart/lessons/class4/evs/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 4 evs chapter 10 pictures', () => {
  it('the sky and shadows change through the day', () => {
    expect(SKY_TIMES.map(s => s.time.en)).toEqual(['Morning', 'Afternoon', 'Night']);
    expect(SHADOWS.map(s => s.length.en)).toEqual(['Long', 'Short', 'Long']);
  });

  it('Jantar Mantar was built in five cities', () => {
    expect(JANTAR_MANTAR.map(c => c.en)).toEqual(['Jaipur', 'Ujjain', 'Delhi', 'Varanasi', 'Mathura']);
  });

  it('the Moon: four shapes, festivals and Chandrayaan', () => {
    expect(MOON_SHAPES.map(m => m.shape)).toEqual(['full', 'crescent', 'half', 'none']);
    expect(MOON_FESTIVALS[0].moon.en).toBe('No Moon');
    expect(MOON_FESTIVALS).toHaveLength(5);
    expect(CHANDRAYAAN.date).toBe('23 August 2023');
  });
});
