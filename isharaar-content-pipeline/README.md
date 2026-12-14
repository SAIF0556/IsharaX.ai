# isharaar-content-pipeline

This repo is the IsharaX.ai **content plane** (Backend Technical Document §5). It holds the content database, the Deaf Content Review Board rules, media ingest and transcode, English lemma maps, and signed pack builds. **It never touches learner data.** Learner data lives in the learner plane (`isharaar-backend`, Phase 2), which has separate credentials and no network path to this one ([ADR-0001](../isharaar-infra/docs/adr/0001-two-plane-architecture.md)).

| Task                                         | Status                                                        | Where                                                              |
| -------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------ |
| BE-2.1 Content schema, provenance            | Done                                                          | [`db/migrations/0002`](db/migrations/0002_content_schema.sql)      |
| BE-2.2 Ingest and transcode, automated QC    | Done, except the pose-based framing check (a pluggable hook)  | [`src/ingest`](src/ingest), [`src/media`](src/media)               |
| BE-2.4 Review Board workflow, enforced in DB | Done                                                          | [`db/migrations/0003`](db/migrations/0003_review_rules.sql)        |
| BE-2.5 Source and credit tracking            | Done (records and credits only; licences never block a build) | [`src/packbuilder/licences.ts`](src/packbuilder/licences.ts)       |
| BE-2.6 Starter pack build                    | Done (needs real content)                                     | `pack:build`                                                       |
| BE-2.7 Signed manifests, reproducible builds | Done, except the KMS signer                                   | [`src/packbuilder`](src/packbuilder), [`src/signing`](src/signing) |
| BE-2.9 English lemma map and hit-rate report | Done                                                          | [`src/lemma`](src/lemma)                                           |
| BE-1.1 IaC and environments                  | Done, not yet validated by `tofu`                             | [`../isharaar-infra`](../isharaar-infra)                           |

The app-facing contract (pack layout, verification, lookup) is in **[docs/pack-format.md](docs/pack-format.md)**.

## Quick start

You need Node ≥ 22.18, since it runs the TypeScript directly with no build step. You also need Postgres 16 or later. FFmpeg is needed only to transcode.

```sh
npm ci
cp .env.example .env                              # point CONTENT_DATABASE_URL at a local database
npm run cli -- db:migrate --supabase-shim         # the shim stands in for Supabase auth/roles (dev/test only)
npm run cli -- db:seed-dev                        # synthetic words, taken through the real review workflow
npm run cli -- lemma:generate
npm run cli -- keys:generate-dev --out .local/dev-pack-key.pem
npm run cli -- pack:build --pack-id starter --version 1 --out out/starter-1 --record
npm run cli -- pack:verify --dir out/starter-1/pack --key isharaar-dev-2026a=<public key printed above>
npm run cli -- pack:export-app-db --dir out/starter-1/pack --out out/starter-1/app --key isharaar-dev-2026a=<public key>   # starter.db + media for the Android app
npm run cli -- pack:build-chapter --pack-id <chapter-id> --version 1 --out out/<chapter>-1   # per-chapter pack
npm run cli -- pack:stage --dir out/<chapter>-1/pack --out out/site [--previous <old pack dir>]   # offline publish: static tree, signed index, signed delta, dry-run upload plan
npm run cli -- pack:upload --dir out/site --confirm                                            # upload staged pack tree to R2
npm run cli -- lemma:hit-rate --pack out/starter-1/pack --corpus ncert-class6.txt
npm run cli -- media:ingest --file master.mov --kind sign --word w12 --signer <uuid> --licence <uuid> --now
```

Run `npm run cli -- --help` to list every command.

## How the Review Board rule is enforced

Everything below lives in Postgres triggers. The portal, the pipeline and admins all go through them, and **there is no override path**, not even for the table owner (the tests run as superuser to prove it).

- **Publish quorum:** a word version can reach `approved` only with **≥3 Deaf approvals, ≥1 teacher-of-the-deaf approval, and no open change request.** A reviewer's latest decision on a version is the one that counts, and only active, verified reviewers count.
- **Frozen content:** anything the Board reviews (lemma, category, assets) is frozen outside `draft`. Editing after review starts a new version, and approvals never carry over.
- **Snapshot at approval:** approval writes an immutable `word_versions` snapshot, including asset SHA-256s and the approving reviewers. **Pack builds read snapshots, never live rows**, so what ships is byte-for-byte what was reviewed.
- **Shipping version:** `words.shipping_version` keeps shipping the approved version while a new one is edited. Retiring a word clears it.
- **Append-only audit:** reviews and snapshots can't be updated, deleted or truncated.
- **Reviewer verification:** reviewer seats need verification by a board chair. Founding-board verification can be recorded only by the database owner. Admins can onboard reviewers but can't verify them, and changing `is_deaf` or `is_teacher_of_deaf` voids a verification.

## Access model

