/**
 * Finds the sentence a tapped word belongs to, from OCR words in reading order.
 *
 * ML Kit returns words block by block, line by line, so a page's word list is already in
 * reading order. A sentence ends at a word that finishes with . ? ! or the Hindi danda (।, ॥),
 * except for common abbreviations and numbers like "3.5", which keep going.
 */
export interface SentenceWord {
  text: string;
}

export interface SentenceSpan {
  /** Index of the first and last word of the sentence, inclusive. */
  start: number;
  end: number;
  text: string;
}

const ABBREVIATIONS = new Set(['mr.', 'mrs.', 'ms.', 'dr.', 'st.', 'no.', 'etc.', 'e.g.', 'i.e.', 'vs.', 'fig.', 'sh.', 'shri.', 'rs.', 'a.m.', 'p.m.']);
// Closing quotes and brackets can follow the stop: He said "go." Then she left.
const TRAILING = /[)"'”’\]]+$/;
const STOP = /[.?!।॥]$/;

export function endsSentence(word: string): boolean {
  const cleaned = word.replace(TRAILING, '');
  if (!STOP.test(cleaned)) {
    return false;
  }
  const lower = cleaned.toLowerCase();
  if (ABBREVIATIONS.has(lower)) {
    return false;
  }
  // A lone capital with a full stop is an initial ("M. K. Gandhi").
  return !/^[A-Z]\.$/.test(cleaned);
}

export function sentenceAround(words: readonly SentenceWord[], tapped: number): SentenceSpan | null {
  if (tapped < 0 || tapped >= words.length) {
    return null;
  }
  let start = tapped;
  while (start > 0 && !endsSentence((words[start - 1] as SentenceWord).text)) {
    start -= 1;
  }
  let end = tapped;
  while (end < words.length - 1 && !endsSentence((words[end] as SentenceWord).text)) {
    end += 1;
  }
  const text = words
    .slice(start, end + 1)
    .map(w => w.text)
    .join(' ')
    .replace(/\s+([,;:.?!।॥])/g, '$1');
  return { start, end, text };
}
