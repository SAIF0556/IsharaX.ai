import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_5, CREASES, HOUSE, PLAYGROUND, SAMPLE, THREADS, isStraight, lineKind } from '@/lineart/lessons/class2/maths/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 2 maths chapter 5 pictures', () => {
  it('draws each sample line as the kind it is named', () => {
    (Object.keys(SAMPLE) as Array<keyof typeof SAMPLE>).forEach(k => expect(lineKind(SAMPLE[k])).toBe(k));
  });

  it('shows a tight thread straight and a loose one curved (What is Straight?)', () => {
    expect(lineKind(THREADS.tight)).toBe('sleeping');
    expect(lineKind(THREADS.loose)).toBe('curved');
    expect(lineKind(THREADS.slant)).toBe('slanting');
    expect(lineKind(THREADS.upDown)).toBe('standing');
    // "Standing/sleeping/slanting lines are straight."
    expect(['standing', 'sleeping', 'slanting'].every(k => isStraight(k as 'standing'))).toBe(true);
  });

  it('finds the lines of the playground', () => {
    PLAYGROUND.swingPosts.forEach(p => expect(lineKind(p)).toBe('standing'));
    expect(lineKind(PLAYGROUND.swingBar)).toBe('sleeping');
    expect(lineKind(PLAYGROUND.slide)).toBe('slanting');
    expect(lineKind(PLAYGROUND.seesaw)).toBe('slanting');
    expect(lineKind(PLAYGROUND.arch)).toBe('curved');
  });

  it('builds the dot house from straight lines with a slanting roof', () => {
    expect(HOUSE.map(lineKind)).toEqual(['standing', 'standing', 'sleeping', 'sleeping', 'slanting', 'slanting']);
  });

  it('makes only straight creases when folding paper', () => {
    expect(CREASES.flat().map(lineKind)).toEqual(['standing', 'sleeping', 'slanting', 'slanting']);
  });
});
