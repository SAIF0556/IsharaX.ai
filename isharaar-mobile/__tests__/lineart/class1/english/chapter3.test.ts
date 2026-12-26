import { describeChapter } from '../../_support/chapterChecks';
import { ANIMALS, CHAPTER_3, countOptions, EN_LETTERS, ENDINGS, FISH_DOTS, FOREST, MONKEYS, NUMBER_WORDS } from '@/lineart/lessons/class1/english/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 1 english chapter 3 pictures', () => {
  it('counts down from five monkeys, as the rhyme does', () => {
    expect(MONKEYS).toBe(5);
    expect(NUMBER_WORDS[MONKEYS]).toBe('five');
    expect(NUMBER_WORDS[10]).toBe('ten');
  });

  it('offers the right count among three choices, never below zero', () => {
    [0, 1, 2, 4].forEach(n => {
      const { options, answer } = countOptions(n);
      expect(options[answer]).toBe(n);
      options.forEach(o => expect(o).toBeGreaterThanOrEqual(0));
    });
    expect(FOREST.snakes).toBe(2);
  });

  it('joins the dots in a b c order', () => {
    expect(FISH_DOTS.map(([l]) => l).join('')).toBe('ABCDEFGHIJKLMN');
  });

  it("matches the book's rhyming pairs and makes hen, pen, men, den from -en", () => {
    ENDINGS.forEach(([ending, words]) => words.forEach(word => expect(word.endsWith(ending)).toBe(true)));
    expect(EN_LETTERS.map(l => `${l}en`)).toEqual(['hen', 'pen', 'men', 'den']);
  });

  it('names the six animals of page 53 in order', () => {
    expect(ANIMALS).toEqual(['lion', 'monkey', 'fish', 'elephant', 'frog', 'rabbit']);
  });
});
