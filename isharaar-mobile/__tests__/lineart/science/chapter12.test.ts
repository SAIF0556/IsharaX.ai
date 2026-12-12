import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_12, FACTS, HALLEY, PLANETS } from '@/lineart/lessons/science/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the science chapter 12 pictures', () => {
  it('lists the eight planets in the book order, four inner and four outer', () => {
    expect(PLANETS.map(p => p.name.hi)).toEqual(['बुध', 'शुक्र', 'पृथ्वी', 'मंगल', 'बृहस्पति', 'शनि', 'यूरेनस', 'वरुण']);
    expect(PLANETS.filter(p => p.inner)).toHaveLength(4);
  });

  it('uses the numbers the book gives', () => {
    expect(FACTS.constellations).toBe(88);
    expect(FACTS.moonOrbitDays).toBe(27);
    expect(FACTS.moonDistanceKm).toBe(384000);
    expect(FACTS.chandrayaan3.day).toBe(23);
  });

  it('works out the next return of Halley’s comet', () => {
    expect(HALLEY.next).toBe(2062);
  });
});
