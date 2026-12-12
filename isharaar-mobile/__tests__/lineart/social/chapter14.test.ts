import { describeChapter } from '../_support/chapterChecks';
import { CHAPTER_14, SECTORS } from '@/lineart/lessons/social/ch14';

describeChapter(CHAPTER_14);

describe('social ch14 facts', () => {
  it('keeps the book sector of each example (pages 196 to 201)', () => {
    expect(SECTORS.farming).toBe(1);
    expect(SECTORS.mining).toBe(1);
    expect(SECTORS.flourMilling).toBe(2);
    expect(SECTORS.furniture).toBe(2);
    expect(SECTORS.banking).toBe(3);
    expect(SECTORS.transport).toBe(3);
    expect(SECTORS.milking).toBe(1);
    expect(SECTORS.butter).toBe(2);
    expect(SECTORS.retail).toBe(3);
  });
});
