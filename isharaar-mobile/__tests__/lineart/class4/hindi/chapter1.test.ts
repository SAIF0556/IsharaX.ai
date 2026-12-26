import { describeChapter } from '../../_support/chapterChecks';
import { cellsOf, readCells } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import {
  BIRD_FOOD,
  BIRD_GRID,
  BIRD_WORDS,
  CHAPTER_1,
  HOMES,
  OPPOSITES,
  SARLA,
  SMALL_TIMES,
  SU_WORDS,
  manyOf,
  oppositeOf,
  sidesOf,
  thousands,
  withSu,
} from '@/lineart/lessons/class4/hindi/ch1';

describeChapter(CHAPTER_1);

describe('the facts behind the class 4 hindi chapter 1 pictures', () => {
  it('follows the bird’s four homes, small three times, then big', () => {
    expect(HOMES.map(h => h[1])).toEqual(['अंडा', 'घोंसला', 'शाखाएँ', 'आसमान']);
    expect(SMALL_TIMES).toBe(3);
  });

  it('counts the sides of the page 9 shapes', () => {
    expect(sidesOf('त्रिभुज')).toBe(3);
    expect(sidesOf('वर्ग')).toBe(4);
    expect(sidesOf('आयत')).toBe(4);
    expect(sidesOf('वृत्त')).toBe(0);
  });

  it('builds the page 9 words with सु', () => {
    expect(SU_WORDS.map(w => withSu(w.base))).toEqual(['सुकुमार', 'सुकर्म', 'सुवास', 'सुयोग्य', 'सुयश', 'सुदर्शन']);
  });

  it('pairs the page 10 opposites both ways', () => {
    OPPOSITES.forEach(([a, z]) => {
      expect(oppositeOf(a)).toBe(z);
      expect(oppositeOf(z)).toBe(a);
    });
  });

  it('makes the many forms of the page 12 song', () => {
    expect(manyOf('तितली')).toBe('तितलियाँ');
    expect(manyOf('गिलहरी')).toBe('गिलहरियाँ');
    expect(manyOf('चिड़िया')).toBe('चिड़ियाँ');
    expect(manyOf('नदी')).toBe('नदियाँ');
  });

  it('hides every bird name in the grid where it says', () => {
    BIRD_WORDS.forEach(w => expect(readCells(BIRD_GRID, cellsOf(w))).toBe(w.word));
    expect(new Set(BIRD_WORDS.map(w => w.word)).size).toBe(BIRD_WORDS.length);
  });

  it('lists the six birds of page 11 once each', () => {
    expect(BIRD_FOOD.map(r => r.bird).sort()).toEqual(['उल्लू', 'कबूतर', 'तोता', 'बगुला', 'बाज', 'हंस'].sort());
  });

  it('keeps the page 16 numbers about Sarla Thakral', () => {
    expect(SARLA).toEqual({ born: 1914, licenceAge: 21, soloYear: 1936, hours: 1000, seats: 2 });
    expect(thousands(SARLA.hours)).toBe('1,000');
  });
});
