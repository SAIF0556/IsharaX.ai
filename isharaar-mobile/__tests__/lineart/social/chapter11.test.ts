import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_11, FACTS, KAUTILYA, TIERS, womenSeats } from '@/lineart/lessons/social/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the social chapter 11 pictures', () => {
  it('uses the book’s numbers', () => {
    expect(FACTS.india).toEqual({ villages: 600000, towns: 8000, citiesOver: 4000, billion: 1.4 });
    expect(FACTS.rural).toEqual({ part: 2, of: 3 });
    expect(FACTS.laxmanpur).toEqual({ houses: 200, people: 700 });
    expect(FACTS.kamble).toEqual({ year: 2017, beat: 6 });
    expect(FACTS.pawar.padmaShri).toBe(2020);
    expect(FACTS.balSansad).toEqual({ from: 8, to: 14, award: 2001 });
    expect(FACTS.arthashastra.yearsAgo).toBe(2300);
    expect(TIERS).toHaveLength(FACTS.tiers);
  });

  it('follows Kautilya’s plan of 10, 100, 400 and 800 villages', () => {
    expect(KAUTILYA.map(k => k.villages)).toEqual([10, 100, 400, 800]);
    expect(KAUTILYA[1]!.name.hi).toBe('करवाटिका');
  });

  it('reserves one-third of the seats for women', () => {
    expect(womenSeats(12)).toBe(4);
    expect(womenSeats(9)).toBe(3);
  });

  it('has quick checks in at least a third of the lessons', () => {
    const withCheck = CHAPTER_11.lessons.filter(l => l.steps.some(s => s.check)).length;
    expect(withCheck * 3).toBeGreaterThanOrEqual(CHAPTER_11.lessons.length);
  });
});
