import { describeChapter } from '../../_support/chapterChecks';
import { startsWithWord } from '@/lineart/gen/class2/hindi/ch10to18-kit';
import { CHAPTER_12, EE, EVENTS, FLOWERS, HIDDEN, SPICES, VEGETABLES } from '@/lineart/lessons/class2/hindi/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 2 hindi chapter 12 pictures', () => {
  it('lists what Tosiya sees as the story does', () => {
    // Pages 47-48: the spices, flowers and vegetables, five of each.
    expect(SPICES).toEqual(['लाल मिर्च', 'जीरा', 'हल्दी', 'धनिया', 'मेथी']);
    expect(FLOWERS).toEqual(['गेंदा', 'चमेली', 'सदाबहार', 'गुलाब', 'सूरजमुखी']);
    expect(VEGETABLES).toEqual(['गाजर', 'बैंगन', 'टमाटर', 'सेम', 'मटर']);
    expect(EVENTS).toHaveLength(6);
  });

  it('hides each word at the start of its colour word', () => {
    // Page 50: गुलाबी में गुलाब, and the same for आसमानी, बैंगनी, सिंदूरी.
    HIDDEN.forEach(h => {
      expect(startsWithWord(h.colour, h.inner)).toBe(true);
      expect(h.colour).toBe(h.inner + EE);
    });
    expect(startsWithWord('नीला', 'नी')).toBe(true);
    expect(startsWithWord('बैंगनी', 'बैल')).toBe(false);
  });
});
