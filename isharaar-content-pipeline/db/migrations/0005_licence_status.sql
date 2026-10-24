-- 0005 Licence clearance status (Phase 5 release gate).
--
-- During development, content is used under `dev_only` before licences are in place (PRD section 9).
-- A public release may only ship `cleared` licences; `refused` ones must be re-recorded or dropped.
-- New licences start as `dev_only`, so nothing is release-eligible until someone clears it with evidence.

alter table public.licences
  add column status text not null default 'dev_only'
    check (status in ('dev_only', 'cleared', 'refused')),
  add column cleared_at timestamptz,
  add constraint licences_cleared_evidence check (
    status <> 'cleared' or (evidence_uri is not null and cleared_at is not null)
  );
