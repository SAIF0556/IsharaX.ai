/**
 * Coverage report and export (technical document, 5.3 and 5.4): how many sentences render, why the rest do not, and
 * which library additions (verbs, nouns, figures...) would unlock the most sentences. Also writes drawable scenes into
 * the app's `extracted.json`, the file the phone reads.
 */
import { readFile, writeFile } from 'node:fs/promises';
import { validateScene } from './vendor/schema.ts';
import type { Entry, Need } from './extract.ts';
import { reusable, vocabHash } from './extract.ts';
import { eligible, sentenceKey, type BookSentence } from './sentences.ts';

export interface Backlog {
  need: string;
  kind: string;
  sentences: number;
  examples: string[];
}

const keyOf = (n: Need) => `${n.kind}:${n.word}`;

/** Needs ranked by how many unsupported sentences mention them. */
export function backlog(entries: Entry[]): Backlog[] {
  const m = new Map<string, Backlog>();
  for (const e of entries) {
    if (e.outcome.status !== 'unsupported') continue;
    for (const n of new Map(e.outcome.needs.map((x) => [keyOf(x), x])).values()) {
      const cur = m.get(keyOf(n)) ?? { need: n.word, kind: n.kind, sentences: 0, examples: [] };
      cur.sentences += 1;
      if (cur.examples.length < 3) cur.examples.push(e.text);
      m.set(keyOf(n), cur);
    }
  }
  return [...m.values()].sort((a, b) => b.sentences - a.sentences || a.need.localeCompare(b.need));
}

/** Sentences that would render if the top `k` needs were added (a sentence unlocks when all its needs are in the set). */
export function unlockCurve(entries: Entry[], ks: number[]): Array<{ k: number; unlocked: number }> {
  const ranked = backlog(entries);
  const unsupported = entries.filter((e) => e.outcome.status === 'unsupported');
  return ks.map((k) => {
    const set = new Set(ranked.slice(0, k).map((b) => `${b.kind}:${b.need}`));
    const unlocked = unsupported.filter(
      (e) =>
        e.outcome.status === 'unsupported' &&
        e.outcome.needs.length > 0 &&
        e.outcome.needs.every((n) => set.has(keyOf(n))),
    ).length;
    return { k, unlocked };
  });
}

export function coverageMarkdown(sentences: BookSentence[], entries: Entry[], title: string): string {
  const byKey = new Map(entries.map((e) => [e.key, e]));
  const eligibleSentences = sentences.filter((s) => eligible(s.text));
  const tried = eligibleSentences.map((s) => byKey.get(s.key)).filter((e): e is Entry => Boolean(e));
  const scenes = tried.filter((e) => e.outcome.status === 'scene');
  const unsup = tried.filter((e) => e.outcome.status === 'unsupported');
  const invalid = tried.filter((e) => e.outcome.status === 'invalid');
  const pct = (n: number, d: number) => `${((100 * n) / Math.max(1, d)).toFixed(1)}%`;
  const reasons = new Map<string, number>();
  for (const e of unsup) {
    const r =
      e.outcome.status === 'unsupported'
        ? (e.outcome.needs.find((n) => n.kind === 'structure')?.word ?? 'missing vocabulary')
        : '';
    reasons.set(r, (reasons.get(r) ?? 0) + 1);
  }
  const current = tried.filter((e) => e.outcome.status !== 'unsupported' || reusable(e));
  const ranked = backlog(current);
  const curve = unlockCurve(current, [5, 10, 20, 40, 80]);
  return [
    `# ${title}`,
    '',
    `Vocabulary fingerprint: \`${vocabHash()}\`. Generated ${new Date().toISOString().slice(0, 10)}.`,
    '',
    '## Coverage',
    `- Sentences in corpus: **${sentences.length}**; eligible (short plain statements): **${eligibleSentences.length}**; extracted so far: **${tried.length}**.`,
    `- Drawable (valid scene): **${scenes.length}** (${pct(scenes.length, tried.length)} of extracted, ${pct(scenes.length, sentences.length)} of the corpus).`,
    `- Unsupported (fail closed): **${unsup.length}**. Invalid model replies (retried next run): **${invalid.length}**.`,
    '',
    '### Why sentences are unsupported',
    '| reason | sentences |',
    '|---|---:|',
    ...[...reasons.entries()].sort((a, b) => b[1] - a[1]).map(([r, n]) => `| ${r} | ${n} |`),
    '',
    '## Library backlog (what to add, most valuable first)',
    '| need | kind | sentences | example |',
    '|---|---|---:|---|',
    ...ranked.slice(0, 60).map((b) => `| ${b.need} | ${b.kind} | ${b.sentences} | ${b.examples[0] ?? ''} |`),
    '',
    '### If the top k needs were added',
    '| k | sentences that would become drawable |',
    '|---|---:|',
    ...curve.map((c) => `| ${c.k} | ${c.unlocked} |`),
    '',
    '## Drawable sentences',
    ...scenes.map((e) => `- ${e.text}`),
    '',
  ].join('\n');
}

interface ExtractedFile {
  version: number;
  note: string;
  model: string | null;
  scenes: unknown[];
  unsupported: Record<string, string>;
}

/** Merge drawable scenes into the app's extracted.json (keyed by normalised sentence, valid cache scenes replace invalid stored ones). */
export async function exportToApp(
  entries: Entry[],
  appFile: string,
  onlyKeys?: ReadonlySet<string>,
): Promise<number> {
  const store = JSON.parse(await readFile(appFile, 'utf8')) as ExtractedFile;
  const cacheByKey = new Map<string, Entry>();
  for (const e of entries) {
    if (onlyKeys && !onlyKeys.has(e.key)) continue;
    if (e.outcome.status === 'scene' && validateScene(e.outcome.scene).ok) {
      cacheByKey.set(sentenceKey(e.outcome.scene.text), e);
    }
  }
  // Drop invalid stored scenes when a valid replacement exists in the cache; keep valid ones untouched.
  const kept: unknown[] = [];
  const have = new Set<string>();
  for (const raw of store.scenes) {
    const rawText = typeof raw === 'object' && raw !== null ? (raw as { text?: unknown }).text : undefined;
    if (typeof rawText !== 'string') {
      continue;
    }
    const key = sentenceKey(rawText);
    if (!validateScene(raw).ok && cacheByKey.has(key)) {
      continue;
    }
    kept.push(raw);
    have.add(key);
  }
  store.scenes = kept;

  let added = 0;
  let lastModel: string | null = null;
  for (const [key, e] of cacheByKey) {
    if (!have.has(key) && e.outcome.status === 'scene') {
      store.scenes.push(e.outcome.scene);
      have.add(key);
      added += 1;
      lastModel = e.model;
    }
  }
  if (lastModel !== null) {
    store.model = lastModel;
  }
  store.note =
    'Written by isharaar-content picturemeaning:export. Scenes the model produced and the validator accepted; unsupported sentences are counted, never drawn.';
  await writeFile(appFile, `${JSON.stringify(store, null, 2)}\n`);
  return added;
}
