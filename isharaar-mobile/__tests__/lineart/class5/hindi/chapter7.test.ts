import { describeChapter } from '../../_support/chapterChecks';
import {
  ADJ_PAIRS,
  AUTHOR_AGE,
  CHAPTER_7,
  DAY_PAHARS,
  FEE_RUPEES,
  HALDHAR_AGE,
  PAHARS_IN_DAY_AND_NIGHT,
  PETKAR,
  PETKAR_GOLD_YEAR,
  WORDS,
} from '@/lineart/lessons/class5/hindi/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 5 hindi chapter 7 pictures', () => {
  it('gives the ages of page 75: the writer 8, हलधर two years older', () => {
    expect(AUTHOR_AGE).toBe(8);
    expect(HALDHAR_AGE).toBe(10);
  });

  it('counts the पहर of page 80: 8 in a day and a night, four in the day from 6 to 6', () => {
    expect(PAHARS_IN_DAY_AND_NIGHT).toBe(8);
    expect(DAY_PAHARS).toEqual([
      [6, 9],
      [9, 12],
      [12, 3],
      [3, 6],
    ]);
  });

  it('keeps the book’s games fee, word list, विशेषण and Petkar years', () => {
    expect(FEE_RUPEES).toEqual([3, 4]);
    expect(WORDS.map(w => w.word)).toEqual(['कौड़ी', 'थापी', 'घूमना', 'चबेना']);
    expect(ADJ_PAIRS.slice(0, 3).map(p => `${p.adj} ${p.noun}`)).toEqual(['विलायती खेल', 'बड़ा ऐब', 'महँगे सामान']);
    expect(PETKAR.map(p => p.year)).toEqual([1944, 1965, 1972, 2018]);
    expect(PETKAR_GOLD_YEAR).toBe(1972);
  });
});
