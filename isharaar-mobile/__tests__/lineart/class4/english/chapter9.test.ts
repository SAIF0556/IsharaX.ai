import { describeChapter } from '../../_support/chapterChecks';
import { BLENDS, CHAPTER_9, ED_VERBS, ENDINGS, HEKKO, IRREGULAR, pastEd, SOUND_ALIKE, SOUNDS } from '@/lineart/lessons/class4/english/ch9';

describeChapter(CHAPTER_9);

describe('class 4 english ch9 facts', () => {
  it('forms the past with -ed by the spelling rules', () => {
    expect(ED_VERBS.map(pastEd)).toEqual(['visited', 'pointed', 'jumped', 'enjoyed', 'wanted', 'decided', 'watched', 'joined', 'spotted', 'noticed']);
    for (const [base, past] of IRREGULAR) expect(pastEd(base)).not.toBe(past);
  });
  it('uses each sound-alike word in its own example', () => {
    for (const [a, b, sa, sb] of SOUND_ALIKE) {
      expect(sa.toLowerCase().split(/\W+/)).toContain(a);
      expect(sb.toLowerCase().split(/\W+/)).toContain(b);
    }
  });
  it('starts every blend word with its blend', () => {
    for (const [blend, words] of Object.entries(BLENDS)) for (const word of words) expect(word.startsWith(blend)).toBe(true);
  });
  it('keeps the game facts', () => {
    expect(HEKKO.players).toBe(11);
    expect(ENDINGS).toHaveLength(3);
    expect(new Set(SOUNDS.map(([, s]) => s)).size).toBe(SOUNDS.length);
  });
});
