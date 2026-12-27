import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_13, FAMILIES, HARMONICA_KIT, NATYA_SHASTRA, SUPER_REPEATS, SUPER_RHYTHM } from '@/lineart/lessons/class4/arts/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 4 arts chapter 13 pictures', () => {
  it('has four families with the book’s examples (page 130)', () => {
    expect(FAMILIES.map(f => f.example.en)).toEqual(['Veena', 'Bansuri', 'Tabla', 'Manjira']);
    expect(FAMILIES.map(f => f.sanskrit.en)).toEqual(['Tata vadya', 'Sushira vadya', 'Avanaddha vadya', 'Ghana vadya']);
  });
  it('dates the Natya Shastra to about 2500 years ago (page 131)', () => expect(NATYA_SHASTRA.yearsAgo).toBe(2500));
  it('says ta ka dhi mi tam three times (page 129)', () => {
    expect(SUPER_RHYTHM.join(' ')).toBe('ta ka dhi mi tam');
    expect(SUPER_REPEATS).toBe(3);
  });
  it('needs six things for the harmonica (page 133)', () => expect(HARMONICA_KIT.reduce((n, h) => n + h.count, 0)).toBe(6));
});
