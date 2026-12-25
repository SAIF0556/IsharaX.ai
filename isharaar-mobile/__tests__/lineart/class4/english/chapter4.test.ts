import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_4, MEANINGS, RHYMES, RIDDLES, ROUTINE, SAID_L, SILENT_L, timeText } from '@/lineart/lessons/class4/english/ch4';

describeChapter(CHAPTER_4);

describe('class 4 english ch4 facts', () => {
  it('pairs words that end the same way', () => {
    for (const [a, b] of RHYMES) expect(a.slice(-2)).toBe(b.slice(-2));
  });
  it('keeps the book meanings', () => {
    expect(MEANINGS.map(([w]) => w)).toEqual(['might', 'useful', 'moments']);
  });
  it('splits silent and said l words by spelling pattern', () => {
    for (const w of SILENT_L) expect(w).toMatch(/al[kmf]$/);
    for (const w of SAID_L) expect(w).not.toMatch(/al[kmf]$/);
  });
  it('orders the model routine through the day', () => {
    const minutes = ROUTINE.map(([h, m, half]) => ((h % 12) + (half === 'p.m.' ? 12 : 0)) * 60 + m);
    expect([...minutes].sort((a, b) => a - b)).toEqual(minutes);
    expect(timeText(6, 30, 'a.m.')).toBe('6:30 a.m.');
  });
  it('answers the riddles', () => {
    expect(RIDDLES).toEqual(['teeth', 'candle', 'coconut']);
  });
});
