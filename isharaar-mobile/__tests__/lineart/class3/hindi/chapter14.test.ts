import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_14, GRID, GRID_WORDS, MARK_SENTENCES, MARKS, ROUNDS, VEG } from '@/lineart/lessons/class3/hindi/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 3 hindi chapter 14 pictures', () => {
  it('keeps the three crops in the story’s order', () => {
    expect(ROUNDS.map(r => r.crop[1])).toEqual(['आलू', 'गेहूँ', 'गन्ना']);
  });

  it('finds every animal name in the grid at its cells', () => {
    GRID_WORDS.forEach(([word, , cells]) => {
      expect(cells.map(([c, r]) => GRID[r]?.[c] ?? '').join('')).toBe(word);
    });
  });

  it('ends every sample sentence with one of the three marks', () => {
    const marks = MARKS.map(m => m[0]) as string[];
    MARK_SENTENCES.forEach(([, mark]) => expect(marks).toContain(mark));
  });

  it('never puts a vegetable in two groups', () => {
    const all = Object.values(VEG).flatMap(g => g.map(v => v[1]));
    expect(new Set(all).size).toBe(all.length);
  });
});
