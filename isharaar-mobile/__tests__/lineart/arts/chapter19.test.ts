import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_19, FACTS, HAND_PUPPETS, SHADOW_PUPPETS } from '@/lineart/lessons/arts/ch19';

describeChapter(CHAPTER_19);

describe('the facts behind the chapter 19 pictures', () => {
  it('matches the book', () => {
    expect(HAND_PUPPETS.map(p => p.stateEn)).toEqual(['Odisha', 'Kerala', 'Bengal']);
    expect(HAND_PUPPETS[2].madeEn).toBe('clay');
    expect(SHADOW_PUPPETS).toHaveLength(3);
    expect(FACTS.rodMinInches).toBe(6);
    expect(FACTS.stickYears).toBeGreaterThan(FACTS.shadowYears);
  });
});
