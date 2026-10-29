import { endsSentence, sentenceAround } from '@/features/sentence/sentenceFromWords';

const words = (text: string) => text.split(' ').map(t => ({ text: t }));

describe('sentenceAround', () => {
  const page = words('Rama went home. He was tired! Did he sleep? Yes.');

  it('returns the sentence around the tapped word, whichever word is tapped', () => {
    expect(sentenceAround(page, 0)).toMatchObject({ start: 0, end: 2, text: 'Rama went home.' });
    expect(sentenceAround(page, 2)).toMatchObject({ start: 0, end: 2 });
    expect(sentenceAround(page, 4)).toMatchObject({ start: 3, end: 5, text: 'He was tired!' });
    expect(sentenceAround(page, 7)).toMatchObject({ start: 6, end: 8, text: 'Did he sleep?' });
    expect(sentenceAround(page, 9)).toMatchObject({ start: 9, end: 9, text: 'Yes.' });
  });

  it('does not break at abbreviations, initials or decimals', () => {
    const s = words('Dr. M. K. Gandhi walked 3.5 km every day.');
    expect(sentenceAround(s, 3)).toMatchObject({ start: 0, end: 8 });
  });

  it('handles a stop followed by a closing quote', () => {
    const s = words('She said "go." Then left.');
    expect(sentenceAround(s, 1)?.text).toBe('She said "go."');
  });

  it('ends a Hindi sentence at the danda', () => {
    const s = words('राम घर गया। वह थका था।');
    expect(sentenceAround(s, 1)).toMatchObject({ start: 0, end: 2, text: 'राम घर गया।' });
    expect(sentenceAround(s, 4)).toMatchObject({ start: 3, end: 5 });
  });

  it('returns null for a tap that is not on a word, and keeps a page with no stops as one sentence', () => {
    expect(sentenceAround(page, -1)).toBeNull();
    expect(sentenceAround(page, 99)).toBeNull();
    expect(sentenceAround(words('a title with no full stop'), 2)).toMatchObject({ start: 0, end: 5 });
  });
});

describe('endsSentence', () => {
  it('ignores abbreviations and single initials', () => {
    expect(endsSentence('etc.')).toBe(false);
    expect(endsSentence('K.')).toBe(false);
    expect(endsSentence('end.')).toBe(true);
    expect(endsSentence('what?"')).toBe(true);
  });
});
