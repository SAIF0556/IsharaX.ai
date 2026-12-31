import { describeChapter } from '../../_support/chapterChecks';
import {
  BHAR,
  CHAPTER_3,
  CLOTHES,
  COLD_WORDS,
  FINGERS,
  FINGERS_EACH,
  FULL_MOON,
  HANDS,
  KINDS,
  NEW_MOON,
  NOT_COLD,
  PHASES,
  SENTENCE,
  TWICE,
  doubled,
  kindOf,
  litPart,
} from '@/lineart/lessons/class5/hindi/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 5 hindi chapter 3 pictures', () => {
  it('runs the moon from no moon to full moon and back', () => {
    expect(PHASES[0]).toBe(0);
    expect(PHASES).toContain(0.5);
    expect(litPart(0)).toBeCloseTo(0);
    expect(litPart(0.5)).toBeCloseTo(1);
    expect(litPart(0.25)).toBeCloseTo(0.5);
    expect(NEW_MOON).toBe('अमावस्या');
    expect(FULL_MOON).toBe('पूर्णिमा');
  });

  it('grows night by night up to the full moon', () => {
    const waxing = PHASES.filter(f => f <= 0.5).map(litPart);
    waxing.slice(1).forEach((lit, i) => expect(lit).toBeGreaterThan(waxing[i] ?? 0));
  });

  it('keeps the hired kurta out of the cold words', () => {
    expect(COLD_WORDS).toHaveLength(3);
    expect(COLD_WORDS).not.toContain(NOT_COLD);
  });

  it('dresses the moon for the season', () => {
    expect(CLOTHES.winter).toContain('स्वेटर');
    expect(CLOTHES.rain).toContain('छाता');
    expect(CLOTHES.summer).not.toContain('स्वेटर');
  });

  it('uses भर in every phrase', () => {
    BHAR.forEach(p => expect(p.phrase).toContain('भर'));
  });

  it('doubles words with a hyphen', () => {
    expect(doubled('जल्दी')).toBe('जल्दी-जल्दी');
    TWICE.filter(t => t.once !== 'ठिठुरकर').forEach(t => expect(doubled(t.once)).toBe(t.twice));
  });

  it('names the kind of each word in the sentence', () => {
    expect(KINDS).toHaveLength(4);
    expect(kindOf('मुझे')).toBe('सर्वनाम');
    expect(kindOf('झिंगोला')).toBe('संज्ञा');
    expect(new Set(SENTENCE.map(s => s.kind)).size).toBe(4);
    expect(() => kindOf('चाँद')).toThrow();
  });

  it('counts ten fingers on two hands', () => {
    expect(HANDS * FINGERS_EACH).toBe(FINGERS);
    expect(FINGERS).toBe(10);
  });
});
