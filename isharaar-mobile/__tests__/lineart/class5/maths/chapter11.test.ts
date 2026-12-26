import { describeChapter } from '../../_support/chapterChecks';
import {
  ABC,
  BOWTIE,
  CHAPTER_11,
  DESK_TILES,
  FIELD,
  GARDENS,
  PATCH,
  PENTAGON,
  QUILT,
  SAME_P,
  SQUARE,
  TRISHA,
  TWELVE,
  area,
  figureArea,
  gameShapes,
  gamePerimeters,
  gardenBreadth,
  lacesThatFit,
  perimeter,
  quiltBorder,
  rectsWithPerimeter,
} from '@/lineart/lessons/class5/maths/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 5 maths chapter 11 pictures', () => {
  it('lace: only the green lace (50 units) covers a 15 by 10 border (p. 142)', () => {
    expect(quiltBorder).toBe(50);
    expect(lacesThatFit.map(x => x.en)).toEqual(['green lace']);
    expect([2 * QUILT.l, 2 * QUILT.b]).toEqual([30, 20]);
  });

  it('equal sides and rectangles with perimeters 26 and 18 (p. 142)', () => {
    expect(PENTAGON.sides * PENTAGON.side).toBe(20);
    expect(BOWTIE.sides * BOWTIE.side).toBe(30);
    expect(rectsWithPerimeter(26)).toContainEqual([8, 5]);
    expect(rectsWithPerimeter(18)).toContainEqual([5, 4]);
    rectsWithPerimeter(26).forEach(([l, b]) => expect(perimeter(l, b)).toBe(26));
  });

  it("Preetha's desk: 54 squares, 108 small triangles, 12 big triangles (p. 144)", () => {
    expect(DESK_TILES).toEqual({ blue: 54, green: 108, red: 12 });
  });

  it('grid areas: A 12, B 8, C 10; gardens 10 and 12 (p. 145)', () => {
    expect(ABC.map(r => area(r.cols, r.rows))).toEqual([12, 8, 10]);
    expect(GARDENS.map(r => area(r.cols, r.rows))).toEqual([10, 12]);
  });

  it('same area different perimeter; Trisha; same perimeter different area (p. 147)', () => {
    expect(TWELVE.map(([l, b]) => [area(l, b), perimeter(l, b)])).toEqual([
      [12, 14],
      [12, 16],
      [12, 26],
    ]);
    expect(TRISHA.map(([l, b]) => [area(l, b), perimeter(l, b)])).toEqual([
      [6, 10],
      [12, 14],
    ]);
    expect(SAME_P.map(([l, b]) => [area(l, b), perimeter(l, b)])).toEqual([
      [5, 12],
      [9, 12],
    ]);
  });

  it('6 rows of 4 = 24; perimeter 20; square of 5: 25 and 20 (p. 150-151)', () => {
    expect(area(PATCH.l, PATCH.b)).toBe(24);
    expect(perimeter(PATCH.l, PATCH.b)).toBe(20);
    expect([SQUARE * SQUARE, 4 * SQUARE]).toEqual([25, 20]);
  });

  it('field 1,428 square m; garden breadth 4 m; figure 576 square cm (p. 153)', () => {
    expect(area(FIELD.l, FIELD.b)).toBe(1428);
    expect(gardenBreadth).toBe(4);
    expect(figureArea).toBe(576);
  });

  it('tile game: 4 tiles make 10, then 12, then 24 (p. 154)', () => {
    expect(gameShapes.map(s => s.length)).toEqual([4, 5, 11]);
    expect(gamePerimeters).toEqual([10, 12, 24]);
  });
});
