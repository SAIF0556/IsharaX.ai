import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_8,
  CREATURES,
  GARIMA,
  GULAB_JAMUNS,
  LET_US_MAKE,
  MULTIPLY_STORIES,
  RITU,
  TURN_AROUND,
  VEHICLES,
  addedUp,
  dealOut,
  groupCount,
  groupsOf,
  sharePer,
  tableFrom,
  tableOf,
  timesBy,
} from '@/lineart/lessons/class2/maths/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 2 maths chapter 8 pictures', () => {
  it('counts wheels, wings, arms and soldiers in equal groups', () => {
    expect(addedUp(VEHICLES.bicycle.count, VEHICLES.bicycle.wheels)).toBe('2 + 2 + 2 + 2');
    expect(timesBy(VEHICLES.bicycle.count, VEHICLES.bicycle.wheels)).toBe(8);
    expect(timesBy(VEHICLES.auto.count, VEHICLES.auto.wheels)).toBe(6);
    expect(timesBy(VEHICLES.car.count, VEHICLES.car.wheels)).toBe(28);
    expect(timesBy(CREATURES.butterfly.count, CREATURES.butterfly.each)).toBe(6);
    expect(timesBy(CREATURES.octopus.count, CREATURES.octopus.each)).toBe(16);
    expect(timesBy(CREATURES.soldiers.count, CREATURES.soldiers.each)).toBe(40);
  });

  it('turns groups around without changing the total, and solves the times stories', () => {
    expect(TURN_AROUND.map(([a, b]) => [timesBy(a, b), timesBy(b, a)])).toEqual([
      [12, 12],
      [20, 20],
      [24, 24],
    ]);
    expect(timesBy(MULTIPLY_STORIES.bindis.packets, MULTIPLY_STORIES.bindis.each)).toBe(40);
    expect(timesBy(MULTIPLY_STORIES.buttons.shirts, MULTIPLY_STORIES.buttons.each)).toBe(28);
    expect(timesBy(MULTIPLY_STORIES.pencils.count, MULTIPLY_STORIES.pencils.price)).toBe(24);
    expect(timesBy(MULTIPLY_STORIES.cars.count, MULTIPLY_STORIES.cars.seats)).toBe(40);
    // Match the following.
    expect([timesBy(3, 9), timesBy(7, 5), timesBy(5, 3), timesBy(4, 10), timesBy(3, 8), timesBy(2, 7)]).toEqual([27, 35, 15, 40, 24, 14]);
  });

  it('builds tables by adding on, and new tables from old ones (Rudra)', () => {
    expect(tableOf(2)).toEqual([2, 4, 6, 8, 10, 12, 14, 16, 18, 20]);
    expect(tableFrom(2, 2)).toEqual(tableOf(4));
    expect(tableFrom(3, 3)).toEqual(tableOf(6));
    expect(tableFrom(3, 4)).toEqual([7, 14, 21, 28, 35, 42, 49, 56, 63, 70]);
    expect(tableFrom(2, 6)).toEqual(tableOf(8));
  });

  it('shares one by one and makes groups by taking away', () => {
    expect(dealOut(GULAB_JAMUNS.total, GULAB_JAMUNS.people)).toEqual([
      [1, 1],
      [2, 2],
      [3, 3],
      [4, 4],
    ]);
    expect(sharePer(RITU.bindis, RITU.cones)).toBe(6);
    expect(groupsOf(GARIMA.beads, GARIMA.perBracelet)).toEqual([20, 15, 10, 5, 0]);
    expect(groupCount(GARIMA.beads, GARIMA.perBracelet)).toBe(4);
    const m = LET_US_MAKE;
    expect([groupCount(m.strings.total, m.strings.size), groupCount(m.bracelets.total, m.bracelets.size), groupCount(m.vases.total, m.vases.size), sharePer(m.candles.total, m.candles.boxes), groupCount(m.shirts.total, m.shirts.size), sharePer(m.bananas.total, m.bananas.monkeys)]).toEqual([3, 6, 5, 9, 5, 8]);
  });
});
