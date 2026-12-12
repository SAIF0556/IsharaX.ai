import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_4, MAGNETS, TEST_THINGS, totalPoles } from '@/lineart/lessons/science/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the science chapter 4 pictures', () => {
  it('keeps two poles in every piece of a broken magnet', () => {
    expect(MAGNETS.polesPerPiece).toBe(2);
    expect(totalPoles(MAGNETS.pieces)).toBe(MAGNETS.pieces * 2);
  });

  it('uses the book numbers: 30 to 40 strokes, 5 or 6 pencils, 4 sheets', () => {
    expect(MAGNETS.strokes).toEqual([30, 40]);
    expect([5, 6]).toContain(MAGNETS.rollers);
    expect(MAGNETS.sheets.map(s => s.hi)).toEqual(['लकड़ी', 'कार्डबोर्ड', 'प्लास्टिक', 'काँच']);
  });

  it('marks only the iron things of activity 4.1 as pulled by a magnet', () => {
    expect(TEST_THINGS.filter(t => t.magnetic).map(t => t.name.en)).toEqual(['Iron nail', 'Iron key']);
  });
});
