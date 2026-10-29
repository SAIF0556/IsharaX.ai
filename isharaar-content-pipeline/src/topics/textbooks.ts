// Class 6 textbook vocabulary, so a video can be filed under the NCERT chapter that uses its
// word. Text is extracted from the PDFs into `.local/textbooks/<Subject>/<chapter>.txt`
// (scripts/extract-pdf-text.py). It stays on this machine and is only read, never copied out.

import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { tokenForms, type ParsedName } from './parse.ts';

export interface SubjectInfo {
  folder: string;
  id: string;
  en: string;
  hi: string;
  /** Hindi text extracts with broken glyphs, so only Latin-script books are matched. */
  matchable: boolean;
}

export const SUBJECTS: readonly SubjectInfo[] = [
  { folder: 'Science', id: 'science', en: 'Science', hi: 'विज्ञान', matchable: true },
  { folder: 'SST', id: 'social', en: 'Social Science', hi: 'सामाजिक विज्ञान', matchable: true },
  { folder: 'Maths', id: 'maths', en: 'Mathematics', hi: 'गणित', matchable: true },
  { folder: 'English', id: 'english', en: 'English', hi: 'अंग्रेज़ी', matchable: true },
  { folder: 'Hindi', id: 'hindi', en: 'Hindi', hi: 'हिन्दी', matchable: false },
  { folder: 'Arts', id: 'arts', en: 'Arts', hi: 'कला', matchable: true },
  { folder: 'Physical', id: 'physical', en: 'Physical education', hi: 'शारीरिक शिक्षा', matchable: true },
  { folder: 'vocational', id: 'vocational', en: 'Vocational education', hi: 'व्यावसायिक शिक्षा', matchable: true },
];

export interface Chapter {
  subject: SubjectInfo;
  /** File stem, e.g. "fhcu105". */
  file: string;
  number: number | null;
  counts: Map<string, number>;
  /** Lower-case text with every non-letter turned into a single space, for phrase search. */
  text: string;
}

export interface BookHit {
  chapter: Chapter;
  count: number;
}

const STOP = new Set(
  'the and for with that this from have has had are was were been being not but you your they them their there then than when what which who whom how why all any can will would could should may might must shall about into over under out off per via also very just only more most some such other each every both either neither one two'.split(
    ' ',
  ),
);

function normalise(text: string): string {
  return ` ${text.toLowerCase().replace(/[^a-z0-9']+/g, ' ').replace(/ ' | '/g, ' ')} `;
}

export interface TextbookIndex {
  chapters: readonly Chapter[];
  find(parsed: ParsedName): BookHit[];
}

export async function loadTextbooks(root: string): Promise<TextbookIndex> {
  const chapters: Chapter[] = [];
  for (const subject of SUBJECTS) {
    if (!subject.matchable) continue;
    const dir = path.join(root, subject.folder);
    let files: string[];
    try {
      files = (await readdir(dir)).filter((f) => f.endsWith('.txt')).sort();
    } catch {
      continue;
    }
    for (const f of files) {
      const text = normalise(await readFile(path.join(dir, f), 'utf8'));
      const counts = new Map<string, number>();
      for (const w of text.split(' ')) if (w) counts.set(w, (counts.get(w) ?? 0) + 1);
      const stem = f.replace(/\.txt$/, '');
      const digits = /(\d{2})$/.exec(stem);
      chapters.push({ subject, file: stem, number: digits ? Number(digits[1]) : null, counts, text });
    }
  }

  // Words that turn up in more than half of the chapters say nothing about a topic.
  const df = new Map<string, number>();
  for (const c of chapters) for (const w of c.counts.keys()) df.set(w, (df.get(w) ?? 0) + 1);
  const common = (w: string) => (df.get(w) ?? 0) > chapters.length / 2;

  return {
    chapters,
    find(parsed) {
      if (parsed.lang !== 'en') return [];
      const content = parsed.tokens.filter((t) => t.length >= 3 && !STOP.has(t) && !/^\d+$/.test(t));
      if (content.length === 0) return [];
      const hits: BookHit[] = [];

      if (parsed.tokens.length === 1) {
        const forms = tokenForms(parsed.tokens[0] as string);
        if (forms.every(common) && forms.some(common)) return [];
        for (const chapter of chapters) {
          const count = forms.reduce((n, f) => n + (chapter.counts.get(f) ?? 0), 0);
          if (count >= 2) hits.push({ chapter, count });
        }
      } else {
        const last = parsed.tokens[parsed.tokens.length - 1] as string;
        const head = parsed.tokens.slice(0, -1).join(' ');
        const needles = tokenForms(last).map((f) => ` ${head} ${f} `);
        for (const chapter of chapters) {
          let count = 0;
          for (const needle of needles) {
            let at = chapter.text.indexOf(needle);
            while (at !== -1) {
              count++;
              at = chapter.text.indexOf(needle, at + needle.length - 1);
            }
          }
          if (count >= 1) hits.push({ chapter, count });
        }
      }
      return hits.sort((a, b) => b.count - a.count).slice(0, 3);
    },
  };
}
