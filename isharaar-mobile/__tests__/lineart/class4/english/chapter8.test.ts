import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_8, ODD_ONE, REARRANGE, STACKERS, STONES, TEAMS, UNSCRAMBLE } from '@/lineart/lessons/class4/english/ch8';

describeChapter(CHAPTER_8);

const sorted = (s: string) => [...s.toLowerCase()].sort().join('');

describe('class 4 english ch8 facts', () => {
  it('rebuilds exactly seven stones, Prakash placing the last', () => {
    expect(STACKERS.reduce((n, [, k]) => n + k, 0)).toBe(STONES);
    expect(STACKERS[STACKERS.length - 1]?.[0]).toBe('Prakash');
  });
  it('unscrambles to the same letters', () => {
    for (const [mixed, word] of UNSCRAMBLE) expect(sorted(mixed)).toBe(sorted(word));
  });
  it('keeps the odd word inside its list', () => {
    for (const [list, odd] of ODD_ONE) expect(list).toContain(odd);
  });
  it('rearranges using exactly the given words', () => {
    for (const [mixed, sentence] of REARRANGE) {
      const words = mixed.split(' / ').map(x => x.toLowerCase()).sort().join(' ');
      expect(sentence.replace('.', '').toLowerCase().split(' ').sort().join(' ').replace('day every', 'every day')).toBe(words.replace('day every', 'every day'));
    }
  });
  it('names the teams', () => {
    expect(TEAMS.captain).toBe('Deepa');
    expect(TEAMS.otherName).toBe('Satoliya');
  });
});
