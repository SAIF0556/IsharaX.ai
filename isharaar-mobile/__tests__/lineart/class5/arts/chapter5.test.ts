import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_5, EMPHASIS_WAYS, MARGIN_CM, POSTER_SHEET, POSTER_STEPS, POSTER_TOPICS, RANGU_POSTER, SHARE_WAYS } from '@/lineart/lessons/class5/arts/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 5 arts chapter 5 pictures', () => {
  it('names four ways to share news of an event and six poster topics (page 41)', () => {
    expect(SHARE_WAYS).toHaveLength(4);
    expect(POSTER_TOPICS.map(t => t.en)).toContain('Road safety');
    expect(POSTER_TOPICS).toHaveLength(6);
  });
  it('gives three ways to add emphasis (page 43)', () => expect(EMPHASIS_WAYS).toHaveLength(3));
  it('ranks the missing-pet poster: photo, then MISSING, then contact (page 44)', () => {
    expect(RANGU_POSTER.map(r => r.part.en)).toEqual(['Photo of Rangu', 'The word MISSING', 'Contact details']);
  });
  it('makes the poster in eight steps on an A3 sheet with a 3 cm margin (pages 46-47)', () => {
    expect(POSTER_STEPS).toHaveLength(8);
    expect(POSTER_SHEET).toBe('A3');
    expect(MARGIN_CM).toBe(3);
  });
});
