import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { CHAPTER_10, FEATHER_PLACES, PARTS, SAME_END, WHERE, WHO } from '@/lineart/lessons/class2/english/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 2 english chapter 10 pictures', () => {
  it('puts the feathers in the tail, then the wings, then on the head', () => {
    expect(FEATHER_PLACES).toEqual(['tail', 'wings', 'head']);
  });

  it('breaks each word into parts that join back into the word', () => {
    expect(PARTS.map(p => p.join(''))).toEqual(['peacock', 'feather', 'beautiful', 'colourful', 'another']);
    expect(PARTS.map(p => p.length)).toEqual([2, 2, 3, 3, 3]);
  });

  it('pairs each word with a bird name that ends the same way, with a picture of the bird', () => {
    SAME_END.forEach(([word, birdName]) => {
      const end = word === 'block' ? 'ock' : word.slice(-2);
      expect(birdName.endsWith(end)).toBe(true);
      expect(hasPic(birdName)).toBe(true);
    });
  });

  it('keeps the five who and where boxes, with a picture for every place', () => {
    expect(WHO).toHaveLength(5);
    WHERE.forEach(place => expect(hasPic(place)).toBe(true));
  });
});
