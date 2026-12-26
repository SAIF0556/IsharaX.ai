import { describeChapter } from '../../_support/chapterChecks';
import {
  AALAY,
  BRANCHES,
  CHAPTER_12,
  COURSE,
  GAGANYAAN,
  GUESSES,
  HONA,
  HONA_SENTENCES,
  JOINS,
  KUMBH,
  MANY_MEANINGS,
  STATES,
  withAalay,
} from '@/lineart/lessons/class5/hindi/ch12';

describeChapter(CHAPTER_12);

describe('the facts behind the class 5 hindi chapter 12 pictures', () => {
  it('follows the river from source to sea', () => {
    const places = COURSE.map(c => c.place);
    expect(places[0]).toBe('गोमुख');
    expect(places.at(-1)).toBe('कोलकाता');
    expect(places.indexOf('हरिद्वार')).toBeLessThan(places.indexOf('कानपुर'));
    expect(places.indexOf('प्रयागराज')).toBeLessThan(places.indexOf('वाराणसी'));
    expect(STATES).toEqual(['उत्तराखंड', 'उत्तर प्रदेश', 'बिहार', 'पश्चिम बंगाल']);
  });

  it('names where rivers join, the कुंभ and the two streams', () => {
    expect(JOINS).toEqual([
      { river: 'अलकनंदा', at: 'देवप्रयाग' },
      { river: 'यमुना', at: 'प्रयागराज' },
    ]);
    expect(KUMBH.everyYears).toBe(12);
    expect(KUMBH.places).toEqual(['हरिद्वार', 'प्रयागराज']);
    expect(BRANCHES.find(x => x.to === 'बांग्लादेश')?.name).toBe('पद्मा');
    expect(BRANCHES.find(x => x.to === 'कोलकाता')?.name).toBe('हुगली');
  });

  it('fills every होना sentence with one of its forms', () => {
    HONA_SENTENCES.forEach(s => {
      expect(s.hi.split('___')).toHaveLength(2);
      expect(HONA).toContain(s.answer);
    });
  });

  it('joins आलय words the Hindi way', () => {
    expect(withAalay('हिम')).toBe('हिमालय');
    expect(withAalay('विद्या')).toBe('विद्यालय');
    expect(AALAY.map(a => withAalay(a.part))).toEqual(['हिमालय', 'देवालय', 'पुस्तकालय', 'विद्यालय', 'भोजनालय', 'मेघालय']);
  });

  it('gives each many-meaning word at least two meanings', () => {
    MANY_MEANINGS.forEach(m => expect(m.meanings.length).toBeGreaterThanOrEqual(2));
    expect(MANY_MEANINGS[0].word).toBe('कर');
  });

  it('keeps the गगनयान facts as the reading tells them', () => {
    expect(GAGANYAAN).toMatchObject({ crew: 3, days: 3, stages: 3, firstStage: 'व्योममित्र' });
    expect(GUESSES).toContain('मंगलयान');
  });
});
