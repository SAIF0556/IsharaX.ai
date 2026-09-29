-- 0003 Deaf Content Review Board rules (BE-2.4), enforced in the database so no client, script or
-- admin role can route around them.
--
-- The rule (BE-2.4, PRD §9): a word version may be approved only with ≥3 Deaf approvals, at least
-- one approval from a teacher of the deaf, and no outstanding change request. Compared with the
-- spec's reference SQL, two things are tightened:
--   * a reviewer's effective decision is their LATEST entry for that version (reviews are an
--     append-only log, so a changed mind must not count twice or leave a stale block behind);
--   * only active, verified reviewers count, so an unvetted account cannot fill a seat.
-- There is deliberately no override path. The only bypasses are table-owner DDL (disabling
-- triggers) and superuser session_replication_role, which are break-glass credentials that the
-- API roles and the pipeline never hold.

-- ---------------------------------------------------------------------------------------------
-- Quorum
-- ---------------------------------------------------------------------------------------------

create function private.review_tally(p_word_id text, p_version int)
returns table (deaf_approvals int, teacher_of_deaf_approvals int, change_requests int, approver_ids uuid[])
language sql stable security definer set search_path = ''
as $$
  with latest as (
    select distinct on (rv.reviewer_id) rv.reviewer_id, rv.decision
    from public.reviews rv
    where rv.word_id = p_word_id and rv.version = p_version
    order by rv.reviewer_id, rv.created_at desc, rv.id desc
  ),
  counted as (
    select l.reviewer_id, l.decision, r.is_deaf, r.is_teacher_of_deaf
    from latest l
    join public.reviewers r on r.id = l.reviewer_id
    where r.active and r.verified_at is not null
  )
  select
    (count(*) filter (where is_deaf and decision = 'approve'))::int,
    (count(*) filter (where is_teacher_of_deaf and decision = 'approve'))::int,
    (count(*) filter (where decision = 'request_change'))::int,
    coalesce(array_agg(reviewer_id order by reviewer_id) filter (where decision = 'approve'), '{}')
  from counted
$$;

create function public.can_publish(w text, v int) returns boolean
language sql stable security definer set search_path = ''
as $$
  select t.deaf_approvals >= 3 and t.teacher_of_deaf_approvals >= 1 and t.change_requests = 0
  from private.review_tally(w, v) t
$$;

-- ---------------------------------------------------------------------------------------------
-- Word lifecycle: draft → in_review → approved, with content frozen outside draft
-- ---------------------------------------------------------------------------------------------

create function private.assert_ready_for_review(p_word_id text, p_kind text) returns void
language plpgsql stable security definer set search_path = ''
as $$
declare
  required text[] := case p_kind when 'lexical' then array['sign', 'picture'] else array['sign'] end;
  missing text[];
begin
  select array_agg(k order by k) into missing
  from unnest(required) as k
  where not exists (select 1 from public.word_assets wa where wa.word_id = p_word_id and wa.kind = k);
  if missing is not null then
    raise exception 'word % cannot enter review: missing assets %', p_word_id, missing
      using errcode = 'check_violation';
  end if;
end $$;

create function private.words_guard() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if tg_op = 'INSERT' then
    if new.status <> 'draft' or new.version <> 1 or new.shipping_version is not null then
      raise exception 'new words start as draft version 1' using errcode = 'check_violation';
    end if;
    return new;
  end if;

  if new.id is distinct from old.id or new.kind is distinct from old.kind then
    raise exception 'word id and kind are immutable' using errcode = 'check_violation';
  end if;
  if new.version is distinct from old.version or new.shipping_version is distinct from old.shipping_version then
    raise exception 'word version and shipping_version are managed by the review workflow'
      using errcode = 'check_violation';
  end if;

  -- Everything the Board looks at is frozen unless the word is (and stays) a draft.
  if (new.lemma_en, new.lemma_hi, new.pos, new.category, new.region_tag, new.glyph)
       is distinct from (old.lemma_en, old.lemma_hi, old.pos, old.category, old.region_tag, old.glyph)
     and not (old.status = 'draft' and new.status = 'draft') then
    raise exception 'word % is %: move it back to draft before editing', old.id, old.status
      using errcode = 'check_violation';
  end if;

  new.updated_at := now();
  if new.status = old.status then
    return new;
  end if;

  case old.status || '>' || new.status
    when 'draft>in_review' then
      perform private.assert_ready_for_review(new.id, new.kind);
    when 'in_review>approved' then
      if not public.can_publish(new.id, new.version) then
        raise exception 'word % v% does not meet the Review Board quorum (≥3 Deaf approvals incl. a teacher of the deaf, no change requests)',
          new.id, new.version using errcode = 'check_violation';
      end if;
      new.shipping_version := new.version;
    when 'in_review>draft', 'approved>draft', 'retired>draft' then
      -- Any edit after review starts a new version; earlier approvals stay attached to the old one.
      new.version := old.version + 1;
    when 'draft>retired', 'in_review>retired', 'approved>retired' then
      new.shipping_version := null;
    else
      raise exception 'illegal status transition % -> % for word %', old.status, new.status, old.id
        using errcode = 'check_violation';
  end case;
  return new;
