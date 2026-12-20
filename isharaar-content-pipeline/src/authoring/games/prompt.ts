/**
 * The prompts for `curriculum:draft-games`: one asks for a game of each wanted kind from the chapter text; the
 * repair prompt sends the exact reasons a game failed back once, for a fixed version. Change PROMPT_VERSION
 * whenever the wording changes: it is part of the cache key, so old replies are not reused for a new prompt.
 */
import { SUBJECT_DEFS } from '../../topics/taxonomy.ts';
import { extractJson } from '../llm.ts';
import type { ChapterSource, MediumText } from './source.ts';
import {
  BLANK,
  COUNTS,
  GAME_LIMITS as L,
  gamePrefix,
  signMatchId,
  type AuthoredKind,
  type Failure,
} from './schema.ts';

export const PROMPT_VERSION = 1;

/** Starts the repair part of a prompt (the draft prompt comes first, so the model has the rules and text). */
export const REPAIR_MARKER = '=== REPAIR ===';

const BI = '{"en":"...","hi":"..."}';

const range = ([min, max]: readonly [number, number]) => `${min} to ${max}`;

/** The exact JSON shape of one round, per kind. */
export const ROUND_SHAPES: Record<AuthoredKind, string> = {
  quiz: `{"question":BI,"options":[BI,BI,BI],"answer":0,"why":BI}  (${range(COUNTS.options)} options; "answer" is the index of the one right option, counting from 0)`,
  true_false: `{"statement":BI,"isTrue":true,"why":BI}  ("isTrue" is true or false)`,
  match: `{"prompt":BI,"pairs":[{"left":BI,"right":BI},...],"why":BI}  (${range(COUNTS.pairs)} pairs; each left card goes with the right card in the same pair; the app shuffles the right column)`,
  order: `{"prompt":BI,"items":[BI,BI,BI],"why":BI}  (${range(COUNTS.orderItems)} items, written in the RIGHT order; the app shuffles them)`,
  sort: `{"prompt":BI,"bins":[BI,BI],"items":[{"text":BI,"bin":0},...],"why":BI}  (${range(COUNTS.bins)} bins; ${range(COUNTS.sortItems)} items; "bin" is the index of the item's bin, counting from 0; every bin gets at least one item)`,
  fill_blank: `{"sentence":BI,"options":[BI,BI,BI],"answer":0,"why":BI}  ("sentence" has ${BLANK} (three underscores) exactly once in "en" and exactly once in "hi"; ${range(COUNTS.options)} options; "answer" is the index of the right option, counting from 0)`,
};

export interface PromptInput {
  source: ChapterSource;
  kinds: readonly AuthoredKind[];
  rounds: number;
}

/** "Science", "Social Science": the subject as the topic tree names it. */
export const subjectName = (subject: string): string =>
  SUBJECT_DEFS.find((s) => s.id === subject)?.en ?? subject;

function textBlock(label: string, m: MediumText): string[] {
  return [
    `${label} (${m.book}, ${m.file}):`,
    '<<<',
    m.text,
    '>>>',
    ...(m.trimmed ? ['[The chapter is longer; it was cut here. Use only the part above.]'] : []),
  ];
}

/** How the Hindi is written, which depends on the books there are for this chapter. */
function hindiRule(source: ChapterSource): string {
  if (source.subject === 'english') {
    return 'This is the English book: the learner reads English here, so a question, statement, sentence, prompt or option may keep the English words in "hi". Titles, intros and "why" are still written in Hindi.';
  }
  if (source.subject === 'hindi') {
    return 'This chapter is from the Hindi book (there is no English-medium edition): base every game on the Hindi text, keep its words in "hi", and write "en" as a faithful, simple English version.';
  }
  if (source.hi) {
    return "The Hindi follows the Hindi-medium book's own words (its text is below): for every idea use the book's Hindi term, not a translation of your own.";
  }
  return "No Hindi-medium text is available for this chapter: write the Hindi in the plain, standard terms NCERT's Hindi-medium books use.";
}

