// Hindi lemma_map generator (BE-2.9, Phase 3 Hindi scanning). Each word's Hindi lemma becomes one
// lookup row. Inflected forms (खेलता, किताबों, दौड़ रहा था) are reduced on the device by the Hindi
// suffix/auxiliary Tries before the lookup, so only the dictionary form is stored here, in the
// exact normalised form the app computes from an OCR token.

import { normaliseToken } from '../pack-format/normalise.ts';
import type { LemmaReport, LemmaRow } from './english.ts';

export interface HindiLemmaWord {
  id: string;
  lemma_hi: string | null;
}

export function generateHindiLemmaMap(words: readonly HindiLemmaWord[]): LemmaReport {
  const rows: LemmaRow[] = [];
  const notes: LemmaReport['notes'] = [];
  const bySurface = new Map<string, string[]>();
  for (const w of [...words].sort((a, b) => a.id.localeCompare(b.id))) {
    if (!w.lemma_hi) continue;
    const surface = normaliseToken(w.lemma_hi, 'hi');
    if (surface === null) {
      notes.push({
        word_id: w.id,
        note: `Hindi lemma "${w.lemma_hi}" has nothing lookup-able after normalisation`,
      });
      continue;
    }
    rows.push({ surface_form: surface, word_id: w.id, origin: 'lemma', rank: 0 });
    bySurface.set(surface, [...(bySurface.get(surface) ?? []), w.id]);
  }
  const collisions = [...bySurface]
    .filter(([, ids]) => ids.length > 1)
    .map(([surface_form, word_ids]) => ({ surface_form, word_ids }));
  return { rows, notes, collisions };
}
