/**
 * Stage 1 of Picture Meaning (technical document, section 4): book text to clean sentences.
 * Deterministic and pure. pdftotext output carries running page furniture ("Reprint 2026-27",
 * "Chapter 2.indd", time stamps, "Mridang 19"), headings and exercise blanks; none of that is a sentence.
 * Every sentence keeps its provenance (book file and ordinal) so a bad picture can be traced to a page.
 */
import { createHash } from 'node:crypto';
/** Lower case, single spaces, no end punctuation. Same function as the app's `sentenceKey.ts` (a parity test pins them together). */
export const sentenceKey = (text: string): string =>
  text
    .toLowerCase()
    .replace(/[.!?"'’”“]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export interface BookSentence {
  /** First 16 hex chars of sha256(sentenceKey): stable across books and builds. */
  id: string;
  text: string;
  key: string;
  /** Source text file, without extension (for example `bemr103`). */
  source: string;
  /** Position of the sentence within its source, from 0. */
  ordinal: number;
}

export const sentenceId = (text: string): string =>
  createHash('sha256').update(sentenceKey(text)).digest('hex').slice(0, 16);

/** Lines that are page furniture or headings, never prose. Matched against the trimmed line. */
const FURNITURE: RegExp[] = [
  /^reprint \d{4}-\d{2}$/i,
  /\.indd(\s|$)/i,
  /^\d{2}-\d{2}-\d{4}(\s+\d{2}:\d{2}:\d{2})?$/,
  /^[A-Za-z ]{3,30}\s+\d{1,3}$/, // "Mridang 19"
  /^\d{1,3}\s+[A-Za-z ]{3,30}$/, // "18 Mridang"
  /^(unit|chapter|lesson|page)\s+\d+$/i,
  /^\d{1,3}$/,
  /^(sight words|new words|let us (recite|speak|listen|read|write|do|talk|think|play|enjoy|learn|revise)|note to the teacher|can you (read|say|write|spell)\b.*)$/i,
  /^[•●▪■□○◦\-–—*]+$/,
];

/** Strip a leading speaker label ("Teacher:", "Child 1:") or bullet. */
const LEADING =
  /^(?:[•●▪■\-–—*]\s*|(?:teacher|child|learner|student|mother|father|boy|girl|[A-Z][a-z]+(?: \d)?)\s*:\s+)/;

const MIN_WORDS = 2;

/** Exercise numbering that pdftotext leaves glued to a sentence: "... the mat. 4." or "... to school 2." */
const NUMBERING = /(?:\.)?\s+\d{1,2}\.$/;

const SMALL = new Set(['a', 'an', 'the', 'of', 'in', 'on', 'at', 'to', 'and', 'with', 'for', 'my', 'is']);
/** A heading such as "Fun with Friends" or "My Bicycle": short, no end punctuation, every main word capitalised. */
export function isTitleLine(line: string): boolean {
  const words = line.split(' ');
  if (words.length > 6 || /[.!?,;:]$/.test(line)) return false;
  return (
    words.every((w) => SMALL.has(w.toLowerCase()) || /^[A-Z]/.test(w)) &&
    words.some((w) => !SMALL.has(w.toLowerCase()))
  );
}

export function cleanLines(raw: string): string[] {
  const out: string[] = [];
  for (const rawLine of raw.replace(/\r/g, '').replace(/\f/g, '\n').split('\n')) {
    const line = rawLine.replace(/\s+/g, ' ').trim();
    if (!line || FURNITURE.some((re) => re.test(line)) || isTitleLine(line)) continue;
    out.push(line.replace(LEADING, ''));
  }
  return out;
}

/** Split cleaned text into sentences. A blank or heading line breaks a sentence; hyphenated line ends join. */
export function splitSentences(raw: string): string[] {
  const joined = cleanLines(raw)
    .join(' ')
    .replace(/(\w)- (\w)/g, '$1$2')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'");
  return joined
    .split(/(?<=[.!?])["']?\s+(?=["']?[A-Z])/)
    .map((s) => s.replace(/\s+/g, ' ').replace(NUMBERING, '.').trim())
    .filter((s) => s.split(' ').length >= MIN_WORDS && /[A-Za-z]/.test(s) && !/_{2,}|_ _|\|/.test(s));
}

/** The sentences of one source text, once each (first occurrence wins), with provenance. */
export function extractBookSentences(
  raw: string,
  source: string,
  seen: Set<string> = new Set(),
): BookSentence[] {
  const out: BookSentence[] = [];
  for (const text of splitSentences(raw)) {
    const key = sentenceKey(text);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push({ id: sentenceId(text), text, key, source, ordinal: out.length });
  }
  return out;
}

export const MAX_WORDS = 12;

/** Exercise and teacher-note sentences: instructions to the reader, not statements about the world. */
const INSTRUCTION =
  /^(answer|match|write|talk|listen|say|name|read|look|circle|tick|fill|draw|colou?r|tell|think|find|complete|discuss|ask|help|encourage|show|make|let (children|students|learners|us|every)|you may|you can|note|ensure|use|do|try|play|sing|recite|act|choose|pick|put|speak|share|read aloud|can you|one has|interact|provide|pause|invite|guide|allow|explain|begin|start|end|give|bring|display|demonstrate|form|join|rewrite|rearrange|identify|observe|collect|prepare|organi[sz]e|assign|divide|conduct|facilitate|focus|introduce|emphasi[sz]e|point|repeat|practise|practice|revise|encourage|create|ensure|keep|take|explore|compare|arrange|sort|group|count|trace|copy|underline|rhyme|spell)\b/i;

/** Teacher-facing wording: a learner sentence does not talk about the teacher, the students or the lesson. */
const TEACHER_WORDS =
  /\b(teachers?|students?|learners?|pupils?|activity|activities|worksheet|lesson|elicit|enact|materials)\b/i;

export const isInstruction = (text: string): boolean =>
  INSTRUCTION.test(text.replace(/^["']/, '')) || TEACHER_WORDS.test(text);

/**
 * Worth sending to the extractor: a short plain statement. Questions, long and multi-clause sentences wait
 * for Phase 4 (see the technical document); they are still counted in the census.
 */
export function eligible(text: string): boolean {
  const words = text.split(' ');
  return (
    words.length >= 3 &&
    words.length <= MAX_WORDS &&
    !isInstruction(text) &&
    /[.!]$/.test(text) &&
    /^["']?[A-Z]/.test(text) &&
    /^[A-Za-z0-9 ,.'"!-]+$/.test(text)
  );
}
