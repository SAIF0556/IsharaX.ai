import { describeChapter } from '../../_support/chapterChecks';
import {
  BINCY,
  BREAKFAST,
  CERTIFICATE_DAY,
  CHAPTER_13,
  HETAL_DAY,
  JULY,
  SEPTEMBER,
  YEAR,
  ageOn,
  birthdayYear,
  datesOn,
  dayName,
  daysIn,
  daysInYear,
  hetalAndBrother,
  minutesBetween,
  monthsOldOn,
  onClock,
  reopens,
  timeWords,
  weekday,
  weeksIn,
} from '@/lineart/lessons/class3/maths/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 3 maths chapter 13 lessons', () => {
  it('works out July 2024 the way the English book asks (p. 166)', () => {
    expect(dayName(YEAR, JULY, 1).en).toBe('Monday');
    expect(datesOn(YEAR, JULY, 0)).toEqual([7, 14, 21, 28]);
    expect(datesOn(YEAR, JULY, 4)).toEqual([4, 11, 18, 25]);
    expect(dayName(YEAR, JULY, 25).en).toBe('Thursday');
    expect(reopens()).toBe(22);
  });

  it('works out September 2024 for the Hindi book (p. 166)', () => {
    expect(dayName(YEAR, SEPTEMBER, 1).en).toBe('Sunday');
    expect(datesOn(YEAR, SEPTEMBER, 0)).toHaveLength(5);
    expect(datesOn(YEAR, SEPTEMBER, 4)).toEqual([5, 12, 19, 26]);
    expect(dayName(YEAR, SEPTEMBER, 25).en).toBe('Wednesday');
  });

  it('knows the year (p. 167): February is short, 365 days are 52 weeks and a day', () => {
    expect([daysIn(2024, 2), daysIn(2025, 2), daysIn(2024, 7)]).toEqual([29, 28, 31]);
    expect([daysInYear(2025), daysInYear(2024), weeksIn(365)]).toEqual([365, 366, 52]);
    expect(weekday(2025, 7, 1)).toBe((weekday(2024, 7, 1) + 1) % 7);
  });

  it('solves the age puzzle (p. 168) and Bincy’s certificate (p. 169)', () => {
    expect(hetalAndBrother()).toEqual({ brother: 10, hetal: 20 });
    expect(BINCY).toEqual({ d: 2, m: 5, y: 2015 });
    expect([ageOn(2025, 5, 2), ageOn(2030, 12, 31), birthdayYear(8), monthsOldOn(2015, 8), CERTIFICATE_DAY - BINCY.d]).toEqual([10, 15, 2023, 3, 16]);
  });

  it('reads the clock (p. 171-172)', () => {
    expect(minutesBetween(BREAKFAST.from, BREAKFAST.to)).toBe(15);
    expect([timeWords(8, 15).en, timeWords(8, 30).en, timeWords(8, 30).hi]).toEqual(['quarter past 8', 'half past 8', 'साढ़े 8']);
    expect(HETAL_DAY.map(a => onClock(a.hour))).toEqual([6, 7, 8, 1, 2, 4, 5, 9]);
  });
});
