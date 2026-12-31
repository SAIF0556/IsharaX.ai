import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_7, FROM, LUNCH, ONE_PART, RIDDLES, SENTENCES, SHAPES, TWO_PART } from '@/lineart/lessons/class1/english/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 1 english chapter 7 pictures', () => {
  it('lists the lunch boxes of page 98', () => {
    expect(LUNCH.map(([words]) => words)).toEqual(['poori with aloo sabzi', 'roti with sabzi', 'fruits', 'idli with chutney', 'gobhi paratha', 'chilla']);
  });

  it('gets honey from bees and milk from cows', () => {
    expect(FROM).toContainEqual(['bees', 'honey']);
    expect(FROM).toContainEqual(['cows', 'milk']);
  });

  it('matches each food to its shape', () => {
    expect(Object.fromEntries(SHAPES)).toEqual({ roti: 'circle', samosa: 'triangle', bread: 'square', biscuit: 'rectangle' });
  });

  it('keeps one-part words whole and splits two-part words', () => {
    expect(ONE_PART).toHaveLength(9);
    expect(TWO_PART.map(([a, b]) => a + b)).toEqual(['farmer', 'carrot', 'market', 'brinjal', 'mango', 'breakfast', 'dinner']);
  });

  it('uses these for many and this for one', () => {
    SENTENCES.forEach(([sentence]) => expect(sentence.startsWith('These') === sentence.includes('four')).toBe(true));
  });

  it("answers the riddles as the book's answer page does", () => {
    expect(RIDDLES.map(([, answer]) => answer)).toEqual(['orange', 'coconut', 'onion', 'grapes']);
  });
});
