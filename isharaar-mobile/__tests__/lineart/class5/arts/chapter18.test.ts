import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_18, EMOTIONS, EYE_HASTA_ORDER, EYE_HASTAS, OPPOSITES, PROPS, SENSES } from '@/lineart/lessons/class5/arts/ch18';

describeChapter(CHAPTER_18);

describe('the facts behind the class 5 arts chapter 18 pictures', () => {
  it('keeps the seven emotions and the four eye-and-hasta pairs', () => {
    expect(EMOTIONS).toHaveLength(7);
    expect(EYE_HASTA_ORDER).toHaveLength(4);
    expect(EYE_HASTAS.suchi.feeling.en).toBe('Anger');
    expect(EYE_HASTAS.utsanga.feeling.en).toBe('Sadness');
  });

  it('pairs opposites and names five senses', () => {
    expect(OPPOSITES.map(([a, b]) => `${a.name.en}-${b.name.en}`)).toEqual(['Brave-Afraid', 'Happy-Angry']);
    expect(SENSES).toHaveLength(5);
    expect(PROPS.cheraw.state.en).toBe('Mizoram');
  });
});
