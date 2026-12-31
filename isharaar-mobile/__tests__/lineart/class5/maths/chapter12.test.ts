import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_12,
  ELAPSED,
  FORMATS,
  HM_TO_MIN,
  MATCH_TIMES,
  MIN_TO_HM,
  MS_TO_SEC,
  PAINT,
  PROBLEMS,
  RACE,
  RAGHAV,
  SEC_TO_MS,
  dur,
  minSec,
  time12,
  time24,
  toMin,
} from '@/lineart/lessons/class5/maths/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 5 maths chapter 12 pictures', () => {
  it('race: 1 min 55, 56, 57 sec; 1 min = 60 sec (p. 156-157)', () => {
    expect(RACE.map(s => minSec(s).en)).toEqual(['1 min 55 sec', '1 min 56 sec', '1 min 57 sec']);
  });

  it('elapsed times: 27 min, 5 h, 2 h 15 min (p. 155)', () => {
    expect(ELAPSED.map(([a, b]) => dur(b - a).en)).toEqual(['27 min', '5 h', '2 h 15 min']);
  });

  it('painting: Rani longest, Raghav least (p. 155)', () => {
    const sorted = [...PAINT].sort((p, q) => q.min - p.min).map(p => p.name.en);
    expect(sorted).toEqual(['Rani', 'Ritu', 'Raghav']);
  });

  it('12-hour to 24-hour (p. 155-156)', () => {
    expect(FORMATS.map(m => time12(m).en)).toEqual(['05:30 a.m.', '08:35 a.m.', '11:55 a.m.', '02:30 p.m.', '05:30 p.m.', '09:35 p.m.']);
    expect(FORMATS.map(m => time24(m).en)).toEqual(['05:30 hours', '08:35 hours', '11:55 hours', '14:30 hours', '17:30 hours', '21:35 hours']);
    expect(MATCH_TIMES.map(m => [time12(m).en, time24(m).en])).toContainEqual(['08:45 p.m.', '20:45 hours']);
    expect(time12(toMin(14, 30)).hi).toBe('अपराह्न 02:30');
  });

  it('conversions (p. 161-162)', () => {
    expect(HM_TO_MIN.map(([h, m]) => toMin(h, m))).toEqual([70, 165, 195, 260]);
    expect(MIN_TO_HM.map(m => dur(m).en)).toEqual(['1 h 15 min', '2 h 30 min', '3 h 40 min', '6 h 30 min']);
    expect(SEC_TO_MS.map(s => minSec(s).en)).toEqual(['5 min 20 sec', '3 min 45 sec', '11 min 40 sec', '16 min 40 sec']);
    expect(MS_TO_SEC.map(([m, s]) => toMin(m, s))).toEqual([613, 248, 940]);
  });

  it('word problems (p. 162-163)', () => {
    const P = PROBLEMS;
    expect(dur(RAGHAV.subjects * RAGHAV.each).en).toBe('3 h 20 min');
    expect(dur(P.raghu.to - P.raghu.from).en).toBe('1 h 5 min');
    expect(time12(P.jyoti.start + P.jyoti.took).en).toBe('08:00 p.m.');
    expect(time12(P.ragini.end - P.ragini.took).en).toBe('08:30 p.m.');
    expect(time12(P.picnic.start + P.picnic.took).en).toBe('12:40 p.m.');
    expect(time12(P.raji.start + P.raji.took).en).toBe('07:30 p.m.');
    expect(time12(P.alya.start + P.alya.took).en).toBe('06:40 p.m.');
    expect(time12(P.lunch.start + P.lunch.took).en).toBe('01:05 p.m.');
    expect(time12(P.night.start + P.night.took).en).toBe('05:00 a.m.');
  });
});
