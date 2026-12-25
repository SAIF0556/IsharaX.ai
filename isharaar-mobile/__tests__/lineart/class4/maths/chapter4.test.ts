import { describeChapter } from '../../_support/chapterChecks';
import { REGROUP_ROUNDS } from '@/chapterGames/class4/maths/ch4';
import {
  BETWEEN_7000_8000,
  CHAPTER_4,
  DONATIONS,
  PEAKS,
  REGROUP,
  RUNS,
  SLIDER,
  SLOTS,
  THREE_SEVEN,
  expanded,
  fromPlaces,
  toThousand,
} from '@/lineart/lessons/class4/maths/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 4 maths chapter 4 pictures', () => {
  it('reads the langar donations and time slots (pp. 39-40)', () => {
    expect(DONATIONS.map(x => x.value)).toEqual([74, 93, 50, 322]);
    expect(Math.max(...SLOTS)).toBe(508);
    expect(Math.min(...SLOTS)).toBe(52);
  });

  it('makes the 3-digit numbers from 3 and 7 (p. 41)', () => {
    expect(THREE_SEVEN).toHaveLength(8);
    expect(Math.min(...THREE_SEVEN)).toBe(333);
    expect(Math.max(...THREE_SEVEN)).toBe(777);
  });

  it('breaks up and regroups as the book does (pp. 47-50)', () => {
    expect([900, 800, 850, 760].map(toThousand)).toEqual([100, 200, 150, 240]);
    expect(REGROUP.map(r => fromPlaces(r.th, r.h, r.t, r.o))).toEqual([37, 124, 234, 337]);
    expect(REGROUP_ROUNDS.map(r => fromPlaces(0, 0, r.t, r.o))).toEqual([101, 173, 352, 200, 82, 52]);
  });

  it('writes numbers beyond 1000 (pp. 51-56)', () => {
    expect(expanded(3452)).toEqual([3000, 400, 50, 2]);
    expect(expanded(4085)).toEqual([4000, 80, 5]);
    expect(fromPlaces(7, 0, 2, 4)).toBe(7024);
    expect(fromPlaces(5, 6, 0, 3)).toBe(5603);
    expect(SLIDER.map(s => s.from + s.by)).toEqual([1896, 2795, 3367, 5638, 6507]);
  });

  it('compares and orders (pp. 57-61)', () => {
    expect([...RUNS].sort((a, b) => a.runs - b.runs).map(r => r.runs)).toEqual([4064, 4814, 5114, 6002, 7805]);
    expect([...PEAKS].sort((a, b) => b.m - a.m)[0]?.m).toBe(8611);
    expect(BETWEEN_7000_8000).toBe(999);
  });
});
