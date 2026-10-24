/**
 * Regional sign variants (Frontend Tech Doc FE-3.7). The school's default region (set in
 * Teacher Mode, "standard" = Delhi) is shown first; the others are "other signs".
 * No variant is ever labelled wrong, and none is hidden.
 */
export interface RegionalSign {
  wordId: string;
  region: string;
}

export interface ArrangedSigns {
  primary: RegionalSign;
  alternatives: RegionalSign[];
}

export function arrangeSigns(base: RegionalSign, variants: readonly RegionalSign[], schoolDefault: string): ArrangedSigns {
  const all = [base, ...variants.filter(v => v.wordId !== base.wordId)];
  const primary =
    all.find(s => s.region === schoolDefault) ?? all.find(s => s.region === 'standard') ?? base;
  return { primary, alternatives: all.filter(s => s.wordId !== primary.wordId) };
}
