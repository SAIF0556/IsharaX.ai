import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_3, ELEPHANT_SHAPES, HOMES, MASK_STEPS } from '@/lineart/lessons/class3/arts/ch3';

describeChapter(CHAPTER_3);

describe('the facts behind the class 3 arts chapter 3 pictures', () => {
  it('names the four places animals live (page 22)', () => expect(HOMES.map(h => h.place.en)).toEqual(['Sky', 'Water', 'Land', 'Underground']));
  it('makes a mask in four steps (page 25)', () => expect(MASK_STEPS).toHaveLength(4));
  it('builds the elephant from four kinds of shape', () => expect(ELEPHANT_SHAPES).toHaveLength(4));
});
