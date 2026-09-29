# learner-prod

> **Phase 2 — do not apply until BE-OP.1 is approved.**
>
> This root is here so it can be reviewed, formatted and validated in CI. It is not in the CI plan/apply choices, and the `learner-db` module fails any plan while `be_op1_approved` is `false`.

- **Plane:** learner data (Online Plus, opt-in). See `docs/adr/0001-two-plane-architecture.md`.
- **Environment:** `prod-learner`. Real learner data, **India only** (`ap-south-1`). No production data ever leaves this environment or is copied to a non-production one.
- **Creates:** Supabase project `isharaar-learner-prod` in the learner-plane organisation.
- **Credentials:** only `TF_VAR_supabase_learner_access_token`, `TF_VAR_supabase_learner_organization_id` and `TF_VAR_learner_db_password`, from the India-hosted secret manager. Never reuse another plane's token, organisation, state backend or CI environment. Use a separate machine user and organisation from `learner-staging` too.

Before the first apply:

1. ADR-0001 is signed by the Tech Lead and Privacy Lead.
2. The BE-OP.1 data-residency checklist is signed. It covers the verification items in the repo `README.md`, including Supabase `ap-south-1` feature parity, PITR, support terms and the hosted vs self-hosted decision (backend open question 4, due by Month 5).
3. The remote backend in `versions.tf` is configured, in India, with state encryption.
4. A `learner-prod` GitHub Environment exists with its own secrets, deployment limited to `main`, and required reviewers: Platform Lead and Privacy Lead. The root is then added to the workflow's `root` choices.
5. The BE-SEC.2 breach runbook and BE-OPS.2 restore drill (see `runbooks/README.md`) are written and rehearsed.
6. The exam-week change freeze for the learner plane is on the calendar (spec §4).
