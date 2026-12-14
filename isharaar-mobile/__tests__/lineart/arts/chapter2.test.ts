import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_2, COLOUR_STEPS, MIX } from '@/lineart/lessons/arts/ch2';

describeChapter(CHAPTER_2);

describe('arts chapter 2 facts', () => {
  it('follows the book: tint takes white, shade takes black, colour making has 4 steps', () => {
    expect(MIX).toEqual({ tint: 'white', shade: 'black' });
    expect(COLOUR_STEPS).toHaveLength(4);
    const make = CHAPTER_2.lessons.find(l => l.id === 'arts-ch2-make-colour');
    expect(make?.steps.map(s => s.id)).toEqual([...COLOUR_STEPS]);
  });
});
