/**
 * `curriculum:draft-games` (FRD AGENT-04): bilingual chapter-game DRAFTS from NCERT chapter text, checked against
 * the app's rules, written under `.local/authoring/chapter-games/` for a Deaf reviewer and a teacher to approve.
 * A person copies an approved `ch<N>.ts` into isharaar-mobile; this command never writes there.
 *
 *   curriculum:draft-games --class 6 --subject science --chapter 4
 *   curriculum:draft-games --class 6 --subject social --chapters 1-3 --kinds quiz,match --rounds 5 --backend gemini
 */
/* eslint-disable no-console -- a CLI prints its results */
import type { Command } from '../../cli/commands.ts';
import { completeFor } from '../llm.ts';
import { DEFAULT_OUT, draftGames } from './draft.ts';
import { AUTHORED_KINDS, SUBJECT_IDS, type AuthoredKind, type Subject } from './schema.ts';

export const DRAFT_GAMES_USAGE =
  'curriculum:draft-games --class <N> --subject <maths|science|social|hindi|english|arts|physical|vocational> ' +
  '(--chapter <N> | --chapters <1-3>) [--kinds quiz,true_false,match,order,sort,fill_blank] [--rounds 5] ' +
  '[--textbooks .local/textbooks] [--out .local/authoring/chapter-games] [--backend claude|gemini] [--model <name>] [--force]';

type Values = Record<string, string | boolean | string[] | undefined>;

export interface DraftArgs {
  textbooks: string;
  klass: number;
  subject: Subject;
  chapters: number[];
  kinds: AuthoredKind[];
  rounds: number;
  out: string;
  force: boolean;
}

function text(values: Values, key: string): string | undefined {
  const v = values[key];
  return typeof v === 'string' && v !== '' ? v : undefined;
}

function positive(raw: string, name: string, max: number): number {
  const n = Number(raw);
  if (!/^\d+$/.test(raw.trim()) || !Number.isSafeInteger(n) || n < 1 || n > max) {
    throw new Error(`--${name} must be a whole number from 1 to ${max}, got "${raw}"`);
  }
  return n;
}

/** "4" -> [4]; "1-3" -> [1, 2, 3]; "1-3,6" -> [1, 2, 3, 6]. Sorted, no repeats. */
export function parseChapters(raw: string): number[] {
  const out = new Set<number>();
  for (const part of raw.split(',').map((p) => p.trim())) {
    const m = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part);
    if (!m) throw new Error(`--chapters must look like 4, 1-3 or 1-3,6; got "${raw}"`);
    const from = positive(m[1] as string, 'chapters', 99);
    const to = m[2] === undefined ? from : positive(m[2], 'chapters', 99);
    if (to < from) throw new Error(`--chapters range ${part} runs backwards`);
    for (let n = from; n <= to; n++) out.add(n);
  }
  return [...out].sort((a, b) => a - b);
}

export function parseKinds(raw: string | undefined): AuthoredKind[] {
  if (raw === undefined) return [...AUTHORED_KINDS];
  const kinds: AuthoredKind[] = [];
  for (const k of raw
    .split(',')
    .map((x) => x.trim())
    .filter(Boolean)) {
    const kind = AUTHORED_KINDS.find((a) => a === k);
    if (!kind) throw new Error(`--kinds: "${k}" is not one of ${AUTHORED_KINDS.join(', ')}`);
    if (!kinds.includes(kind)) kinds.push(kind);
  }
  if (kinds.length === 0) throw new Error('--kinds needs at least one kind');
  return kinds;
}

export function parseDraftArgs(values: Values): DraftArgs {
  const klassRaw = text(values, 'class');
  if (!klassRaw) throw new Error(`--class is required\nUsage: ${DRAFT_GAMES_USAGE}`);
  const subjectRaw = text(values, 'subject');
  const subject = SUBJECT_IDS.find((s) => s === subjectRaw);
  if (!subject)
    throw new Error(`--subject must be one of ${SUBJECT_IDS.join(', ')}\nUsage: ${DRAFT_GAMES_USAGE}`);
  const one = text(values, 'chapter');
  const many = text(values, 'chapters');
  if (one && many) throw new Error('give --chapter or --chapters, not both');
  if (!one && !many)
    throw new Error(`--chapter <N> or --chapters <1-3> is required\nUsage: ${DRAFT_GAMES_USAGE}`);
  return {
    textbooks: text(values, 'textbooks') ?? '.local/textbooks',
    klass: positive(klassRaw, 'class', 12),
    subject,
    chapters: one ? [positive(one, 'chapter', 99)] : parseChapters(many as string),
    kinds: parseKinds(text(values, 'kinds')),
    rounds: positive(text(values, 'rounds') ?? '5', 'rounds', 12),
    out: text(values, 'out') ?? DEFAULT_OUT,
    force: values.force === true,
  };
}

export const GAMES_COMMANDS: Record<string, Command> = {
  'curriculum:draft-games': {
    summary:
      'Draft bilingual chapter games from NCERT chapter text, checked against the app rules (drafts for review)',
    options: {
      textbooks: { type: 'string' },
      class: { type: 'string' },
      subject: { type: 'string' },
      chapter: { type: 'string' },
      chapters: { type: 'string' },
      kinds: { type: 'string' },
      rounds: { type: 'string' },
      backend: { type: 'string' },
      model: { type: 'string' },
      out: { type: 'string' },
      force: { type: 'boolean', default: false },
    },
    async run(values) {
      const args = parseDraftArgs(values);
      const { complete, backend, model } = completeFor({
        backend: text(values, 'backend'),
        model: text(values, 'model'),
      });
      const summaries = await draftGames({
        ...args,
        complete,
        backend,
        model,
        log: (m) => console.error(m),
        onSummary: (s) => console.log(JSON.stringify(s)),
      });
      return summaries.some((s) => s.status === 'failed') ? 1 : 0;
    },
  },
};
