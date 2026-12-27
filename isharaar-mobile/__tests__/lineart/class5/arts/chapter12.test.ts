import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_12, EKTARA_STEPS, FAMILIES, FAMILY_ORDER, RUDRAVEENA_FACTS, SANTOOR, STICK_INCHES, WIRE_INCHES } from '@/lineart/lessons/class5/arts/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 5 arts chapter 12 pictures', () => {
  it('names the four families with their Sanskrit names', () => {
    expect(FAMILY_ORDER.map(f => FAMILIES[f].vadya.en)).toEqual(['tata vadya', 'sushira vadya', 'avanaddha vadya', 'ghana vadya']);
  });

  it('keeps the book’s rudraveena and santoor facts', () => {
    expect(RUDRAVEENA_FACTS.resonators).toBe(2);
    expect(SANTOOR.strings).toBe(100);
    expect(SANTOOR.mallets).toBe(2);
    expect(SANTOOR.shape.en).toBe('Trapezoid');
    expect(SANTOOR.from.en).toBe('Kashmir');
  });

  it('uses the book’s ektara lengths and five making steps', () => {
    expect([STICK_INCHES, WIRE_INCHES]).toEqual([12, 15]);
    expect(EKTARA_STEPS).toHaveLength(5);
  });
});
