import { describeChapter } from '../../_support/chapterChecks';
import { ANIMAL_FEELINGS, CHAPTER_17, EMOTIONS, SITUATIONS } from '@/lineart/lessons/class4/arts/ch17';

// The book's chapter 17 is short (two activities on four pages), so it gets four lessons, not five.
describeChapter(CHAPTER_17, { minLessons: 4 });

describe('the facts behind the class 4 arts chapter 17 pictures', () => {
  it('draws the book’s four emotions (page 171)', () => expect(EMOTIONS.map(e => e.name.en)).toEqual(['Anger', 'Sadness', 'Happiness', 'Fearfulness']));
  it('lists the six worksheet situations (page 172)', () => expect(SITUATIONS).toHaveLength(6));
  it('gives every animal feeling one of the four emotions', () => ANIMAL_FEELINGS.forEach(a => expect(EMOTIONS[a.feel]).toBeDefined()));
});
