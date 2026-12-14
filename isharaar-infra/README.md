# isharaar-infra

OpenTofu (Terraform-compatible) infrastructure for the IsharaX.ai backend, task **BE-1.1 "Two-plane architecture, IaC and environments"**.

The backend is split into two planes that share no accounts, credentials, state or network (see [ADR-0001](docs/adr/0001-two-plane-architecture.md)):

> **The content plane never sees learner data, and a backend outage never blocks the offline core.**

| Plane | What it holds | Where | Providers | Phase |
|---|---|---|---|---|
| **Content** | Public packs, catalog, sign-video masters and renditions, content DB (words, lemma_map, signers, reviewers, versions, sources) | Any region; CDN is global; DB defaults to `ap-south-1` | `cloudflare/cloudflare` 5.26.x, `supabase/supabase` 1.11.x | 1 (M3) |
| **Learner data** (Online Plus, opt-in) | Accounts, consent ledger, sync, homework, safeguarding | **India only: `ap-south-1` (Mumbai)** | `supabase/supabase` 1.11.x | 2. **Do not apply until BE-OP.1 is approved.** |

## Layout

```
isharaar-infra/ (plus ../.github/workflows/infra.yml at repo root)
├── .tflint.hcl
├── docs/adr/0001-two-plane-architecture.md
├── runbooks/README.md              index of future runbooks (none written yet)
├── scripts/check-plane-isolation.sh
└── terraform/
    ├── modules/
    │   ├── content-storage/        R2 buckets, r2.dev off, pack custom domain, bucket lock, cache rules
    │   ├── content-db/             Supabase project isharaar-content-<env>
    │   └── learner-db/             Supabase project isharaar-learner-<env>, ap-south-1 only (Phase 2)
    └── envs/
        ├── content-dev/            content-storage + content-db
        ├── content-staging/        content-storage + content-db
        ├── content-prod/           content-storage + content-db
        ├── learner-staging/        learner-db only (Phase 2, README banner)
        └── learner-prod/           learner-db only (Phase 2, README banner)
```

Each root has `versions.tf` (pinned providers, backend placeholder), `variables.tf`, `main.tf` and `outputs.tf`. Module and root directory names must start with `content-` or `learner-`, so the isolation check can tell which plane they belong to.

This layout replaces the `terraform/{cloudflare,supabase,livekit,observability}` sketch in spec §3. Splitting by plane, then by environment, keeps state and credentials separate per plane, and a split by provider cannot do that.

## Environments

The spec's environment names (§3) map to roots as follows:

| Spec environment | Plane | Root | Resource suffix | Data |
|---|---|---|---|---|
| `dev` | content | `content-dev` | `-dev` | Synthetic only |
| `staging` | content | `content-staging` | `-staging` | Synthetic only; staging CDN path for pilot devices |
| `staging` | learner | `learner-staging` | `-staging` | Synthetic only, India region |
| `prod-content` | content | `content-prod` | `-prod` | Public content, global CDN |
| `prod-learner` | learner | `learner-prod` | `-prod` | Real learner data, India only |

There is no production data in non-production environments, ever. There is no learner-plane `dev`. If one is ever needed, it must also be in India and use synthetic data.

Resources created per content environment `<env>`:

- `isharaar-packs-<env>` (R2). Served only via the custom domain `packs_domain`. `packs/<pack_id>/<version>/…` is immutable (bucket lock: indefinite in prod, 30 days in staging, 1 day in dev) and cached for 1 year. `catalog/index.json` and `catalog/index.sig` have a short TTL (300 s at the edge, 60 s in the client).
- `isharaar-media-masters-<env>` (R2, private). Recording masters under `masters/<uuid>.<ext>`.
- `isharaar-media-derived-<env>` (R2, private). Transcoded renditions under `derived/<sha256>.<ext>`.
- `isharaar-content-<env>` (Supabase project, SSL enforced).

Public `r2.dev` access is explicitly disabled on all three buckets.

### Pack publishing contract (what the pack builder must do)

- Never write to an existing `packs/…` key. The bucket lock rejects overwrites and deletes. HEAD first, and treat an existing object with the expected SHA-256 as success.
- Upload `packs/…` objects with `Cache-Control: public, max-age=31536000, immutable`.
- Publish all version files **before** updating the catalog. Upload `index.json` and `index.sig`, then purge both URLs together. They are cached independently, and the app must tolerate a short signature mismatch by retrying.
- No learner identifiers in any URL or query string (BE-2.8). The cache rules assume clients send no query strings.

## Credentials

