import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_7,
  CHIT_SOURCES,
  RAJU_STORYBOARD,
  STITCH_USES,
  THREE_PICTURES,
  VEGETABLES_FOUND,
  VEGETABLES_NEEDED,
} from '@/lineart/lessons/class5/arts/ch7';

describeChapter(CHAPTER_7);

describe('the facts behind the class 5 arts chapter 7 pictures', () => {
  it('uses stitching for sewing, mending and decoration (page 63)', () => expect(STITCH_USES).toHaveLength(3));
  it('starts from three unconnected pictures (page 64)', () => expect(THREE_PICTURES).toHaveLength(3));
  it('has Raju find two of the four vegetables (page 64)', () => {
    expect(VEGETABLES_NEEDED).toBe(4);
    expect(VEGETABLES_FOUND).toBe(2);
  });
  it('tells Raju in six pictures, every other one added for flow (page 65)', () => {
    expect(RAJU_STORYBOARD).toHaveLength(6);
    expect(RAJU_STORYBOARD.map(m => m.added)).toEqual([false, true, false, true, false, true]);
  });
  it('draws advanced-level chits from four sources (page 66)', () => expect(CHIT_SOURCES).toHaveLength(4));
});
