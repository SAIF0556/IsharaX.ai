import { describeChapter } from '../../_support/chapterChecks';
import { ending } from '@/lineart/gen/class1/hindi/ch11to19-kit';
import { BABIES_EACH, CHAPTER_14, DUCK, HEN, PLANNER, WORRIED } from '@/lineart/lessons/class1/hindi/ch14';

describeChapter(CHAPTER_14);

describe('the facts behind the class 1 hindi chapter 14 pictures', () => {
  it('tells the story as the book does', () => {
    // "मुर्गी का नाम था— मेघा। बत्तख का नाम था— बरखा। उनके तीन-तीन बच्चे थे।" (page 85)
    expect(HEN).toBe('मेघा');
    expect(DUCK).toBe('बरखा');
    expect(BABIES_EACH).toBe(3);
    // मेघा fears drowning; बरखा says they will swim and tells her plan.
    expect(WORRIED).toBe(HEN);
    expect(PLANNER).toBe(DUCK);
  });

  it('shows both names ending with ा', () => {
    [HEN, DUCK].forEach(n => expect(ending(n).endsWith('ा')).toBe(true));
  });
});
