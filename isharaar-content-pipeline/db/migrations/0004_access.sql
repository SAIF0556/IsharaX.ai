-- 0004 Access control: grants and RLS policies for the portal (authenticated) and the pipeline.
--
-- Who is who:
--   anon              nothing. Public content reaches learners as signed packs on the CDN, never
--                     through this database.
--   authenticated     portal users; what they can do depends on staff.role and reviewers rows.
--   content_pipeline  ingest/transcode workers, lemma generator, pack builder.
-- Supabase's service_role bypasses RLS; it is for break-glass operations only and is never
-- configured into the portal or the pipeline.

create function private.has_staff_role(variadic roles text[]) returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.staff s
    where s.auth_user_id = (select auth.uid()) and s.active and s.role = any (roles)
  )
$$;

create function private.is_content_member() returns boolean
language sql stable security definer set search_path = ''
as $$
  select private.has_staff_role('content_editor', 'content_admin') or private.current_reviewer_id() is not null
$$;

grant execute on function private.has_staff_role(text[]), private.is_content_member(), private.current_reviewer_id(),
  private.can_verify_reviewers(uuid)
  to authenticated, content_pipeline;
grant execute on function public.can_publish(text, int) to authenticated, content_pipeline;
revoke execute on function public.can_publish(text, int) from public, anon;

-- Reviewers never type their own id; it comes from the session.
alter table public.reviews alter column reviewer_id set default private.current_reviewer_id();

-- ---------------------------------------------------------------------------------------------
-- Grants (RLS below narrows rows; grants narrow verbs)
-- ---------------------------------------------------------------------------------------------

revoke all on all tables in schema public from anon;
revoke all on all sequences in schema public from anon;

grant select on all tables in schema public to authenticated, content_pipeline;

grant insert, update on public.staff, public.signers, public.reviewers, public.licences to authenticated;
grant insert, update on public.categories, public.words, public.lemma_map to authenticated;
grant insert, delete on public.word_tags, public.variants to authenticated;
grant insert, update, delete on public.word_assets to authenticated;
grant insert on public.reviews to authenticated;
grant usage on sequence public.word_number_seq to authenticated;

grant insert on public.media_assets to content_pipeline;
grant insert, update, delete on public.word_assets to content_pipeline;
grant insert, update on public.lemma_map, public.pack_builds to content_pipeline;
grant delete on public.lemma_map to content_pipeline;

-- ---------------------------------------------------------------------------------------------
-- Policies
-- ---------------------------------------------------------------------------------------------

-- Everyone in the content team, and the pipeline, can read content metadata.
do $$
declare
  t text;
begin
  foreach t in array array[
    'signers', 'reviewers', 'licences', 'media_assets', 'categories', 'words', 'word_tags',
    'word_assets', 'lemma_map', 'variants', 'word_versions', 'reviews', 'pack_builds'
  ] loop
    execute format(
      'create policy %I on public.%I for select to authenticated using ((select private.is_content_member()))',
      t || '_member_read', t);
    execute format('create policy %I on public.%I for select to content_pipeline using (true)',
      t || '_pipeline_read', t);
  end loop;
end $$;

-- staff
create policy staff_read on public.staff for select to authenticated
  using (auth_user_id = (select auth.uid()) or (select private.has_staff_role('content_admin')));
create policy staff_admin_write on public.staff for insert to authenticated
  with check ((select private.has_staff_role('content_admin')));
create policy staff_admin_update on public.staff for update to authenticated
  using ((select private.has_staff_role('content_admin')))
  with check ((select private.has_staff_role('content_admin')));

-- signers, licences, variants: admin-curated
create policy signers_admin_insert on public.signers for insert to authenticated
  with check ((select private.has_staff_role('content_admin')));
create policy signers_admin_update on public.signers for update to authenticated
  using ((select private.has_staff_role('content_admin')))
  with check ((select private.has_staff_role('content_admin')));
create policy licences_admin_insert on public.licences for insert to authenticated
  with check ((select private.has_staff_role('content_admin')));
create policy licences_admin_update on public.licences for update to authenticated
  using ((select private.has_staff_role('content_admin')))
  with check ((select private.has_staff_role('content_admin')));
create policy variants_admin_insert on public.variants for insert to authenticated
  with check ((select private.has_staff_role('content_admin')));
