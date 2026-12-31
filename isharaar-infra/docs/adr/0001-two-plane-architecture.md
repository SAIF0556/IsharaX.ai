# ADR-0001: Two-plane architecture (content plane and learner-data plane)

- **Status:** Proposed. Awaiting sign-off; see the table at the end. BE-1.1 is not done until both rows are signed.
- **Date:** 2026-09-26
- **Task:** BE-1.1 "Two-plane architecture, IaC and environments" (Backend Technical Document v1.0)
- **Author:** Platform Lead
- **Exception:** [ADR-0002](0002-sign-in-records-on-render.md) (proposed) lets adult sign-in records pass through Singapore
- **Related:** BE-2.7, BE-2.8, BE-OP.1, BE-SEC.2, BE-SEC.3, BE-OPS.1, BE-OPS.2, BE-OPS.4

## Context

IsharaX.ai is offline-first. The Phase 1–4 core (scan, see, save, review, play, packs, Mirror Mode) runs on the device with no account. Two kinds of backend data exist:

1. **Public content.** Sign videos, words, lemma maps, pack manifests and the signed catalog. The Deaf Content Review Board, signers and contributors (all adults) produce it and the app downloads it. It is not personal data about learners.
2. **Learner data (Online Plus, opt-in, Phase 2+).** Accounts, consent ledger, sync, homework, live-session tokens, safeguarding cases. Much of it concerns children. It falls under the DPDP Act and Rules 2025: Rule 10 verifiable parental consent, and Rule 7 breach notice "without delay" plus a detailed report "within seventy-two hours". Core obligations apply from 13 May 2027. It also falls under the CERT-In Directions of 28 April 2022: 6-hour incident reporting, and 180-day ICT logs kept within Indian jurisdiction.

These two kinds of data need different residency, access, retention, change-freeze and incident regimes. If they share a database, an account or a credential, the content pipeline (build workers, CDN, review portal, contributor uploads) joins the learner-data compliance and breach scope. The spec calls out that exact shortcut: "Put content and learner tables in one database 'for now'. That shortcut lasts forever."

## Decision

The backend is split into two planes. The governing rule is:

> **The content plane never sees learner data, and a backend outage never blocks the offline core.**

Each design review asks: "if this is down for a week, can Meera still scan, see and review?" If the answer is no, the design is rejected.

Concretely:

1. **Separate accounts and organisations.**
   - Content plane: its own Cloudflare account (R2 buckets `isharaar-packs-<env>`, `isharaar-media-masters-<env>`, `isharaar-media-derived-<env>`, the pack custom domain and its cache rules) and its own Supabase organisation (projects `isharaar-content-<env>`). Any region is allowed; the default is `ap-south-1`.
   - Learner plane: its own Supabase organisation (projects `isharaar-learner-<env>`), in **`ap-south-1` (Mumbai) only**. Storage, logs, backups and PowerSync are in India too (BE-OP.1). The IaC rejects any other region.
2. **Separate IAM.** Each plane has its own machine users, API tokens, human members, secret-manager paths and GitHub Environments. No person or token is provisioned into both planes by default. Anyone who needs both, for example the Platform Lead, holds separate identities per plane with separate MFA, and uses them one at a time. Supabase access tokens belong to a user, not an organisation, so each plane's automation uses a machine user that belongs to that plane's organisation only.
3. **No network peering.** The planes share no VPC, peering, private link, VPN, shared database role or foreign data wrapper. The learner plane may use content only the way the app does: public, unauthenticated, cacheable HTTPS (BE-2.11) and signed packs. It keeps content IDs, not content copies. The content plane has no path into the learner plane at all.
4. **Separate IaC state and roots.** Each environment of each plane is its own OpenTofu root with its own state backend and provider credentials: `content-dev`, `content-staging`, `content-prod`, `learner-staging`, `learner-prod`. No root or module references both planes. `scripts/check-plane-isolation.sh` enforces this in CI, and it also forbids `terraform_remote_state`, so no root can read another root's state (state holds DB passwords). Learner-plane state lives in India.
5. **The offline core has no backend dependency.** The starter pack is bundled. Downloaded packs are verified on the device against signed manifests and never need a live backend. Online Plus is opt-in and fails soft to "needs internet" states. The quarterly blackout drill (BE-OPS.4) tests this.
6. **Content immutability is enforced by storage.** Published pack versions under `packs/<pack_id>/<version>/` are covered by an R2 bucket lock, which prevents deletion and overwrite (BE-2.7: "Do NOT overwrite a published version path"). Only `catalog/index.json` and `catalog/index.sig` are mutable, with a short cache TTL (BE-2.8).
7. **Sequencing.** The content plane is provisioned in Phase 1 (M3). The learner plane is Phase 2. Its roots exist and are validated in CI, but they are not applied until BE-OP.1 is approved. The `learner-db` module fails any plan while `be_op1_approved = false`, and learner roots are not in the CI plan/apply choices.

