import { describeChapter } from '../../_support/chapterChecks';
import { ampm, daysIn, digital, toMin, weekday } from '@/lineart/gen/class4/maths/ch8to14-kit';
import {
  CHAPTER_12,
  CHECK_TIMES,
  FIFTEENTHS,
  HOMEWORK,
  LEAP_ROW,
  MILK,
  STORY,
  TABLE_TIMES,
  ageGap,
  akiraTimes,
  akiraTotal,
  birthday,
  CHOTU,
  dayHours,
  daysInYear,
  ddmmyyyy,
  LAALI,
  nextMondays,
  nightHours,
  packetAge,
  rightRead,
  safeFor,
  swapped,
} from '@/lineart/lessons/class4/maths/ch12';

describeChapter(CHAPTER_12);

describe('class 4 maths chapter 12: the book’s answers, worked out in code', () => {
  it('counts the days in February and finds the leap years (p. 176)', () => {
    expect([daysIn(2024, 2), daysIn(2025, 2)]).toEqual([29, 28]);
    expect(LEAP_ROW.filter(y => daysIn(y, 2) === 29)).toEqual([2016, 2020, 2024, 2028, 2032, 2036]);
    expect(daysInYear(2024)).toBe(366);
    expect([weekday(2024, 2, 1), weekday(2025, 2, 1)]).toEqual([4, 6]);
  });

  it('finds the days of the week (p. 176-177)', () => {
    expect(weekday(2024, 7, 1)).toBe(1);
    expect(nextMondays).toEqual([8, 15]);
    expect(FIFTEENTHS.map(([y, m, d]) => weekday(y, m, d))).toEqual([1, 4, 0, 2]);
  });

  it('works out ages and birthdays (p. 176)', () => {
    expect(ageGap).toEqual({ months: 65, days: 0 });
    expect(ddmmyyyy(birthday(LAALI, 5))).toBe('04/07/2019');
    expect(ddmmyyyy(birthday(CHOTU, 10))).toBe('04/12/2029');
    expect([packetAge, safeFor]).toEqual([
      { months: 3, days: 5 },
      { months: 5, days: 25 },
    ]);
  });

  it('adds up the doctor’s day (p. 178)', () => {
    expect([dayHours, nightHours, dayHours + nightHours]).toEqual([12, 12, 24]);
  });

  it('fills the AM / PM and digital clock table (p. 180)', () => {
    expect(TABLE_TIMES.map(digital)).toEqual(['00:00', '1:00', '3:00', '7:15', '9:45', '11:20', '12:00', '13:00', '15:00', '17:20', '20:00', '23:45']);
    expect(TABLE_TIMES.map(t => ampm(t).en)).toEqual(['12:00 AM', '1:00 AM', '3:00 AM', '7:15 AM', '9:45 AM', '11:20 AM', '12:00 PM', '1:00 PM', '3:00 PM', '5:20 PM', '8:00 PM', '11:45 PM']);
  });

  it('adds minutes (p. 181-182)', () => {
    expect(MILK.back - MILK.leaves).toBe(15);
    expect(ampm(HOMEWORK.start + HOMEWORK.takes).en).toBe('10:45 AM');
    expect(ampm(STORY.start + STORY.takes).en).toBe('5:00 PM');
    expect(akiraTimes.map(t => ampm(t).en)).toEqual(['8:00 AM', '8:15 AM', '8:30 AM', '8:50 AM', '9:00 AM']);
    expect(akiraTotal).toBe(60);
    expect(toMin(9) - toMin(8)).toBe(akiraTotal);
  });

  it('reads the clocks like Rani and Raghav (p. 183)', () => {
    expect(CHECK_TIMES.map(rightRead)).toEqual(['04:00', '05:35', '07:15']);
    expect(CHECK_TIMES.map(swapped)).toEqual(['12:20', '07:25', '03:35']);
  });
});