end $$;

create trigger words_guard before insert or update on public.words
  for each row execute function private.words_guard();

create function private.words_snapshot_on_approve() returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.word_versions (word_id, version, snapshot, approved_at)
  select new.id, new.version,
    jsonb_build_object(
      'id', new.id,
      'version', new.version,
      'kind', new.kind,
      'glyph', new.glyph,
      'lemma_en', new.lemma_en,
      'lemma_hi', new.lemma_hi,
      'pos', to_jsonb(new.pos),
      'category', new.category,
      'region_tag', new.region_tag,
      'assets', coalesce((
        select jsonb_agg(jsonb_build_object(
            'kind', wa.kind,
            'asset_id', wa.asset_id,
            'sha256', ma.sha256,
            'bytes', ma.bytes,
            'mime', ma.mime,
            'storage_key', ma.storage_key,
            'signer_id', wa.signer_id,
            'licence_id', wa.licence_id
          ) order by wa.kind)
        from public.word_assets wa
        join public.media_assets ma on ma.id = wa.asset_id
        where wa.word_id = new.id
      ), '[]'::jsonb),
      'reviewers', to_jsonb(t.approver_ids)
    ),
    now()
  from private.review_tally(new.id, new.version) t;
  return null;
end $$;

create trigger words_snapshot_on_approve after update of status on public.words
  for each row when (new.status = 'approved' and old.status is distinct from 'approved')
  execute function private.words_snapshot_on_approve();

-- Assets can only change while the word is a draft, and the rendition must fit the slot.
create function private.word_assets_guard() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  checked_word text;
  word_status text;
  asset_rendition text;
begin
  foreach checked_word in array (
    case tg_op
      when 'INSERT' then array[new.word_id]
      when 'DELETE' then array[old.word_id]
      else array[old.word_id, new.word_id]
    end
  ) loop
    -- FOR SHARE serialises against a concurrent draft → in_review transition.
    select w.status into word_status from public.words w where w.id = checked_word for share;
    if word_status is distinct from 'draft' then
      raise exception 'assets of word % are frozen while it is %', checked_word, word_status
        using errcode = 'check_violation';
    end if;
  end loop;

  if tg_op = 'DELETE' then
    return old;
  end if;

  select ma.rendition into asset_rendition from public.media_assets ma where ma.id = new.asset_id;
  if asset_rendition is distinct from (
    case new.kind
      when 'sign' then 'sign_480'
      when 'sign_webp' then 'sign_360_webp'
      when 'thumb' then 'thumb_240'
      when 'picture' then 'picture_320'
      when 'example' then 'example_480'
    end
  ) then
    raise exception 'asset % has rendition %, which does not fit word asset slot %', new.asset_id, asset_rendition, new.kind
      using errcode = 'check_violation';
  end if;
  return new;
end $$;

create trigger word_assets_guard before insert or update or delete on public.word_assets
  for each row execute function private.word_assets_guard();

-- ---------------------------------------------------------------------------------------------
-- Reviews: append-only, and only against the version currently in review
-- ---------------------------------------------------------------------------------------------

create function private.reviews_guard() returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  w record;
begin
  select status, version into w from public.words where id = new.word_id for share;
  if w.status is distinct from 'in_review' or w.version is distinct from new.version then
    raise exception 'word % v% is not open for review', new.word_id, new.version
      using errcode = 'check_violation';
  end if;
  return new;
