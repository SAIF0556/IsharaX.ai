import { describeChapter } from '../../_support/chapterChecks';
import {
  ARRAY,
  ARRAY2,
  BAG,
  BAG_PARTS,
  BIG_DIVS,
  CHAPTER_9,
  GIFT,
  HALVE,
  HARVEST,
  HUSK,
  MEGHA,
  NAINA,
  OIL,
  PICNIC,
  PV_DIVS,
  PV_ROWS,
  RALLY,
  REM_EXAMPLES,
  RIDDLE,
  SABINA,
  SEEMA,
  SHORT,
  SOFIA,
  SOLD,
  SPLIT,
  STATEMENTS,
  STUDENTS,
  SUNITHA_PARTS,
  SUSIE_PARTS,
  TENDER,
  TENS_ROWS,
  THEATRE,
  bagsFor,
  mandiFilled,
  mandiTotal,
  noteWays,
  quotientCols,
  shelves,
  shelvesEach,
  work,
} from '@/lineart/lessons/class5/maths/ch9';
import { divmod } from '@/lineart/gen/class5/maths/ch9to15-kit';

describeChapter(CHAPTER_9);

describe('the facts behind the class 5 maths chapter 9 pictures', () => {
  it('arrays give one multiplication and two division facts (p. 119)', () => {
    expect(ARRAY.rows * ARRAY.cols).toBe(35);
    expect(ARRAY2.rows * ARRAY2.cols).toBe(32);
  });

  it('patterns with 10 and 100 (p. 121)', () => {
    expect(TENS_ROWS.map(([a, b]) => a / b)).toEqual([10, 10, 100, 100, 100]);
    expect(PV_ROWS.map(([a, b]) => a / b)).toEqual([4, 40, 400]);
  });

  it('Let Us Do stories (p. 122)', () => {
    expect(SABINA.km / SABINA.days).toBe(8);
    expect(SEEMA.rupees / SEEMA.note).toBe(42);
    expect(GIFT.rupees / GIFT.few).toBe(1100);
    expect(GIFT.rupees / GIFT.many).toBe(550);
    expect((GIFT.rupees / GIFT.few) * GIFT.many).toBe(11000);
  });

  it('mental strategies (p. 123)', () => {
    expect(SPLIT.big / SPLIT.d + (SPLIT.n - SPLIT.big) / SPLIT.d).toBe(208);
    expect(SHORT.round / SHORT.d - (SHORT.round - SHORT.n) / SHORT.d).toBe(498);
    expect(HALVE.n / 2 / 2).toBe(32);
  });

  it("Susie's and Sunitha's ways give 97 coconuts each, 4 bags each (p. 124)", () => {
    expect(work(SOLD.coconuts, SOLD.customers, SUSIE_PARTS)).toMatchObject({ q: 97, r: 0 });
    expect(work(SOLD.coconuts, SOLD.customers, SUNITHA_PARTS)).toMatchObject({ q: 97, r: 0 });
    expect(bagsFor(97, BAG)).toBe(4);
  });

  it('535 coconuts need 21 full bags and 1 more: 22 (p. 125)', () => {
    expect(HARVEST - SOLD.coconuts).toBe(535);
    expect(work(535, BAG, BAG_PARTS)).toMatchObject({ q: 21, r: 10 });
    expect(bagsFor(535, BAG)).toBe(22);
    expect(REM_EXAMPLES.map(e => work(e.n, e.d, e.parts))).toMatchObject([
      { q: 181, r: 2 },
      { q: 56, r: 6 },
    ]);
  });

  it('buses, picnic and notes (p. 126)', () => {
    expect(divmod(STUDENTS.n, STUDENTS.perBus)).toEqual({ q: 8, r: 14 });
    expect(bagsFor(STUDENTS.n, STUDENTS.perBus)).toBe(9);
    expect(PICNIC.reduce((s, x) => s + x, 0) / 3).toBe(139);
    expect(noteWays(SOFIA.total, SOFIA.notes)).toEqual([
      [0, 26],
      [2, 21],
      [4, 16],
      [6, 11],
      [8, 6],
      [10, 1],
    ]);
  });

  it('oil, husk and tender coconuts (p. 126-128)', () => {
    expect(work(OIL.coconuts, OIL.perLitre, OIL.parts)).toMatchObject({ q: 547, r: 0 });
    expect(547 * OIL.price).toBe(95725);
    expect(work(HUSK.rupees, HUSK.perKg, HUSK.parts)).toMatchObject({ q: 431, r: 0 });
    expect(work(TENDER.rupees, TENDER.sell, TENDER.parts)).toMatchObject({ q: 254, r: 0 });
    expect(TENDER.rupees - 254 * TENDER.buy).toBe(3810);
  });

  it('division using place value (p. 128-131)', () => {
    expect(PV_DIVS.map(([a, b]) => divmod(a, b))).toEqual([
      { q: 12, r: 2 },
      { q: 9, r: 3 },
      { q: 108, r: 0 },
      { q: 22, r: 4 },
    ]);
    expect(BIG_DIVS.map(([a, b]) => divmod(a, b))).toEqual([
      { q: 1172, r: 0 },
      { q: 601, r: 0 },
      { q: 205, r: 4 },
      { q: 306, r: 13 },
    ]);
    expect(work(7032, 6, [1000, 100, 70, 2])).toMatchObject({ q: 1172, r: 0 });
    expect(quotientCols(601)).toEqual([' ', '6', '0', '1']);
    expect(RIDDLE.div * RIDDLE.q).toBe(210);
    expect(RIDDLE.div * RIDDLE.q * RIDDLE.mul).toBe(RIDDLE.product);
  });

  it('Let Us Solve (p. 132-133)', () => {
    expect(bagsFor(THEATRE.people, THEATRE.seats)).toBe(11);
    expect(bagsFor(11, THEATRE.perDay)).toBe(6);
    expect((NAINA.grams - NAINA.left) / NAINA.friends).toBe(200);
    expect((MEGHA.packets * MEGHA.each) / MEGHA.people / MEGHA.days).toBe(5);
    expect(RALLY.km / RALLY.days).toBe(48);
    expect(RALLY.toRatnagiri + RALLY.toGoa).toBe(RALLY.km);
    expect(RALLY.toGoa / RALLY.lastDays).toBe(58);
    expect(shelvesEach).toEqual([66, 38, 150, 30, 87]);
    expect(shelves).toBe(30);
  });

  it("Munshi Lal's table (p. 134)", () => {
    expect(mandiFilled.map(r => [r.rate, r.kg, r.amount])).toEqual([
      [26, 78, 2028],
      [20, 112, 2240],
      [32, 56, 1792],
      [25, 125, 3125],
    ]);
    expect(mandiTotal).toBe(9185);
  });

  it('true and false statements (p. 135)', () => {
    expect(STATEMENTS.map(s => s.left === s.right)).toEqual([true, false, true, false, true]);
  });
});
