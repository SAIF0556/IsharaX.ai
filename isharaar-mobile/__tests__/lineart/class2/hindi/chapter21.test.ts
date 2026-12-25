import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_21, POEM_EVENTS, SAME_ENDING, endsAlike } from '@/lineart/lessons/class2/hindi/ch21';

describeChapter(CHAPTER_21);

describe('the facts behind the class 2 hindi chapter 21 pictures', () => {
  it('keeps the poem’s order', () => {
    // Page 103: the ride, the climb, the stop, then the ant pushes.
    expect(POEM_EVENTS[0]).toBe('हाथी साइकिल पर');
    expect(POEM_EVENTS[POEM_EVENTS.length - 1]).toBe('चींटी ने धक्का दिया');
  });

  it('pairs only words that end with the same written akshar', () => {
    SAME_ENDING.forEach(([a, b]) => expect(endsAlike(a, b)).toBe(true));
    expect(endsAlike('चक्का', 'दद्दा')).toBe(false);
  });
});
