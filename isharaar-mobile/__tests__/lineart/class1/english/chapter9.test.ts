import { describeChapter } from '../../_support/chapterChecks';
import { ABOUT_ME, CHAPTER_9, COLOUR_OF, FLAG_BANDS, FLOWER_COLOURS, RAINBOW } from '@/lineart/lessons/class1/english/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 1 english chapter 9 pictures', () => {
  it('names the seven rainbow colours from the outside in', () => {
    expect(RAINBOW).toEqual(['red', 'orange', 'yellow', 'green', 'blue', 'indigo', 'violet']);
  });

  it('paints the flowers with rainbow colours and keeps yellow for the Sun', () => {
    FLOWER_COLOURS.forEach(c => expect(RAINBOW).toContain(c));
    expect(FLOWER_COLOURS).not.toContain('yellow');
  });

  it('gives each known thing a rainbow colour', () => {
    COLOUR_OF.forEach(([, colour]) => expect(RAINBOW).toContain(colour));
  });

  it('keeps one blank in every about-me frame', () => {
    ABOUT_ME.forEach(([frame]) => expect(frame.split('___')).toHaveLength(2));
  });

  it('has the flag bands top to bottom', () => {
    expect(FLAG_BANDS).toEqual(['saffron', 'white', 'green']);
  });
});
