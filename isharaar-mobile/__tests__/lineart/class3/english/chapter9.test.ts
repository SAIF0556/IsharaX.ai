import { describeChapter } from '../../_support/chapterChecks';
import { andList, CHAPTER_9, firstLetters, FOOD_GROUPS, groupOf, PENCIL_BOX, SAME_LETTER, WISHES } from '@/lineart/lessons/class3/english/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 3 english chapter 9 pictures', () => {
  it('puts each food in exactly one basket', () => {
    const all = Object.values(FOOD_GROUPS).flat();
    expect(new Set(all).size).toBe(all.length);
    expect(groupOf('samosa')).toBe('salty snacks');
    expect(groupOf('kheer')).toBe('sweets');
    expect(groupOf('jackfruit')).toBe('fruits');
    expect(groupOf('pizza')).toBeNull();
  });

  it('joins lists with commas and a final and', () => {
    expect(andList(PENCIL_BOX)).toBe('a pen, a pencil and an eraser');
    expect(andList(['Ali', 'Neha'])).toBe('Ali and Neha');
    expect(andList(['tea'])).toBe('tea');
  });

  it('starts every word of each fun line with the same letter', () => {
    SAME_LETTER.flat().forEach(line => expect(new Set(firstLetters(line)).size).toBe(1));
    expect(new Set(firstLetters('Gopu Grows Grapes')).size).toBe(1);
  });

  it('ends the wishes with water', () => {
    expect(WISHES[0]).toBe('laddoos');
    expect(WISHES[WISHES.length - 1]).toBe('water');
  });
});
