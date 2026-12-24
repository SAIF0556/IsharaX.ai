import { describeChapterGames } from '../../_support/gameChecks';
import { cmpF, fr, sameF, toDen } from '@/lineart/gen/fractionStrips';
import { BIGGER, CHAPTER_2_GAMES, FILL_BOX, IN_ORDER, SHADED, SORTS, bigger } from '@/chapterGames/class5/maths/ch2';

describeChapterGames(CHAPTER_2_GAMES);

describe('class 5 maths chapter 2 game facts', () => {
  it('the boxes give equal fractions (p. 22: 4/10 and 12/16)', () => {
    expect(FILL_BOX.map(b => toDen(b.a, b.den).n)).toEqual([4, 12, 2, 6, 25, 9]);
  });

  it('no wrong reading of a shaded picture equals the right one', () => {
    for (const s of SHADED) for (const w of s.wrong) expect(sameF(w, s.f)).toBe(false);
  });

  it('bigger pairs are never equal', () => {
    for (const b of BIGGER) expect(cmpF(b.a, b.b)).not.toBe(0);
    expect(BIGGER.map(b => bigger(b.a, b.b))).toEqual([fr(3, 4), fr(3, 7), fr(6, 9), fr(17, 15), fr(4, 7), fr(11, 14)]);
  });

  it('order lists are strictly increasing', () => {
    for (const list of IN_ORDER) for (let i = 1; i < list.length; i++) expect(cmpF(list[i - 1]!, list[i]!)).toBe(-1);
  });

  it('two-bin sort rounds have no card equal to the reference', () => {
    for (const s of SORTS) if (!s.three) for (const c of s.cards) expect(cmpF(c, s.ref)).not.toBe(0);
  });
});
