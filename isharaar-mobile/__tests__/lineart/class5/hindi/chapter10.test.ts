import { describeChapter } from '../../_support/chapterChecks';
import {
  AUTHOR,
  CHAPTER_10,
  FISH,
  FISHERMEN,
  JOIN_SENTENCES,
  JOINING,
  MEANINGS,
  NUMBER_PAIRS,
  PANCHATANTRA,
  PUNCTUATION,
  PUZZLE_FISH,
  SAME_PAIR,
  WORD_KINDS,
} from '@/lineart/lessons/class5/hindi/ch10';

describeChapter(CHAPTER_10);

describe('the facts behind the class 5 hindi chapter 10 pictures', () => {
  it('keeps the three fish in the story’s order, and two fishermen', () => {
    expect(AUTHOR).toBe('मालती देवी');
    expect(FISH.map(f => f.name)).toEqual(['अनागतविधाता', 'प्रत्युत्पन्नमति', 'यद्भविष्य']);
    expect(FISH[2]?.fate).toBe('was caught');
    expect(FISHERMEN).toBe(2);
  });

  it('dates the पंचतंत्र as the book does', () => {
    expect(PANCHATANTRA).toEqual({ author: 'विष्णु शर्मा', yearsAgo: [2500, 3000] });
  });

  it('sorts the word lake into four families with no word twice', () => {
    const all = Object.values(WORD_KINDS).flat();
    expect(all).toHaveLength(19);
    expect(new Set(all).size).toBe(19);
    expect(WORD_KINDS.क्रिया).toContain('सोचना');
  });

  it('gives one-and-many pairs, joining words and punctuation', () => {
    expect(NUMBER_PAIRS[0]).toEqual(['मछली', 'मछलियाँ']);
    expect(JOINING).toHaveLength(7);
    JOIN_SENTENCES.forEach(s => {
      expect(s.hi.split('___')).toHaveLength(2);
      expect(JOINING).toContain(s.answer);
    });
    expect(PUNCTUATION.map(p => p.mark)).toEqual(['।', '?', '!', ',', '“ ”', '-']);
    expect(MEANINGS[0]).toEqual({ word: 'गाढ़ी', meaning: 'घनिष्ठ, गहरी', en: 'close, deep' });
  });

  it('makes exactly one matching pair in the fish puzzle', () => {
    const keys = PUZZLE_FISH.map(f => JSON.stringify(f));
    const [a, c] = SAME_PAIR;
    expect(keys[a - 1]).toBe(keys[c - 1]);
    expect(new Set(keys).size).toBe(PUZZLE_FISH.length - 1);
  });
});
