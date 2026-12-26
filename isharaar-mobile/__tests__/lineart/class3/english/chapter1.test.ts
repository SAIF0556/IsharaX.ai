import { describeChapter } from '../../_support/chapterChecks';
import {
  abcOrder,
  ACTION_ROWS,
  ALPHABET,
  CHAPTER_1,
  COLOURS,
  FOUND,
  FRIEND_WORDS,
  FRUITS,
  FULL_PACK,
  GRID,
  HIDDEN,
  LETTER_LINES,
  STARTS,
  startCount,
  unjumble,
  YOUNG_ONES,
} from '@/lineart/lessons/class3/english/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 3 english chapter 1 pictures', () => {
  it('shares 3 + 3 crayons into a full pack of 6', () => expect(FULL_PACK).toBe(6));

  it('hides each colour in its jumbled letters, and the tiles land in the right order', () => {
    HIDDEN.forEach(([jumbled, word]) => {
      expect([...jumbled].sort().join('')).toBe([...word].sort().join(''));
      const to = unjumble(jumbled, word);
      expect(new Set(to).size).toBe(word.length);
      to.forEach((j, i) => expect(word[j]).toBe(jumbled[i]));
    });
    expect(HIDDEN.map(([, c]) => c)).toEqual(['BLUE', 'YELLOW', 'GREEN', 'PURPLE', 'BROWN']);
  });

  it('starts every drawn word with its two letters', () => {
    STARTS.forEach(([s, words]) => words.forEach(x => expect(x.startsWith(s)).toBe(true)));
  });

  it('marks the action words of page 7', () => {
    expect(ACTION_ROWS.flat().filter(([, a]) => a).map(([x]) => x)).toEqual(['laugh', 'dance', 'eat', 'cry', 'swim', 'sleep', 'play']);
  });

  it('hides each word where the word search says', () => {
    FOUND.forEach(f => {
      const letters = Array.from(f.word, (_, i) => (f.down ? GRID[f.row + i]?.[f.col] : GRID[f.row]?.[f.col + i]));
      expect(letters.join('')).toBe(f.word);
    });
  });

  it('has 26 letters and counts the s words', () => {
    expect(ALPHABET).toHaveLength(26);
    const s = LETTER_LINES.find(l => l.letter === 's');
    expect(startCount(s?.line ?? '', 's')).toBe(4);
  });

  it('puts the fruits and colours in the book’s ABC order', () => {
    expect(abcOrder(FRUITS)).toEqual(['APPLE', 'BANANA', 'CHERRY', 'GRAPES', 'ORANGE']);
    expect(abcOrder(COLOURS)).toEqual(['BLUE', 'GREEN', 'PURPLE', 'RED', 'YELLOW']);
  });

  it('joins the friend-words and pairs the young ones', () => {
    expect(FRIEND_WORDS.map(([a, b]) => a + b)).toEqual(['rainbow', 'newspaper', 'blueberry', 'basketball', 'earthworm']);
    expect(Object.fromEntries(YOUNG_ONES)).toEqual({ duck: 'duckling', hen: 'chick', cow: 'calf', cat: 'kitten', dog: 'puppy' });
  });
});