end $$;

create trigger reviews_guard before insert on public.reviews
  for each row execute function private.reviews_guard();

create function private.reject_mutation() returns trigger
language plpgsql set search_path = ''
as $$
begin
  raise exception '% is append-only (% rejected)', tg_table_name, tg_op using errcode = 'insufficient_privilege';
end $$;

create trigger reviews_append_only before update or delete on public.reviews
  for each row execute function private.reject_mutation();
create trigger reviews_no_truncate before truncate on public.reviews
  for each statement execute function private.reject_mutation();
create trigger word_versions_immutable before update or delete on public.word_versions
  for each row execute function private.reject_mutation();
create trigger word_versions_no_truncate before truncate on public.word_versions
  for each statement execute function private.reject_mutation();

-- ---------------------------------------------------------------------------------------------
-- Reviewer verification (who may fill a quorum seat)
-- ---------------------------------------------------------------------------------------------

create function private.current_reviewer_id() returns uuid
language sql stable security definer set search_path = ''
as $$
  select r.id from public.reviewers r where r.auth_user_id = (select auth.uid()) and r.active
$$;

create function private.can_verify_reviewers(p_reviewer_id uuid) returns boolean
language sql stable security definer set search_path = ''
as $$
  select coalesce(
    (select r.active and r.is_board_chair and r.verified_at is not null from public.reviewers r where r.id = p_reviewer_id),
    false)
$$;

-- Deliberately SECURITY INVOKER: it needs current_user to tell API roles from the database owner.
create function private.reviewers_guard() returns trigger
language plpgsql set search_path = ''
as $$
declare
  api_role boolean := current_user in ('anon', 'authenticated', 'service_role', 'content_pipeline');
begin
  -- Changing anything the quorum depends on voids the verification; re-verify in a later update.
  if tg_op = 'UPDATE'
     and (new.is_deaf, new.is_teacher_of_deaf, new.is_board_chair, new.identity_ref_hash, new.auth_user_id)
         is distinct from (old.is_deaf, old.is_teacher_of_deaf, old.is_board_chair, old.identity_ref_hash, old.auth_user_id) then
    new.verified_by := null;
    new.verified_at := null;
    new.verification_evidence := null;
    return new;
  end if;

  if new.verified_at is null then
    return new;
  end if;
  if tg_op = 'UPDATE' and old.verified_at is not null
     and new.verified_by is not distinct from old.verified_by
     and new.verified_at = old.verified_at then
    return new;  -- verification untouched
  end if;

  if new.verified_by is null then
    -- Founding board, recorded against a governance resolution by the database owner only.
    if api_role then
      raise exception 'founding-board verification can only be recorded by the database owner'
        using errcode = 'insufficient_privilege';
    end if;
  else
    if not private.can_verify_reviewers(new.verified_by) then
      raise exception 'reviewers can only be verified by an active, verified board chair'
        using errcode = 'insufficient_privilege';
    end if;
    if api_role then
      if new.verified_by is distinct from private.current_reviewer_id() then
        raise exception 'verified_by must be the signed-in board chair' using errcode = 'insufficient_privilege';
      end if;
      new.verified_at := now();
    end if;
  end if;
  return new;
end $$;

create trigger reviewers_guard before insert or update on public.reviewers
  for each row execute function private.reviewers_guard();

-- ---------------------------------------------------------------------------------------------
-- Review queue for the Board portal (FE-WEB.2): "2 of 3 Deaf approvals"
-- ---------------------------------------------------------------------------------------------

create view public.review_queue with (security_invoker = true) as
select
  w.id as word_id,
  w.version,
  w.kind,
  w.glyph,
  w.lemma_en,
  w.lemma_hi,
  w.category,
  w.region_tag,
  w.updated_at,
  t.deaf_approvals,
  t.teacher_of_deaf_approvals,
  t.change_requests,
  (t.deaf_approvals >= 3 and t.teacher_of_deaf_approvals >= 1 and t.change_requests = 0) as publishable
from public.words w
cross join lateral private.review_tally(w.id, w.version) t
where w.status = 'in_review';
