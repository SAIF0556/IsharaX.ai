# IsharaX.ai

**IsharaX.ai** is an Android-first, offline-first Indian Sign Language (ISL) learning companion for deaf and hard-of-hearing students, parents, and teachers. Point the camera at a textbook word, read it on-device with ML Kit OCR, and learn through the **Chain Card** pattern (sign video → fingerspelling → print → concept picture → sign again) backed by spaced retrieval games, visual explainers, and an encrypted local learner database.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the end-to-end system diagram and design boundaries.

## Repository Layout

| Directory | Role |
|---|---|
| [`isharaar-mobile/`](isharaar-mobile) | Android/React Native app, native Keystore/OCR modules, offline Chain Card, games, library cache |
| [`isharaar-content-pipeline/`](isharaar-content-pipeline) | Content-plane DB, Deaf Content Review Board workflow, FFmpeg transcoding, lemma maps, signed pack builder |
| [`isharaar-learner-api/`](isharaar-learner-api) | Learner-plane API (Fastify, PostgreSQL, Google/PIN auth, consent ledger, tutor directory) |
| [`isharaar-explainers/`](isharaar-explainers) | Silent captioned maths/science explainer generator & verifier |
| [`isharaar-infra/`](isharaar-infra) | OpenTofu infrastructure enforcing strict isolation between content and learner planes ([ADR-0001](isharaar-infra/docs/adr/0001-two-plane-architecture.md)) |

## Quick Verification

Each Node/TypeScript workspace can be checked independently (Node >= 22):

```bash
# Mobile app (lint, typecheck, Jest + Node script tests)
cd isharaar-mobile && npm run check && npm run test:scripts

# Content pipeline (Prettier, ESLint, TypeScript, unit suite; DB suite requires Postgres)
cd isharaar-content-pipeline && npm run format:check && npm run lint && npm run typecheck && npm test

# Visual explainers
cd isharaar-explainers && npm run typecheck && npm test

# Learner API (vitest suite requires PostgreSQL)
cd isharaar-learner-api && npx tsc --noEmit

# Infra plane-isolation check
cd isharaar-infra && bash scripts/check-plane-isolation.sh
```

## Privacy & Two-Plane Architecture

- **Offline core:** Scanning, word lookup, Chain Card, My Words journal, and practice games run locally on the phone. ESLint network-ban guardrails block accidental network calls from offline modules.
- **On-device encryption:** `learner.db` uses SQLCipher with a random 256-bit key wrapped by an Android Keystore AES-GCM key.
- **Plane separation:** Content authoring/packs ([`isharaar-content-pipeline/`](isharaar-content-pipeline)) and learner/account data ([`isharaar-learner-api/`](isharaar-learner-api)) never share code, databases, credentials, or cloud state.

## License & Third-Party Notices

- **Source code:** Licensed under the [Apache License 2.0](LICENSE).
- **Third-party lexical data & bundled assets:**
  - Hindi-to-English lexical fallback mappings derived from Wiktionary (see [`isharaar-mobile/docs/hindi-sign-fallback.md`](isharaar-mobile/docs/hindi-sign-fallback.md)) carry Wiktionary's CC BY-SA attribution requirements.
  - Sample sign videos, brand assets, and curriculum/textbook test fixtures carry their own rights/consents and are excluded from grants beyond fair inspection unless explicitly stated.
  - Note: internal package names, Android `applicationId` (`org.isharaar.app`), and directory names remain `isharaar-*` for backwards compatibility.