Credentials are never literals. Every root reads them from variables, supplied as `TF_VAR_*` environment variables from the secret manager (Doppler/Vault, KMS in India per BE-SEC.3). Variable names carry the plane, so a content shell cannot accidentally satisfy a learner root:

| Root | Variables (set as `TF_VAR_<name>`) |
|---|---|
| `content-*` | `cloudflare_api_token`\*, `cloudflare_account_id`, `packs_zone_id`, `packs_domain`, `supabase_content_access_token`\*, `supabase_content_organization_id`, `content_db_password`\*; optional `content_db_region`, `content_db_instance_size` |
| `learner-*` | `supabase_learner_access_token`\*, `supabase_learner_organization_id`, `learner_db_password`\*; optional `learner_db_instance_size`, `be_op1_approved` |

\* sensitive.

Also:

- Use a scoped Cloudflare API token limited to the content account: R2 read/write, and zone cache-rules edit on the packs zone.
- Supabase access tokens are per user. Each plane gets its own machine user, which belongs to that plane's organisation only.
- Unset `CLOUDFLARE_*` and `SUPABASE_ACCESS_TOKEN` in your shell. The providers read those env vars as fallbacks, and explicit plane-scoped variables are safer.

## Running the checks locally

Install OpenTofu ≥ 1.8 (CI uses 1.12.6), TFLint v0.64.0 and gitleaks 8.30.1 yourself. This repo does not install anything.

```bash
# Format (CI runs the -check form)
tofu fmt -recursive terraform
tofu fmt -check -recursive -diff terraform

# Validate every root, no backend and no credentials needed
for root in terraform/envs/*/; do
  tofu -chdir="$root" init -backend=false -input=false
  tofu -chdir="$root" validate
done

# Lint
(cd terraform && tflint --init --config "$PWD/../.tflint.hcl" && tflint --recursive --config "$PWD/../.tflint.hcl")

# Secrets
gitleaks git --redact .

# Plane isolation (plain bash + grep, macOS or Linux)
bash scripts/check-plane-isolation.sh
```

After the first `init` of each root, generate and commit the lock file for all CI and developer platforms:

```bash
tofu -chdir=terraform/envs/content-dev providers lock -platform=linux_amd64 -platform=darwin_arm64 -platform=darwin_amd64
```

## CI and environments

`../.github/workflows/infra.yml`:

- **On every PR and push to `main`:** `tofu fmt -check -recursive`, `tofu validate` for each root (`init -backend=false`), `tflint --recursive`, gitleaks over the full git history (checksum-verified CLI, because gitleaks-action needs a licence for organisation repos), and `scripts/check-plane-isolation.sh`.
- **Plan/apply:** manual only (`workflow_dispatch`, choose `root` and `action`). Each run uses the GitHub Environment named after the root. Plan and apply both refuse to run until the root has a remote backend configured.

GitHub Environments to create:

| Environment | Secrets | Variables | Protection |
|---|---|---|---|
| `content-dev` | `CLOUDFLARE_API_TOKEN`, `SUPABASE_CONTENT_ACCESS_TOKEN`, `CONTENT_DB_PASSWORD` | `CLOUDFLARE_ACCOUNT_ID`, `PACKS_ZONE_ID`, `PACKS_DOMAIN`, `SUPABASE_CONTENT_ORGANIZATION_ID` | none |
| `content-staging` | same names, staging values | same names | optional reviewer |
| `content-prod` | same names, prod values | same names | **required reviewers** (Platform Lead + Tech Lead), deployment branch `main` only |
| `learner-staging`, `learner-prod` | *not created until BE-OP.1 is approved.* Learner-only secrets; reviewers include the Privacy Lead. | | |

## Future modules (Phase 2+, not in this change)

Name future modules `content-*` or `learner-*`. The isolation check fails on anything else.

- `learner-powersync`: PowerSync Open Edition, self-hosted in Mumbai (BE-OP.5).
- `learner-livekit`: LiveKit in an India region, or 100ms, with the token service (BE-OP.8).
- `learner-observability`: OpenTelemetry to Grafana (Loki/Tempo/Prometheus) in India, 180-day ICT log retention, NIC/NPL NTP (BE-OPS.1).
- `learner-homework-storage`: encrypted, 90-day TTL (BE-OP.9).
- `content-stream`: Cloudflare Stream (or Mux) for VOD (BE-OP.7). The plane assignment is to be confirmed in BE-OP.7, because learner-facing signed URLs must carry no learner identifiers.
- `content-contributor-quarantine`: quarantine bucket for adult contributor uploads (BE-2.10).
- `content-observability`: pack 5xx alerts, with IP logs kept no longer than the CERT-In requirement (BE-2.8).

