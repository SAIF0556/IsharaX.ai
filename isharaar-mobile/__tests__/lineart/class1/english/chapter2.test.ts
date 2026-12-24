import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_2,
  F_WORDS,
  GREETINGS,
  HOPSCOTCH,
  isCapital,
  M_WORDS,
  MIRROR,
  MISSING,
  MIXED_ROW,
  ODD_ROWS,
  oddOne,
  PAIRS,
  PICK_ROWS,
  pickIndex,
  SPARROW,
  WORDS_F_J,
  WORDS_K_O,
  WORDS_P_T,
  WORDS_U_Z,
} from '@/lineart/lessons/class1/english/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 1 english chapter 2 pictures', () => {
  it('greets in the order of the day', () => {
    expect(GREETINGS.map(g => g.say)).toEqual(['Namaste', 'Good morning', 'Good afternoon', 'Good evening', 'Good night']);
  });

  it('gives every letter word its own first letter', () => {
    [...WORDS_F_J, ...WORDS_K_O, ...WORDS_P_T, ...WORDS_U_Z].forEach(([l, words]) => words.forEach(word => expect(word.startsWith(l)).toBe(true)));
    expect([...WORDS_F_J, ...WORDS_K_O, ...WORDS_P_T, ...WORDS_U_Z].map(([l]) => l).join('')).toBe('fghijklmnopqrstuvwxyz');
    F_WORDS.forEach(word => expect(word[0]).toBe('f'));
    M_WORDS.forEach(word => expect(word[0]).toBe('m'));
  });

  it("picks the book's answers on page 19: girl, flower, jackfruit, hut", () => {
    expect(PICK_ROWS.map(([l, row]) => row[pickIndex(l, row)])).toEqual(['girl', 'flower', 'jackfruit', 'hut']);
  });

  it('fills the missing letters of page 28', () => {
    expect(MISSING.map(([word, gap]) => word[gap]).join('')).toBe('eaoeauiuo');
  });

  it('finds the odd one out by its first letter', () => {
    expect(ODD_ROWS.map(row => row[oddOne(row)])).toEqual(['cap', 'hand', 'six', 'tomato', 'clock', 'leaf']);
  });

  it('draws 7 hopscotch boxes and 3 sparrow eggs', () => {
    expect(HOPSCOTCH).toHaveLength(7);
    expect(SPARROW.eggs).toBe(3);
    expect(SPARROW.heads).toBe(SPARROW.eggs);
  });

  it('knows which letters look the same in a mirror: H and A, not B and C', () => {
    expect(MIRROR).toEqual({ H: true, A: true, B: false, C: false });
  });

  it('pairs every small letter in the row with its capital', () => {
    expect(MIXED_ROW.filter(isCapital)).toEqual(['A', 'B', 'C', 'D', 'H', 'I', 'J', 'K']);
    PAIRS.forEach(([big, small]) => expect(big).toBe(small.toUpperCase()));
  });
});
