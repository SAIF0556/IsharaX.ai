import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_6, CONTRACTIONS, ENDINGS, FAMILIES, OLD_WAYS, TANKA_MONTHS } from '@/lineart/lessons/class5/english/ch6';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_6);

describe('the facts behind the class 5 english chapter 6 pictures', () => {
  it('keeps the old ways of storing water and the Tanka’s months', () => {
    expect(OLD_WAYS.map(([, state]) => state)).toEqual(['Tamil Nadu', 'Kerala', 'Rajasthan']);
    expect(TANKA_MONTHS).toEqual([6, 7]);
  });

  it('makes every short form with an apostrophe', () => {
    expect(CONTRACTIONS).toHaveLength(6);
    CONTRACTIONS.forEach(([, short]) => expect(short).toContain('’'));
  });

  it('keeps the five animal families', () => {
    expect(FAMILIES.map(([, , young]) => young)).toEqual(['cub', 'cub', 'chick', 'calf', 'foal']);
  });

  it('ends every word with its ending', () => {
    ENDINGS.forEach(([ending, words]) => words.forEach(word => expect(word.endsWith(ending)).toBe(true)));
  });

  it('can draw the chapter’s pictures', () => {
    ['tank', 'tractor', 'aeroplane', 'tap', 'mug', 'football', 'sunflower', 'hen', 'cow', 'horse', 'crow', 'bucket', 'pot'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
