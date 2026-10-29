-- 0006 Licences are provenance, not gates.
--
-- Licence rows stay as source and attribution records (origin URL, credit text, status), but
-- recording content no longer requires proof of clearance: ISLRTC items no longer need an
-- MoU clause reference, and a licence can be marked `cleared` without evidence. Pack builds no
-- longer refuse an asset because of its licence (src/packbuilder/inputs.ts).

alter table public.licences
  drop constraint if exists licences_islrtc_clause,
  drop constraint if exists licences_cleared_evidence;
