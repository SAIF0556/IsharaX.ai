import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_10, doesOf, POEM, QUESTION_WORDS, RAINBOW } from '@/lineart/lessons/class2/hindi/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 2 hindi chapter 10 pictures', () => {
  it('names the poem’s things in the order of its verses', () => {
    // Pages 36-37: moon, sun, rivers, hills, trees, flowers, clouds, and last of all "we".
    expect(POEM.map(p => p.thing)).toEqual(['चाँद', 'सूरज', 'नदियाँ', 'पर्वत', 'पेड़', 'फूल', 'बादल', 'हम']);
    expect(doesOf('बादल').hi).toContain('इंद्रधनुष');
    expect(() => doesOf('तारे')).toThrow();
  });

  it('keeps the question words of the think-and-write page', () => {
    // Page 38 lists कौन, कब, कहाँ, क्या, क्यों, कैसे, किसके, किसने.
    QUESTION_WORDS.forEach(q => expect(['कौन', 'कब', 'कहाँ', 'क्या', 'क्यों', 'कैसे', 'किसके', 'किसने']).toContain(q.word));
  });

  it('lists the rainbow colours as the book does', () => {
    // Page 39: लाल, नारंगी, पीला, हरा, नीला, जामुनी, बैंगनी.
    expect(RAINBOW).toEqual(['लाल', 'नारंगी', 'पीला', 'हरा', 'नीला', 'जामुनी', 'बैंगनी']);
  });
});
