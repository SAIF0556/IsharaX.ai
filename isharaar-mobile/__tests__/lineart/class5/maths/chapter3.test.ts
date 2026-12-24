import { describeChapter } from '../../_support/chapterChecks';
import { addF, fr, fs, lowest } from '@/lineart/gen/fractionStrips';
import {
  CHAPTER_3,
  CLOCK_MINUTES,
  CLOCK_TURNS,
  EIGHTHS,
  FACING,
  HOUSE,
  KIND_SAMPLES,
  PADMA_PLACES,
  REEMA,
  TALL_HOUSE,
  TOOL_SUMS,
  cornerAngle,
  cornerKind,
  face,
  facingEnd,
  kindOf,
  minutesFor,
  together,
  turnForMinutes,
} from '@/lineart/lessons/class5/maths/ch3';

describeChapter(CHAPTER_3);

describe('class 5 maths chapter 3 facts', () => {
  it('Reema adds turns (p. 33)', () => {
    expect(REEMA.map(r => fs(together(r.count, r.each)))).toEqual(['1/1', '1/2', '1/1']);
  });

  it('turns name their angles (p. 34-35)', () => {
    for (const [t, k] of KIND_SAMPLES) expect(kindOf(t)).toBe(k);
    expect(kindOf(addF(fr(1, 8), fr(1, 6)))).toBe('obtuse');
  });

  it('the houses: 2 right and 3 obtuse; the tall one 2 right, 2 obtuse, 1 acute', () => {
    expect(HOUSE.map((_, i) => cornerKind(HOUSE, i))).toEqual(['right', 'right', 'obtuse', 'obtuse', 'obtuse']);
    expect(TALL_HOUSE.map((_, i) => cornerKind(TALL_HOUSE, i))).toEqual(['right', 'right', 'obtuse', 'acute', 'obtuse']);
    const sum = TALL_HOUSE.reduce((s, _, i) => s + cornerAngle(TALL_HOUSE, i), 0);
    expect(Math.round(sum)).toBe(540);
  });

  it('measuring tools (p. 37-38)', () => {
    expect(EIGHTHS.map(t => fs(lowest(t)))).toEqual(['1/8', '1/4', '3/8', '1/2', '3/4', '1/1']);
    expect(TOOL_SUMS.map(([a, b]) => fs(lowest(addF(a, b))))).toEqual(['3/8', '1/4', '3/4', '7/24']);
  });

  it('the minute hand (p. 39)', () => {
    expect(CLOCK_MINUTES.map(m => fs(turnForMinutes(m)))).toEqual(['1/4', '1/2', '3/4']);
    expect(CLOCK_TURNS.map(minutesFor)).toEqual([5, 60, 10]);
  });

  it('facing table and Padma (p. 41)', () => {
    expect(FACING.map(facingEnd)).toEqual(['S', 'N', 'E', 'W', 'E', 'S']);
    expect(face('N', 2)).toBe('S');
    expect(face('N', -2)).toBe('S');
    expect(PADMA_PLACES[face('N', 2)].en).toBe('ice cream cart');
  });
});
