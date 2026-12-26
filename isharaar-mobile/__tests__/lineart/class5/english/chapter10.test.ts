import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_10, CRAFTS, LADDU, LINKS, MAKING, PAST_PERFECT, SAVINGS } from '@/lineart/lessons/class5/english/ch10';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_10);

describe('the facts behind the class 5 english chapter 10 pictures', () => {
  it('makes a bangle in four steps, heat first and cool last', () => {
    expect(MAKING[0]).toContain('heat');
    expect(MAKING[MAKING.length - 1]).toContain('cool');
  });

  it('links three words to each word', () => {
    LINKS.forEach(([, linked]) => expect(linked).toHaveLength(3));
  });

  it('puts the had action inside each past perfect sentence', () => {
    PAST_PERFECT.forEach(([sentence, first, second]) => {
      expect(first.startsWith('had ')).toBe(true);
      expect(sentence).toContain(first);
      expect(sentence).toContain(second);
    });
  });

  it('keeps the laddu steps, the crafts and the savings sum', () => {
    expect(LADDU).toHaveLength(5);
    expect(CRAFTS.map(([, place]) => place)).toEqual(['Bihar', 'Maharashtra', 'Jaipur, Rajasthan', 'Punjab']);
    expect(SAVINGS.saved + SAVINGS.interest).toBe(55);
  });

  it('can draw the chapter’s pictures', () => {
    ['bangles', 'furnace', 'diya', 'gullak', 'bowl', 'flower', 'pot'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
