import { describeChapter } from '../../_support/chapterChecks';
import { AI_WORDS, BOARD_POINTS, CHAPTER_2, COMPOUNDS, DIALOGUES, FREQUENCY, GOATS, GOATS_TO_WIN, MANOJ_MONTHS_AGO, PASSES, TIGERS } from '@/lineart/lessons/class5/english/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 5 english chapter 2 pictures', () => {
  it('keeps the story’s facts: Manoj’s ball, the passes, who said what', () => {
    expect(MANOJ_MONTHS_AGO).toBe(4);
    expect(PASSES).toEqual(['Gopi', 'Deepak', 'Ramani', 'Jay']);
    expect(DIALOGUES.map(([, by]) => by)).toEqual(['Gopi', 'Deepak', 'Manoj', 'Ramani']);
  });

  it('orders the adverbs of frequency from most to fewest days', () => {
    const days = FREQUENCY.map(([, n]) => n);
    expect([...days].sort((a, b) => b - a)).toEqual(days);
    expect(FREQUENCY[0]).toEqual(['always', 7]);
    expect(FREQUENCY[FREQUENCY.length - 1]).toEqual(['never', 0]);
  });

  it('has ten ai words and the book’s compound words', () => {
    expect(AI_WORDS).toHaveLength(10);
    AI_WORDS.forEach(word => expect(word).toContain('ai'));
    expect(COMPOUNDS.map(([a, b]) => a + b)).toEqual(['sunrise', 'sunset', 'sunshine', 'sunflower', 'football', 'basketball', 'baseball', 'volleyball']);
  });

  it('uses the book’s numbers for Tigers and Goats, on a board with room for every piece', () => {
    expect([TIGERS, GOATS, GOATS_TO_WIN]).toEqual([3, 13, 5]);
    expect(BOARD_POINTS.length).toBeGreaterThanOrEqual(TIGERS + GOATS);
  });
});
