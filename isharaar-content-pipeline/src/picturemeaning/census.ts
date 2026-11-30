/**
 * Corpus census (technical document, section 5.2): what the books actually contain, so the visual grammar and the
 * figure library grow from real language. Deterministic, lexicon based (no tagger): good enough to rank a backlog,
 * and every lexicon is a plain list a reviewer can read.
 */
import { eligible, type BookSentence } from './sentences.ts';

const list = (s: string): Set<string> => new Set(s.split(/\s+/).filter(Boolean));

export const LEXICON = {
  article: list('a an the'),
  determiner: list(
    'this that these those some any many much all every each both no few several another other my your his her its our their',
  ),
  pronoun: list(
    'i you he she it we they me him them us who whom whose what which myself yourself himself herself itself ourselves themselves mine yours hers ours theirs',
  ),
  modal: list('can could will would shall should may might must'),
  aux: list('is am are was were be been being do does did have has had'),
  preposition: list(
    'in on at under over above below behind beside between near to from into onto with without of for about by through across up down off out after before around inside outside along towards like',
  ),
  conjunction: list('and but or because if when while so than that although though until unless since'),
  negation: list('not never no nobody nothing nowhere neither nor'),
  interjection: list('oh wow ouch hurray hello hi bye yes please sorry thanks'),
  question: list('what where who whom whose when why how which'),
} as const;

export type FunctionClass = keyof typeof LEXICON;

const IRREGULAR_PAST = list(
  'was were had did went came saw ate drank ran sat stood took gave made said told got found knew thought felt left kept put read wrote sang swam flew fell hit threw caught bought brought sold began broke built dug drew drove fed fought forgot hid hung held lost met paid rode rose sent shook shut slept spoke spent taught woke wore won',
);

export interface Census {
  sentences: number;
  eligible: number;
  /** words per sentence: count of sentences by length bucket. */
  lengths: Record<string, number>;
  structures: Record<string, number>;
  tenses: Record<string, number>;
  functionWords: Record<string, Array<[string, number]>>;
  /** Content words (not function words) by frequency, over eligible sentences. */
  contentWords: Array<[string, number]>;
  /** Words that look like verbs (inflected -ing/-ed/-s after a subject, or irregular past) by frequency. */
  verbCandidates: Array<[string, number]>;
}

