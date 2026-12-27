import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_17, DANCE_ORDER, DANCES, WHEEL } from '@/lineart/lessons/class5/arts/ch17';

describeChapter(CHAPTER_17);

describe('the facts behind the class 5 arts chapter 17 pictures', () => {
  it('gives every dance a name, state, costume, prop and meaning', () => {
    expect(DANCE_ORDER.length).toBeGreaterThanOrEqual(8);
    DANCE_ORDER.forEach(id => {
      const d = DANCES[id];
      [d.name, d.state, d.costume, d.prop, d.shows].forEach(b => {
        expect(b.en.length).toBeGreaterThan(0);
        expect(b.hi).toMatch(/[\u0900-\u097F]/);
      });
    });
  });

  it('keeps known dance states', () => {
    expect(DANCES.bihu.state.en).toBe('Assam');
    expect(DANCES.garba.state.en).toBe('Gujarat');
    expect(DANCES.kathakali.state.en).toBe('Kerala');
    expect(WHEEL).toHaveLength(8);
  });
});
