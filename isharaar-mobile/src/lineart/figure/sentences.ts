/**
 * Picking sentences out of book text for scene extraction. Pure, so the batch script and tests share it.
 * Only short, plain sentences are sent to the model: long ones are multi-clause and are not drawable yet.
 */
import { sentenceKey } from './sentenceKey.ts';

export const MAX_WORDS = 12;

/** Split running text into sentences (full stops, question and exclamation marks; line breaks join). */
export function splitSentences(text: string): string[] {
  return text
    .replace(/\r/g, '')
    .replace(/\s*\n\s*/g, ' ')
    .split(/(?<=[.!?])\s+(?=[A-Z"'“‘])/)
    .map(s => s.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

/** A sentence worth sending to the model: English, a statement, short, and made of ordinary words. */
export function eligible(sentence: string): boolean {
  const words = sentence.split(' ');
  return (
    words.length >= 3 &&
    words.length <= MAX_WORDS &&
    /[.!]$/.test(sentence) &&
    /^[A-Z"“]/.test(sentence) &&
    /^[A-Za-z0-9 ,.'’"“”!-]+$/.test(sentence)
  );
}

/** The eligible sentences of a text, once each, in order, minus those whose key is in `skip`. */
export function pick(text: string, skip: ReadonlySet<string> = new Set()): string[] {
  const seen = new Set(skip);
  const out: string[] = [];
  for (const s of splitSentences(text)) {
    const key = sentenceKey(s);
    if (eligible(s) && !seen.has(key)) {
      seen.add(key);
      out.push(s);
    }
  }
  return out;
}
