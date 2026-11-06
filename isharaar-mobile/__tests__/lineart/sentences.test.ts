import { eligible, pick, splitSentences } from '@/lineart/figure/sentences';
import { sentenceKey } from '@/lineart/figure/sentenceKey';
import { PICTURE_SCENES, sceneForSentence } from '@/lineart/figure/scenes';
import extracted from '@/lineart/figure/extracted.json';
import { validateScene } from '@/lineart/figure/schema';

describe('sentence picking', () => {
  it('splits running text, joining lines and keeping each sentence whole', () => {
    expect(splitSentences('Ram ran home.\nHe was\ntired. Was he sad? Yes!')).toEqual(['Ram ran home.', 'He was tired.', 'Was he sad?', 'Yes!']);
  });

  it('keeps short English statements and drops the rest', () => {
    expect(eligible('He threw the food to the dog.')).toBe(true);
    expect(eligible('Run.')).toBe(false);
    expect(eligible('Was he sad?')).toBe(false);
    expect(eligible('This sentence has far too many words in it to be drawn as one simple clause here.')).toBe(false);
    expect(eligible('Rama Natha was the son of a rich landlord (see page 4).')).toBe(false);
    expect(eligible('राम घर गया।')).toBe(false);
  });

  it('picks each sentence once and skips the ones already known', () => {
    const text = 'He threw the food. He threw the food! The dog ran away. Meera sat down.';
    expect(pick(text)).toEqual(['He threw the food.', 'The dog ran away.', 'Meera sat down.']);
    expect(pick(text, new Set([sentenceKey('The dog ran away.')]))).toEqual(['He threw the food.', 'Meera sat down.']);
  });
});

describe('extracted scenes', () => {
  it('are all valid, and every bundled scene can be found by its sentence', () => {
    for (const raw of extracted.scenes) {
      expect(validateScene(raw).ok).toBe(true);
    }
    for (const s of PICTURE_SCENES) {
      expect(sceneForSentence(s.text)).toBeDefined();
    }
  });
});
