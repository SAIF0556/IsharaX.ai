import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_2, JALI_STEPS, JUICY, NATURE_THINGS } from '@/lineart/lessons/class3/arts/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 3 arts chapter 2 pictures', () => {
  it('asks about the three juicy foods of page 15', () => expect(JUICY.map(j => j.food.en)).toEqual(['Beetroot', 'Jamun', 'Mango']));
  it('makes a paper jali in four steps', () => expect(JALI_STEPS).toHaveLength(4));
  it('looks at leaves, flowers, bark, seeds and roots on the walk', () => expect(NATURE_THINGS).toHaveLength(5));
});
