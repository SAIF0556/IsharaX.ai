import { describeChapter } from '../../_support/chapterChecks';
import { cashTotal } from '@/lineart/gen/class1/maths/pictures12';
import { evalSum, relation } from '@/lineart/gen/class1/maths/pictures13';
import { CH13, CHAPTER_13 } from '@/lineart/lessons/class1/maths/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 1 maths chapter 13 pictures', () => {
  it("puts the book's toy counts in the cupboard", () => {
    expect(CH13.toys).toEqual({ elephant: 4, teddy: 3, car: 2, doll: 5 });
    const all = CH13.shelves.flat();
    (Object.keys(CH13.toys) as (keyof typeof CH13.toys)[]).forEach(t => expect(all.filter(x => x === t)).toHaveLength(CH13.toys[t]));
    expect(CH13.compare.map(([a, b]) => relation(CH13.toys[a], CH13.toys[b]))).toEqual(['more', 'less', 'less', 'less']);
  });

  it('solves every puzzle it shows', () => {
    const [a, b, top, c, e] = CH13.vBalls.values;
    expect([...CH13.vBalls.values].sort()).toEqual([1, 2, 3, 4, 5]);
    expect(a + b + top).toBe(top + c + e);
    CH13.grid.forEach((row, r) => {
      expect(new Set(row).size).toBe(3);
      expect(new Set(CH13.grid.map(x => x[r])).size).toBe(3);
    });
    expect(CH13.gillu.filter(s => evalSum(s) === 8)).toHaveLength(1);
    expect(CH13.seeds.reduce<number>((s, n) => s + n, 0)).toBe(17);
    CH13.seeds.forEach(n => expect(CH13.chart.flat()).toContain(n));
    const { centre, row, col } = CH13.cross;
    expect(row[0] + centre + row[1]).toBe(col[0] + centre + col[1]);
    expect([centre, ...row, ...col].sort()).toEqual([5, 6, 7, 8, 9]);
    expect(cashTotal(CH13.coins49)).toBe(49);
    expect(CH13.coins49).toHaveLength(7);
  });
});
