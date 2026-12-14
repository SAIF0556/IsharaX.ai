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

export interface ProvenanceReport {
  assetsTotal: number;
  /** Attached assets per licence, for knowing where content came from. Informational only. */
  byLicence: {
    licence_id: string;
    kind: string;
    status: string;
    attribution: string | null;
    assets: number;
  }[];
}

/**
 * Where every attached word asset came from. Licences are provenance and credit records; they
 * never block an ingest or a pack build.
 */
export async function provenanceReport(db: Db): Promise<ProvenanceReport> {
  const { rows } = await db.query<LicenceRow & { assets: string }>(
    `select l.*, count(wa.*)::text as assets
     from public.licences l
     join public.word_assets wa on wa.licence_id = l.id
     group by l.id
     order by l.id`,
  );
  const byLicence = rows.map((row) => ({
    licence_id: row.id,
    kind: row.kind,
    status: row.status,
    attribution: row.attribution,
    assets: Number(row.assets),
  }));
  return { assetsTotal: byLicence.reduce((n, r) => n + r.assets, 0), byLicence };
}
