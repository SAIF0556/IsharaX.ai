import { describeChapter } from '../../_support/chapterChecks';
import { ANIMAL_TABLE, CHAPTER_16, COMBOS, GENTLE, LEVEL3_COUNT, mirror, TABLE1_COUNTS, TABLE1_FEET, VIGOROUS } from '@/lineart/lessons/class4/arts/ch16';

describeChapter(CHAPTER_16);

describe('the facts behind the class 4 arts chapter 16 pictures', () => {
  it('counts right, right, left, left as 1, 1, 2, 2 (page 158)', () => {
    expect(TABLE1_FEET.join('')).toBe('RRLL');
    expect(TABLE1_COUNTS.join('')).toBe('1122');
  });
  it('keeps the book’s two combinations and mirrors them (page 158)', () => {
    expect(COMBOS.map(c => c.map(([f, m]) => `${f} ${m}`).join(', '))).toEqual(['R stomp, R stomp, L cross, R stomp', 'R stomp, L stomp, R heel, R stomp']);
    expect(mirror(COMBOS[0] ?? []).map(([f]) => f).join('')).toBe('LLRL');
  });
  it('claps on 1 and circles on 2, 3 and 4 (page 161)', () => expect(LEVEL3_COUNT.map(c => c.en)).toEqual(['Clap', 'Circle', 'Circle', 'Circle']));
  it('sorts the animal table as the book intends (page 165)', () => expect(ANIMAL_TABLE.map(a => a.quality)).toEqual([VIGOROUS, GENTLE, GENTLE, VIGOROUS]));
});
