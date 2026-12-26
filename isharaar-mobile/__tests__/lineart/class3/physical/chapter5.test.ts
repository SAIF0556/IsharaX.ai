import { describeChapter } from '../../_support/chapterChecks';
import { CH5_GAMES, CHAPTER_5, hopPath, HOPSCOTCH_PAIRS, HOPSCOTCH_SQUARES, JAL_THAL, STONES } from '@/lineart/lessons/class3/physical/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 3 physical chapter 5 pictures', () => {
  it('builds the Seven Stones tower from seven stones', () => expect(STONES).toBe(7));
  it('draws one lesson for each chosen game, with book OG numbers in order', () => {
    expect(CHAPTER_5.lessons.filter(l => l.section !== 'together')).toHaveLength(CH5_GAMES.length);
    const ogs = CH5_GAMES.map(g => g.og);
    expect([...ogs].sort((a, b) => a - b)).toEqual(ogs);
    ogs.forEach(n => expect(n).toBeGreaterThanOrEqual(1));
    ogs.forEach(n => expect(n).toBeLessThanOrEqual(17));
  });
  it('skips the square with the stone in hopscotch', () => {
    expect(HOPSCOTCH_SQUARES).toBe(8);
    expect(hopPath(3)).toEqual([1, 2, 4, 5, 6, 7, 8]);
    HOPSCOTCH_PAIRS.forEach(([a, b]) => expect(b).toBe(a + 1));
  });
  it('jumps inside for water and outside for land', () => {
    expect(JAL_THAL).toEqual({ water: 'inside', land: 'outside' });
  });
});
