import { describeChapter } from '../../_support/chapterChecks';
import {
  BOTH_WAYS,
  CHAPTER_8,
  DANCES,
  DAYS_HE_STAYS,
  DESCRIBING,
  DOUBLES,
  FEAST,
  HARVEST_FESTIVALS,
  MONTHS,
  ONE_WAY,
  STEPS_ASKED,
  STEPS_LEFT,
  STEPS_TAKEN,
  VISITS_A_YEAR,
  WORLDS,
  backwards,
  doubled,
  readsBothWays,
} from '@/lineart/lessons/class4/hindi/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 4 hindi chapter 8 pictures', () => {
  it('tells the story with the book’s numbers: 3 worlds, 3 steps asked, 2 taken, a visit once a year', () => {
    expect(WORLDS).toEqual(['स्वर्ग', 'पृथ्वी', 'पाताल']);
    expect(STEPS_ASKED).toBe(3);
    expect(STEPS_TAKEN).toBe(2);
    expect(STEPS_LEFT).toBe(1);
    expect(MONTHS).toBe(12);
    expect(VISITS_A_YEAR).toBe(1);
    expect(DAYS_HE_STAYS).toBe(3);
  });

  it('lists the five dishes of the Onam feast (page 94)', () => {
    expect(FEAST.map(f => f.word)).toEqual(['चावल', 'सब्ज़ियाँ', 'खीर', 'पापड़', 'फल']);
  });

  it('doubles a describing word with a hyphen', () => {
    expect(doubled('हल्की')).toBe('हल्की-हल्की');
    DOUBLES.forEach(w => expect(doubled(w).split('-')).toEqual([w, w]));
    DESCRIBING.forEach(([adj, noun]) => expect(adj).not.toBe(noun));
  });

  it('reads the page 102 words the same both ways, and the others not', () => {
    expect(backwards('मलयालम')).toBe('मलयालम');
    ['सरस', 'जहाज'].forEach(w => expect(readsBothWays(w)).toBe(true));
    BOTH_WAYS.forEach(w => expect(readsBothWays(w)).toBe(true));
    ONE_WAY.forEach(w => expect(readsBothWays(w)).toBe(false));
    expect(backwards('कमल')).toBe('लमक');
  });

  it('puts कथकली in Kerala and every harvest festival in one state', () => {
    expect(DANCES.find(d => d.name === 'कथकली')?.state).toBe('केरल');
    expect(new Set(HARVEST_FESTIVALS.map(f => f.name)).size).toBe(HARVEST_FESTIVALS.length);
    expect(HARVEST_FESTIVALS.find(f => f.name === 'ओणम')?.state).toBe('केरल');
  });
});
