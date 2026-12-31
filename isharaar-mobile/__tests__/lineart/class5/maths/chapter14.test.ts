import { describeChapter } from '../../_support/chapterChecks';
import {
  ANT_ROUTES,
  CAMP,
  CHAPTER_14,
  SUNRISE,
  ZOO,
  animalAt,
  behind,
  dirFrom,
  leftOf,
  rightOf,
  routeLength,
  shortest,
  tentNearestLake,
  tentWestOfRoad,
  turnName,
  walk,
} from '@/lineart/lessons/class5/maths/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 5 maths chapter 14 pictures', () => {
  it('facing the rising Sun: east ahead, north left, south right, west behind (p. 171)', () => {
    expect([SUNRISE, leftOf(SUNRISE), rightOf(SUNRISE), behind(SUNRISE)]).toEqual(['east', 'north', 'south', 'west']);
  });

  it('our camp fits every clue (p. 172)', () => {
    expect(tentWestOfRoad.map(t => t.colour.en)).toEqual(['blue']);
    expect(tentNearestLake?.colour.en).toBe('green');
    const [, green, purple, yellow] = CAMP.tents;
    expect(green && purple && dirFrom(green.at, purple.at)).toBe('north');
    expect(yellow && dirFrom(CAMP.lake, yellow.at)).toBe('south');
    expect(dirFrom(CAMP.lake, CAMP.newTent)).toBe('east');
  });

  it('bus turns right twice (p. 174)', () => {
    expect([turnName('north', 'east'), turnName('east', 'south')]).toEqual(['right', 'right']);
  });

  it('anthill: laddoos 2 cm east; apple route 10 cm, shortest 6 cm (p. 177)', () => {
    expect(walk(ANT_ROUTES.laddoos)).toEqual([2, 0]);
    expect(walk(ANT_ROUTES.sugar)).toEqual([0, 3]);
    expect(walk(ANT_ROUTES.bread)).toEqual([-3, -2]);
    expect(walk(ANT_ROUTES.apple)).toEqual([3, -3]);
    expect(routeLength(ANT_ROUTES.apple)).toBe(10);
    expect(shortest(walk(ANT_ROUTES.apple))).toBe(6);
  });

  it('zoo: panda (1,1), tortoise (4,1), snake at (1,4) (p. 178)', () => {
    expect(animalAt([1, 1])?.en).toBe('panda');
    expect(animalAt([4, 1])?.en).toBe('tortoise');
    expect(animalAt([1, 4])?.en).toBe('snake');
    expect(new Set(ZOO.map(a => a.at.join(','))).size).toBe(ZOO.length);
  });
});