export const tokens = (text: string): string[] =>
  text
    .toLowerCase()
    .replace(/n't\b/g, ' not')
    .match(/[a-z]+(?:'[a-z]+)?/g) ?? [];

const FUNCTION_ALL = new Set<string>(Object.values(LEXICON).flatMap((s) => [...s]));
const bump = (m: Map<string, number>, k: string, n = 1) => m.set(k, (m.get(k) ?? 0) + n);
const top = (m: Map<string, number>, n: number): Array<[string, number]> =>
  [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n);

export function tenseOf(words: string[]): string {
  if (words.includes('will') || words.includes('shall')) return 'future';
  if (words.some((w) => IRREGULAR_PAST.has(w) || (w.length > 3 && w.endsWith('ed')))) {
    return words.some((w) => w === 'was' || w === 'were') && words.some((w) => w.endsWith('ing'))
      ? 'past-progressive'
      : 'past';
  }
  if (
    words.some((w) => w.endsWith('ing') && w.length > 4) &&
    words.some((w) => ['is', 'am', 'are'].includes(w))
  )
    return 'present-progressive';
  if (
    words.some((w) => ['has', 'have'].includes(w)) &&
    words.some((w) => w.endsWith('ed') || w.endsWith('en'))
  )
    return 'perfect';
  return 'present';
}

export function structuresOf(text: string, words: string[]): string[] {
  const out: string[] = [];
  if (/\?$/.test(text)) out.push('question');
  if (/!$/.test(text)) out.push('exclamation');
  if (words.some((w) => LEXICON.negation.has(w))) out.push('negation');
  if (words.includes('if')) out.push('conditional');
  if (
    words.some((w) => ['and', 'but', 'or', 'because', 'when', 'while', 'so', 'that'].includes(w)) ||
    /,/.test(text)
  )
    out.push('multi-clause');
  if (/\b(is|are|was|were|been|be) \w+ed by\b/i.test(text)) out.push('passive');
  if (/\b(said|says|asked|told)\b/i.test(text) || /"/.test(text)) out.push('speech');
  if (words.some((w) => LEXICON.modal.has(w))) out.push('modal');
  if (out.length === 0) out.push('simple');
  return out;
}

export function runCensus(all: BookSentence[], opts: { topN?: number } = {}): Census {
  const topN = opts.topN ?? 60;
  const lengths = new Map<string, number>();
  const structures = new Map<string, number>();
  const tenses = new Map<string, number>();
  const content = new Map<string, number>();
  const verbs = new Map<string, number>();
  const fn: Record<string, Map<string, number>> = Object.fromEntries(
    Object.keys(LEXICON).map((k) => [k, new Map<string, number>()]),
  );
  let eligibleCount = 0;
  for (const s of all) {
    const words = tokens(s.text);
    const n = words.length;
    bump(lengths, n <= 3 ? '1-3' : n <= 6 ? '4-6' : n <= 9 ? '7-9' : n <= 12 ? '10-12' : '13+');
    for (const st of structuresOf(s.text, words)) bump(structures, st);
    bump(tenses, tenseOf(words));
    for (const [cls, set] of Object.entries(LEXICON))
      for (const w of words) if (set.has(w)) bump(fn[cls] as Map<string, number>, w);
    if (!eligible(s.text)) continue;
    eligibleCount += 1;
    words.forEach((w, i) => {
      if (FUNCTION_ALL.has(w) || w.length < 2) return;
      bump(content, w);
      const prev = words[i - 1] ?? '';
      if (
        w.endsWith('ing') ||
        IRREGULAR_PAST.has(w) ||
        w.endsWith('ed') ||
        (LEXICON.modal.has(prev) && w !== 'not') ||
        (LEXICON.pronoun.has(prev) && /s$/.test(w))
      )
        bump(verbs, w);
    });
  }
  return {
    sentences: all.length,
    eligible: eligibleCount,
    lengths: Object.fromEntries(lengths),
    structures: Object.fromEntries(top(structures, 99)),
    tenses: Object.fromEntries(top(tenses, 99)),
    functionWords: Object.fromEntries(Object.entries(fn).map(([k, m]) => [k, top(m, 40)])),
    contentWords: top(content, topN),
    verbCandidates: top(verbs, topN),
  };
}

export function censusMarkdown(c: Census, title: string): string {
  const table = (rows: Array<[string, number]>) =>
    ['| item | count |', '|---|---:|', ...rows.map(([k, v]) => `| ${k} | ${v} |`)].join('\n');
  const obj = (o: Record<string, number>) => table(Object.entries(o));
  return [
    `# ${title}`,
    '',
    `Sentences: **${c.sentences}**. Eligible for extraction (short plain statement): **${c.eligible}** (${((100 * c.eligible) / Math.max(1, c.sentences)).toFixed(0)}%).`,
    '',
    '## Length (words)',
    obj(c.lengths),
    '',
    '## Structures (a sentence can count in several)',
    obj(c.structures),
    '',
    '## Tense and aspect (lexicon heuristic)',
    obj(c.tenses),
    '',
    '## Function words used',
    ...Object.entries(c.functionWords).flatMap(([k, rows]) => [
      `### ${k}`,
      rows.map(([w, n]) => `${w} (${n})`).join(', ') || '(none)',
      '',
    ]),
    '## Content words, most frequent (eligible sentences)',
    table(c.contentWords),
    '',
    '## Verb candidates, most frequent',
    table(c.verbCandidates),
    '',
  ].join('\n');
}
