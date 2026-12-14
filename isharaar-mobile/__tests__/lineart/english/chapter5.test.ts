import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_5, DHOKRA_STEPS, KITE_PARTS, ORDER_WORDS } from '@/lineart/lessons/english/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the chapter 5 pictures', () => {
  it('lists the book\'s order words, Dhokra steps and kite parts', () => {
    expect(ORDER_WORDS).toHaveLength(7);
    expect(DHOKRA_STEPS[0]).toBe('clay figure');
    expect(KITE_PARTS).toEqual(['nose', 'spine', 'cover', 'tail', 'kite line', 'reel']);
  });
});
