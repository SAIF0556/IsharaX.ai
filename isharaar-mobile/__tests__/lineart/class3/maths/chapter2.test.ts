import { describeChapter } from '../../_support/chapterChecks';
import {
  BIG_CUBE_PARTS,
  CHAPTER_2,
  DIE_PAIRS,
  ENGINE,
  FACES,
  MODEL_LAYERS,
  ROCKET,
  countOf,
  kindOf,
  opposite,
  stairCubes,
} from '@/lineart/lessons/class3/maths/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 3 maths chapter 2 pictures', () => {
  it('counts the shapes in Jaya’s rocket and Devika’s engine (pp. 9-10)', () => {
    expect(['cube', 'cuboid', 'cone', 'cylinder'].map(s => countOf(ROCKET, s as never))).toEqual([2, 4, 1, 1]);
    expect(['cylinder', 'cone', 'cuboid', 'cube'].map(s => countOf(ENGINE, s as never))).toEqual([1, 2, 1, 1]);
  });

  it('gives a cube 6 faces, 12 edges and 8 corners, counted on the drawing', () => {
    expect(FACES.cube.flat).toBe(6);
    expect(BIG_CUBE_PARTS.edges.length + BIG_CUBE_PARTS.hiddenEdges.length).toBe(FACES.cube.edges);
    expect(BIG_CUBE_PARTS.corners.length + 1).toBe(8);
  });

  it('sorts the shapes by their faces (p. 12)', () => {
    expect(kindOf('cube')).toBe('flat');
    expect(kindOf('cuboid')).toBe('flat');
    expect(kindOf('cylinder')).toBe('both');
    expect(kindOf('cone')).toBe('both');
    expect(kindOf('sphere')).toBe('curved');
    expect(FACES.sphere.edges).toBe(0);
  });

  it('pairs opposite faces of a die to make 7 (p. 14)', () => {
    expect(DIE_PAIRS).toEqual([
      [1, 6],
      [2, 5],
      [3, 4],
    ]);
    expect([1, 2, 3].map(opposite)).toEqual([6, 5, 4]);
  });

  it('builds the model from the bottom up and counts the stair', () => {
    expect(MODEL_LAYERS.map(l => l.shape)).toEqual(['cuboid', 'cylinder', 'cuboid', 'cone']);
    expect(stairCubes).toBe(6);
  });
});
