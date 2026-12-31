import { describeChapter } from '../../_support/chapterChecks';
import {
  BREATH_COUNT,
  BREATH_PARTS,
  CHAPTER_13,
  GEETHAMS,
  group,
  KHAMAJ,
  PATTERN_1_SHAPE,
  PATTERN_4_SHAPE,
  PRACTICE_HOURS,
  SAPTA_SWARA,
  VEDIC_NOTES,
} from '@/lineart/lessons/class5/arts/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 5 arts chapter 13 pictures', () => {
  it('breathes in a box of four equal parts', () => {
    expect(BREATH_PARTS).toHaveLength(4);
    expect(BREATH_COUNT).toBe(4);
  });

  it('grows three Vedic notes into seven', () => {
    expect(VEDIC_NOTES.map(v => v.name.en)).toEqual(['Anudatta', 'Udatta', 'Svarita']);
    expect(SAPTA_SWARA).toBe(7);
  });

  it('builds the book’s sargam patterns', () => {
    expect([0, 1, 2, 3, 4].map(k => group(PATTERN_1_SHAPE, k).en.replace(/ /g, ''))).toEqual(['SGRS', 'RMGR', 'GPMG', 'MDPM', 'PNDP']);
    expect([0, 1, 2, 3].map(k => group(PATTERN_4_SHAPE, k).en.replace(/ /g, ''))).toEqual(['RS', 'GR', 'MG', 'PM']);
  });

  it('keeps the ragas’ notes', () => {
    expect(GEETHAMS.varaVina.up).toEqual([0, 1, 2, 4, 5, 7]);
    expect(GEETHAMS.padumanabha.by.en).toBe('Purandara Dasa');
    expect(KHAMAJ.aroh).not.toContain(1);
    expect(KHAMAJ.avroh).toHaveLength(8);
    expect(KHAMAJ.beats).toBe(16);
    expect(PRACTICE_HOURS).toEqual([6, 8]);
  });
});
