import { describeChapter } from '../../_support/chapterChecks';
import { BANYAN, CHAPTER_8, LESS, MEANINGS, NEEM_USES, SAM_WALK } from '@/lineart/lessons/class5/english/ch8';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_8);

describe('the facts behind the class 5 english chapter 8 pictures', () => {
  it('gives each of the six words a meaning', () => {
    expect(MEANINGS.map(([word]) => word)).toEqual(['prospered', 'cunning', 'worried', 'summon', 'adamant', 'judgment']);
    MEANINGS.forEach(([, meaning]) => expect(meaning.length).toBeGreaterThan(0));
  });

  it('makes each new word by adding less', () => {
    LESS.forEach(([word, newWord]) => expect(newWord).toBe(`${word}less`));
  });

  it('keeps Sam’s walk in five steps, ending with thanks', () => {
    expect(SAM_WALK).toHaveLength(5);
    expect(SAM_WALK[4]).toContain('thankful');
  });

  it('keeps the banyan and neem facts', () => {
    expect(BANYAN.years).toBe(200);
    expect(NEEM_USES).toHaveLength(5);
  });

  it('can draw the chapter’s pictures', () => {
    ['bucket', 'glass', 'ant', 'basket'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