export function buildDraftPrompt({ source, kinds, rounds }: PromptInput): string {
  const { klass, subject, chapter, topicId } = source;
  const prefix = gamePrefix(subject, chapter);
  const books = [
    source.en ? `English-medium book: ${source.en.book}.` : '',
    source.hi ? `Hindi-medium book: ${source.hi.book}.` : '',
  ].filter(Boolean);
  return [
    `You write short learning games for ONE chapter of an NCERT textbook, for deaf learners in Class ${klass} who may read slowly. A Deaf reviewer and a teacher check every game before it is used.`,
    '',
    `Chapter: Class ${klass}, ${subjectName(subject)}, chapter ${chapter} (topic id "${topicId}"). ${books.join(' ')}`,
    '',
    `Write exactly one game of each of these kinds: ${kinds.join(', ')}. Each game has exactly ${rounds} rounds.`,
    'Reply with ONE JSON object and nothing else (no prose, no code fence):',
    `{"topicId":"${topicId}","games":[GAME,...]}`,
    '',
    `Every text is a bilingual object ${BI}, written BI below. Every GAME is`,
    `{"id":"${prefix}<slug>","kind":"<kind>","title":BI,"intro":BI,"rounds":[ROUND,...]}`,
    'and its ROUNDs look like this, by kind:',
    ...kinds.map((k) => `- ${k}: ${ROUND_SHAPES[k]}`),
    'No other keys: text only, no pictures, no "scene".',
    '',
    'Rules (each one is checked; a game that breaks one is dropped):',
    '1. Exactly one right answer in every round. Wrong options are plausible mistakes a learner could make, never jokes or silly answers.',
    '2. Within a round no option, card, item or bin reads the same as another, in either language (ignoring case).',
    `3. Plain words for a Class ${klass} deaf learner who may read slowly: short, simple sentences, one fact each.`,
    `4. Every text has both "en" and "hi", neither empty. ${hindiRule(source)}`,
    '5. Only what this chapter teaches: no facts beyond the chapter text below. Use your own sentences; quote at most a line of the book.',
    '6. "why" says in one short sentence why the right answer is right.',
    '7. In a true_false game some statements are true and some are false. In quiz and fill_blank games the right answers differ from round to round and sit at different positions.',
    `8. Most characters, in each language: title ${L.title}, intro ${L.intro}, question, statement or sentence ${L.question}, prompt ${L.prompt}, option, card or sort item ${L.option}, order item ${L.item}, bin ${L.bin}, why ${L.why}.`,
    `9. Ids are "${prefix}<slug>": lower-case letters, digits and hyphens, a different id for every game (e.g. "${prefix}main-ideas-quiz"). Never "${signMatchId(subject, chapter)}".`,
    '10. No "undefined", "null", "NaN" or "Infinity" in any text.',
    '',
    ...(source.en ? [...textBlock('English-medium chapter text', source.en), ''] : []),
    ...(source.hi ? textBlock('Hindi-medium chapter text (the source of the Hindi terms)', source.hi) : []),
  ].join('\n');
}

/** The draft prompt again, then the games that failed with their exact reasons, for one fixed version. */
export function buildRepairPrompt(
  draftPrompt: string,
  input: Pick<PromptInput, 'source' | 'rounds'>,
  failed: readonly Failure[],
  taken: readonly string[],
): string {
  const items = failed.map((f, i) => {
    const head =
      f.game === undefined
        ? `${i + 1}. No usable game of kind "${f.kind ?? '?'}" came back: write one (${input.rounds} rounds).`
        : `${i + 1}. Game ${f.id ? `"${f.id}"` : '(no id)'} (${f.kind ?? 'no kind'}) was rejected for:`;
    const reasons = f.reasons.map((r) => `   - ${r}`);
    const version = f.game === undefined ? [] : [`   Your version: ${JSON.stringify(f.game)}`];
    return [head, ...reasons, ...version].join('\n');
  });
  return [
    draftPrompt,
    '',
    REPAIR_MARKER,
    'Your reply broke the rules in the games below. Send a fixed version of ONLY these games, as ONE JSON object and nothing else:',
    `{"topicId":"${input.source.topicId}","games":[GAME,...]}`,
    'Keep what was right and change what each reason names. Every rule above still holds.',
    ...(taken.length
      ? [`Ids already taken by games that passed (do not use them): ${taken.join(', ')}.`]
      : []),
    '',
    ...items,
  ].join('\n');
}

/** The games in a reply: `{"games":[...]}` or a bare array. Undefined when there is no such JSON. */
export function readGames(reply: string): unknown[] | undefined {
  const value = extractJson(reply);
  if (Array.isArray(value)) return value as unknown[];
  if (typeof value === 'object' && value !== null && Array.isArray((value as { games?: unknown }).games)) {
    return (value as { games: unknown[] }).games;
  }
  return undefined;
}
