import { describeChapter } from '../../_support/chapterChecks';
import { BOX_PARTS, CHAPTER_2, CORNERS, INSTRUMENTS, LOOK_ALIKE, ODD_ROWS, oddOne } from '@/lineart/lessons/class2/maths/ch2';

describeChapter(CHAPTER_2);

describe('the facts behind the class 2 maths chapter 2 pictures', () => {
  it("decorates Heena and Atif's gift box with 6 stars, 12 ribbons and 8 pompoms", () => {
    expect(BOX_PARTS).toEqual({ faces: 6, edges: 12, corners: 8 });
  });

  it('matches the instruments to their solids as the book does', () => {
    expect(INSTRUMENTS).toEqual({ drum: 'cylinder', matka: 'sphere', shehnai: 'cone', harmonium: 'cuboid' });
  });

  it('counts corners: none on a sphere or cylinder, one on a cone, eight on a box', () => {
    expect(CORNERS).toEqual({ cube: 8, cuboid: 8, cylinder: 0, cone: 1, sphere: 0 });
  });

  it('names the shapes of the "Let us Think" table', () => {
    expect(LOOK_ALIKE.map(t => [t.thing.en, t.kind])).toEqual([
      ['dice', 'cube'],
      ['crayon box', 'cuboid'],
      ['carrot', 'cone'],
      ['ice-cream cone', 'cone'],
      ['chalk', 'cylinder'],
      ['bottle', 'cylinder'],
      ['ball', 'sphere'],
    ]);
  });

  it('finds exactly one odd thing in each row', () => {
    expect(ODD_ROWS.map(row => row[oddOne(row)]?.name.en)).toEqual(['orange', 'house', 'pipe']);
  });
});
