import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAIN,
  CHAPTER_7,
  GAMES,
  GAME_GRID,
  HIDDEN_GAMES,
  LETTER_PARTS,
  NAMING,
  NORTH_EAST,
  NOT_NAMING,
  POST_THINGS,
  SHRA_WORDS,
  TRA_WORDS,
  firstBlock,
  lastBlock,
} from '@/lineart/lessons/class3/hindi/ch7';
import { cellsOf } from '@/lineart/lessons/class3/hindi/ch4';

describeChapter(CHAPTER_7);

describe('the facts behind the class 3 hindi chapter 7 pictures', () => {
  it('sets the letter out from greeting to name', () => {
    expect(LETTER_PARTS[0][1].startsWith('प्रिय')).toBe(true);
    expect(LETTER_PARTS.at(-1)?.[1]).toBe('रूपम');
    expect(GAMES).toHaveLength(4);
  });

  it('hides each game in the grid where it says', () => {
    HIDDEN_GAMES.forEach(g => {
      const read = cellsOf(g).map(([c, r]) => GAME_GRID[r]?.[c]).join('');
      expect(read).toBe(g.word);
    });
  });

  it('puts त्र or श्र in every joined-letter word', () => {
    TRA_WORDS.forEach(w => expect(w).toContain('त्र'));
    SHRA_WORDS.forEach(w => expect(w).toContain('श्र'));
  });

  it('links every word of the chain to the next', () => {
    CHAIN.slice(1).forEach((w, i) => expect(firstBlock(w)).toBe(lastBlock(CHAIN[i] ?? '')));
  });

  it('keeps naming words apart and lists eight north-eastern states', () => {
    NAMING.forEach(w => expect(NOT_NAMING as readonly string[]).not.toContain(w));
    expect(NORTH_EAST).toHaveLength(8);
    expect(new Set(NORTH_EAST).size).toBe(8);
    expect(POST_THINGS).toContain('लिफाफा');
  });
});
