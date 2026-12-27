import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_2, COLLAGE_STEPS, FROTTAGE_STEPS, LEAF_PRINT_STEPS, TECHNIQUES, TEXTURES, TREE_PARTS } from '@/lineart/lessons/class4/arts/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 4 arts chapter 2 pictures', () => {
  it('names four textures felt by touch (page 18)', () => expect(TEXTURES.map(t => t.kind)).toEqual(['rough', 'smooth', 'bumpy', 'soft']));
  it('teaches three techniques (page 18)', () => expect(TECHNIQUES.map(t => t.name.en)).toEqual(['Frottage', 'Collage', 'Leaf printing']));
  it('lists seven parts of a tree (page 19)', () => expect(TREE_PARTS).toHaveLength(7));
  it('makes a frottage in five steps (page 22)', () => expect(FROTTAGE_STEPS).toHaveLength(5));
  it('makes the collage in five steps (page 23)', () => expect(COLLAGE_STEPS).toHaveLength(5));
  it('prints leaves in seven steps (page 24)', () => expect(LEAF_PRINT_STEPS).toHaveLength(7));
});
