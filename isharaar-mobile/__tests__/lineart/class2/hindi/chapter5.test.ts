import { describeChapter } from '../../_support/chapterChecks';
import { firstLetter } from '@/lineart/gen/class2/hindi/ch1to9-kit';
import { BHA_WORDS, CHANDRA_TASK, CHAPTER_5, fixChandra, hasChandra, PHA_WORDS, SENTENCES, STORY } from '@/lineart/lessons/class2/hindi/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 2 hindi chapter 5 pictures', () => {
  it('keeps the story’s facts (pages 16 to 18)', () => {
    expect(STORY.calls).toBe('थाथा');
    expect(STORY.lovingName).toBe('थाथू');
    expect(STORY.moveAside).toEqual(['बकरियाँ', 'गायें']);
  });

  it('puts the chandrabindus where the book’s task needs them (page 19)', () => {
    expect(CHANDRA_TASK.map(t => fixChandra(t.plain, t.at))).toEqual(['ऊँची', 'चाँद', 'उँगलियाँ', 'फाँदती']);
    CHANDRA_TASK.forEach(t => expect(hasChandra(t.plain)).toBe(false));
  });

  it('keeps every sentence to the 3 or 4 cards an order round allows', () => {
    SENTENCES.forEach(s => expect(s.length === 3 || s.length === 4).toBe(true));
  });

  it('starts each tongue-twister word with its letter', () => {
    PHA_WORDS.forEach(w => expect(firstLetter(w)).toBe('फ'));
    BHA_WORDS.forEach(w => expect(firstLetter(w)).toBe('भ'));
  });
});
