import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_17, MAZE, PATH } from '@/lineart/lessons/class1/hindi/ch17';

describeChapter(CHAPTER_17);

describe('the facts behind the class 1 hindi chapter 17 pictures', () => {
  const at = ([c, r]: readonly [number, number]) => (MAZE[r] as readonly string[])[c];

  it('walks the maze path only on ओ, one neighbouring cell at a time', () => {
    PATH.forEach(cell => expect(at(cell)).toBe('ओ'));
    PATH.slice(1).forEach((cell, i) => {
      const prev = PATH[i] as readonly [number, number];
      expect(Math.abs(cell[0] - prev[0]) + Math.abs(cell[1] - prev[1])).toBe(1);
    });
    expect(PATH[0]).toEqual([0, 0]);
    expect((PATH[PATH.length - 1] as readonly number[])[0]).toBe((MAZE[0] as readonly string[]).length - 1);
  });

  it('has no ओ off the path, so there is one way through', () => {
    MAZE.forEach((row, r) =>
      row.forEach((letter, c) => {
        if (letter === 'ओ') {
          expect(PATH.some(([pc, pr]) => pc === c && pr === r)).toBe(true);
        }
      }),
    );
  });
});
