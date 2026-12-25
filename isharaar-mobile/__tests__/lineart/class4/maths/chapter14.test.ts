import { describeChapter } from '../../_support/chapterChecks';
import {
  BEST_DAY,
  BOYS_MOST,
  CHAATS,
  CHAPTER_14,
  CLASS_SIZE,
  COUNTS,
  DAY_TOTALS,
  GOLAS,
  GOLA_TOTALS,
  LEAST_GOLA,
  MANY_ANSWERS,
  MOST_GOLA,
  MOST_SANDWICH_DAY,
  ONE_ANSWER,
  RESPONSES,
  SANDWICHES,
  SUBJECTS,
  TOTAL_CHAATS,
  TOTAL_SANDWICHES,
  countOf,
  leastLiked,
  mostLiked,
  playBoth,
  playsChess,
  playsCricket,
} from '@/lineart/lessons/class4/maths/ch14';

describeChapter(CHAPTER_14);

describe('class 4 maths chapter 14: the book’s answers, worked out in code', () => {
  it('counts the 45 subject answers (p. 204-205)', () => {
    expect(RESPONSES).toHaveLength(CLASS_SIZE);
    expect(SUBJECTS.map(s => s.code)).toEqual(['M', 'L', 'T', 'P', 'A']);
    expect(COUNTS).toEqual([10, 8, 7, 11, 9]);
    expect(COUNTS.reduce((a, b) => a + b, 0)).toBe(45);
    expect(mostLiked()).toBe('P');
    expect(leastLiked()).toBe('T');
    expect(countOf('P')).toBe(11);
  });
  it('shows why "the most" gives one answer each', () => {
    expect(MANY_ANSWERS.flat()).toHaveLength(8);
    expect(ONE_ANSWER).toHaveLength(MANY_ANSWERS.length);
  });
  it('reads the gola records (p. 206-207)', () => {
    expect(GOLA_TOTALS).toEqual([8, 5, 7, 10]);
    expect(GOLAS.map(g => g.boys)).toEqual([4, 4, 3, 6]);
    expect(GOLAS.map(g => g.girls)).toEqual([4, 1, 4, 4]);
    expect(GOLAS[MOST_GOLA]?.colour.en).toBe('yellow');
    expect(GOLAS[LEAST_GOLA]?.colour.en).toBe('blue');
    expect(GOLAS[BOYS_MOST]?.colour.en).toBe('yellow');
    // Girls tie: red, orange and yellow 4 each.
    expect(GOLAS.filter(g => g.girls === 4).map(g => g.colour.en)).toEqual(['red', 'orange', 'yellow']);
  });
  it('adds the example chess and cricket class (p. 207)', () => {
    expect(playsChess('girls')).toBe(10);
    expect(playsChess('boys')).toBe(9);
    expect(playsCricket('boys')).toBe(12);
    expect(playsCricket('girls')).toBe(7);
    expect(playBoth()).toBe(8);
  });
  it('totals the Bal Mela pictographs (p. 208)', () => {
    expect(CHAATS).toEqual([7, 12, 9]);
    expect(SANDWICHES).toEqual([12, 16, 18]);
    expect(TOTAL_CHAATS).toBe(28);
    expect(TOTAL_SANDWICHES).toBe(46);
    expect(DAY_TOTALS).toEqual([19, 28, 27]);
    expect(BEST_DAY).toBe(1);
    expect(MOST_SANDWICH_DAY).toBe(2);
    expect((SANDWICHES[1] ?? 0) > (CHAATS[1] ?? 0)).toBe(true);
  });
});
