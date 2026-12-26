import { describeChapter } from '../../_support/chapterChecks';
import { BLANKS, CHAPTER_9, groups, JANTI, SAPTAK_SIZE, SINGERS, SWARA_COUNT } from '@/lineart/lessons/class4/arts/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 4 arts chapter 9 pictures', () => {
  it('has seven swaras and eight blocks from the lower Sa to the higher Sa (page 95)', () => {
    expect(SWARA_COUNT).toBe(7);
    expect(SAPTAK_SIZE).toBe(8);
  });
  it('writes Janti Varisai as every swara twice (page 95)', () => expect(JANTI.map(j => j.en).join(' ')).toBe('SS RR GG MM PP DD NN ṠṠ'));
  it('builds the groups of three and four as the book prints them (page 95)', () => {
    expect(groups(3, 'up').map(g => g.en)).toEqual(['SRG', 'RGM', 'GMP', 'MPD', 'PDN', 'DNṠ']);
    expect(groups(3, 'down').map(g => g.en)).toEqual(['ṠND', 'NDP', 'DPM', 'PMG', 'MGR', 'GRS']);
    expect(groups(4, 'up').slice(0, 3).map(g => g.en)).toEqual(['SRGM', 'RGMP', 'GMPD']);
    expect(groups(3, 'up')[0]?.hi).toBe('सारेग');
  });
  it('blanks the middle swara of N_P, D_M, P_G and M_R (page 95)', () => {
    expect(BLANKS.map(b => b.shown.en)).toEqual(['N _ P', 'D _ M', 'P _ G', 'M _ R']);
    expect(BLANKS.map(b => b.missing.en)).toEqual(['D', 'P', 'M', 'G']);
  });
  it('names three singers with a wide range (page 97)', () => expect(SINGERS).toHaveLength(3));
});
