// Sorting a headword into topics: keyword matching against the taxonomy, plus hints from the
// folder it came from. Every match is recorded with a score, so a reviewer can see why a video
// landed where it did.

import { tokenForms, type ParsedName } from './parse.ts';
import { TAXONOMY, type TopicNode } from './taxonomy.ts';

export interface TopicMatch {
  topicId: string;
  kind: 'lexicon' | 'folder' | 'ai';
  score: number;
  matched: string;
}

export interface FlatTopic {
  id: string;
  parentId: string | null;
  en: string;
  hi: string;
  depth: number;
  sort: number;
  keywords: readonly string[];
}

export function flattenTaxonomy(tree: readonly TopicNode[] = TAXONOMY): FlatTopic[] {
  const out: FlatTopic[] = [];
  const walk = (nodes: readonly TopicNode[], parentId: string | null, depth: number) => {
    for (const n of nodes) {
      out.push({
        id: n.id,
        parentId,
        en: n.en,
        hi: n.hi,
        depth,
        sort: out.length,
        keywords: n.keywords ?? [],
      });
      if (n.children) walk(n.children, n.id, depth + 1);
    }
  };
  walk(tree, null, 0);
  return out;
}

/** Top-level folders that already say what their videos are about. */
const FOLDER_TOPICS: Record<string, string> = {
  Numbers: 'numbers.counting',
  'MHSL - 259': 'health.mental',
};

export interface Classifier {
  topics: readonly FlatTopic[];
  classify(parsed: ParsedName, topFolder: string): TopicMatch[];
}

export function createClassifier(topics: readonly FlatTopic[] = flattenTaxonomy()): Classifier {
  // Single words go in a lookup; multi-word keywords are matched as phrases.
  const single = new Map<string, string[]>();
  const phrases: { topicId: string; keyword: string }[] = [];
  for (const t of topics) {
    for (const k of t.keywords) {
      if (k.includes(' ') || k.includes('-')) {
        phrases.push({ topicId: t.id, keyword: k.replace(/-/g, ' ') });
      } else {
        const list = single.get(k) ?? [];
        list.push(t.id);
        single.set(k, list);
      }
    }
  }

  return {
    topics,
    classify(parsed, topFolder) {
      const best = new Map<string, TopicMatch>();
      const add = (m: TopicMatch) => {
        const prev = best.get(m.topicId);
        if (!prev || m.score > prev.score) best.set(m.topicId, m);
      };

      const folderTopic = FOLDER_TOPICS[topFolder];
      if (folderTopic) add({ topicId: folderTopic, kind: 'folder', score: 5, matched: topFolder });

      if (parsed.lang === 'en') {
        const exact = parsed.tokens.length === 1;
        for (const token of parsed.tokens) {
          for (const form of tokenForms(token)) {
            for (const topicId of single.get(form) ?? []) {
              // A one-word headword that is itself a keyword is the strongest signal.
              add({ topicId, kind: 'lexicon', score: exact ? 3 : 1, matched: form });
            }
          }
        }
        const padded = ` ${parsed.phrase} `;
        for (const { topicId, keyword } of phrases) {
          if (padded.includes(` ${keyword} `) || padded.includes(` ${keyword}s `)) {
            add({ topicId, kind: 'lexicon', score: 2, matched: keyword });
          }
        }
      }
      return [...best.values()];
    },
  };
}

/** The topic a video is filed under first: highest score, then the earliest topic in the taxonomy. */
export function primaryTopic(matches: readonly TopicMatch[], topics: readonly FlatTopic[]): string | null {
  const order = new Map(topics.map((t) => [t.id, t.sort]));
  const sorted = [...matches].sort(
    (a, b) => b.score - a.score || (order.get(a.topicId) ?? 0) - (order.get(b.topicId) ?? 0),
  );
  return sorted[0]?.topicId ?? null;
}
