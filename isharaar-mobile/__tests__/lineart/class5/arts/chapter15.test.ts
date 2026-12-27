import { describeChapter } from '../../_support/chapterChecks';
import { ARM_ORDER, CHAPTER_15, HASTA_ORDER, HASTAS, STATUE_BEATS } from '@/lineart/lessons/class5/arts/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the class 5 arts chapter 15 pictures', () => {
  it('keeps the book’s eight everyday hastas and their uses', () => {
    expect(HASTA_ORDER).toHaveLength(8);
    expect(HASTAS.kartarimukha.use.en).toBe('scissors');
    expect(HASTAS.tripataka.use.en).toBe('a flag');
    expect(HASTAS.utsanga.use.en).toBe('hugging');
    expect(HASTA_ORDER.filter(h => HASTAS[h].hands === 1)).toHaveLength(4);
  });

  it('lists five arm movements and a 4-beat statue game', () => {
    expect(ARM_ORDER).toEqual(['circle', 'semicircle', 'horizontal', 'diagonal', 'vertical']);
    expect(STATUE_BEATS).toBe(4);
  });
});
