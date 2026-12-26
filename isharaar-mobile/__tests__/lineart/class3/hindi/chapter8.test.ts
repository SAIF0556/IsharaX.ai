import { describeChapter } from '../../_support/chapterChecks';
import {
  CAST,
  CHAPTER_8,
  CODED,
  DECODE,
  DOZEN,
  FRUIT_JOKE,
  LAND_AND_WATER,
  LAND_ONLY,
  NEW_SENTENCES,
  PLAIN,
  PLURALS,
  WATER_GRID,
  WATER_WORDS,
  manyOf,
  swapLetters,
} from '@/lineart/lessons/class3/hindi/ch8';
import { cellsOf } from '@/lineart/lessons/class3/hindi/ch4';

describeChapter(CHAPTER_8);

describe('the facts behind the class 3 hindi chapter 8 pictures', () => {
  it('has the three characters of the play', () => {
    expect(CAST).toEqual(['मगरमच्छ', 'कछुआ', 'गीदड़']);
  });

  it('hides each water source in the grid where it says', () => {
    WATER_WORDS.forEach(w => {
      const read = cellsOf(w).map(([c, r]) => WATER_GRID[r]?.[c]).join('');
      expect(read).toBe(w.word);
    });
  });

  it('codes and decodes the sentence', () => {
    expect(CODED).not.toBe(PLAIN);
    expect(CODED).toBe('मगरमच्छ बलुत सूखा लै।');
    expect(swapLetters(CODED, DECODE)).toBe(PLAIN);
    expect(swapLetters('लाथी', DECODE)).toBe('हाथी');
  });

  it('makes the many form by turning ी into ियाँ (page 69)', () => {
    PLURALS.forEach(([one, many]) => expect(manyOf(one)).toBe(many));
  });

  it('keeps land-and-water animals apart and uses each word in its sentence', () => {
    LAND_AND_WATER.forEach(a => expect(LAND_ONLY as readonly string[]).not.toContain(a));
    NEW_SENTENCES.forEach(([w, sn]) => expect(sn).toContain(w));
    expect(FRUIT_JOKE.length + DOZEN).toBe(15);
  });
});
