import Database from 'better-sqlite3';
import { englishFallbackCandidates, normaliseToken } from '../pack-format/normalise.ts';
import { ENGLISH_STOPWORDS } from './stopwords.ts';

export interface HitRateReport {
  tokens: number;
  lookupable: number;
  contentTokens: number;
  exactHits: number;
  exactHitRate: number;
  /** Content tokens only: the "root-sign lemma hit rate" target (>92%, PRD Phase 3). */
  contentExactHitRate: number;
  /** Content tokens, counting hits the app's suffix fallback would recover. */
  contentHitRateWithFallback: number;
  topMisses: { token: string; count: number }[];
}

/** Cached "does the pack's lemma_map know this English surface form?" check. */
export function makeLemmaLookup(db: Database.Database): (token: string) => boolean {
  const lookup = db.prepare<[string], { hit: number }>(
    "select 1 as hit from lemma_map where lang = 'en' and surface_form = ? limit 1",
  );
  const cache = new Map<string, boolean>();
  return (t) => {
    let v = cache.get(t);
    if (v === undefined) {
      v = lookup.get(t) !== undefined;
      cache.set(t, v);
    }
    return v;
  };
}

/** Measure how much of a corpus the pack's lemma_map resolves (BE-2.9 DoD: report per pack). */
export function measureHitRate(packDbPath: string, corpus: string, topN = 50): HitRateReport {
  const db = new Database(packDbPath, { readonly: true, fileMustExist: true });
  try {
    const known = makeLemmaLookup(db);

    let tokens = 0;
    let lookupable = 0;
    let contentTokens = 0;
    let exactHits = 0;
    let contentExact = 0;
    let contentWithFallback = 0;
    const misses = new Map<string, number>();

    for (const raw of corpus.split(/\s+/)) {
      if (!raw) continue;
      tokens++;
      const token = normaliseToken(raw, 'en');
      if (token === null || /^[0-9]+$/.test(token)) continue;
      lookupable++;
      const hit = known(token);
      if (hit) exactHits++;
      if (ENGLISH_STOPWORDS.has(token)) continue;
      contentTokens++;
      if (hit) {
        contentExact++;
        contentWithFallback++;
      } else if (englishFallbackCandidates(token).some(known)) {
        contentWithFallback++;
      } else {
        misses.set(token, (misses.get(token) ?? 0) + 1);
      }
    }

    const rate = (n: number, d: number) => (d === 0 ? 0 : Number((n / d).toFixed(4)));
    return {
      tokens,
      lookupable,
      contentTokens,
      exactHits,
      exactHitRate: rate(exactHits, lookupable),
      contentExactHitRate: rate(contentExact, contentTokens),
      contentHitRateWithFallback: rate(contentWithFallback, contentTokens),
      topMisses: [...misses.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, topN)
        .map(([token, count]) => ({ token, count })),
    };
  } finally {
    db.close();
  }
}
