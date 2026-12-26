import { describeChapter } from '../../_support/chapterChecks';
import { BRAILLE, BRAILLE_WORDS, CHAPTER_6, LOUIS, PRESENT_PAST, SP, SPL, TARANDEEP } from '@/lineart/lessons/class4/english/ch6';

describeChapter(CHAPTER_6);

describe('class 4 english ch6 facts', () => {
  it('has one Braille cell for each of the 26 letters, all different', () => {
    const letters = Object.keys(BRAILLE);
    expect(letters).toHaveLength(26);
    expect(new Set(Object.values(BRAILLE).map(d => d.join(''))).size).toBe(26);
  });
  it('builds k to t by adding dot 3 to a to j', () => {
    'abcdefghij'.split('').forEach((ch, i) => {
      const k = String.fromCharCode('k'.charCodeAt(0) + i);
      expect([...(BRAILLE[ch] ?? []), 3].sort()).toEqual([...(BRAILLE[k] ?? [])].sort());
    });
  });
  it('keeps the facts of Louis Braille', () => {
    expect(LOUIS.hurtAge).toBe(3);
    expect(LOUIS.schoolYear).toBe(1819);
    expect(LOUIS.schoolAge).toBe(10);
    expect(BRAILLE_WORDS).toEqual(['cat', 'man', 'boy', 'jug']);
  });
  it('turns am/is into was and are into were', () => {
    for (const [now, past] of PRESENT_PAST) {
      expect(past).toBe(now.replace(/\b(am|is)\b/, 'was').replace(/\bare\b/, 'were'));
    }
  });
  it('fills the Tarandeep story with past continuous verbs', () => {
    for (const v of TARANDEEP) expect(v).toMatch(/^(was|were) \w+ing$/);
    for (const s of SPL) expect(s.startsWith('spl')).toBe(true);
    for (const s of SP) expect(s.startsWith('spl')).toBe(false);
  });
});
