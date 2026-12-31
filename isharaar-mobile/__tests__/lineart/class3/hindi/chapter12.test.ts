import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_12, HONEY_USES, NOT_NOUNS, NOUNS, TREE_WORK, WISHES } from '@/lineart/lessons/class3/hindi/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 3 hindi chapter 12 pictures', () => {
  it('keeps सिमरन’s three wishes in the story’s order', () => {
    expect(WISHES.map(w => w.who)).toEqual(['मधुमक्खी', 'पेड़', 'चिड़िया']);
  });

  it('names the tree’s three working parts (page 101)', () => {
    expect(TREE_WORK.map(t => t[0])).toEqual(['जड़ें', 'पत्ते', 'फल']);
  });

  it('starts the honey list with the book’s example (page 105)', () => {
    expect(HONEY_USES[0]?.[1]).toBe('दूध मीठा करने के लिए');
  });

  it('never lists a word as both a naming word and not one', () => {
    const all = Object.values(NOUNS).flat() as string[];
    expect(all).toContain('सिमरन');
    NOT_NOUNS.forEach(w => expect(all).not.toContain(w));
  });
});
