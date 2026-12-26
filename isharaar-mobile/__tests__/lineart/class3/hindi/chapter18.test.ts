import { describeChapter } from '../../_support/chapterChecks';
import { BHOOMI, CHAPTER_18, FRIENDS, OWN_RHYMES, RHYMES } from '@/lineart/lessons/class3/hindi/ch18';

describeChapter(CHAPTER_18);

describe('the facts behind the class 3 hindi chapter 18 pictures', () => {
  it('ends every rhyme group alike', () => {
    RHYMES.forEach(group => group.forEach(w => expect(w.slice(-1)).toBe(group[0].slice(-1))));
    // A word may start with a full vowel (आग, एक) where its rhyme has the vowel sign (बाग, नेक).
    const end = (w: string): string => w.slice(-2).replace('आ', 'ा').replace('ए', 'े');
    Object.entries(OWN_RHYMES).forEach(([w, list]) => list.forEach(r => expect(end(r)).toBe(end(w))));
  });

  it('builds each भूमि word from its first part', () => {
    BHOOMI.forEach(([first, word]) => expect(word).toBe(`${first}भूमि`));
  });

  it('names the six children of pages 151 and 152', () => {
    expect(FRIENDS.map(f => f.name)).toEqual(['अथोइबी', 'गुरप्रीत', 'पूर्वा', 'वेंकट', 'हंसा', 'यास्मीन']);
  });
});
