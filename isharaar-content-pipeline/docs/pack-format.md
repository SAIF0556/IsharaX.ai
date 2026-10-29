# Pack format v1: contract with `isharaar-mobile`

This document is for the mobile engineers implementing FE-1.6, FE-1.8, FE-1.12 and FE-3.1. The source of truth is [`src/pack-format/`](../src/pack-format/). It is dependency-free and Hermes-safe, so vendor that folder verbatim into `isharaar-mobile/src/data/content/pack-format/` rather than re-implementing it. A test in this repo ([`test/unit/pack-format-purity.test.ts`](../test/unit/pack-format-purity.test.ts)) keeps the folder that way.

## Layout

```
<pack root>/
  manifest.json     canonical JSON (sorted keys, no whitespace, trailing \n)
  manifest.sig      {"alg":"Ed25519","key_id":"…","sig":"<base64, 64 bytes>"}
  pack.db           SQLite, schema below, application_id 0x49534852 ("ISHR"), user_version 1
  m/<sha256>.mp4    sign / fingerspelling clips (480p H.264 Main, no audio, fast start)
  m/<sha256>.webp   thumbnails, concept pictures, category icons, tier-C animated signs
```

Media paths are content-addressed. If a new pack version lists a path you already hold, you already have the right bytes, so skip the download (BE-2.8 delta updates).

## Verification order (FE-3.1)

1. Read `manifest.json` as **raw bytes** and parse `manifest.sig`.
2. Look up `key_id` in the app's pinned keys. There are at most two, to allow rotation. An unknown `key_id` means reject.
3. Verify the Ed25519 signature over `signingInput('manifest', rawBytes)`, which is the ASCII prefix `isharaar/pack-manifest/v1\n` followed by the raw bytes. **Do not parse the manifest before this passes.**
4. Parse with `parseManifest()`, which rejects unknown fields, bad paths and wrong totals.
5. Rollback check: refuse `version` ≤ the installed version unless `revoked: true`. A revocation lists no files and means "remove this pack".
6. Download each file into staging, checking `bytes` and SHA-256 **before** install. Reject any file not in the manifest.
7. Rename staging into place and `ATTACH` `pack.db`.

`isharaar-content pack:verify` implements the same steps and can serve as a reference.

## `pack.db` tables

The DDL is `PACK_DB_SCHEMA` in [`pack-db-schema.ts`](../src/pack-format/pack-db-schema.ts). The main tables:

| Table                                                     | Purpose                                                                                                                                         |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| `words`                                                   | Chain Card data: `lemma_en`, `lemma_hi`, `category`, `region_tag`, `version`, and the media paths `sign_video`, `sign_webp`, `thumb`, `picture` |
| `lemma_map(lang, surface_form, word_id, rank)`            | The primary key doubles as the `(lang, surface_form)` lookup index. When several words match, the **lowest `rank`** wins.                       |
| `fs_clips(glyph, video, webp)`                            | Letters a–z and digits 0–9 for runtime fingerspelling (FE-1.8). Only the starter pack ships these.                                              |
| `categories`                                              | Browse tiles (FE-1.14), with Hindi and English labels and an icon                                                                               |
| `media(path, sha256, bytes, mime, licence_id, signer_id)` | Every file, with its source record and, only if the signer consented, its signer                                                                      |
| `signers`, `licences`                                     | Credits screen (BE-2.3, BE-2.5)                                                                                                                 |
| `word_reviewers`                                          | The approving Board members for every word and letter (PRD §9)                                                                                  |
| `pack_meta`                                               | `pack_id`, `version`, `kind`, `created`, `min_app`, `format`                                                                                    |

## Token lookup (FE-1.12)

```ts
const token = normaliseToken(ocrText, 'en'); // null → nothing to look up
const hit = lookup(token) ?? englishFallbackCandidates(token).map(lookup).find(Boolean);
// no hit → Not Found card (fingerspelling from fs_clips). Never guess a "nearest" sign.
```

The generator normalises `lemma_map.surface_form` with the same `normaliseToken`, so lookup is an exact match. On device, `normaliseToken` needs `String.prototype.normalize`, which Hermes provides when Intl is on (the Android default).

## Budgets

The starter pack is ≤ 45,000,000 bytes and a chapter pack ≤ 40,000,000 bytes (`PACK_BUDGET_BYTES`). The builder fails any build over budget.

## Compatibility

Adding a table or a nullable column is a minor change and keeps the same `format`. Any other change bumps `PACK_DB_FORMAT` and the manifest `format`, and needs a `min_app` bump.
