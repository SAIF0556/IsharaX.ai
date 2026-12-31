import { describeChapter } from '../../_support/chapterChecks';
import { akshars, readCells, cellsOf } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import {
  CHAPTER_4,
  FOOD_GROUPS,
  IT_WORDS,
  LETTER_SWAPS,
  MEANING_GRID,
  MEANING_GRID_WORDS,
  RIDDLES,
  blocksChanged,
  groupOf,
  withIt,
  withoutBlock,
} from '@/lineart/lessons/class4/hindi/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 4 hindi chapter 4 pictures', () => {
  it('starts each food group with the book’s example and puts each food in one group', () => {
    expect(FOOD_GROUPS.map(g => g.items[0])).toEqual(['आम', 'परवल', 'दही', 'गाजर']);
    expect(groupOf('दही')).toBe('दूध से बने');
    const all = FOOD_GROUPS.flatMap(g => [...g.items]);
    expect(new Set(all).size).toBe(all.length);
  });

  it('adds इत the book’s way', () => {
    expect(IT_WORDS.map(withIt)).toEqual(['नियमित', 'प्रमाणित', 'शिक्षित', 'मोहित', 'चर्चित', 'सुगंधित']);
  });

  it('changes exactly one letter block in each swap and keeps the length', () => {
    LETTER_SWAPS.forEach(s => {
      expect(akshars(s.from).length).toBe(akshars(s.to).length);
      expect(blocksChanged(s.from, s.to)).toBe(1);
    });
  });

  it('hides every same-meaning word in its grid row', () => {
    MEANING_GRID_WORDS.forEach(w => expect(readCells(MEANING_GRID, cellsOf(w))).toBe(w.word));
  });

  it('solves the riddles by taking letters away', () => {
    expect(RIDDLES).toEqual(['करेला', 'भुट्टा', 'हलवा']);
    expect(withoutBlock('करेला', 1)).toBe('कला');
    expect(withoutBlock('करेला', 0)).toBe('रेला');
    expect(withoutBlock('हलवा', 1)).toBe('हवा');
    expect(withoutBlock('हलवा', 2)).toBe('हल');
  });
});
