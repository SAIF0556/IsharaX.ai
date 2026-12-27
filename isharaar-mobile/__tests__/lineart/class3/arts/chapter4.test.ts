import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_4, FACE_PARTS, FACES, FINGERS, OCCASIONS } from '@/lineart/lessons/class3/arts/ch4';

describeChapter(CHAPTER_4);

describe('the facts behind the class 3 arts chapter 4 pictures', () => {
  it('shows three people who look different', () => expect(new Set(FACES.map(f => JSON.stringify(f.look))).size).toBe(3));
  it('asks about a mela, a wedding and a birthday (page 32)', () => expect(OCCASIONS).toHaveLength(3));
  it('draws the face shape first and the hair last', () => {
    expect(FACE_PARTS[0].en).toBe('Face shape');
    expect(FACE_PARTS[5].en).toBe('Hair');
  });
  it('counts five fingers on a hand', () => expect(FINGERS).toBe(5));
});
