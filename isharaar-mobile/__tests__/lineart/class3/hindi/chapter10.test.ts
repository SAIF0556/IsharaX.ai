import { describeChapter } from '../../_support/chapterChecks';
import { commonEnd } from '@/lineart/gen/class3/hindi/ch10to18-kit';
import { BODY_PARTS, CHAPTER_10, ENDING_FAMILIES, FIRST_AID, INDOOR, MATRA_MAGIC, OUTDOOR, magic, sharedEnd } from '@/lineart/lessons/class3/hindi/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 3 hindi chapter 10 pictures', () => {
  it('names the four body parts of the song (page 84)', () => {
    expect(BODY_PARTS).toEqual(['सीना', 'कमर', 'पैर', 'पीठ']);
  });

  it('gives every family a real shared ending (page 86)', () => {
    ENDING_FAMILIES.forEach(f => expect(sharedEnd(f).length).toBeGreaterThan(0));
    expect(ENDING_FAMILIES.map(sharedEnd)).toEqual(['कड़', 'ाओ', 'लने', 'ारे']);
    expect(commonEnd('अकड़', 'पकड़')).toBe('कड़');
  });

  it('does the matra magic of page 86', () => {
    expect(MATRA_MAGIC.map(magic)).toEqual(['भर', 'कम', 'बस', 'मेल', 'यह']);
  });

  it('sorts the twelve games of page 87 once each', () => {
    expect(INDOOR.length + OUTDOOR.length).toBe(12);
    expect(new Set([...INDOOR, ...OUTDOOR]).size).toBe(12);
    expect(FIRST_AID.slice(0, 2)).toEqual(['रुई', 'पट्टी']);
  });
});
