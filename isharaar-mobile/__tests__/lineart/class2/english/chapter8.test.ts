import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { CHAPTER_8, CK_ROWS, CLOUD_COLOURS, CLOUD_SHAPES, DAY_SKY, DOTS, NIGHT_SKY } from '@/lineart/lessons/class2/english/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 2 english chapter 8 pictures', () => {
  it('sees a bear, a ship and an elephant, in that order', () => {
    expect(CLOUD_SHAPES).toEqual(['bear', 'ship', 'elephant']);
    CLOUD_SHAPES.forEach(s => expect(hasPic(s)).toBe(true));
  });

  it('allows white, grey, black and red (sunset) clouds but not green or blue', () => {
    expect(Object.entries(CLOUD_COLOURS).filter(([, ok]) => ok).map(([c]) => c)).toEqual(['white', 'grey', 'black', 'red']);
    expect(CLOUD_COLOURS.green).toBe(false);
  });

  it('puts the sun in the day sky and the moon and stars in the night sky', () => {
    expect(DAY_SKY).toContain('sun');
    expect(NIGHT_SKY).toEqual(['moon', 'star']);
    [...DAY_SKY, ...NIGHT_SKY].forEach(s => expect(hasPic(s)).toBe(true));
  });

  it('labels the dots A to H in alphabetical order inside the picture', () => {
    expect(DOTS.map(([l]) => l).join('')).toBe('ABCDEFGH');
    DOTS.forEach(([, [x, y]]) => {
      expect(x).toBeGreaterThan(10);
      expect(y).toBeLessThan(230);
    });
  });

  it("keeps page 60's thirteen ck words, all ending with ck", () => {
    expect(CK_ROWS.flat()).toHaveLength(13);
    CK_ROWS.flat().forEach(word => expect(word.endsWith('ck')).toBe(true));
  });
});
