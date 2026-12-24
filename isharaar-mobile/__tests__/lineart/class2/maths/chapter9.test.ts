import { describeChapter } from '../../_support/chapterChecks';
import {
  ALMIRAH,
  BLACKBOARD,
  CHAPTER_9,
  DAYS_IN_WEEK,
  DESKS,
  FESTIVALS,
  GARGI,
  SUNRISE,
  TRIP,
  YEAR,
  around,
  daysIn,
  dirFrom,
  hourAfter,
  hoursBetween,
  seasonOf,
  sundays,
  walk,
  weekday,
} from '@/lineart/lessons/class2/maths/ch9';

describeChapter(CHAPTER_9);

const desk = (name: string) => DESKS[name] ?? { col: 0, row: 0 };

describe('the facts behind the class 2 maths chapter 9 pictures', () => {
  it('fills the book table of days from the 2023 calendar', () => {
    const months = (n: number) => Array.from({ length: 12 }, (_, m) => m).filter(m => daysIn(YEAR, m) === n);
    expect(months(31)).toEqual([0, 2, 4, 6, 7, 9, 11]);
    expect(months(30)).toEqual([3, 5, 8, 10]);
    expect(months(28)).toEqual([1]);
    // February is not the same every year.
    expect(daysIn(2024, 1)).toBe(29);
    expect(DAYS_IN_WEEK).toBe(7);
    expect(daysIn(YEAR, 2) + daysIn(YEAR, 3)).toBe(61);
  });

  it('finds the Sundays the book calendar shows', () => {
    // The book's calendar: 1 January 2023 is a Sunday and 1 April a Saturday.
    expect(weekday(YEAR, 0, 1)).toBe(0);
    expect(weekday(YEAR, 3, 1)).toBe(6);
    expect(sundays(YEAR, 3)).toEqual([2, 9, 16, 23, 30]);
    const fiveSundays = Array.from({ length: 12 }, (_, m) => m).filter(m => sundays(YEAR, m).length === 5);
    expect(fiveSundays).toEqual([0, 3, 6, 9, 11]);
  });

  it("counts the hours of the family's trips and Gargi's day", () => {
    expect(hoursBetween(TRIP.hills.from, TRIP.hills.to)).toBe(6);
    expect(hourAfter(TRIP.fort.from, TRIP.fort.hours)).toBe(5);
    expect(hoursBetween(TRIP.fort.from, hourAfter(TRIP.fort.from, TRIP.fort.hours))).toBe(8);
    expect(GARGI.map(g => g.hour)).toEqual([6, 7, 8, 10, 1, 2, 4, 9]);
    expect(hoursBetween(8, 1)).toBe(5);
  });

  it('turns the directions round and reads the classroom map', () => {
    expect(SUNRISE).toBe('east');
    expect(around('east')).toEqual({ left: 'north', right: 'south', back: 'west' });
    expect(around('north').right).toBe('east');
    expect(dirFrom(desk('Sarah'), desk('Haneet'))).toBe('east');
    expect(dirFrom(desk('Ali'), ALMIRAH)).toBe('west');
    expect(dirFrom(desk('Sarah'), desk('Anil'))).toBe('north');
    expect(walk(desk('Mira'), BLACKBOARD)).toEqual(['north', 'east']);
  });

  it('keeps the festivals in the seasons both books give them', () => {
    expect(seasonOf('Holi')).toBe('spring');
    expect(seasonOf('Raksha Bandhan')).toBe('rainy');
    expect(seasonOf('Dussehra')).toBe('autumn');
    expect(seasonOf('Christmas')).toBe('winter');
    expect(seasonOf('Buddha Purnima')).toBe('summer');
    const all = Object.values(FESTIVALS).flat().map(f => f.en);
    expect(new Set(all).size).toBe(all.length);
  });
});
