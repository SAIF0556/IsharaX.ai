import { describeChapter } from '../../_support/chapterChecks';
import {
  CHAPTER_5,
  CHARACTERS,
  COUNT_SCENE,
  MARKS,
  MATRA_CHANGES,
  QUESTION_WORDS,
  RUNNERS,
  WORD_PAIRS,
  consonantsOf,
  toldBy,
} from '@/lineart/lessons/class4/hindi/ch5';

describeChapter(CHAPTER_5);

describe('the facts behind the class 4 hindi chapter 5 pictures', () => {
  it('keeps the animals in story order, the lion last', () => {
    expect(CHARACTERS).toEqual(['खरगोश', 'लोमड़ी', 'भालू', 'हाथी', 'शेर']);
  });

  it('traces the rumour back to the rabbit', () => {
    expect(toldBy('हाथी')).toBe('भालू');
    expect(toldBy('भालू')).toBe('लोमड़ी');
    expect(toldBy('लोमड़ी')).toBe('खरगोश');
    expect(toldBy('खरगोश')).toBeUndefined();
    expect(RUNNERS).toHaveLength(4);
  });

  it('ends each example sentence with its own mark', () => {
    MARKS.forEach(m => expect(m.example.includes(m.mark)).toBe(true));
  });

  it('makes every word pair from two joined words', () => {
    WORD_PAIRS.forEach(p => expect(p.pair.split('-')).toHaveLength(2));
  });

  it('uses each question word in its own question', () => {
    QUESTION_WORDS.forEach(q => expect(q.q.includes(q.word)).toBe(true));
  });

  it('changes only matras, never the letters', () => {
    MATRA_CHANGES.forEach(m => {
      expect(consonantsOf(m.to)).toBe(consonantsOf(m.from));
      expect(m.to).not.toBe(m.from);
    });
  });

  it('counts six animals in the find-and-count picture', () => {
    expect(COUNT_SCENE.reduce((n, c) => n + c.n, 0)).toBe(6);
  });
});
