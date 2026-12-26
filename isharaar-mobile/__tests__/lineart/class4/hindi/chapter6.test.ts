import { describeChapter } from '../../_support/chapterChecks';
import { cellsOf, readCells } from '@/lineart/gen/class4/hindi/ch1to7-kit';
import {
  ALAYA,
  AMER_KM,
  CHAPTER_6,
  LETTER_PARTS,
  PIN_PARTS,
  PLACE_GRID,
  PLACE_GRID_WORDS,
  PREFIXES,
  REPEAT_WORDS,
  SIGHTS,
  repeatKar,
} from '@/lineart/lessons/class4/hindi/ch6';

describeChapter(CHAPTER_6);

describe('the facts behind the class 4 hindi chapter 6 pictures', () => {
  it('keeps the sights in the order of the letter', () => {
    expect(SIGHTS[0]).toBe('हवामहल');
    expect(SIGHTS[3]).toBe('आमेर का दुर्ग');
    expect(AMER_KM).toBe(14);
  });

  it('starts a letter with the date and ends with the closing', () => {
    expect(LETTER_PARTS[0].part).toBe('दिनांक');
    expect(LETTER_PARTS.at(-1)?.part).toBe('समापन');
  });

  it('builds each new word from its prefix and root', () => {
    PREFIXES.forEach(p => expect(p.word).toBe(p.pre + p.root));
  });

  it('makes repeat words the घूम-घूमकर way', () => {
    expect(REPEAT_WORDS.map(repeatKar)).toEqual(['घूम-घूमकर', 'झूम-झूमकर', 'कूद-कूदकर', 'उछल-उछलकर']);
  });

  it('splits a PIN code into 6 digits', () => {
    expect(PIN_PARTS.reduce((n, p) => n + p.digits, 0)).toBe(6);
  });

  it('hides every word in the grid', () => {
    PLACE_GRID_WORDS.forEach(w => expect(readCells(PLACE_GRID, cellsOf(w))).toBe(w.word));
  });

  it('ends every आलय word in आलय', () => {
    ALAYA.forEach(a => expect(a.word.endsWith('ालय')).toBe(true));
  });
});
