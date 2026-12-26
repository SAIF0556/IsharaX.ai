import { describeChapter } from '../../_support/chapterChecks';
import { readCells } from '@/lineart/gen/class4/hindi/ch8to13-kit';
import {
  AA_WORDS,
  CHAPTER_12,
  DESCRIBED,
  LOAN_COINS,
  MAZE,
  MAZE_NOUNS,
  MAZE_PATH,
  PIECES,
  SAME_MEANING,
  WHO_SAID,
  movesOf,
} from '@/lineart/lessons/class4/hindi/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 4 hindi chapter 12 pictures', () => {
  it('knows who said each line (page 149)', () => {
    expect(WHO_SAID.map(w => w.by)).toEqual(['राजा', 'तेनाली', 'नाई', 'पहला दरबारी', 'राजा']);
    expect(LOAN_COINS).toBe(5000);
  });

  it('pairs the words of the same meaning (page 150)', () => {
    expect(SAME_MEANING).toHaveLength(6);
    expect(new Set(SAME_MEANING.flat()).size).toBe(12);
    expect(DESCRIBED.find(([, n]) => n === 'तेनाली')?.[0]).toBe('चतुर');
  });

  it('makes every आ word start with आ', () => {
    AA_WORDS.forEach(w => expect(w.word.startsWith('आ')).toBe(true));
    expect(AA_WORDS.map(w => w.word)).toEqual(['आओ', 'आना', 'आभार', 'आगमन', 'आवश्यक']);
  });

  it('moves each chess piece from the middle of a 5 x 5 board', () => {
    expect(PIECES).toHaveLength(6);
    expect(movesOf('king', [2, 2])).toHaveLength(8);
    expect(movesOf('horse', [2, 2])).toHaveLength(8);
    expect(movesOf('elephant', [2, 2])).toHaveLength(8);
    expect(movesOf('camel', [2, 2])).toHaveLength(8);
    expect(movesOf('minister', [2, 2])).toHaveLength(16);
    expect(movesOf('pawn', [2, 2])).toEqual([[2, 1]]);
    expect(movesOf('horse', [0, 0])).toHaveLength(2);
    movesOf('camel', [2, 2]).forEach(([c, r]) => expect(Math.abs(c - 2)).toBe(Math.abs(r - 2)));
  });

  it('walks the noun maze one square at a time, on naming words only', () => {
    expect(readCells(MAZE, [MAZE_PATH[0] ?? [0, 0]])).toBe('मंत्री');
    expect(readCells(MAZE, [MAZE_PATH[MAZE_PATH.length - 1] ?? [0, 0]])).toBe('राजा');
    MAZE_PATH.forEach(cell => expect(MAZE_NOUNS as readonly string[]).toContain(readCells(MAZE, [cell])));
    MAZE_PATH.slice(1).forEach(([c, r], i) => {
      const [pc, pr] = MAZE_PATH[i] ?? [0, 0];
      expect(Math.abs(c - pc) + Math.abs(r - pr)).toBe(1);
    });
  });
});
