import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_3, FACTS } from '@/lineart/lessons/english/ch3';

describeChapter(CHAPTER_3);

describe('English chapter 3 facts', () => {
  it('matches the helping verbs of the book', () => {
    expect(FACTS.modals.must).toBe('compulsion');
    expect(Object.keys(FACTS.modals)).toHaveLength(6);
  });
  it('has the bird homes in order', () => {
    expect(FACTS.birdHomes[0]).toBe('shell');
  });
  it('names the spices in Hindi', () => {
    expect(FACTS.spices.turmeric).toBe('haldi');
    expect(FACTS.spices.ginger).toBe('adrak');
  });
});
