import { describeChapter } from '../../_support/chapterChecks';
import {
  APPLES,
  BABLI,
  BALUSHAHI,
  BOOKS,
  CHAPTER_4,
  MAGIC,
  NEAR_100,
  PLANTS,
  PUZZLE,
  RACE,
  RADISHES,
  RUNS,
  SEED_TABLE,
  VEG_BOX,
  colSums,
  diagSums,
  gridMove,
  hidden,
  landings,
  monuments,
  raceTotals,
  rowSums,
  stampsAfterGift,
  stampsNow,
  stillNeeded,
} from '@/lineart/lessons/class3/maths/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 3 maths chapter 4 pictures', () => {
  it('finds the hidden seeds of the table (p. 29)', () => {
    expect(SEED_TABLE.map(([t, s]) => hidden(t, s))).toEqual([3, 7, 11, 11, 16, 15]);
  });

  it('adds and takes away the balushahi and books (p. 30-31)', () => {
    expect(BALUSHAHI.nandini + BALUSHAHI.chirag).toBe(12);
    expect(BALUSHAHI.nandini - BALUSHAHI.chirag).toBe(2);
    expect(BOOKS.story + BOOKS.puzzle).toBe(16);
  });

  it('counts the stamps (p. 32-33)', () => {
    expect(stampsAfterGift).toBe(22);
    expect(stampsNow).toBe(52);
    expect(monuments).toBe(15);
    expect(stillNeeded).toBe(23);
  });

  it('jumps on the ginladi (p. 34)', () => {
    expect(landings(7, 10)).toEqual([17, 27, 37, 47, 57, 67, 77, 87, 97]);
    expect(landings(76, -10)).toEqual([66, 56, 46, 36, 26, 16, 6]);
    expect([34 + 6, 23 + 12, 33 - 5, 42 - 15]).toEqual([40, 35, 28, 27]);
  });

  it('moves the counter on the number grid, backward when forward runs off the grid (p. 36)', () => {
    expect(gridMove(23, 11)).toBe(34);
    expect(gridMove(19, 54)).toBe(73);
    expect(gridMove(45, 34)).toBe(79);
    expect(gridMove(75, 56)).toBe(19);
    expect(gridMove(30, 66)).toBe(96);
    expect(gridMove(89, 63)).toBe(26);
  });

  it('uses each of 1 to 9 once, and the magic square makes 15 every way (p. 37)', () => {
    [PUZZLE, MAGIC].forEach(g => expect([...g.flat()].sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]));
    expect(rowSums(PUZZLE).reduce((a, b) => a + b)).toBe(45);
    expect(colSums(PUZZLE).reduce((a, b) => a + b)).toBe(45);
    expect([...rowSums(MAGIC), ...colSums(MAGIC), ...diagSums(MAGIC)]).toEqual(Array(8).fill(15));
  });

  it('solves the number stories (p. 38-42)', () => {
    expect(RADISHES.red + RADISHES.white).toBe(61);
    expect(VEG_BOX.total - VEG_BOX.tomatoes).toBe(35);
    expect(APPLES.nandini + APPLES.chirag).toBe(152);
    expect(APPLES.nandini - APPLES.chirag).toBe(18);
    expect(BABLI.monday + BABLI.tuesday).toBe(79);
    expect(BABLI.tuesday - BABLI.monday).toBe(11);
    expect(RUNS.beforeLunch + RUNS.afterLunch).toBe(121);
    expect(PLANTS.brought - PLANTS.left).toBe(27);
  });

  it('plays the race to 100 as in the book (p. 42)', () => {
    expect(RACE.every(n => n >= 1 && n <= 10)).toBe(true);
    expect(raceTotals).toEqual([9, 19, 27, 36, 46, 54, 64, 74, 83, 90, 100]);
  });

  it('sorts the sums into more or less than 100 (p. 43)', () => {
    expect(NEAR_100.filter(e => e.value > 100).map(e => e.text)).toEqual(['150 − 49', '199 − 90', '70 + 30 + 1', '95 + 10 + 5', '124 + 23 + 20']);
    expect(NEAR_100.every(e => e.value !== 100)).toBe(true);
  });
});
