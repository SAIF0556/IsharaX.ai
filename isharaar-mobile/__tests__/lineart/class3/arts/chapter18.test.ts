import { describeChapter } from '../../_support/chapterChecks';
import { CHAPTER_18, NEW_FORM_KM, NOTICE, OBSERVE_DAYS, PEOPLE, THEATRE_FORMS } from '@/lineart/lessons/class3/arts/ch18';

describeChapter(CHAPTER_18);

describe('the facts behind the class 3 arts chapter 18 pictures', () => {
  it('pairs each of the six theatre forms with its state', () => {
    const byName = Object.fromEntries(THEATRE_FORMS.map(f => [f.name.en, f.state.en]));
    expect(byName).toEqual({
      Maach: 'Madhya Pradesh',
      'Bhand Pather': 'Kashmir',
      'Ankiya Naat': 'Assam',
      Bhavai: 'Gujarat',
      Bayalata: 'Karnataka',
      Jatra: 'West Bengal',
    });
  });

  it('keeps the observation facts', () => {
    expect(OBSERVE_DAYS).toEqual([2, 3]);
    expect(NOTICE).toHaveLength(4);
    expect(Object.keys(PEOPLE)).toHaveLength(3);
    expect(NEW_FORM_KM).toBe(100);
  });
});
