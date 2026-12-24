import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_4, FLAT_CORNERS, FRIENDS, KIKKU, MOTHER, SQUARE_PAPER, SUN, atCorner, foldedCorners, letterPairs, outFriend, shadowHalf, shadowLength, tileJumps } from '@/lineart/lessons/class2/maths/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 2 maths chapter 4 pictures', () => {
  it('makes a bigger shadow when the torch comes closer', () => {
    expect(shadowHalf(110, 160, 280, 16)).toBeGreaterThan(shadowHalf(40, 160, 280, 16));
    expect(shadowHalf(40, 160, 280, 16)).toBeGreaterThan(16);
  });

  it('makes the longest shadow when the sun is low and the shortest at noon', () => {
    expect(shadowLength(70, SUN.morning)).toBeGreaterThan(shadowLength(70, SUN.noon));
  });

  it('puts four friends at the corners and Wasim out (Catch the Corner)', () => {
    expect(FRIENDS.filter(f => atCorner(f.at)).map(f => f.name.en)).toEqual(['Paramjeet', 'Naysa', 'Seema', 'Udit']);
    expect(outFriend()?.en).toBe('Wasim');
  });

  it('folds a square (4 corners, 4 edges) into a triangle (3 corners, 3 edges)', () => {
    expect(SQUARE_PAPER).toHaveLength(4);
    expect(foldedCorners(SQUARE_PAPER)).toHaveLength(3);
    expect(FLAT_CORNERS).toEqual({ circle: 0, rectangle: 4, triangle: 3, square: 4 });
  });

  it("follows Kikku's and his mother's jumps and the number patterns", () => {
    expect(tileJumps(KIKKU.start, KIKKU.by, 22)).toEqual([1, 4, 7, 10, 13, 16, 19, 22]);
    expect(tileJumps(MOTHER.start, MOTHER.by, 26)).toEqual([1, 6, 11, 16, 21, 26]);
    expect(tileJumps(5, 5, 25)).toEqual([5, 10, 15, 20, 25]);
    expect(tileJumps(7, 7, 35)).toEqual([7, 14, 21, 28, 35]);
    expect(tileJumps(1, 6, 25)).toEqual([1, 7, 13, 19, 25]);
  });

  it('extends the letter patterns', () => {
    expect(letterPairs('next', 4)).toEqual(['AB', 'BC', 'CD', 'DE']);
    expect(letterPairs('double', 6)).toEqual(['AA', 'BB', 'CC', 'DD', 'EE', 'FF']);
  });
});
