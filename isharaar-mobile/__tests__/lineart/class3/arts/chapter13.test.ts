import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_13, GROUP_BEATS, TAP_HEEL, TAP_TOE, THREE_BEATS } from '@/lineart/lessons/class3/arts/ch13';

describeChapter(CHAPTER_13);

describe('the facts behind the class 3 arts chapter 13 pictures', () => {
  it('keeps the two movement patterns of the book', () => {
    expect(TAP_TOE.join(' ')).toBe('tap tap toe tap');
    expect(TAP_HEEL.join(' ')).toBe('tap tap heel heel tap');
    expect(TAP_HEEL.filter(m => m === 'heel')).toHaveLength(2);
  });

  it('says every three-beat rhythm in three parts', () => {
    THREE_BEATS.forEach(bols => expect(bols).toHaveLength(3));
    expect(THREE_BEATS[2].map(b => b.en).join(' ')).toBe('step tap step');
  });

  it('gives the three groups 2, 3 and 4 beats', () => {
    expect([...GROUP_BEATS]).toEqual([2, 3, 4]);
  });
});
