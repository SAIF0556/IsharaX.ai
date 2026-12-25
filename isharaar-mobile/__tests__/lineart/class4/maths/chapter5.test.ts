import { describeChapter } from '../../_support/chapterChecks';
import { GROUP_ROUNDS } from '@/chapterGames/class4/maths/ch5';
import {
  BARFIS,
  CHAPTER_5,
  COOKIES,
  COOKIE_CHILDREN,
  DIYAS,
  DOSA_EIGHTHS,
  DOSA_ORDER,
  GUESTS,
  SUMEDHA_LAST,
  THIRD_FOLDS,
  bigger,
  gardenBeds,
  partOf,
  sameFraction,
} from '@/lineart/lessons/class4/maths/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 4 maths chapter 5 pictures', () => {
  it('keeps two quarters equal to one half (p. 62)', () => {
    expect(sameFraction([2, 4], [1, 2])).toBe(true);
  });

  it('follows the dhokla story (pp. 64-66)', () => {
    expect(GUESTS.map(g => g.people)).toEqual([2, 3, 4, 5]);
    expect(SUMEDHA_LAST).toEqual([2, 5]);
    expect(bigger([1, 9], [1, 11])).toBe(true);
  });

  it('lets roses take over Idha’s garden in the book’s order (pp. 69-70)', () => {
    expect(gardenBeds(2).map(b => b.en)).toEqual(['Rose', 'Rose', 'Mogra', 'Marigold', 'Jasmine']);
    expect(gardenBeds(3).map(b => b.en)).toEqual(['Rose', 'Rose', 'Rose', 'Mogra', 'Marigold']);
    expect(gardenBeds(4).map(b => b.en)).toEqual(['Rose', 'Rose', 'Rose', 'Rose', 'Marigold']);
    expect(gardenBeds(5).every(b => b.en === 'Rose')).toBe(true);
  });

  it('fills Karan’s dosas exactly (pp. 72-73)', () => {
    expect(DOSA_ORDER.reduce((s, o) => s + o.part[0], 0)).toBe(3);
    expect(DOSA_EIGHTHS.reduce((s, o) => s + o.part[0], 0)).toBe(8);
  });

  it('finds fractions of groups (pp. 73-75)', () => {
    expect(partOf(DIYAS, 4)).toBe(2);
    expect(COOKIE_CHILDREN.map(c => partOf(COOKIES, c))).toEqual([4, 2, 6, 3]);
    expect(partOf(BARFIS, 4)).toBe(4);
    expect(GROUP_ROUNDS.every(g => Number.isInteger(partOf(g.total, g.parts)))).toBe(true);
  });

  it('answers the folding and fraction chart questions (pp. 76-77)', () => {
    expect(THIRD_FOLDS.every(f => sameFraction(f, [1, 3]))).toBe(true);
    expect(sameFraction([2, 4], [1, 2])).toBe(true);
    expect(bigger([2, 3], [1, 2])).toBe(true);
    expect(sameFraction([3, 6], [2, 8])).toBe(false);
    expect(sameFraction([2, 8], [1, 4])).toBe(true);
  });
});
