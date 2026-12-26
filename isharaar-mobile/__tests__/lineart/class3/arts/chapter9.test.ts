import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_9, DRUM_BODIES, INSTRUMENTS, PLAY, SHAKER_STEPS } from '@/lineart/lessons/class3/arts/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 3 arts chapter 9 pictures', () => {
  it('lists the eleven instruments of page 64', () => expect(INSTRUMENTS).toHaveLength(11));
  it('gives every instrument a way of playing', () => INSTRUMENTS.forEach(i => expect(PLAY[i.play]).toBeDefined()));
  it('blows the bansuri, bows the sarangi and presses the harmonium', () => {
    const way = (en: string) => INSTRUMENTS.find(i => i.name.en === en)?.play;
    expect(way('Bansuri')).toBe('blow');
    expect(way('Sarangi')).toBe('bow');
    expect(way('Harmonium')).toBe('press');
  });
  it('makes a shaker in five steps, closing it before decorating (page 66)', () => {
    expect(SHAKER_STEPS).toHaveLength(5);
    expect(SHAKER_STEPS[2].en).toContain('Close');
  });
  it('makes drum bodies of wood or copper (page 67)', () => expect(DRUM_BODIES.map(b => b.en)).toEqual(['Wood', 'Copper']));
});
