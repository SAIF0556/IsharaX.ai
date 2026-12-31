import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_8, CLOTHES, IN_PICTURE, MONSOON_WORDS, SEASON_WORDS, SEASONS, UMBRELLA_STORY, WEAR } from '@/lineart/lessons/class1/english/ch8';

describeChapter(CHAPTER_8);

describe('the facts behind the class 1 english chapter 8 pictures', () => {
  it('goes through the four seasons in the poem order', () => {
    expect(SEASONS).toEqual(['spring', 'summer', 'monsoon', 'winter']);
    SEASONS.forEach(s => expect(SEASON_WORDS[s].length).toBeGreaterThan(0));
  });

  it('dresses for the weather', () => {
    expect(WEAR.winter).toContain('sweater');
    expect(WEAR.summer).not.toContain('sweater');
  });

  it('tells the umbrella story in four pictures ending with a nest', () => {
    expect(UMBRELLA_STORY).toHaveLength(4);
    expect(UMBRELLA_STORY[3]?.en).toMatch(/nest/);
  });

  it('circles only words that are in the monsoon picture', () => {
    IN_PICTURE.forEach(x => expect(MONSOON_WORDS).toContain(x));
    expect(MONSOON_WORDS.filter(x => !(IN_PICTURE as readonly string[]).includes(x))).toEqual(['sun', 'mat', 'pot']);
  });

  it("keeps the book's nine clothes", () => {
    expect(CLOTHES).toHaveLength(9);
  });
});
