import { describeChapter } from '../../_support/chapterChecks';
import { CHANDRABINDU, CHAPTER_17, GENDER, IF_THEN, NO_CHANDRABINDU, OPPOSITES, SYNONYMS } from '@/lineart/lessons/class3/hindi/ch17';

describeChapter(CHAPTER_17);

describe('the facts behind the class 3 hindi chapter 17 pictures', () => {
  it('puts चंद्रबिंदु only in the चंद्रबिंदु words', () => {
    CHANDRABINDU.forEach(w => expect(w).toContain('ँ'));
    NO_CHANDRABINDU.forEach(w => expect(w).not.toContain('ँ'));
  });

  it('splits the ten words of page 142 five and five', () => {
    expect(GENDER.gai.map(([w]) => w)).toEqual(['नदी', 'गुफा', 'माँद', 'तितली', 'हवा']);
    expect(GENDER.gaya.map(([w]) => w)).toEqual(['पहाड़', 'झरना', 'पेड़', 'बादल', 'जाल']);
  });

  it('pairs the four same-meaning words and five opposites of the book', () => {
    expect(SYNONYMS.map(([a, c]) => `${a}-${c}`)).toEqual(['शेर-सिंह', 'गुफा-माँद', 'जंगल-वन', 'द्वार-दरवाज़ा']);
    expect(OPPOSITES.map(([, c]) => c)).toEqual(['उजाला', 'बाहर', 'चुप', 'जवान', 'सचमुच']);
  });

  it('starts every यदि sentence with यदि and its ending with तो', () => {
    IF_THEN.forEach(([a, c]) => {
      expect(a.startsWith('यदि ')).toBe(true);
      expect(c.startsWith('तो ')).toBe(true);
    });
  });
});
