import { describeChapter } from '../../_support/chapterChecks';
import { article, CHAPTER_12, FORT, NOUNS, QUALITIES, SAID_G, SILENT_G, SIMILAR } from '@/lineart/lessons/class4/english/ch12';

describeChapter(CHAPTER_12);

describe('class 4 english ch12 facts', () => {
  it('keeps the fort facts', () => {
    expect(FORT.river).toBe('Narmada');
    expect(FORT.fromIndoreKm).toBe(95);
    expect(FORT.statueFeet).toBe(13);
  });
  it('spells every g word with a g', () => {
    for (const word of [...SILENT_G, ...SAID_G]) expect(word).toContain('g');
  });
  it('keeps the odd word out of its group', () => {
    for (const [group, odd] of SIMILAR) expect(group as readonly string[]).not.toContain(odd);
  });
  it('picks a or an by the first letter', () => {
    expect(NOUNS.map(article)).toEqual(['an', 'a', 'an', 'a', 'an', 'a', 'an', 'a']);
    expect(new Set(QUALITIES.map(([, m]) => m)).size).toBe(QUALITIES.length);
  });
});
