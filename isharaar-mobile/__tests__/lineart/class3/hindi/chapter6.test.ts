import { describeChapter } from '../../_support/chapterChecks';
import {
  BHEL,
  CHA_WORDS,
  CHAPTER_6,
  CHHA_WORDS,
  CLEVER,
  DESCRIBE_FILL,
  FOODS,
  FOOD_GRID,
  JOIN_SENTENCES,
  KING,
  OPPOSITES,
  RIVER,
  RIVERS,
  SPELLINGS,
  WHO_SAID,
  countLetter,
  withJoin,
  withoutJoin,
} from '@/lineart/lessons/class3/hindi/ch6';
import { cellsOf } from '@/lineart/lessons/class3/hindi/ch4';

describeChapter(CHAPTER_6);

describe('the facts behind the class 3 hindi chapter 6 pictures', () => {
  it('names the people and the river of the story', () => {
    expect([KING, CLEVER, RIVER]).toEqual(['अकबर', 'बीरबल', 'यमुना']);
    expect(RIVERS[0]).toBe(RIVER);
  });

  it('pairs each opposite once', () => {
    expect(new Set(OPPOSITES.flat()).size).toBe(OPPOSITES.length * 2);
  });

  it('drops and puts back the joining word', () => {
    JOIN_SENTENCES.forEach(sn => {
      expect(withoutJoin(sn)).not.toContain(` ${sn[1]} `);
      expect(withJoin(sn)).toContain(` ${sn[1]} `);
    });
    expect(withJoin(JOIN_SENTENCES[1])).toBe('वह आदमी यमुना में खड़ा रहा।');
  });

  it('keeps who said what, with a gap in every fill sentence', () => {
    expect(WHO_SAID.map(w => w.who)).toEqual(['अकबर', 'आदमी', 'अकबर', 'अकबर']);
    DESCRIBE_FILL.forEach(([sn]) => expect(sn.split('___')).toHaveLength(2));
  });

  it('marks a different right and wrong spelling', () => {
    SPELLINGS.forEach(([right, wrong]) => expect(right).not.toBe(wrong));
  });

  it('hides each food in the grid where it says', () => {
    FOODS.forEach(f => {
      const read = cellsOf(f).map(([c, r]) => FOOD_GRID[r]?.[c]).join('');
      expect(read).toBe(f.word);
    });
  });

  it('sorts च and छ words by their first letter', () => {
    CHA_WORDS.forEach(w => expect(w.startsWith('च')).toBe(true));
    CHHA_WORDS.forEach(w => expect(w.startsWith('छ')).toBe(true));
    expect(countLetter('चम्मच', 'च')).toBe(2);
    expect(BHEL).toContain('मुरमुरे');
  });
});
