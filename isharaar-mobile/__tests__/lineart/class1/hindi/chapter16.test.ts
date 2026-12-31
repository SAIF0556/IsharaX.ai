import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_16, GRID, RHYMES, SENTENCES, TREES } from '@/lineart/lessons/class1/hindi/ch16';

describeChapter(CHAPTER_16);

describe('the facts behind the class 1 hindi chapter 16 pictures', () => {
  it('keeps each word family on one written ending', () => {
    RHYMES.forEach(r => [r.word, ...r.words].forEach(w => expect(w.endsWith(r.ending)).toBe(true)));
  });

  it('spells every tree name from its grid cells', () => {
    TREES.forEach(t => {
      const word = t.cells.map(([c, r]) => (GRID[r] as readonly string[])[c]).join('');
      expect(word).toBe(t.name);
    });
    expect(TREES.map(t => t.name)).toEqual(['नीम', 'अशोक', 'पीपल', 'बेर', 'इमली', 'आम']);
  });

  it('gives each sentence a right word and a look-alike', () => {
    SENTENCES.forEach(s => {
      expect(s.hi.split('___')).toHaveLength(2);
      expect(s.right).not.toBe(s.wrong);
    });
  });
});
