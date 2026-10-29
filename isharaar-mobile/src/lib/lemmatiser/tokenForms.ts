import { englishSuffixCandidates } from '@/lib/lemmatiser/suffixRules';

/**
 * The word and the forms a library title might use for it: "plants" also finds "plant", and
 * "crop" also finds "crops". Used to match page words against sign titles, where an exact
 * miss costs nothing and a wrong form can only miss.
 */
export function tokenForms(word: string): string[] {
  const forms = new Set<string>([word, ...englishSuffixCandidates(word)]);
  if (!word.endsWith('s')) {
    forms.add(`${word}s`);
    forms.add(`${word}es`);
  }
  return [...forms];
}
