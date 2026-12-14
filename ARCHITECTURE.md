# IsharaX.ai Architecture

IsharaX.ai is an Android-first, offline-first learning app for deaf students. The learner points the camera at a textbook word, on-device OCR reads it, and the app shows a Chain Card: sign video, fingerspelling, print, picture, then sign again. Saved words go into an on-device journal.

```mermaid
flowchart TB
    subgraph AUTH["1. Content authoring (isharaar-content-pipeline)"]
        direction TB
        Signers["Deaf signers<br/>record ISL videos"]
        Ingest["media:ingest<br/>probe + QC"]
        Queue["Transcode worker<br/>pg-boss + FFmpeg<br/>480p H.264"]
        Review["Review Board<br/>3+ Deaf approvals<br/>+ 1 teacher approval<br/>(enforced by DB triggers)"]
        Build["pack:build + pack:verify<br/>approval gate, hashes,<br/>Ed25519 signature"]
        Signers --> Ingest --> Queue
        Queue --> Review --> Build
    end

    subgraph CLOUD["2. Cloud services (isharaar-infra, OpenTofu)"]
        direction TB
        PG[("Supabase Postgres<br/>content DB")]
        R2[("Cloudflare R2 + CDN<br/>masters / derived media / packs")]
        LDB[("Learner DB (Supabase)<br/>isharaar-learner-api, test-only")]
    end

    subgraph APP["3. Android app (isharaar-mobile, React Native, offline-first)"]
        direction TB
        Cam["Camera<br/>VisionCamera"]
        OCR["On-device OCR<br/>ML Kit via Nitro module"]
        Lemma["Word lookup<br/>lemmatiser + wordsRepo"]
        Chain["Chain Card<br/>sign video → fingerspelling<br/>→ print → picture → sign"]
        Journal["My Words journal"]
        Play["Remember & Play<br/>Sign Back, 5 games,<br/>FSRS scheduler, garden,<br/>Family Mode, reminders"]
        Parent["Profiles, consent, PIN,<br/>Parent area"]
        Starter[("starter.db<br/>read-only content pack")]
        Learner[("learner.db<br/>SQLCipher encrypted")]
        Keystore["Android Keystore<br/>wraps DB key"]

        Cam --> OCR --> Lemma --> Chain
        Lemma --> Starter
        Chain --> Starter
        Chain --> Journal --> Learner
        Journal --> Play --> Learner
        Parent --> Learner
        Keystore -.-> Learner
    end

    LEARNER(["Deaf learner"])

    Ingest --> PG
    Queue --> R2
    Review --> PG
    Build --> R2
    R2 -->|"signed pack<br/>bundled in APK / Play Asset Delivery<br/>(later: download)"| Starter
    LEARNER -->|"points camera at<br/>textbook word"| Cam
    Chain -->|"sees the sign"| LEARNER
    APP -.->|"online features:<br/>src/features/online/**, httpPackSource,<br/>NCERT/Library Cache"| CLOUD
    LDB -.->|"Google/PIN auth, sync, tutors<br/>(test-only Render + Supabase)"| APP

    classDef planned stroke-dasharray: 5 5
    class LDB planned
```

## How to read it

1. **Authoring.** Deaf signers record sign videos. The pipeline checks quality, transcodes the videos and stores them. A Review Board must approve each word, and database rules enforce that. Approved words are built into a signed content pack.
2. **Cloud.** Supabase holds the content database and Cloudflare R2 stores videos and packs. The infra is defined as code in OpenTofu. The content and learner planes are kept separate, so learner data never touches the content side. `isharaar-learner-api` provides a test-only Supabase/Render learner service (see `isharaar-learner-api/docs/deploy-supabase-render.md`).
3. **App.** The learner points the camera at a word and on-device OCR reads it. The app looks the word up in the read-only content pack and plays the Chain Card. Saved words and profiles go into an encrypted local database. Offline features stay air-gapped via ESLint rules; optional online features live under `src/features/online/**` alongside explicit pack/NCERT/library downloaders.
4. **Learner API.** `isharaar-learner-api` implements the test-only learner service, while `isharaar-infra` production learner roots remain on hold.

## Known gaps

- Production KMS signing is not wired yet (dev file key only).
- The content OpenTofu roots have been initialised (`.terraform.lock.hcl`), while learner roots remain uninitialised until BE-OP.1.
