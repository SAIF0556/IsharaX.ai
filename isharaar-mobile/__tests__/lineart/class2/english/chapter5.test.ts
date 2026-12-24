import { describeChapter } from '../../_support/chapterChecks';
import { hasPic } from '@/lineart/gen/class2/english/kit';
import { ACTIONS, BY_SURFACE, CHAPTER_5, POEM_VEHICLES, U_ROWS } from '@/lineart/lessons/class2/english/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 2 english chapter 5 pictures', () => {
  it("keeps the poem's seven ways to travel in order, ending with the rocket", () => {
    expect(POEM_VEHICLES).toEqual(['bus', 'train', 'boat', 'plane', 'taxi', 'car', 'rocket']);
    POEM_VEHICLES.forEach(v => expect(hasPic(v)).toBe(true));
  });

  it("sorts the book's fifteen vehicles by land, air and water, with a picture for each", () => {
    const all = [...BY_SURFACE.land, ...BY_SURFACE.air, ...BY_SURFACE.water];
    expect(all).toHaveLength(15);
    expect(new Set(all).size).toBe(15);
    expect(BY_SURFACE.air).toEqual(['aeroplane', 'helicopter']);
    expect(BY_SURFACE.water).toEqual(['ship', 'boat', 'yacht', 'raft']);
    all.forEach(v => expect(hasPic(v)).toBe(true));
  });

  it('turns the action rhyme into six actions', () => {
    expect(ACTIONS).toEqual(['stop', 'stand', 'sit', 'raise your hand', 'jump', 'run']);
  });

  it('has a picture for every u word', () => {
    U_ROWS.flat().forEach(word => {
      expect(hasPic(word)).toBe(true);
      expect(word).toContain('u');
    });
    expect(U_ROWS[0]?.[0]).toBe('umbrella');
  });
});
