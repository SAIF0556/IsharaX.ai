# Chapter packs: build, stage, delta, upload (BE-2.8)

Everything except the last step runs offline, with no credentials and no network.

```sh
# 1. Build + sign a chapter pack from approved content (needs the content DB; chapter budget 40 MB,
#    no fingerspelling: chapter packs rely on the starter pack for it).
npm run cli -- pack:build-chapter --pack-id ncert6-sci-ch3 --version 2 --prev-version 1 --min-app 1.0.0 --out out/ch3-2
npm run cli -- pack:verify --dir out/ch3-2/pack --key <key_id>=<base64 public key>

# 2. "Publish" locally: verify, lay out for static hosting, sign the catalog, emit a signed delta
#    from the previous version, and write upload-plan.json. Re-runnable; adds to the same --out tree.
npm run cli -- pack:stage --dir out/ch3-1/pack --out out/site
npm run cli -- pack:stage --dir out/ch3-2/pack --out out/site --previous out/ch3-1/pack
npm run cli -- pack:upload-plan --dir out/site        # human-readable dry run

# 3. THE ONLY STEP THAT UPLOADS. Not run by tests/CI by default. Needs R2 credentials in env
#    (see storesFromEnv / isharaar-infra content-storage) and an explicit flag.
npm run cli -- pack:upload --dir out/site --confirm
```

`pack:publish` (older, BE-2.8 first cut) uploads straight to the packs store using the layout
`packs/<id>/<version>/`. It is unchanged. The staged layout below is the one the mobile
`httpPackSource` actually requests, so prefer `pack:stage` + `pack:upload`.

## Staged layout (object keys, relative to the CDN base URL)

| Key                                      | Cache      | Notes                                            |
| ---------------------------------------- | ---------- | ------------------------------------------------ |
| `<id>/v<N>/pack.db`, `<id>/v<N>/m/<sha256>.<ext>` | immutable | never overwritten                         |
| `<id>/v<N>/delta-from-v<M>.json` + `.sig`| immutable  | signed delta (below)                             |
| `<id>/v<N>/manifest.json` + `.sig`       | immutable  | per-version copy                                 |
| `<id>/manifest.json` + `.sig`            | 5 min      | latest version; the app fetches this first       |
| `index.json` + `index.sig`               | 5 min      | signed catalog                                   |

`upload-plan.json` lists every object in the order it must be uploaded (payload, deltas, version
manifests, latest pointers, catalog last) so a version is never discoverable half-uploaded.
`executeUploadPlan` (`src/packbuilder/upload.ts`) re-hashes each file against the plan, skips
identical immutable objects, and refuses to overwrite a different one.

## Catalog (`index.json`, signed with `SIGNING_CONTEXT.catalog`)

Each entry: `pack_id` (id), `kind`, `version`, `min_app` (minAppVersion), `total_bytes` (size),
`manifest_sha256` (sha256 of `manifest.json`), optional `deltas: [{from_version, path, sha256, bytes}]`.
The catalog never moves a pack to a lower version; rollback is a signed revocation.

## Delta updates (`src/packbuilder/delta.ts`)

`delta-from-vM.json` (format 1, canonical JSON, signed with `SIGNING_CONTEXT.delta`,
`isharaar/pack-delta/v1`) holds `pack_id`, `from_version`, `to_version`, `from_manifest_sha256`,
`to_manifest_sha256`, `add` (new or hash-changed files, i.e. `pack.db` plus new media), `remove`
(paths dropped), `unchanged`, `download_bytes`, `full_bytes`. Media is content-addressed, so a path
that exists in both versions is by definition unchanged.

Client procedure: verify delta signature, check `from_manifest_sha256` equals the installed manifest,
download only `add` (checking each hash), copy unchanged files from the installed pack, delete
`remove`, then fetch and verify the target `manifest.json`/`.sig` exactly as for a full install and
check its hash equals `to_manifest_sha256`. Any failure: fall back to a full install.

`pack:stage --previous` proves the delta before writing it: `assertDeltaReproduces` (pure, on the
file lists) and `applyDeltaToDir` (on disk, using only the old pack plus the files the delta
names) must both reproduce the new manifest's hashes.

## Not built yet

- Mobile side: nothing in `isharaar-mobile/src/data/packs` fetches the catalog or deltas yet; the
  installer does full installs only. Needs: catalog fetch/verify, delta fetch/verify/apply, and a
  pin of the `delta` signing context. Its `PACK_BASE_URL` is also still empty.
- Staging a signed revocation.
- KMS signer: `pack:stage` needs `signerFromEnv`, so staging for staging/prod is blocked until BE-SEC.3.
- Pruning old `v<N>/` trees and their deltas from the bucket.