## Verification items

These could not be confirmed while writing this code, or are known gaps. Nothing here has been run through `tofu init/validate/plan`, because OpenTofu was not available in the authoring environment. The first CI run is the first real validation. Treat every item as a sprint-1 check, as in the spec's caveats section.

**Carried from the spec's caveats**

1. **Supabase `ap-south-1` feature parity.** Check PITR (7–14 days), read replicas, log drains, Storage, Edge Functions, support SLA and pricing in Mumbai. Then decide hosted vs self-hosted by Month 5 (backend open question 4). Supabase's regions page lists `ap-south-1` "South Asia (Mumbai)" but gives no per-region feature matrix.
2. **LiveKit/100ms India-region hosting** (Phase 2+, future `learner-livekit`).

**Provider and resource support**

3. **R2 bucket lock.** `cloudflare_r2_bucket_lock` exists in provider 5.26.0. Cloudflare's docs say locks "prevent the deletion and overwriting of objects" and that "a bucket cannot be emptied while any bucket lock rules are configured". Still to confirm: that the feature is GA (the docs don't say); how `Indefinite` behaves on the prod packs bucket; and the effect on `tofu destroy` and on the builder's retry logic.
4. **Cache rules.** Cloudflare allows "at most one entry point ruleset" per phase per zone. If several environments' `packs_domain` values share one zone, set `manage_cache_rules = true` in only one root, or use one zone per environment. Also confirm: `starts_with()` availability on the zone's plan (no plan restriction is documented); that `status_code_ttl` with value `-1` stops 4xx/5xx from being cached under `override_origin`; and which cache-key field maps to the all-plans "ignore query string" option. Query-string include/exclude is documented as Enterprise-only, so it is left out (`TODO(verify)` in `content-storage/main.tf`).
5. **Supabase PITR, network restrictions, auth config and log drains.** No PITR attribute was found in provider 1.11.x. `supabase_settings.network`/`auth` take serialised JSON whose keys the provider does not validate. All are `TODO(verify)` in the modules.
6. **Supabase API keys.** `legacy_api_keys_enabled` is deprecated in 1.11.x and left unset. Decide the publishable/secret key strategy with BE-2.11 and BE-OP.2.
7. **Supabase token scope.** Personal access tokens are generated per account (`dashboard/account/tokens`). Confirm whether organisation-scoped tokens now exist. Until then, use one machine user per plane.

**Residency and operations**

8. **Second Indian region for backups (BE-OPS.2).** Supabase's region list shows only one Indian region (`ap-south-1`). The "daily logical backup to a second Indian region" needs another Indian cloud region as its target.
9. **R2 location.** `location = "apac"` is a best-effort hint, and R2 offers no India jurisdiction. This is acceptable only because the content plane holds no learner data. Never place learner-plane objects in R2.
10. **Remote state backends.** Content roots (`content-dev/staging/prod`) configure the Cloudflare R2 S3-compatible backend (see `runbooks/state-backend.md`); learner roots still keep `TODO(state)`. Learner-plane state must be in India and encrypted, because it holds the DB password. OpenTofu state encryption with an India-region KMS key is the preferred option. Content-plane state must not share an account or credential with learner state.
11. **Provider pins.** `cloudflare/cloudflare ~> 5.26.0` and `supabase/supabase ~> 1.11.0` were the latest releases on both the OpenTofu and Terraform registries on 26 Sep 2026. `.terraform.lock.hcl` files are committed for `content-dev`, `content-staging`, and `content-prod`; learner roots remain uninitialised until BE-OP.1.
12. **Instance sizes.** The `micro` (content) and `small` (learner) defaults are placeholders. Size them after the k6 load tests in spec §4.

## Provider references used

- Cloudflare provider v5.26.0 docs: `r2_bucket`, `r2_custom_domain`, `r2_managed_domain`, `r2_bucket_lock`, `ruleset` (`https://github.com/cloudflare/terraform-provider-cloudflare/tree/v5.26.0/docs/resources`). These are the same docs the registry renders at `https://registry.terraform.io/providers/cloudflare/cloudflare/5.26.0/docs`.
- Supabase provider v1.11.0 docs and source: `project`, `settings` (`https://github.com/supabase/terraform-provider-supabase/tree/v1.11.0/docs/resources`).
- Cloudflare product docs: R2 bucket locks, R2 public buckets, Cache Rules settings, cache keys, ruleset phases. Supabase regions.
