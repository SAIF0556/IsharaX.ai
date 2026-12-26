import { describeChapter } from '../../_support/chapterChecks';
import {
  BIRD_RIDDLES,
  CHAPTER_4,
  ENDING_PAIRS,
  GRID,
  HANG_HELPER,
  HIDDEN,
  KETAKI_STEPS,
  OPPOSITES,
  PLURALS,
  REVERSE_WORDS,
  cellsOf,
  commonEnd,
  endBlocks,
  pluralOf,
  reversed,
} from '@/lineart/lessons/class3/hindi/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 3 hindi chapter 4 pictures', () => {
  it('turns words round block by block (page 27)', () => {
    expect(reversed('नदी')).toBe('दीन');
    expect(reversed('बस')).toBe('सब');
    expect(reversed('नीरा')).toBe('रानी');
    expect(reversed('खीरा')).toBe('राखी');
    expect(reversed('दबा')).toBe('बाद');
    expect(reversed('रीना')).toBe('नारी');
    expect(REVERSE_WORDS).toHaveLength(6);
  });

  it('pairs each opposite once (page 27)', () => {
    expect(OPPOSITES).toHaveLength(4);
    expect(new Set(OPPOSITES.flat()).size).toBe(8);
  });

  it('marks a real shared ending in every pair (page 28)', () => {
    ENDING_PAIRS.forEach(([a, c]) => expect(commonEnd(a, c).length).toBeGreaterThan(0));
    expect(commonEnd('रानी', 'पानी')).toBe('ानी');
    expect(endBlocks('बनाती', [...commonEnd('लाती', 'बनाती')].length)).toEqual([2, 1]);
  });

  it('makes the many form by turning ा into े (page 28)', () => {
    PLURALS.forEach(([one, many]) => expect(pluralOf(one)).toBe(many));
  });

  it('hides each word in the grid where it says', () => {
    HIDDEN.forEach(h => {
      const read = cellsOf(h).map(([c, r]) => GRID[r]?.[c]).join('');
      expect(read).toBe(h.word);
    });
  });

  it('keeps केतकी’s six steps and the riddle answers (pages 30 and 32)', () => {
    expect(KETAKI_STEPS).toHaveLength(6);
    expect(HANG_HELPER).toBe('दादाजी');
    expect(BIRD_RIDDLES).toEqual(['तोता', 'कोयल', 'कौआ']);
  });
});
