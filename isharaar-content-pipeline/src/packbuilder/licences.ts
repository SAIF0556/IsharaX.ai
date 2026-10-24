import type { Db } from '../db/pool.ts';

export interface LicenceRow {
  id: string;
  kind: 'ISLRTC_MOU' | 'DIKSHA_CC' | 'CC_BY_SA_4' | 'OTHER';
  spdx: string | null;
  source_url: string | null;
  attribution: string | null;
  redistribution_offline: boolean;
  evidence_uri: string | null;
  status: 'dev_only' | 'cleared' | 'refused';
}

/**
 * Why a licence can't ship inside an offline pack, or [] if it can (BE-2.1, BE-2.5).
 * The database already enforces per-kind shape; this adds the release-time rules.
 */
export function licenceProblems(l: LicenceRow): string[] {
  const problems: string[] = [];
  if (!l.redistribution_offline) problems.push('not licensed for offline redistribution');
  if (!l.attribution?.trim()) problems.push('attribution text missing (needed for in-app credits)');
  if (l.kind === 'OTHER' && (!l.spdx || !l.evidence_uri))
    problems.push('unknown licence: OTHER needs an SPDX id and evidence');
  return problems;
}

/**
 * Extra rules for a public release (Phase 5): only `cleared` licences may ship, so any `dev_only`
 * or `refused` licence blocks the build.
 */
export function releaseLicenceProblems(l: LicenceRow): string[] {
  return l.status === 'cleared' ? [] : [`licence status is ${l.status}, release needs cleared`];
}

export interface LicenceCompleteness {
  assetsTotal: number;
  assetsWithShippableLicence: number;
  percent: number;
  problems: { licence_id: string; kind: string; assets: number; problems: string[] }[];
}

/** Licence completeness report over every attached word asset (BE-2.1 DoD: 100%). */
export async function licenceCompleteness(db: Db): Promise<LicenceCompleteness> {
  const { rows } = await db.query<LicenceRow & { assets: string }>(
    `select l.*, count(wa.*)::text as assets
     from public.licences l
     join public.word_assets wa on wa.licence_id = l.id
     group by l.id
     order by l.id`,
  );
  let total = 0;
  let ok = 0;
  const problems: LicenceCompleteness['problems'] = [];
  for (const row of rows) {
    const assets = Number(row.assets);
    total += assets;
    const p = licenceProblems(row);
    if (p.length === 0) ok += assets;
    else problems.push({ licence_id: row.id, kind: row.kind, assets, problems: p });
  }
  return {
    assetsTotal: total,
    assetsWithShippableLicence: ok,
    percent: total === 0 ? 100 : Number(((ok / total) * 100).toFixed(2)),
    problems,
  };
}
