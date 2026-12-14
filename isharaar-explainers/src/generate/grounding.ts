/**
 * Deterministic grounding checks. They cannot prove a biology explanation is true, but they stop
 * the model citing sources it was never given and inventing process steps the text never mentions.
 */
import type { ResolvedStoryboard } from '../verify/storyboard.ts';
import type { SourceText } from './prompt.ts';

/**
 * Content words as 4-letter stems, so "Evaporation" matches "evaporates" and "clouds" matches
 * "cloud". Deliberately lenient: this gate exists to catch invention, not to police inflection.
 */
const words = (s: string) => (s.toLowerCase().match(/[a-z]{4,}/g) ?? []).map((w) => w.slice(0, 4));
const shortWords = (s: string) => s.toLowerCase().match(/[a-z]{2,}/g) ?? [];

export function groundingProblems(sb: ResolvedStoryboard, supplied: SourceText[]): string[] {
  const problems: string[] = [];
  const labels = new Set(supplied.map((s) => s.label));
  for (const s of sb.sources) {
    if (!labels.has(s))
      problems.push(`sources: "${s}" is not one of the supplied source labels (${[...labels].join('; ')})`);
  }
  const corpus = new Set(supplied.flatMap((s) => words(s.text)));
  const corpusShort = new Set(supplied.flatMap((s) => shortWords(s.text)));
  sb.scenes.forEach((scene, i) => {
    if (scene.kind !== 'processLoop') return;
    scene.steps.forEach((step, j) => {
      const w = words(step);
      if (w.length > 0) {
        // Step labels are often short ("Rain falls"), so one shared content word is enough.
        if (!w.some((x) => corpus.has(x))) {
          problems.push(`scenes.${i}.steps.${j}: "${step}" uses no words from the source text`);
        }
        return;
      }
      const sw = shortWords(step);
      if (sw.length > 0 && !sw.some((x) => corpusShort.has(x))) {
        problems.push(`scenes.${i}.steps.${j}: "${step}" uses no words from the source text`);
      }
    });
  });
  return problems;
}
