<p align="center">
  <img src="docs/media/isharax-logo.png" alt="IsharaX.ai Logo" width="96" />
</p>

<h1 align="center">IsharaX.ai</h1>

<p align="center">
  <strong>Android-first, offline-first Indian Sign Language (ISL) learning companion for deaf and hard-of-hearing students, parents, and teachers.</strong>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-blue.svg" alt="License: Apache 2.0" /></a>
  <img src="https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white" alt="Platform: Android" />
  <img src="https://img.shields.io/badge/Mode-Offline--First-1CB0F6" alt="Offline-First" />
  <img src="https://img.shields.io/badge/Languages-English_%2F_%E0%A4%B9%E0%A4%BF%E0%A4%A8%E0%A5%8D%E0%A4%A6%E0%A5%80-FF9600" alt="Languages: English / Hindi" />
</p>

<p align="center">
  <img src="docs/media/hero-banner.png" alt="IsharaX.ai — Scan Textbooks and Learn Indian Sign Language Offline" width="100%" />
</p>

Point the camera at a textbook word, read it on-device with ML Kit OCR, and learn through the **Chain Card** pattern (sign video → fingerspelling → print → concept picture → sign again) backed by spaced retrieval games, visual explainers, and an encrypted local learner database.

See [ARCHITECTURE.md](ARCHITECTURE.md) for the end-to-end system diagram and design boundaries.

## How It Works

<p align="center">
  <img src="docs/media/app-flow.png" alt="IsharaX.ai 3-Step Learning Flow: Scan Any Word, Chain Card, and Signs Library & Play" width="100%" />
</p>

- **Scan Any Word:** On-device ML Kit text recognition reads printed English and Hindi textbook pages offline with zero network round-trips.
- **Chain Card Learning:** Tapping any scanned word opens its ISL sign video (`0.5x` / `0.75x` / `1x` playback), fingerspelling tiles, printed gloss, and concept visual — resolving through bundled vocabulary, the offline Signs Library cache, or fingerspelling fallback.
- **Signs Library & Chapter Games:** Save words to your personal encrypted journal, practice with spaced retrieval & Class 6 chapter quiz games, and explore visual concept explainers without needing mobile data.
- **Bilingual Support:** Full English and Hindi UI copy with role-aware onboarding for Students, Parents, and Teachers.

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