| Role                                          | Can                                                                                              |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `anon`                                        | Nothing. Learners get content only as signed packs from the CDN.                                 |
| `authenticated` + `staff.role=content_editor` | Create and edit drafts, submit for review, publish (the trigger still enforces the quorum)       |
| `authenticated` + `staff.role=content_admin`  | The above, plus signers, licences, reviewer onboarding and variants                              |
| `authenticated` + a `reviewers` row           | Read content and record their own decisions. A chair can also verify reviewers.                  |
| `content_pipeline`                            | Register QC-passed media, attach it to drafts, maintain generated lemma rows, record pack builds |

RLS is enabled on every table in `public`, in the same migration that creates it. CI fails if any table in `public` lacks RLS.

## Pack builds

- **Reproducible:** the same approved inputs produce byte-identical `pack.db`, `manifest.json` and `manifest.sig`. The build uses fixed SQLite pragmas, sorted inserts and `VACUUM`, derives `created` from the latest approval time, and uses deterministic Ed25519. `--record` stores the manifest hash in `pack_builds`. A rebuild of a recorded version must reproduce it, and a different result is an error.
- **Release gates** (the build fails on any of these):
  - an unapproved tagged word
  - fewer than 36 approved fingerspelling clips (starter)
  - media bytes that don't match the approved hash
  - an over-budget pack
- **Signer credit:** signer names ship only with `credit_consent`.
- **Audit report:** `build-report.json`, written next to the pack and never shipped, records exactly which word versions and media went in.

Chapter packs, offline publishing, delta updates and the (separate, explicit) upload step are in **[docs/pack-publishing.md](docs/pack-publishing.md)**.

## Media QC

- **Masters:** rejected below 480p (no upscaling) or 25 fps.
- **Sign renditions:** 480p H.264 Main, yuv420p, BT.709, 1 s GOP, at most 2 B-frames, audio and metadata stripped, bitexact, fast start. They are checked against duration windows (sign 2–4 s) and size ceilings.
- **WebP renditions:** checked from their headers, not with ffprobe, whose support for animated WebP varies by build.
- **Stored renditions:** content-addressed at `derived/<sha256>.<ext>`.
- **Framing check:** the pose-based "wrists in frame" check plugs in through `FRAMING_CHECK_COMMAND`. Until that exists, every clip carries a QC **warning** that says so; the check is never reported as passed.

## Tests

```sh
npm test                                   # 86 unit tests, no services needed
TEST_DATABASE_URL=postgresql://postgres@localhost:5432/postgres npm run test:db
```

The DB suite migrates a template database once and clones it for each file. It covers every quorum rule, RLS by role (it runs queries the way PostgREST does, with `SET ROLE` and JWT claims), ingest (a fake FFmpeg drives the orchestration), pg-boss round trips, and pack builds from seeded content. `test/db/ffmpeg-integration.test.ts` runs the real FFmpeg recipes against a ProRes 4:2:2, 60 fps master with audio. It skips when FFmpeg is missing and always runs in CI.

## Deviations from the technical document, and why

1. **The review rule is stricter than the reference SQL in BE-2.4.** It counts each reviewer's latest decision, so a reviewer can't count twice or leave a stale block, and it counts only verified, active reviewers.
2. **Letters and digits are `words` with `kind='fingerspelling'`**, so the Board quorum covers them too.
3. **Animated WebP stays out of the starter pack by default** (`--webp` opts in). 200 × ~100–200 KB won't fit the 45 MB budget in FE-1.8. See open question 1.
4. **Output frame rate:** 25 or 30 fps masters keep their rate, 50 or 60 fps masters are halved, and anything else goes to 30. The spec's fixed `fps=30` would add judder to 25 fps footage.
5. **pgTAP is replaced by vitest against real Postgres.** It covers the same rules with one toolchain.

## Not done yet (next steps)

- **KMS signer (BE-SEC.3).** Staging and prod refuse file keys, so release signing is blocked until this exists. Also needed: the protected release workflow.
- **Delta manifests (BE-2.8, Phase 3).** Supported via `pack:stage --previous <old pack dir>` + `pack:upload --confirm`.
- **Pose-based framing checker** (MediaPipe) behind `FRAMING_CHECK_COMMAND`.
- **Portal APIs for FE-WEB.2**, for example signed playback URLs for reviewers. The DB side is ready: `review_queue` and RLS work with Supabase JS directly.
- **CSV import for the teacher-selected 200-word starter list**, plus the real content itself.

## Open questions

1. **Tier-C WebP vs budget:** should tier-C devices get animated WebP from a separate optional asset pack, or should they fall back to frame-step on MP4 (FE-1.11)? Decide before M3.
2. **FFmpeg licence:** the spec says to "use an LGPL build", but its own recipe needs `libx264`, which is GPL-only. Running GPL FFmpeg on our own servers isn't distribution. Publishing the worker image would be. Legal should confirm, including the H.264 patent position.
3. **Founding Board:** who records the first verified reviewers, and against which governance document? Owner-only by design, so this is a named person with break-glass credentials.