## Consequences

Positive:

- A breach, misconfiguration or leaked token in the content pipeline cannot expose learner data. That keeps the DPDP/CERT-In breach scope, the 6-hour and 72-hour clocks, and the 180-day in-India logging duty to the learner plane only.
- The content plane can use the cheapest global options (R2 at $0.015/GB-month, zero egress, global CDN) without residency constraints.
- Learner-plane changes can be frozen during exam weeks without blocking content releases, and the other way round.
- The offline core keeps working through any backend outage, by design and by drill.
- An auditor can check the separation mechanically: separate orgs/accounts, separate state, and a CI check on the IaC.

Negative, and accepted:

- Two sets of accounts, tokens, secret paths, state backends and CI Environments to run and rotate.
- Some Terraform is duplicated across roots. We accept that rather than share a module or state across planes.
- Features that seem to need both planes must go through public content APIs. Examples: showing a word's video in a teacher dashboard, or a delta update for a signed-in learner. They cannot use privileged cross-plane access.
- Supabase has no second Indian region, so BE-OPS.2's "daily logical backup to a second Indian region" needs a non-Supabase target. This is tracked as a verification item.
- Bucket locks make published prod pack versions permanent. Pruning old versions needs a reviewed change to the lock rule first.

## Alternatives rejected

1. **One Supabase project with separate schemas (or tables) "for now".** Rejected outright by the spec. RLS mistakes, service keys, backups, logs and staff access would all span both kinds of data, and the split never happens later.
2. **One Supabase organisation with two projects.** Rejected. Organisation membership, billing, audit and token reach would span both planes, so one compromised member or token reaches learner data.
3. **One Terraform root or one state for both planes.** Rejected. One apply credential would need both planes' tokens, and one state file would hold both planes' secrets.
4. **Terraform workspaces instead of a directory per environment.** Rejected. Workspaces share backend configuration and usually credentials, which hides which plane and environment a run touches. Separate directories make state, providers and credentials explicit and let the isolation check work on paths.
5. **Network peering or a private link between planes** (for example, so the pack builder can read learner signals, or the learner API can query the content DB). Rejected. No legitimate flow needs it: content reaches learners through public APIs and signed packs, and aggregate telemetry (BE-OP.14) stays in the learner plane.
6. **Hosting the learner plane in a global or default region** (including Firebase-style global defaults). Rejected by BE-OP.1 and the CERT-In in-India log requirement, unless every component is pinned to Mumbai. The IaC only allows `ap-south-1`.

## Verification (how BE-1.1's "expected outcomes" are shown)

- `tofu plan` shows no drift for every applied content root.
- **Cross-plane credential audit.** Every content-plane token is tried against learner-plane APIs, and every learner-plane token against content-plane APIs, and each attempt must fail. The audit also lists members of each Cloudflare account and Supabase org and confirms no shared machine users. Record the results with the sign-off.
- `scripts/check-plane-isolation.sh` passes in CI on every change.

## Sign-off

| Role | Name | Decision | Date | Signature |
|---|---|---|---|---|
| Tech Lead | | Unsigned | | |
| Privacy Lead | | Unsigned | | |
