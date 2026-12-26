import { describeChapter } from '../../_support/chapterChecks';
import { AI_OI, CHAPTER_4, COLLECTIVES, PERFECT_FORMS, PHRASES, SANCTUARIES } from '@/lineart/lessons/class5/english/ch4';
import { hasPic } from '@/lineart/gen/class5/english/kit';

describeChapter(CHAPTER_4);

describe('the facts behind the class 5 english chapter 4 pictures', () => {
  it('keeps the book’s seven collective nouns and phrases', () => {
    expect(COLLECTIVES.map(([n]) => n)).toEqual(['flight', 'flock', 'pack', 'bouquet', 'swarm', 'army', 'bunch']);
    expect(PHRASES.map(([p]) => p)).toEqual(['stepped out', 'all over', 'came across', 'about to', 'stand upright', 'look after', 'went away']);
  });

  it('changes only ai to oi in each pair', () => {
    AI_OI.forEach(([ai, oi]) => {
      expect(ai.replace('ai', 'oi')).toBe(oi);
    });
  });

  it('gives a done form for every present perfect verb', () => {
    expect(PERFECT_FORMS).toHaveLength(6);
    PERFECT_FORMS.forEach(([verb, done]) => expect(done).not.toBe(verb));
  });

  it('keeps the sanctuary facts from the listening passage', () => {
    expect(SANCTUARIES).toEqual({ count: 70, oldest: ['Vedanthangal', 'Tamil Nadu'], largest: ['Bharatpur', 'Rajasthan'] });
  });

  it('can draw the chapter’s pictures', () => {
    ['parrot', 'wolf', 'sheep', 'bee', 'key', 'ant', 'window', 'letter', 'bottle', 'car'].forEach(word => expect(hasPic(word)).toBe(true));
  });
});
