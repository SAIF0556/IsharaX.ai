/**
 * English suffix fallback (FE-1.12): -s, -es, -ies→y, -ed, -ing, applied only after an exact
 * lemma_map miss. Candidates are ordered most-specific first and each is looked up in
 * lemma_map, so a wrong candidate can only miss; it can never invent a sign.
 */

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);
const MIN_STEM = 2;

function isDoubledConsonant(stem: string): boolean {
  const last = stem.at(-1);
  return stem.length >= 3 && last !== undefined && last === stem.at(-2) && !VOWELS.has(last) && last !== 's';
}

export function englishSuffixCandidates(word: string): string[] {
  const out: string[] = [];
  const add = (candidate: string) => {
    if (candidate.length >= MIN_STEM && candidate !== word && !out.includes(candidate)) {
      out.push(candidate);
    }
  };

  if (word.endsWith('ies')) {
    add(`${word.slice(0, -3)}y`); // studies → study
  }
  if (word.endsWith('ied')) {
    add(`${word.slice(0, -3)}y`); // studied → study
  }
  if (word.endsWith('es')) {
    add(word.slice(0, -2)); // boxes → box
  }
  if (word.endsWith('s') && !word.endsWith('ss') && !word.endsWith('us') && !word.endsWith('is')) {
    add(word.slice(0, -1)); // plants → plant (but not glass, virus, axis)
  }
  if (word.endsWith('ed')) {
    const stem = word.slice(0, -2);
    if (isDoubledConsonant(stem)) {
      add(stem.slice(0, -1)); // stopped → stop
    }
    add(stem); // planted → plant
    add(`${stem}e`); // baked → bake
  }
  if (word.endsWith('ing')) {
    const stem = word.slice(0, -3);
    if (isDoubledConsonant(stem)) {
      add(stem.slice(0, -1)); // running → run
    }
    add(stem); // reading → read
    add(`${stem}e`); // making → make
  }
  return out;
}
