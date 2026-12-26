import { describeChapter } from '../../_support/chapterChecks';
import { BLEND_WORDS, blendOf, CHAPTER_10, IN_SKY, NEEDS_SUN, SKY_WORDS, SUN_PARTS, sunWord } from '@/lineart/lessons/class3/english/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 3 english chapter 10 pictures', () => {
  it('gives every blend word one of sp, st or sk', () => {
    BLEND_WORDS.forEach(word => expect(blendOf(word)).not.toBeNull());
    expect(blendOf('skate')).toBe('sk');
    expect(blendOf('spoon')).toBe('sp');
    expect(blendOf('moon')).toBeNull();
  });

  it('builds sun words, with a capital for Sunday', () => {
    expect(SUN_PARTS.map(sunWord)).toEqual(['sunlight', 'sunflower', 'sunrays', 'sunset', 'sunrise', 'sunglasses', 'Sunday']);
  });

  it('keeps only sky things in the sky set', () => {
    IN_SKY.forEach(word => expect(SKY_WORDS as readonly string[]).toContain(word));
    expect(IN_SKY.has('store')).toBe(false);
    expect(IN_SKY.has('monkeys')).toBe(false);
  });

  it('says only living things need the Sun', () => {
    expect(NEEDS_SUN.filter(([, needs]) => needs).map(([name]) => name)).toEqual(['sunflower', 'plants', 'children']);
  });
});
