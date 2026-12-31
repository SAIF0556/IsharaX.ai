import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_9, DAY, ENDINGS, FAMOUS, JOBS, MISTAKES, TOOLS, WORDS } from '@/lineart/lessons/class5/english/ch9';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_9);

describe('the facts behind the class 5 english chapter 9 pictures', () => {
  it('follows the child’s day from hawker to watchman', () => {
    expect(DAY.map(([, person]) => person)).toEqual(['hawker', 'gardener', 'watchman']);
  });

  it('gives each new word a meaning', () => {
    expect(WORDS.map(([word]) => word)).toEqual(['gong', 'spade', 'lantern', 'lane', 'giant']);
  });

  it('changes each wrong sentence in one place only', () => {
    MISTAKES.forEach(([wrong, right]) => {
      const a = wrong.split(' ');
      const b = right.split(' ');
      expect(a).toHaveLength(b.length);
      expect(a.filter((word, i) => word !== b[i])).toHaveLength(1);
    });
  });

  it('ends each word with its spelling pattern', () => {
    ENDINGS.tion.forEach(word => expect(word.endsWith('tion')).toBe(true));
    ENDINGS.sion.forEach(word => expect(word.endsWith('sion')).toBe(true));
    ENDINGS.shion.forEach(word => expect(word.endsWith('shion')).toBe(true));
  });

  it('keeps the famous people, tools and jobs', () => {
    expect(FAMOUS).toHaveLength(5);
    expect(JOBS).toHaveLength(8);
    TOOLS.forEach(([tool]) => expect(hasPic(tool)).toBe(true));
  });

  it('can draw the chapter’s pictures', () => {
    ['bangles', 'spade', 'lantern', 'streetLamp', 'gong', 'bee', 'aeroplane', 'flower', 'bird', 'bowl', 'bag'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
