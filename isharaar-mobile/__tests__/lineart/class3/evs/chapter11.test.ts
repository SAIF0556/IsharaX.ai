import { describeChapter } from '../../_support/chapterChecks';
import { BRICK_BUILDINGS, CHAPTER_11, CLAY_STEPS, CLAY_THINGS, PATTERN_ANIMALS, POT_STEPS, SAFETY_GEAR } from '@/lineart/lessons/class3/evs/ch11';

describeChapter(CHAPTER_11);

describe('the facts behind the class 3 evs chapter 11 pictures', () => {
  it('pot, gullak, birdbath and kulhad are clay things', () => {
    expect(CLAY_THINGS).toHaveLength(4);
    expect(CLAY_THINGS[1]?.hi).toBe('गुल्लक');
  });

  it('a pot is wetted, pounded, kneaded, shaped on the wheel, dried, then baked in the kiln', () => {
    expect(POT_STEPS).toHaveLength(6);
    expect(POT_STEPS[3]?.en).toContain('wheel');
    expect(POT_STEPS[5]?.en).toContain('kiln');
  });

  it('home-made clay: collect, sieve, soak, pour off, knead', () => {
    expect(CLAY_STEPS).toHaveLength(5);
    expect(CLAY_STEPS[1]?.en).toContain('Sieve');
  });

  it('patterned animals include the leopard and the squirrel', () => {
    expect(PATTERN_ANIMALS.map(a => a.en)).toEqual(expect.arrayContaining(['Leopard', 'Squirrel', 'Zebra']));
  });

  it('bricks build houses, schools and hospitals; safety gear is helmet, vest and footwear', () => {
    expect(BRICK_BUILDINGS.map(b => b.en)).toEqual(['Houses', 'Schools', 'Hospitals']);
    expect(SAFETY_GEAR).toHaveLength(3);
  });
});
