import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_15, DOUBLED, NEVER, SCARECROW, SEASONS } from '@/lineart/lessons/class2/hindi/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the class 2 hindi chapter 15 pictures', () => {
  it('keeps the poem’s seasons in order', () => {
    // Pages 62-63: hot wind, then thunder and heavy rain, then numb hands and feet.
    expect(SEASONS.map(s => s.name)).toEqual(['गर्मी', 'बरसात', 'सर्दी']);
    expect(NEVER).toEqual(['त्योहार', 'छुट्टी', 'आराम']);
  });

  it('keeps the poem’s doubled words, each one part said again', () => {
    // Pages 62-63 and the word game on page 65.
    expect(DOUBLED.map(w => w.word)).toEqual(['सन-सन', 'गड़-गड़-गड़', 'चम-चम']);
    DOUBLED.forEach(w => {
      const parts = w.word.split('-');
      expect(new Set(parts).size).toBe(1);
      expect(parts.length).toBeGreaterThanOrEqual(2);
    });
  });

  it('names the bird-scarer', () => {
    // Page 64, बातचीत 5.
    expect(SCARECROW).toBe('बिजूका');
  });
});
