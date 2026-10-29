# Runbook: content-plane state backend (Cloudflare R2)

State for `content-dev`, `content-staging` and `content-prod` lives in one R2 bucket,
one key per root (`<root>/terraform.tfstate`). The learner plane must use a separate
account and bucket in India (ADR-0001); do not reuse this one.

## One-time setup (manual, in the Cloudflare dashboard)

1. Create a bucket, e.g. `isharaar-tfstate-content`. Keep r2.dev access off.
2. Create an R2 API token scoped to **Object Read & Write on that bucket only**.
3. R2 has no object versioning, so keep a periodic copy of the bucket.

## Using it

```bash
export AWS_ACCESS_KEY_ID=<r2 token access key id>
export AWS_SECRET_ACCESS_KEY=<r2 token secret>
tofu -chdir=terraform/envs/content-dev init \
  -backend-config=bucket=isharaar-tfstate-content \
  -backend-config='endpoints={s3="https://<account_id>.r2.cloudflarestorage.com"}'
```

Locking uses `use_lockfile` (an S3 conditional write), so no lock table is needed.
State holds the content DB password; never commit it or share the token.
CI reads the token from the `TF_STATE_ACCESS_KEY_ID` / `TF_STATE_SECRET_ACCESS_KEY`
secrets of each root's GitHub Environment, and the bucket/endpoint still need to be
passed to `init` in the workflow.
