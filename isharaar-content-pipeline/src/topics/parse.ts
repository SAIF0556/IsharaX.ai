// File name → headword. Names look like `Safe_Area`, `Metamorphic_Rocks_(Sign_2)`, `Skate_1`
// or, in the Hindi folders, `स्नैपचैट`. The headword is what we match topics against; the
// title is what a learner sees.

export interface ParsedName {
  /** Readable title, e.g. "Metamorphic Rocks". */
  title: string;
  /** Lower-case words used for matching, e.g. ["metamorphic", "rocks"]. */
  tokens: string[];
  /** Same words joined by spaces, for phrase matching. */
  phrase: string;
  lang: 'en' | 'hi';
  /** 1 for the first video of a headword, 2+ for "(Sign_2)", "_2" and similar alternates. */
  variant: number;
  /** Text in brackets that is not a variant marker, e.g. "Explantion". */
  note: string | null;
}

const DEVANAGARI = /[ऀ-ॿ]/;
const VIDEO_EXT = /\.(mp4|m4v|mpg|mov|mkv|webm|avi)$/i;

export function parseVideoName(fileName: string): ParsedName {
  let stem = fileName.replace(VIDEO_EXT, '').normalize('NFC');
  let variant = 1;
  let note: string | null = null;

  // "(Sign_2)", "(Sign 2)": an alternate sign for the same word. Other brackets are notes.
  stem = stem.replace(/\(([^)]*)\)/g, (_, inner: string) => {
    const alt = /^sign[\s_]*(\d+)$/i.exec(inner.trim());
    if (alt) variant = Math.max(variant, Number(alt[1]));
    else if (inner.trim()) note = inner.trim().replace(/_/g, ' ');
    return ' ';
  });

  // A trailing number after an underscore or space is a variant counter: "Skate_1", "Skate 2".
  // A leading number is part of the word (a number sign), so it stays.
  const trailing = /^(.*?)[\s_]+(\d{1,2})$/.exec(stem.trim());
  if (trailing && (/[A-Za-z]/.test(trailing[1] ?? '') || DEVANAGARI.test(trailing[1] ?? ''))) {
    stem = trailing[1] ?? stem;
    variant = Math.max(variant, Number(trailing[2]));
  }

  const lang = DEVANAGARI.test(stem) ? 'hi' : 'en';
  const spaced = stem.replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
  const tokens =
    lang === 'hi'
      ? spaced.split(/[\s\-/,]+/).filter(Boolean)
      : spaced
          .toLowerCase()
          .split(/[^a-z0-9']+/)
          .map((t) => t.replace(/^'+|'+$/g, '').replace(/'s$/, ''))
          .filter(Boolean);
  return { title: spaced, tokens, phrase: tokens.join(' '), lang, variant, note };
}

/** Singular/plural variants of one English token, so "crops" finds "crop" and "studies" finds "study". */
export function tokenForms(token: string): string[] {
  const forms = new Set([token]);
  if (token.endsWith('ies') && token.length > 4) forms.add(`${token.slice(0, -3)}y`);
  if (token.endsWith('es') && token.length > 3) forms.add(token.slice(0, -2));
  if (token.endsWith('s') && !token.endsWith('ss') && token.length > 3) forms.add(token.slice(0, -1));
  if (token.endsWith('ing') && token.length > 5) forms.add(token.slice(0, -3));
  if (token.endsWith('ed') && token.length > 4) forms.add(token.slice(0, -2));
  if (!token.endsWith('s')) {
    forms.add(`${token}s`);
    forms.add(`${token}es`);
  }
  return [...forms];
}
