/**
 * Step 4 of `topics:enrich-hi-en`: the reviewer's files. `candidates.tsv` is exactly the `english<TAB>hindi`
 * format `parseGenerated` reads, so approved lines can be moved into data/hi-en-generated/ unchanged;
 * `review.md` says that everything is an unreviewed draft and shows where each word was seen (counts and
 * chapter ids only, never textbook sentences).
 */
import { keptTitles, type WordAnswer } from './propose.ts';
import type { WordStat } from './words.ts';

export interface CandidateRow {
  word: WordStat;
  /** An English sign title (lower case). */
  english: string;
  /** 1 = the model's first choice among the kept titles. */
  choice: number;
}

export interface Draft {
  rows: CandidateRow[];
  /** Answered words with no candidate that is a sign title, with what the model said instead. */
  without: { word: WordStat; proposed: string[] }[];
  /** Selected words with no usable answer yet (failed or malformed replies). */
  unanswered: WordStat[];
}

export function buildDraft(
  words: readonly WordStat[],
  answers: ReadonlyMap<string, WordAnswer>,
  titles: ReadonlySet<string>,
): Draft {
  const draft: Draft = { rows: [], without: [], unanswered: [] };
  for (const word of words) {
    const answer = answers.get(word.word);
    if (!answer) {
      draft.unanswered.push(word);
      continue;
    }
    const kept = keptTitles(answer.english, titles);
    if (kept.length === 0) draft.without.push({ word, proposed: answer.english });
    kept.forEach((english, i) => draft.rows.push({ word, english, choice: i + 1 }));
  }
  return draft;
}

const cmp = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);

/** `english<TAB>hindi` lines, sorted by English then Hindi, one per pair. */
export function candidatesTsv(rows: readonly CandidateRow[]): string {
  const lines = new Set(rows.map((r) => `${r.english}\t${r.word.word}`));
  const sorted = [...lines].sort((a, b) => {
    const [ea = '', ha = ''] = a.split('\t');
    const [eb = '', hb = ''] = b.split('\t');
    return cmp(ea, eb) || cmp(ha, hb);
  });
  return sorted.length ? `${sorted.join('\n')}\n` : '';
}

const cell = (s: string) => s.replace(/\|/g, '\\|').replace(/\s+/g, ' ');
const classList = (w: WordStat) => [...w.classes].sort((a, b) => a - b).join(', ');

/** Chapter ids, most occurrences first: `class6.science.3 (4), class7.hindi.2 (1), +3 more`. */
export function chapterList(w: WordStat, max = 6): string {
  const all = [...w.chapters].sort((a, b) => b[1] - a[1] || cmp(a[0], b[0]));
  const shown = all.slice(0, max).map(([id, n]) => `${id} (${n})`);
  if (all.length > max) shown.push(`+${all.length - max} more`);
  return shown.join(', ');
}

export interface ReviewMeta {
  name: string;
  backend: string;
  model: string;
  prompt: number;
  classes: string;
  minCount: number;
  generatedDir?: string;
  date: string;
}

export function reviewMarkdown(draft: Draft, meta: ReviewMeta): string {
  const words = new Set(draft.rows.map((r) => r.word.word));
  const generated = meta.generatedDir ?? 'data/hi-en-generated';
  const out = [
    `# DRAFT: Hindi → English sign candidates (${cell(meta.name)})`,
    '',
    '> **DRAFT. UNREVIEWED.** Every pair below was proposed by a model and has not been checked by a person.',
    '> Do not import it as it is: a wrong meaning shows a deaf child the wrong sign.',
    '',
    `Made by \`topics:enrich-hi-en\` on ${meta.date} with ${meta.backend} / ${meta.model} (prompt v${meta.prompt}),`,
    `from Hindi-medium NCERT chapters (classes ${meta.classes}): words seen at least ${meta.minCount} times that no`,
    'sign reaches yet (not a Hindi sign title, not in `lib_hi_en`, not in the generated TSVs). Only English',
    'sign titles of the library are offered. Counts and chapter ids show where a word was seen; open the chapter',
    'to check the sense.',
    '',
    '## How to promote',
    '',
    '1. A linguist or Deaf reviewer checks each row and keeps only pairs whose English sign shows the meaning',
    '   the Hindi word has in these chapters (usually at most one per Hindi word: every kept line is used).',
    `2. Move the approved lines from \`candidates.tsv\` (same \`english<TAB>hindi\` format) into a new file in`,
    `   \`${generated}/\`, for example \`${generated}/10-textbooks.tsv\`.`,
    `3. Re-import: \`npm run cli -- lemma:hi-en --library <library.db> --wiktionary-hi <kaikki Hindi dump> --generated ${generated} ...\``,
    '   (the same command that built `lib_hi_en`), then rebuild the topics as in docs/library-topics.md.',
    '',
    '## Summary',
    '',
    `- ${draft.rows.length} candidate pairs for ${words.size} Hindi words`,
    `- ${draft.without.length} words got no usable candidate`,
    ...(draft.unanswered.length
      ? [
          `- ${draft.unanswered.length} words have no answer yet (failed or malformed replies; re-run to ask again)`,
        ]
      : []),
    '',
    '## Candidates',
    '',
    '| Hindi | English sign title | Choice | Count | Classes | Chapters |',
    '| ----- | ------------------ | ------ | ----- | ------- | -------- |',
    ...draft.rows.map(
      (r) =>
        `| ${cell(r.word.word)} | ${cell(r.english)} | ${r.choice} | ${r.word.count} | ${classList(r.word)} | ${chapterList(r.word)} |`,
    ),
    '',
    '## No usable candidate',
    '',
    'The model gave no meaning (not a word, extraction damage, a name, no everyday meaning), or only English',
    'that is not a sign title in the library (a possible gap in the library).',
    '',
    '| Hindi | Count | Classes | Model proposed (not sign titles) |',
    '| ----- | ----- | ------- | -------------------------------- |',
    ...draft.without.map(
      (w) =>
        `| ${cell(w.word.word)} | ${w.word.count} | ${classList(w.word)} | ${w.proposed.length ? cell(w.proposed.join(', ')) : '(no meaning)'} |`,
    ),
    '',
  ];
  return out.join('\n');
}
