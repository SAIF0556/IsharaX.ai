import { describeChapter } from '../../_support/chapterChecks';
import { BRUSH_TIMES, CHAPTER_9, CLEANER, DATUN_TREES, MOVES, MOYNA_DAY, PLACES, SKIPS_BEFORE_FRIEND, SLEEP_HOURS, TOO_BITTER, WATER_GLASSES } from '@/lineart/lessons/class3/evs/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 3 evs chapter 9 pictures', () => {
  it('drink 6–8 glasses, sleep 8 hours, brush twice', () => {
    expect(WATER_GLASSES).toBe('6–8');
    expect(SLEEP_HOURS).toBe(8);
    expect(BRUSH_TIMES).toBe(2);
  });

  it('datun twigs are neem, karanj and babool; neem was too bitter for Moyna', () => {
    expect(DATUN_TREES.map(t => t.en)).toEqual(['Neem', 'Karanj', 'Babool']);
    expect(TOO_BITTER.en).toBe('Neem');
  });

  it('the cleaner uses 8–12 peels, 10 cloves, 2 cups of vinegar and 2 weeks of sun', () => {
    expect(CLEANER).toEqual({ peels: '8–12', cloves: 10, vinegarCups: 2, weeks: 2, jarLitre: 0.5 });
  });

  it('duck, frog and cat moves; a friend joins after 10 skips', () => {
    expect(MOVES.map(m => m.animal.en)).toEqual(['Duck', 'Frog', 'Cat']);
    expect(SKIPS_BEFORE_FRIEND).toBe(10);
  });

  it('only the park and the schoolground are safe places to play', () => {
    expect(PLACES.filter(p => p.safe).map(p => p.place.en)).toEqual(['A park', 'A schoolground']);
  });

  it("Moyna's day adds up to 24 hours, with 8 hours of sleep", () => {
    expect(MOYNA_DAY.reduce((s, m) => s + m.hours, 0)).toBe(24);
    expect(MOYNA_DAY[0]?.hours).toBe(8);
  });
});
