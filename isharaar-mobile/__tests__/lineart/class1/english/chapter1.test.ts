import { describeChapter } from '../../_support/chapterChecks';
import { BODY, CHAPTER_1, FIRST_LETTER, ODD_ROWS, oddOne, PHONICS, WASH_STEPS } from '@/lineart/lessons/class1/english/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 1 english chapter 1 pictures', () => {
  it('counts the body as the poem does: two hands, two eyes, one nose', () => {
    expect(BODY.hands).toBe(2);
    expect(BODY.eyes).toBe(2);
    expect(BODY.nose).toBe(1);
  });

  it('lists a to z once, in order, each word starting with its letter', () => {
    expect(PHONICS.map(([l]) => l).join('')).toBe('abcdefghijklmnopqrstuvwxyz');
    PHONICS.forEach(([l, word]) => expect(word.startsWith(l)).toBe(true));
  });

  it('gives every first-letter word its own letter', () => {
    FIRST_LETTER.forEach(([l, words]) => words.forEach(word => expect(word.startsWith(l)).toBe(true)));
  });

  it('finds the odd one out by its first letter', () => {
    expect(ODD_ROWS.map(oddOne)).toEqual([1, 2, 0]);
  });

  it('washes hands with water first and soap second', () => {
    expect(WASH_STEPS).toHaveLength(4);
    expect(WASH_STEPS[0]?.en).toMatch(/Water/);
    expect(WASH_STEPS[1]?.en).toMatch(/soap/);
  });
});
