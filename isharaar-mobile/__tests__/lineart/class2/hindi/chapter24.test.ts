import { describeChapter } from '../../_support/chapterChecks';
import { akshars, firstLetter } from '@/lineart/gen/class2/hindi/ch19to26-kit';
import { ACHAMBHA, CALLED, CHAPTER_24, POEM_EVENTS } from '@/lineart/lessons/class2/hindi/ch24';

describeChapter(CHAPTER_24);

describe('the facts behind the class 2 hindi chapter 24 pictures', () => {
  it('tells the poem in four steps, ending with an empty net', () => {
    expect(POEM_EVENTS).toHaveLength(4);
    expect(POEM_EVENTS[POEM_EVENTS.length - 1]).toContain('नहीं');
  });

  it('has exactly one real surprise among the book’s three sentences (page 115)', () => {
    expect(ACHAMBHA).toHaveLength(3);
    expect(ACHAMBHA.filter(s => s.wonder).map(s => s.short)).toEqual(['आधे मैदान में बारिश, आधा सूखा']);
  });

  it('calls the moon मामा and the sun दादा', () => {
    expect(CALLED).toEqual({ चंदा: 'मामा', सूरज: 'दादा' });
  });

  it('splits the words the games build as expected', () => {
    expect(akshars('अचंभा')).toEqual(['अ', 'चं', 'भा']);
    expect(akshars('मछुआरा')).toEqual(['म', 'छु', 'आ', 'रा']);
    expect(akshars('परछाईं')).toEqual(['प', 'र', 'छा', 'ईं']);
    expect(['मछली', 'मामा', 'मैदान'].map(firstLetter)).toEqual(['म', 'म', 'म']);
  });
});