create policy variants_admin_delete on public.variants for delete to authenticated
  using ((select private.has_staff_role('content_admin')));

-- reviewers: admins onboard; board chairs verify (reviewers_guard enforces what a chair may set)
create policy reviewers_admin_insert on public.reviewers for insert to authenticated
  with check ((select private.has_staff_role('content_admin')) and verified_at is null);
create policy reviewers_admin_or_chair_update on public.reviewers for update to authenticated
  using (
    (select private.has_staff_role('content_admin'))
    or (select private.can_verify_reviewers(private.current_reviewer_id()))
  )
  with check (
    (select private.has_staff_role('content_admin'))
    or (select private.can_verify_reviewers(private.current_reviewer_id()))
  );

-- words, tags, categories, assets, lemma map: editors (the word triggers enforce the lifecycle)
create policy categories_editor_insert on public.categories for insert to authenticated
  with check ((select private.has_staff_role('content_editor', 'content_admin')));
create policy categories_editor_update on public.categories for update to authenticated
  using ((select private.has_staff_role('content_editor', 'content_admin')))
  with check ((select private.has_staff_role('content_editor', 'content_admin')));
create policy words_editor_insert on public.words for insert to authenticated
  with check ((select private.has_staff_role('content_editor', 'content_admin')));
create policy words_editor_update on public.words for update to authenticated
  using ((select private.has_staff_role('content_editor', 'content_admin')))
  with check ((select private.has_staff_role('content_editor', 'content_admin')));
create policy word_tags_editor_insert on public.word_tags for insert to authenticated
  with check ((select private.has_staff_role('content_editor', 'content_admin')));
create policy word_tags_editor_delete on public.word_tags for delete to authenticated
  using ((select private.has_staff_role('content_editor', 'content_admin')));
create policy word_assets_editor_all on public.word_assets for all to authenticated
  using ((select private.has_staff_role('content_editor', 'content_admin')))
  with check ((select private.has_staff_role('content_editor', 'content_admin')));
create policy lemma_map_editor_insert on public.lemma_map for insert to authenticated
  with check ((select private.has_staff_role('content_editor', 'content_admin')));
create policy lemma_map_editor_update on public.lemma_map for update to authenticated
  using ((select private.has_staff_role('content_editor', 'content_admin')))
  with check ((select private.has_staff_role('content_editor', 'content_admin')));

-- reviews: a reviewer records only their own decision
create policy reviews_reviewer_insert on public.reviews for insert to authenticated
  with check (reviewer_id = (select private.current_reviewer_id()));

-- pipeline writes
create policy media_assets_pipeline_insert on public.media_assets for insert to content_pipeline with check (true);
create policy word_assets_pipeline_all on public.word_assets for all to content_pipeline using (true) with check (true);
create policy lemma_map_pipeline_insert on public.lemma_map for insert to content_pipeline with check (true);
create policy lemma_map_pipeline_update on public.lemma_map for update to content_pipeline using (true) with check (true);
-- Only generated rows are pruned by the pipeline; manual rows and spot-check rejections stay.
create policy lemma_map_pipeline_delete on public.lemma_map for delete to content_pipeline
  using (origin <> 'manual' and not rejected);
create policy pack_builds_pipeline_insert on public.pack_builds for insert to content_pipeline with check (true);
create policy pack_builds_pipeline_update on public.pack_builds for update to content_pipeline using (true) with check (true);

-- A recorded build's content is immutable; only published_at may be filled in later.
create function private.pack_builds_guard() returns trigger
language plpgsql set search_path = ''
as $$
begin
  if (new.pack_id, new.version, new.manifest_sha256, new.total_bytes, new.key_id, new.inputs, new.built_at)
     is distinct from (old.pack_id, old.version, old.manifest_sha256, old.total_bytes, old.key_id, old.inputs, old.built_at)
     or (old.published_at is not null and new.published_at is distinct from old.published_at) then
    raise exception 'pack build %/% is immutable', old.pack_id, old.version using errcode = 'insufficient_privilege';
  end if;
  return new;
end $$;

create trigger pack_builds_guard before update on public.pack_builds
  for each row execute function private.pack_builds_guard();
create trigger pack_builds_no_delete before delete on public.pack_builds
  for each row execute function private.reject_mutation();

grant select on public.review_queue to authenticated, content_pipeline;
