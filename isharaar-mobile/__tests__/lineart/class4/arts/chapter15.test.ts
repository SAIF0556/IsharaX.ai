import { describeChapter } from '../../_support/chapterChecks';
import { ANIMAL_HASTAS, BIRD_GROUPS, CHAPTER_15, FORMATIONS, STORY, SYNC_BEATS } from '@/lineart/lessons/class4/arts/ch15';

describeChapter(CHAPTER_15);

describe('the facts behind the class 4 arts chapter 15 pictures', () => {
  it('uses the book’s hastas for the elephant and the monkey (page 151)', () => {
    expect(ANIMAL_HASTAS.map(a => `${a.animal.en}/${a.part.en}/${a.hasta.en}`)).toEqual(['Elephant/Big ears/Sarpasheersha', 'Elephant/Trunk/Simhamukha', 'Monkey/Hands/Mukula']);
  });
  it('tells the hunter story in five events, ending with the mouse (page 153)', () => {
    expect(STORY).toHaveLength(5);
    expect(STORY[4]?.en).toMatch(/mouse/);
  });
  it('has three bird groups, two formations and a 4-beat count (pages 154-155)', () => {
    expect(BIRD_GROUPS).toHaveLength(3);
    expect(FORMATIONS.map(f => f.en)).toEqual(['V formation', 'Round formation']);
    expect(SYNC_BEATS).toBe(4);
  });
});
