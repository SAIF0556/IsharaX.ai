import { isMark, splitLetters } from '@/features/library/letterBreak';

describe('splitLetters', () => {
  it('gives each letter and each vowel sign its own piece', () => {
    expect(splitLetters('पौधा')).toEqual(['प', 'ौ', 'ध', 'ा']);
  });

  it('keeps a half letter with its virama', () => {
    expect(splitLetters('विद्यालय')).toEqual(['व', 'ि', 'द्', 'य', 'ा', 'ल', 'य']);
  });

  it('separates anusvara', () => {
    expect(splitLetters('हंस')).toEqual(['ह', 'ं', 'स']);
  });

  it('keeps a nukta with its letter', () => {
    expect(splitLetters('फ़ल')).toEqual(['फ़', 'ल']);
  });

  it('splits Latin text per character and ignores spaces', () => {
    expect(splitLetters('a b')).toEqual(['a', 'b']);
  });

  it('tells vowel signs from letters', () => {
    expect(isMark('ौ')).toBe(true);
    expect(isMark('प')).toBe(false);
    expect(isMark('द्')).toBe(false);
  });
});
