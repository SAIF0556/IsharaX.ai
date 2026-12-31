import { describeChapter } from '../../_support/chapterChecks';
import {
  BIRDS,
  CHAPTER_8,
  CHIKKI,
  CHIKKI_TOTAL,
  FLOWERS,
  GUESS,
  HALVES_IN_WHOLE,
  MARBLE_ROUNDS,
  PARATHA_CUTS,
  QUARTERS_IN_WHOLE,
  double,
  equalCut,
  farFromDouble,
  farFromHalf,
  guess,
  halfOf,
  leftAfterThreeSides,
  leftAfterTwoSides,
  partName,
  vsHalf,
} from '@/lineart/lessons/class3/maths/ch8';
import { piecesLeft } from '@/lineart/gen/class3/maths/ch8to14-kit';

describeChapter(CHAPTER_8);

describe('the facts behind the class 3 maths chapter 8 pictures', () => {
  it('cuts only the paratha whose line goes through the middle into halves (p. 108)', () => {
    expect(PARATHA_CUTS.filter(p => p.off === 0)).toHaveLength(1);
    expect(PARATHA_CUTS[equalCut]?.label).toBe('B');
  });

  it('makes a whole from 2 halves and from 4 quarters (p. 108, 112)', () => {
    expect(HALVES_IN_WHOLE).toBe(2);
    expect(QUARTERS_IN_WHOLE).toBe(4);
    expect(partName(1, 2)).toBe('half');
    expect(partName(2, 4)).toBe('half');
    expect(partName(1, 4)).toBe('quarter');
    expect(partName(3, 4)).toBe('three-quarters');
    expect(partName(4, 4)).toBe('whole');
    expect(partName(1, 3)).toBe('other');
  });

  it('leaves half of the chikki after eating from 3 sides (p. 109, answer c)', () => {
    expect(CHIKKI_TOTAL).toBe(CHIKKI.cols * CHIKKI.rows);
    expect(piecesLeft(CHIKKI.cols, CHIKKI.rows, leftAfterThreeSides)).toBe(12);
    expect(vsHalf(piecesLeft(CHIKKI.cols, CHIKKI.rows, leftAfterThreeSides), CHIKKI_TOTAL)).toBe('half');
    expect(vsHalf(piecesLeft(CHIKKI.cols, CHIKKI.rows, leftAfterTwoSides), CHIKKI_TOTAL)).toBe('half');
  });

  it('fills the half and double blanks of the marble rounds (p. 111)', () => {
    MARBLE_ROUNDS.forEach(([a, b]) => {
      expect(double(a)).toBe(b);
      expect(halfOf(b)).toBe(a);
    });
    expect(farFromDouble).toBe(1);
    expect(farFromHalf).toBe(2);
  });

  it('solves "Guess who am I?" with 5 and 6 marbles (p. 112)', () => {
    expect(GUESS.map(guess)).toEqual([[5], [6]]);
  });

  it('names the birds and flowers as the book does (p. 114)', () => {
    expect(partName(BIRDS.shabnam, BIRDS.total)).toBe('half');
    expect(partName(BIRDS.mukta, BIRDS.total)).toBe('quarter');
    expect(double(BIRDS.mukta)).toBe(BIRDS.shabnam);
    expect(partName(FLOWERS.lakshanya, FLOWERS.total)).toBe('quarter');
    expect(partName(FLOWERS.peehu, FLOWERS.total)).toBe('half');
    expect(halfOf(FLOWERS.peehu)).toBe(FLOWERS.lakshanya);
  });
});
