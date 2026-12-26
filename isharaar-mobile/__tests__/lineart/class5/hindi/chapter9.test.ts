import { describeChapter } from '../../_support/chapterChecks';
import {
  ANUSVARA,
  ANSWERS,
  AUTHOR,
  BIRD_DANGERS,
  CAST,
  CHANDRABINDU,
  CHAPTER_9,
  IDIOMS,
  KIND_ACTS,
  OPPOSITES,
  RARE_BIRD,
  SCENES,
  castOf,
  idiomOf,
} from '@/lineart/lessons/class5/hindi/ch9';

describeChapter(CHAPTER_9);

describe('the facts behind the class 5 hindi chapter 9 pictures', () => {
  it('keeps the play’s writer, its six people and its two scenes', () => {
    expect(AUTHOR).toBe('विष्णु प्रभाकर');
    expect(CAST.map(c => c.name)).toEqual(['सिद्धार्थ', 'देवदत्त', 'शुद्धोदन', 'मंत्री', 'सखा', 'प्रतिहारी']);
    expect(castOf('देवदत्त').hi).toContain('चचेरा भाई');
    expect(SCENES.map(s => s.place)).toEqual(['राज-उद्यान', 'राजसभा']);
  });

  it('gives Siddhartha three answers in court', () => {
    expect(ANSWERS).toHaveLength(3);
    expect(ANSWERS[0]?.reply.hi).toContain('बचाया');
  });

  it('pairs the page 112 opposites', () => {
    expect(OPPOSITES.slice(0, 4)).toEqual([
      ['उदय', 'अस्त'],
      ['मारना', 'बचाना'],
      ['निर्दोष', 'दोषी'],
      ['जटिल', 'आसान'],
    ]);
  });

  it('lists the ten picture idioms, each with a meaning', () => {
    expect(IDIOMS).toHaveLength(10);
    expect(new Set(IDIOMS.map(i => i.idiom)).size).toBe(10);
    expect(idiomOf('पेट में चूहे कूदना').en).toContain('hungry');
  });

  it('sorts the nasal words by their mark', () => {
    ANUSVARA.forEach(w => expect(w).toContain('ं'));
    CHANDRABINDU.forEach(w => expect(w).toContain('ँ'));
    expect(ANUSVARA[0]).toBe('हंस');
    expect(CHANDRABINDU[0]).toBe('हँस');
  });

  it('keeps the four bird dangers and the four kind acts', () => {
    expect(RARE_BIRD).toBe('गौरैया');
    expect(BIRD_DANGERS).toHaveLength(4);
    expect(KIND_ACTS).toHaveLength(4);
  });
});
