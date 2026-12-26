import { describeChapter } from '../../_support/chapterChecks';
import { akshars } from '@/lineart/gen/class5/hindi/ch1to6-kit';
import {
  CHAPTER_6,
  COME_VERBS,
  FOREST_CARE,
  FOREST_HARM,
  FROGS,
  FROG_EVENTS,
  GO_VERBS,
  HIDDEN,
  IDIOMS,
  LION_QUALITIES,
  MOVES,
  PAINTER_QUALITIES,
  POET_MANGOES,
  POET_PEOPLE,
  PRONOUNS,
  PRONOUN_SWAPS,
  RHYMES,
  STORY_EVENTS,
  TREES,
  hiddenAt,
  mangoes,
  rhymeTail,
} from '@/lineart/lessons/class5/hindi/ch6';

describeChapter(CHAPTER_6);

describe('class 5 hindi chapter 6 facts', () => {
  it('tells the poem and the folk tale in steps', () => {
    expect(STORY_EVENTS).toHaveLength(6);
    expect(FROG_EVENTS).toHaveLength(5);
  });

  it('keeps four idioms and three ways of moving', () => {
    expect(IDIOMS).toHaveLength(4);
    expect(MOVES.map(m => m.verb)).toEqual(['आ गया', 'खिसका', 'निकल गया']);
  });

  it('keeps coming and going verbs apart', () => {
    expect(COME_VERBS).toHaveLength(5);
    expect(GO_VERBS).toHaveLength(5);
    COME_VERBS.forEach(v => expect(GO_VERBS).not.toContain(v));
  });

  it('gives the painter and the lion different qualities', () => {
    PAINTER_QUALITIES.forEach(q => expect(LION_QUALITIES).not.toContain(q));
  });

  it('swaps each noun for a pronoun', () => {
    PRONOUN_SWAPS.forEach(s => {
      expect(s.pronoun).not.toContain('चित्रकार');
      expect(s.pronoun).not.toContain('शेर');
      expect(PRONOUNS.some(p => s.pronoun.split(' ').includes(p))).toBe(true);
    });
  });

  it('pairs words whose endings match', () => {
    expect(rhymeTail('चित्र')).toBe('ित्र');
    RHYMES.forEach(([a, c]) => expect(rhymeTail(a)).toBe(rhymeTail(c)));
    expect(rhymeTail('शेर')).not.toBe(rhymeTail('दूर'));
  });

  it('hides a tree in each word', () => {
    HIDDEN.forEach(h => {
      expect(TREES).toContain(h.tree);
      const at = hiddenAt(h.word, h.tree);
      expect(at.length).toBeGreaterThan(0);
      expect(at.map(i => akshars(h.word)[i]).join('')).toBe(h.tree);
    });
    expect(hiddenAt('बेलन', 'नीम')).toEqual([]);
    expect(TREES).toHaveLength(12);
  });

  it('doubles the mangoes like the poet’s puzzle', () => {
    expect(mangoes(5)).toBe(31);
    expect(mangoes(POET_PEOPLE)).toBe(POET_MANGOES);
  });

  it('sends each frog to the other’s city', () => {
    const [a, c] = FROGS;
    expect(a?.to).toBe(c?.from);
    expect(c?.to).toBe(a?.from);
  });

  it('keeps forest dos and don’ts', () => {
    expect(FOREST_CARE).toHaveLength(4);
    expect(FOREST_HARM).toHaveLength(4);
  });
});
