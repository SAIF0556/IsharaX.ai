import { describe, expect, it } from 'vitest';
import { generateHindiLemmaMap } from '../../src/lemma/hindi.ts';

describe('generateHindiLemmaMap', () => {
  it('emits the normalised Hindi lemma as the lookup row', () => {
    const { rows } = generateHindiLemmaMap([
      { id: 'w2', lemma_hi: 'पत्ता' },
      { id: 'w1', lemma_hi: 'पौधा' },
      { id: 'w3', lemma_hi: null },
    ]);
    expect(rows).toEqual([
      { surface_form: 'पौधा', word_id: 'w1', origin: 'lemma', rank: 0 },
      { surface_form: 'पत्ता', word_id: 'w2', origin: 'lemma', rank: 0 },
    ]);
  });

  it('canonicalises nukta and strips zero-width marks, like the app does for OCR tokens', () => {
    const { rows } = generateHindiLemmaMap([{ id: 'w1', lemma_hi: 'पढ़‍ना' }]);
    expect(rows[0]?.surface_form).toBe('पढ़ना'.normalize('NFC'));
  });

  it('reports a word with nothing lookup-able and word collisions', () => {
    const report = generateHindiLemmaMap([
      { id: 'w1', lemma_hi: '—' },
      { id: 'w2', lemma_hi: 'आम' },
      { id: 'w3', lemma_hi: 'आम' },
    ]);
    expect(report.notes).toEqual([expect.objectContaining({ word_id: 'w1' })]);
    expect(report.collisions).toEqual([{ surface_form: 'आम', word_ids: ['w2', 'w3'] }]);
  });
});
