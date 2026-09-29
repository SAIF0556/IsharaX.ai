# learner-staging

> **Phase 2 — do not apply until BE-OP.1 is approved.**
>
> This root is here so it can be reviewed, formatted and validated in CI. It is not in the CI plan/apply choices, and the `learner-db` module fails any plan while `be_op1_approved` is `false`.

- **Plane:** learner data (Online Plus, opt-in). See `docs/adr/0001-two-plane-architecture.md`.
- **Environment:** `staging`. Synthetic data only, India region (`ap-south-1`).
- **Creates:** Supabase project `isharaar-learner-staging` in the learner-plane organisation.
- **Credentials:** only `TF_VAR_supabase_learner_access_token`, `TF_VAR_supabase_learner_organization_id` and `TF_VAR_learner_db_password`, from the India-hosted secret manager. Never reuse another plane's token, organisation, state backend or CI environment.

Before the first apply:

1. ADR-0001 is signed by the Tech Lead and Privacy Lead.
2. The BE-OP.1 data-residency checklist is signed. It covers the verification items in the repo `README.md`, including Supabase `ap-south-1` feature parity.
3. The remote backend in `versions.tf` is configured, in India.
4. A `learner-staging` GitHub Environment exists with its own secrets and required reviewers, including the Privacy Lead, and the root is added to the workflow's `root` choices.
