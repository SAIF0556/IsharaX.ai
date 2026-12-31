# IsharaSetu — Product Requirement Document

Sep 26, 2026 · revised Sep 30, 2026 · @Saif

*A sign-first, offline-first mobile learning companion for deaf students (inspired by "Project IsharaAR: Technical Roadmap")*

> **Revision, Sep 30, 2026: existing content first.** Development uses as much existing ISL content as possible: ISLRTC's dictionary, the NCERT–ISLRTC e-content, ISLRTC's ISL books, research datasets and open picture libraries. New Deaf-signer recordings are made in the final phase (Phase 5), for whatever is still missing. The TL;DR, sections 5–9 and 12–14, and Appendix A are updated to match.
>
> **Revision, Oct 25, 2026: no licensing gate.** Licensing is no longer a requirement of the product plan. Nothing in the pipeline, the builds or the release plan is held back by licence status. Where content came from and who signed it are still recorded, and signers are still credited, but these are records and credits, not gates.

IsharaSetu should be built as an Android-first mobile app that keeps IsharaAR's best idea — point the camera at a textbook word and see its Indian Sign Language (ISL) sign — but redesigns everything around it so that every scanned word becomes a remembered word: each word is taught through the "chaining" pattern (sign → fingerspelling → print → picture → sign), saved to an on-device word journal, and brought back through spaced, game-like retrieval practice, with Deaf storytellers and family-learning features that keep the child connected to the language and the study.

## TL;DR

- **Build a memory engine, not just a lookup tool.** IsharaAR's camera-to-sign scanner stays as the entry point, but the product's value comes from chaining every word (sign + fingerspelling + print + concept picture), saving it locally, and resurfacing it through short spaced-retrieval games — because deaf signers' serial short-term span is shorter (about 5 ± 1 vs 7 ± 2 items) while working memory is comparable, so small visual chunks and repeated retrieval beat long lists.
- **Existing Deaf-signed content first, new recordings last, AI after that.** Build on ISL content that already exists: ISLRTC's 10,000-term dictionary and its 2025 STEM terms, NCERT–ISLRTC e-content (Classes I–VI), ISLRTC's ISL books, and open picture libraries. Use as much of it as possible. Record only the remaining gaps with Deaf signers, in Phase 5. On-device pose feedback (MediaPipe) is a Phase 4 practice aid. Avatar/LLM sign synthesis stays a research track because current synthesis is not reliable enough to teach children a language.
- **Offline core, online extras — a mobile app throughout.** SQLite (op-sqlite) + MMKV + downloadable content packs keep scanning, word cards and review working with no network, on shared, low-cost phones in schools with poor connectivity. India's cheap mobile data then powers opt-in extras on a backend — live Deaf tutors, video homework with human feedback, a full streaming library and family ISL classes (section 8). Learner data stays on the device unless a parent or adult learner turns on sync; there is no behavioural tracking or advertising, and the consent design is DPDP-Rules-2025-ready.

## 1. Educator's Foreword

I have taught deaf children for more than fifteen years, and the pattern I see again and again is not a lack of intelligence — it is a lack of accessible language. The children who succeed are almost always the ones who were given a full, rich sign language early, adults who signed with them fluently, and a teacher who kept linking the sign they know to the printed word they do not yet know. The children who struggle were usually given years of drilling in speech they could not hear and words they could not see.

Three things keep deaf students connected to study in my classrooms:

1. **Seeing themselves in the content.** A Deaf adult signing a story lights a room up in a way no textbook does. Children copy the storyteller's face, hands and humour, and they remember.
2. **Winning quickly and often.** Short visual challenges, instant visual feedback, and the chance to show a friend what they learned.
3. **Being understood at home.** Most of my students go home to hearing families who sign only a little. When a mother learns ten signs from her child, the child's motivation doubles.

IsharaAR had the right instinct: bridge the printed textbook word and the ISL sign without typing or internet. But a lookup is forgotten by the next morning. This PRD turns that bridge into a daily learning loop that follows how deaf learners actually learn and remember, and it keeps the product exactly what the brief demands: a simple mobile app that works offline and keeps its data on the phone.

## 2. Terminology Note

This document uses **deaf** (audiological status), **Deaf** (members of the Deaf community who share ISL and Deaf culture), and **hard of hearing** (people with partial hearing). We deliberately avoid "deaf and mute" and "deaf-mute." Most deaf people have fully functioning voices; many choose not to use speech because they cannot monitor it, and "mute" wrongly implies they have nothing to say. Deaf communities worldwide regard the term as inaccurate and hurtful. Their language is ISL, a complete language with its own grammar, and the product treats it that way. We also avoid "hearing impaired" in user-facing text, except where quoting government sources that use it.

## 3. Problem Statement and Evidence

**The core problem.** A Class 6 deaf student in a Delhi government school for the deaf opens an NCERT textbook written in a language (English or Hindi) that she has never heard, whose vocabulary she has rarely seen signed, and that most adults around her cannot explain in fluent ISL. Looking up words is slow, needs the internet, and — even when it works — is not retained.

**Evidence behind the problem:**

- **Delayed access to language is the root cause.** In the widely cited US data (Mitchell & Karchmer, 2004), more than 90% of deaf children are born to hearing parents, so most have no fluent signing model at home from birth. Researchers describe the result as language deprivation — a lack of accessible language during early childhood that has lasting effects on later language and learning. Indian data on parental hearing status is thin, but there is no reason to expect the pattern to be different.
- **Reading outcomes stall without a strong first language.** Traxler's (2000) norming of the 9th-edition Stanford Achievement Test found that the median deaf high-school graduate read at about a fourth-grade level; a PMC review of this work reports that approximately half of deaf students read below the fourth-grade level at graduation, with only 7–10% reading at the seventh-grade level or above. Newer data complicate the "ceiling" story — Cawthon et al. (2023, Journal of Deaf Studies and Deaf Education), using NWEA MAP Growth data for 351 deaf and hard-of-hearing students in grades 2–8, found that they "do not necessarily plateau in the elementary grades" — which is exactly the point: with accessible language and instruction, deaf children grow.
- **India's deaf education system still leans on oralism and lacks ISL capacity.** A 2025 University of Cambridge study (Dr Abhimanyu Sharma, "India's language policy for deaf and hard-of-hearing people," Language Policy) cites the 2014 National Sample Survey of Estimation of Out-of-School Children (Social and Rural Research Institute) to report that more than 19% of India's deaf and hard-of-hearing children were out of school, and links high dropout to the lack of sign-language education and the persistence of oralism. Deaf activist Dr Alim Chandani told Scroll.in, "I've visited 40 deaf schools across India, and I saw teachers teaching children to say the same thing every day – like how do you say apple or orange," with "no development happening because they're not teaching in ISL." ISLRTC's interpreter directory lists a total of 339 Level-C/DISLI certified interpreters, and ISLRTC itself states that India "has only less than 300 certified interpreters," for a deaf population estimated in the millions.
- **Policy now supports ISL-based materials.** NEP 2020 (para 4.22) states: "Indian Sign Language (ISL) will be standardized across the country, and National and State curriculum materials developed, for use by students with hearing impairment. Local sign languages will be respected and taught as well, where possible and relevant." NCERT and ISLRTC signed an MoU in October 2020 to make NCERT textbooks accessible in ISL, and ISL e-content for NCERT textbooks now covers Classes I–VI on DIKSHA.
- **Existing apps are dictionaries, not teachers.** The ISLRTC's official "Sign Learn" app gives search access to the 10,000-term dictionary in Hindi and English, but it has no lessons, quizzes, or practice modes, and App Store reviews (3.6/5 from 22 ratings) repeatedly report that videos fail to load. Older offline ISL apps (e.g., Talking Hands' Android app) have not been updated since 2019. Nothing on the Indian market links the physical textbook, the sign, fingerspelling, and memory practice in one offline loop.

## 4. Personas

### Primary — Meera, 19, Class 6, government school for the deaf, Delhi

- Profoundly deaf; hearing parents; enrolled in the school very late, at about 18 years of age, and only began learning ISL then; now uses ISL with classmates and some teachers.
- Reads English and Hindi slowly; knows many signs she cannot match to printed words, and many printed words she can "decode" letter by letter but not understand.
- Shares her mother's Android phone (2–3 GB RAM, limited storage) with an older brother, so she mostly gets it in the evenings; the family's prepaid plan has enough daily data, but her classroom has no Wi-Fi.
- Loves: signed stories, jokes told with big facial expressions, drawing, competing with friends, seeing Deaf adults on YouTube.
- Needs: a fast way to see "what this word means in ISL" while doing homework, and a way to remember it next week.

### Secondary — Sunita, 38, Meera's mother (hearing, knows \~30 signs)

- Wants to help with homework but cannot explain concepts in ISL. Feels guilty and shy about signing "wrong."
- Needs: short, private practice of the signs her daughter is learning this week, with the English/Hindi word and a picture.

### Secondary — Mr. Rakesh, 45, subject teacher at the school (hearing, basic ISL)

- Trained in a speech-focused B.Ed. (Special Education) programme; signs basic vocabulary but struggles with subject terms (e.g., "photosynthesis," "democracy").
- Needs: a quick way to check the ISL sign for a chapter term before class, and to assign a chapter word list to students' phones without internet.

### Secondary — Farhan, 26, Deaf ISL instructor and content creator

- Holds a Diploma in Teaching ISL; signs stories on social media; wants paid, credited work.
- Needs: a clear recording brief, fair credit and pay, and a review workflow where Deaf experts approve every sign before release.

## 5. Learning-Science Principles Mapped to Features

| Principle | Evidence | Feature decision |
| --- | --- | --- |
| Sign language is the first language; teach concept first, print second | Language deprivation research; ASL proficiency strongly predicts deaf children's reasoning and syntax performance; NEP 2020 para 4.22 on ISL materials | Every word card opens with the ISL sign and a concept picture before the printed word; UI is icon-first, not text-first |
| Chaining / sandwiching links sign, fingerspelling and print | Humphries & MacDougall (1999), analysing 42 fifteen-minute videotaped samples of seven teachers, documented "chaining"; Deaf teachers chained 30 times in 90 minutes (0.33 instances per minute) vs 5.5 times for hearing teachers, and fingerspelled 175 vs 75 times | "Chain Card" playback: sign → fingerspell → highlighted print → sign, auto-played as one sequence; hearing adults get it by default, modelling Deaf-teacher practice |
| Fingerspelling is a bridge to reading | Scoping review (JDSDE 2026) describes fingerspelling as a pathway to deaf children's reading and teachers' chaining/sandwiching to reinforce English vocabulary | Fingerspelling track under every printed word, letter-by-letter highlight synced to the fingerspelling video; fingerspelling mini-game |
| Serial short-term span is shorter in signers, but working memory is comparable | Boutla et al. (2004): ASL span 5 ± 1 vs English 7 ± 2, not due to reduced memory abilities; comparable working memory in language use. McFayden et al.'s 2023 meta-analysis in Psychonomic Bulletin & Review (35 studies, N = 1,701) found a large negative effect on verbal forward serial recall (g = −1.33, SE = 0.17, p < .001) but "no significant effect of deafness on visuospatial short-term memory, g = −0.055" | Sessions of 3–5 new words max; review queues chunked in sets of 4; never ask the child to recall long ordered lists; prefer recognition + meaning tasks over rote sequence |
| Visual attention is redistributed to the periphery | Bavelier, Dye & Hauser (2006): selective visual enhancements in attentionally demanding tasks; Dye et al. (2009): enhanced peripheral attention, but more distraction from peripheral stimuli | Calm, uncluttered screens; no moving decorations at screen edges while a sign plays; feedback appears in the centre; peripheral cues only for deliberate alerts |
| Retrieval practice and spacing drive long-term retention | Well-established cognitive psychology findings for all learners (testing effect; spacing effect) | On-device spaced-repetition scheduler (FSRS-style) seeded from scanned and bookmarked words; daily "Sign Back" review of ≤5 minutes |
| Dual coding: pair language with imagery | Dual-coding theory; deaf learners' visual strengths | Each word has a concept picture or short scene, taken from open picture libraries during development; quizzes mix picture ↔ sign ↔ print |
| Stories and Deaf role models drive engagement and identity | Educator experience; Deaf-led apps such as Lingvano market "video lessons made by Deaf teachers"; the ISLRTC's 2025 release of 18 National Book Trust titles in ISL | Chapter "Story Signs" drawn from existing NCERT–ISLRTC e-content and ISLRTC's ISL books, with new Deaf storyteller recordings in Phase 5; "Meet a Deaf Achiever" micro-videos (Phase 5); all on-screen signers are Deaf or native signers |
| Family signing improves the home language environment | >90% hearing parents (Mitchell & Karchmer, 2004) | "Family Mode": parent practices the child's weekly words; child can "teach" the parent (learning by teaching) |
| Formative, low-stakes assessment | NEP 2020 shift to regular, formative assessment | No failure states; stars and "signs mastered" counts; teacher sees mastery, not ranks |

## 6. Product Principles (non-negotiables)

1. **No sound needed, ever.** Every cue is visual or haptic. Audio (voice-over for hearing parents) is optional and off by default.
2. **Sign before print.** The sign is the hero; print is the bridge.
3. **Human signers for teaching content.** Real Deaf signers, first from existing dictionary and e-content videos, then from new recordings filmed to specification. Synthetic signing never replaces them for learning content.
4. **Offline core, local by default.** Scanning, word cards for downloaded words, the journal and review work with no network. Connected features add to the core but never replace it, and learner data stays on the device unless a parent or adult learner turns on sync.
5. **Three taps to any sign.** Scan → tap word → Chain Card.
6. **Built for shared, low-cost Android phones.** Multiple local learner profiles, small packs, low battery use.

## 7. Phased Roadmap

### Phase 1 — MVP: "Scan, See, Save" (Sign-First Word Bridge)

**Objective.** Let a Class 6 student point the phone at a printed English textbook word and, within a second, see the ISL sign in a Chain Card — then save it to her own offline word journal.

**Functional scope**

- Full-screen camera with live word boxes (inherited from IsharaAR) at 24–30 FPS on target devices; tap a word to open the Chain Card.
- **Chain Card**: (1) looping ISL sign video, (2) fingerspelling video with letter-by-letter highlight of the printed word, (3) large printed word (English, plus Hindi translation), (4) concept picture, (5) sign replays. Controls: 0.5× / 0.75× / 1× speed, loop, pause, "mirror" (horizontal flip for left-handed learners).
- "Not found" path: if the word is not in the pack, show fingerspelling (built from letter clips) and a "Ask my teacher" flag saved locally.
- **My Words journal**: every tapped word saved with date, source (scan / browse), and a "difficult" star.
- Bundled starter pack: 200 Class 6 words (nouns, basic verbs, high-frequency subject terms) selected with teachers from NCERT Class 6 texts, plus ISL fingerspelling alphabet and numbers.
  - Sign and fingerspelling clips come from the ISLRTC dictionary (including its 2025 STEM terms) and NCERT–ISLRTC e-content.
  - Concept pictures come from open picture libraries (section 9).
  - A word with no suitable existing clip falls back to fingerspelling and goes on the Phase 5 recording list.
- Offline dictionary browse by picture category (animals, body, school, science) — icon-first.
- Up to 4 local learner profiles on one phone, chosen by avatar picture (no names or passwords required).

**Technical specifications**

- React Native (TypeScript), bare Android workflow; iOS as a later port.
- Camera: react-native-vision-camera with frame processors; Google ML Kit Text Recognition v2 (Latin script) on-device via a native module. Use the bundled model so scanning works on day one without Google Play model download.
- Local database: op-sqlite (JSI, embedded SQLite) for word → asset lookup and learner data; react-native-mmkv for settings and the current profile.
- Media: react-native-video (ExoPlayer on Android) for H.264 MP4 sign clips; animated WebP fallback for very low-end devices; react-native-fast-image for concept pictures.
- Animations and feedback: react-native-reanimated for highlight and transitions; Android vibration/haptics for tap confirmation.
- Lemmatisation (lite): a small dictionary-based lemma table in SQLite (e.g., "plants" → "plant") so common inflections still hit a sign.

**Local data storage design**

- `words(id, lemma_en, lemma_hi, category, pack_id, sign_video, fs_video, picture, region_tag, source_id, reviewer_id, version)`
- `sources(id, name, signer_credit)`: shown as an on-screen credit on each Chain Card. Source records are kept in the content pipeline, not on the phone.
- `lemma_map(surface_form, lang, word_id)`
- `profiles(id, avatar, created_at, grade, age_band, consent_by, consent_at)` — no real names required; `consent_by` is `parent` or `self`
- `journal(profile_id, word_id, first_seen, source, is_difficult, times_viewed)`
- `flags(profile_id, surface_form, created_at)` for "not found" words
- All data in app-private storage; database file encrypted with SQLCipher (supported by op-sqlite) because profiles are children's personal data. No network calls for any learner data.

**Success metrics**

| Type | Metric | Target |
| --- | --- | --- |
| Learning | Words correctly matched sign ↔ print after 1 week (pilot class, pre/post) | +30% vs baseline |
| Learning | Words saved to journal per active learner per week | ≥ 15 |
| Engagement | Students using the scanner during homework ≥ 3 days/week | ≥ 60% of pilot class |
| Technical | OCR frame → word box latency | < 150 ms |
| Technical | Tap → Chain Card video first frame | < 150 ms (target 80 ms on mid-range) |
| Technical | Crash-free sessions | > 99.5% |
| Technical | Offline coverage of all Phase 1 features | 100% |
| Technical | Install size (APK/AAB download incl. starter pack) | ≤ 80 MB |
| Content | Starter words with a Review-Board-approved existing sign clip | ≥ 85% of the 200 |

The pilot class can start as soon as the Review Board has approved the assets it ships.

**Approval / review**

| Role | Name | Sign-off | Target date |
| --- | --- | --- | --- |
| Product Owner |  | ☐ | Month 3 |
| Lead Deaf Educator / ISL Reviewer |  | ☐ | Month 3 |
| Technical Lead |  | ☐ | Month 3 |
| UX Designer (accessibility) |  | ☐ | Month 3 |

### Phase 2 — "Remember & Play" (Retrieval Games, Streaks, Family Mode)

**Objective.** Turn looked-up words into remembered words through daily spaced retrieval, deaf-friendly games, and home practice with hearing parents.

**Functional scope**

- **Sign Back daily review**: 3–5 minute session drawn from the learner's journal by a spaced-repetition scheduler; words the child starred as "difficult" come back sooner.
- Game modes (all visual, no timers by default):
  - *Sign → Picture* (watch sign, choose picture from 4).
  - *Print → Sign* (see word, choose the right sign video from 3 thumbnails).
  - *Fingerspell Catch* (watch fingerspelling, pick the printed word).
  - *Odd One Out* (four signs; which one doesn't belong to the category?).
  - *Memory Pairs* (sign clip ↔ picture card).
- Rewards: stars, a growing "sign garden" that visibly blooms with mastered words, and badges named after Deaf achievers. Streaks are gentle: missing a day pauses, never resets to zero shame.
- **Family Mode**: a parent profile sees "Meera's words this week," practises them with the Chain Card, and can mark "I learned it"; the child can switch to "Teach Mummy" mode, pick a word, and watch her parent sign it back (self-judged, thumbs up/down). Optional Hindi voice-over for the hearing parent.
- Local reminders: one gentle daily notification (visual, with vibration) at a parent-chosen time.
- Class leaderboards are **not** included; progress is personal. Friends can "share a sign" via Android share sheet only if a parent enables it.

**Technical specifications**

- Scheduler: FSRS (open-source Free Spaced Repetition Scheduler) algorithm ported to TypeScript and run on-device; parameters stored in MMKV.
- Notifications: notifee for local scheduled notifications (no push server).
- Animations: Lottie (lottie-react-native) for the garden and badges; Reanimated for card flips.
- Haptics: react-native-haptic-feedback for correct/incorrect cues (distinct patterns).

**Local data storage design**

- `review_state(profile_id, word_id, stability, difficulty, due_at, last_result, reps, lapses)`
- `quiz_history(profile_id, word_id, mode, correct, response_ms, ts)`
- `rewards(profile_id, stars, badges_json, garden_state_json)`
- `family_links(child_profile_id, parent_profile_id)` — both local to the same device
- Retention policy: raw `quiz_history` older than 180 days is summarised into per-word aggregates and deleted to limit data held about a child.

**Success metrics**

| Type | Metric | Target |
| --- | --- | --- |
| Learning | 30-day retention of reviewed words (delayed sign ↔ print test) | ≥ 70% |
| Learning | Vocabulary growth: words at "mastered" state per learner per month | ≥ 40 |
| Engagement | Learners completing Sign Back ≥ 4 days/week | ≥ 50% |
| Engagement | Families with an active parent profile | ≥ 30% of pilot |
| Technical | Review session load time | < 1 s |
| Technical | Scheduler compute per session | < 50 ms |
| Technical | Battery use per 10-minute session | < 3% on target device |

**Approval / review**

| Role | Name | Sign-off | Target date |
| --- | --- | --- | --- |
| Product Owner |  | ☐ | Month 6 |
| Lead Deaf Educator |  | ☐ | Month 6 |
| Child-safety & Privacy Lead |  | ☐ | Month 6 |
| UX Designer |  | ☐ | Month 6 |

### Phase 3 — "Chapter Packs & Story Signs" (Curriculum, Hindi, Sentences, Teacher Mode)

**Objective.** Cover whole NCERT Class 6 chapters with downloadable offline packs, add Hindi (Devanagari) scanning and sentence-level support, and give teachers a no-internet way to assign words.

**Functional scope**

- **Chapter packs** (Science, Social Science, English, Hindi, Mathematics): chapter word list, Chain Cards, a chapter quiz, and a 2–4 minute **Story Sign** video that explains the chapter's big idea in ISL.
  - The Story Sign is cut from the matching NCERT–ISLRTC e-content chapter video, or from an ISLRTC ISL book where one fits.
  - A chapter without suitable footage gets a new Deaf storyteller recording in Phase 5.
  - Example sentences for chapter words also come from the e-content where it has them.
- **Generated silent, captioned explanations for Classes 2–5 (Science, Social Science, EVS)** — extend `isharaar-explainers` beyond its initial Class 6–10 scope so younger learners also get short, captioned visual explanations alongside Story Signs and line-art lessons:
  - Widen the allowed class range from `6–10` to include **Classes 2–5** (`EXPLAINER_CLASSES` in `isharaar-content-pipeline/src/authoring/explainers/plan.ts`, `storyboardSchema` in `isharaar-explainers/src/storyboard/schema.ts`, `src/generate/cli.ts`, and `src/generate/prompt.ts`).
  - Expand `SUBJECTS` / `EXPLAINER_SUBJECTS` to include **`science`**, **`socialScience`**, and **`evs`** (in addition to `maths`, `physics`, `chemistry`, `biology`).
  - Add vetted primary-grade scene templates alongside `processLoop` (which already covers simple cycles like water cycle or plant growth) — e.g., simple labeled diagrams, timelines, or compare/sort steps — keeping code-verified inputs and **no free-form LLM drawing**. All generated storyboards remain `unreviewed` drafts until approved by the Deaf Content Review Board.
- **Pack manager**: download over Wi-Fi only (default), pause/resume, storage meter, delete by chapter, and an "auto-free space" limit (default 500 MB, user-adjustable).
- **Hindi scanning**: Devanagari OCR; Hindi lemmatisation via a curated dictionary (e.g., दौड़ रहा था → दौड़ना).
- **Sentence Mode**: tap a sentence to see the key content words chained in order, plus the ISL time marker (e.g., PAST) when the tense demands it; clearly labelled "word help," not a translation of the sentence.
- **Teacher Mode**: a teacher profile (PIN-protected) builds a word list from a chapter and shares it to students' phones by QR code — the QR contains only word IDs, not personal data, so it works offline.
- **Regional variant toggle**: where ISLRTC lists regional signs, show the Delhi/standard sign first and "other signs" as alternatives.

**Technical specifications**

- ML Kit Text Recognition v2 Devanagari model (bundled or Play-Services on-demand download, depending on size budget); Latin + Devanagari recognisers run alternately, not concurrently, on low-end devices.
- Downloads: react-native-blob-util or expo-file-system with resumable downloads and SHA-256 verification; static pack hosting on a CDN (e.g., Cloudflare R2/S3) with signed manifests. The server holds content only, never learner data.
- QR: react-native-vision-camera's code scanner for teacher lists.
- Lemmatiser: compromise (English) plus a custom Trie/dictionary for Hindi, running in JS on-device.

**Local data storage design**

- `packs(id, subject, chapter, version, size_bytes, sha256, installed_at, last_used_at)` (LRU eviction uses `last_used_at`)
- `chapter_words(pack_id, word_id, order)`, `stories(pack_id, video, duration, signer_id)`
- `assignments(id, source='qr', word_ids_json, received_at, profile_id)`
- `teacher_profile(pin_hash, class_label)` — hashed PIN only

**Success metrics**

| Type | Metric | Target |
| --- | --- | --- |
| Learning | Chapter vocabulary mastered before class test (pilot) | ≥ 60% of chapter words |
| Learning | Teacher-rated comprehension of chapter's big idea after Story Sign | ≥ 3.5 / 5 |
| Engagement | Story Sign videos watched to completion | ≥ 70% |
| Technical | Pack download success (incl. resume) | > 98% |
| Technical | Storage quota strictly maintained | 100% |
| Technical | Root-sign lemma hit rate on NCERT Class 6 text | > 92% |
| Technical | Lemmatisation time per token | < 20 ms |

**Approval / review**

| Role | Name | Sign-off | Target date |
| --- | --- | --- | --- |
| Product Owner |  | ☐ | Month 10 |
| Deaf Content Review Board chair |  | ☐ | Month 10 |
| Technical Lead |  | ☐ | Month 10 |
| Curriculum Lead (NCERT alignment) |  | ☐ | Month 10 |

### Phase 4 — "Practice Mirror" (On-Device Pose Feedback; Synthesis as Research Track)

**Objective.** Let students and parents practise producing signs with the front camera, with gentle on-device feedback — without sending any video off the phone.

**Functional scope**

- **Mirror Mode**: split screen — model signer (slow-motion available) on top, the learner's mirrored camera view below. Works with no AI at all (self-comparison), which is valuable on its own.
- **Handshape & location hints** (AI-assisted, opt-in): on-device landmark tracking highlights whether the learner's hand is in the right location (e.g., near chin vs chest) and whether both hands are used; shown as a friendly overlay, never a score of "wrong."
- **Sign Check (limited)**: for a curated set of 50–100 high-frequency, visually distinct signs, an on-device classifier gives a "looks right / try again" hint. Explicitly labelled as a helper, not a judge.
- **Research track (not shipped to children until validated)**: text → ISL gloss → pose → avatar pipelines, evaluated with Deaf reviewers for sentence-level help.

**Technical specifications**

- MediaPipe Holistic / Holistic Landmarker (543 landmarks: 33 pose, 468 face, 21 per hand) or the lighter Hand + Pose landmarkers on low-end devices, via MediaPipe Tasks for Android in a native module exposed to a VisionCamera frame processor.
- Classifier: pose-based sign recognition model (e.g., fine-tuned from AI4Bharat OpenHands checkpoints trained with INCLUDE data), converted to TFLite and run with react-native-fast-tflite (GPU delegate where available; NNAPI is deprecated on Android 15 and should not be relied on).
- Pose data handling: landmarks computed in memory per frame and discarded; no video or landmark recording is saved unless the learner explicitly records a practice clip, which stays in app-private storage.
- Research track tools: sign.mt / spoken-to-signed-translation (pose-format), SignWriting/HamNoSys representations; ISL data from iSign and CISLR under their licences.

**Local data storage design**

- `practice_attempts(profile_id, word_id, hint_result, ts)` — hint outcomes only, no media
- `practice_clips(profile_id, word_id, file_path, ts)` — optional, user-created, deletable, auto-expire after 30 days

**Success metrics**

| Type | Metric | Target |
| --- | --- | --- |
| Learning | Deaf-reviewer-rated sign production accuracy after 4 weeks of Mirror use | +25% vs baseline |
| Learning | Parent sign production (family pilot) | ≥ 20 signs rated understandable by child |
| Technical | Sign Check agreement with Deaf reviewers on curated set | ≥ 85% |
| Technical | Landmark inference frame rate on target device | ≥ 15 FPS |
| Technical | Media leaving the device | 0 bytes |

**Approval / review**

| Role | Name | Sign-off | Target date |
| --- | --- | --- | --- |
| Product Owner |  | ☐ | Month 15 |
| AI Architect |  | ☐ | Month 15 |
| Deaf Content Review Board chair |  | ☐ | Month 15 |
| Child-safety & Privacy Lead |  | ☐ | Month 15 |

**Educator's judgement on what changed from IsharaAR's Phase 4.** IsharaAR planned an on-device small language model producing ISL gloss and a 3D avatar as the main output. I have moved this to a research track. Children learn a language from fluent humans; current avatar and gloss pipelines are not accurate enough to teach from. Even a well-known commercial avatar app (Hand Talk) draws user complaints that its avatar "can't even sign basic colors or days of the week, all it does is fingerspell," and the open-source sign.mt pipeline is released under a non-commercial licence (CC BY-NC-SA 4.0). Avatars may later help with sentence-level "gist" for hearing adults, once Deaf reviewers validate them.

### Phase 5 — "Fill the Gaps & Go Public" (Original Recordings, Public Launch)

**Objective.** Record new content with Deaf signers for the gaps left after Phases 1–4, and release the app publicly.

**Functional scope**

- **Gap recordings**:
  - words, fingerspelling and example sentences that have no suitable existing clip, taken from the content gap report (section 9);
  - replacements for clips that failed the existing-content acceptance check.
- **Replacements for weak clips**: any existing clip the Review Board judges unsuitable is re-recorded or dropped before launch.
- **Original Story Signs**, recorded by Deaf storytellers, for chapters with no usable NCERT–ISLRTC footage.
- **"Meet a Deaf Achiever"** and **Career corner** micro-videos.
- **Custom concept pictures** where the open libraries have no good match.
- **Community contribution workflow** (section 9) opens for teachers and Deaf community members.
- **Public release** on the Play Store.

**Technical specifications**

- New recordings follow the video production specification in section 9. They go through the existing content pipeline: ingest, QC, transcode, Review Board and signed packs.
- The pack-build release gate checks Review Board approval, hashes and size budgets only.

**Success metrics**

| Type | Metric | Target |
| --- | --- | --- |
| Content | Shipped assets approved by the Review Board | 100% |
| Content | Starter and chapter words with an approved sign clip | ≥ 98% |
| Content | New recordings approved by the Review Board on first submission | ≥ 80% |

**Approval / review**

| Role | Name | Sign-off | Target date |
| --- | --- | --- | --- |
| Product Owner |  | ☐ | Month 18 |
| Deaf Content Review Board chair |  | ☐ | Month 18 |


## 8. Connected Features ("Online Plus")

Mobile data in India is among the cheapest in the world, so IsharaSetu should use it wherever it adds real teaching value — above all, live contact with fluent Deaf signers, which no offline feature can replace. The offline core stays, because cheap data does not fix the other constraints: a learner may only get a shared phone in the evening, many classrooms have no Wi-Fi or weak signal, low-storage phones cannot hold every video, and the scanner must answer in under a second. Connected features switch on when there is a network; the core never depends on them.

For scale: a 3-second word clip at this PRD's 480p specification is roughly 0.2–0.3 MB, so streaming even 100 words a day costs about 25 MB. Live signing video is the heavy item, at very roughly 0.5 GB per hour at 480p.

| Feature | Why it matters (educator's view) | Data use | Target phase |
| --- | --- | --- | --- |
| **Ask a Deaf Tutor** (live video) | Homework help in ISL from a vetted Deaf tutor, in small groups or with a teacher or parent present. A fluent signer can explain "photosynthesis" in two minutes; a word card never will. | High | Phase 3 |
| **Video homework with human feedback** | The learner records herself signing a word, sentence or chapter summary, and her teacher or a Deaf mentor replies with a short video. Production practice judged by a fluent human, not a model. | Medium | Phase 2 |
| **Full streaming library** | The whole ISLRTC dictionary, all NCERT–ISLRTC e-content, Story Signs and Deaf achiever videos stream on demand, well beyond what fits on the phone, with "save for offline" on any item. | Medium | Phase 2 |
| **Live Story Hour and quiz shows** | A weekly signed story or quiz by Deaf presenters, with in-app answers and reactions. It gives students something to look forward to and a community of signers beyond their class. | High (during events) | Phase 3 |
| **Family ISL classes** | Live online group classes for hearing parents taught by Deaf instructors, with replays, built around the words in their child's journal. | High | Phase 3 |
| **Cloud sync and teacher dashboard** | Progress survives a broken or shared phone and carries over to a school tablet; teachers see class mastery, assign homework and send signed announcements without QR codes. | Low | Phase 2 (sync), Phase 3 (dashboard) |
| **Class Sign Wall** | A closed, teacher-moderated class space for short sign videos (sign of the day, mini-stories). Seeing classmates sign is one of the strongest motivators I know. | Medium | Phase 3 |
| **Cloud AI boost** | Larger server-side models for Sign Check, and whole-page scanning (photograph a page to get a chapter word list with signs). On-device models remain the fallback. | Medium | Phase 4 |
| **Career corner** | Deaf professionals signing about jobs, vocational courses and exams — especially relevant for older learners like Meera. | Medium | Phase 5 (needs new recordings) |

These features sit on top of each phase's offline scope in section 7.

### Safeguarding for live and shared video

Live video and shared clips bring real risk to children, so these rules are release blockers, not nice-to-haves:

- No one-to-one video between an adult and a learner under 18 unless a teacher or parent is present in the session; tutoring runs in small groups by default.
- Tutors, mentors and presenters are vetted (police verification, references, safeguarding training) and contracted, and they use in-app calling only — no phone numbers or outside apps.
- Tutoring sessions are recorded, kept for a short fixed period (for example 30 days) for safeguarding review only, then deleted; learners and parents are told this before the first call.
- Every call and post has a report button that reaches a named safeguarding lead, with escalation that follows the POCSO Act 2012 reporting duty.
- The Class Sign Wall is closed to one class, every post is approved by the teacher, and there are no private messages, public profiles or comments from outside the class.
- Uploaded learner videos are encrypted, visible only to the assigned teacher or mentor, and deleted automatically after 90 days unless the learner saves them.

### Architecture: offline core, online plus

A backend does not replace React Native: React Native stays the app framework either way, and the real choice is where the logic and data live. An online-first design, where the app fetches most things from servers, is genuinely easier in several ways:

- Content updates, corrections and new signs go live without an app release.
- The full dictionary and e-content are available without filling a low-storage phone.
- Heavier AI models run on servers instead of struggling on 2–3 GB phones.
- Progress follows the learner across devices, and teacher dashboards come almost for free.
- Learning outcomes can be measured across the pilot (with consent), which funders will ask for.

It is harder or riskier in others:

- Scan-to-sign speed depends on the network: an uncached word takes several hundred milliseconds or more on 4G instead of under 150 ms, and nothing works in a classroom without signal.
- Server, video-delivery and tutor costs recur every month.
- Holding children's data on servers makes the publisher a Data Fiduciary under the DPDP Act, with verifiable parental consent, security and breach-notification duties (see section 11).

Recommendation: keep the hybrid below. It keeps what must be instant or always available on the phone and puts everything large, live or shared on the backend.

| Component | Runs where | Why |
| --- | --- | --- |
| Camera scanner and OCR | On device | Must respond in under 150 ms |
| Chain Cards for starter words, journal words and downloaded chapters | On device (cached) | Works in class without signal |
| Journal, spaced-repetition review, games | On device, synced if switched on | The daily habit must never fail |
| Full dictionary, e-content, Story Signs | Backend + CDN, streamed and cached | Too large for low-storage phones; updated centrally |
| Tutor calls, Story Hour, family classes | Backend (live video service) | Online by nature |
| Video homework, Class Sign Wall | Backend storage with moderation | Needs a human reviewer on the other end |
| Sync, teacher dashboard | Backend database | Cross-device by nature |
| Cloud AI boost | Backend GPU | Larger models, with on-device fallback |

If the pilot school has reliable connectivity, Phase 1 itself gets simpler with a backend: bundle only a small set (about 50 words plus fingerspelling) and stream and cache every other sign on first view, instead of curating and shipping 200 words inside the app.

Suggested backend stack, chosen so a small team does not build servers from scratch:

- **Backend-as-a-service:** Supabase (open-source Postgres, auth and file storage, hosted in a Mumbai region or self-hosted) or Firebase (Mumbai region).
- **Offline sync:** PowerSync to keep the on-device SQLite database and the cloud Postgres copy in step, instead of writing custom sync code.
- **Video on demand:** Cloudflare Stream or Mux for adaptive-bitrate (HLS) streaming, played by react-native-video; Cloudflare R2 behind a CDN for plain MP4 chapter packs.
- **Live video:** LiveKit (open-source WebRTC with a React Native SDK) or 100ms (an Indian provider with a React Native SDK), configured for at least 25 fps so signing stays legible.
- **Hosting region:** learner data stays in an Indian region.

### Keeping data use in the learner's control

Even when data is cheap, the phone and the plan are often shared. Large downloads default to Wi-Fi, a data-saver setting streams at 480p, the app shows the size before any download, and a parent or adult learner can set a daily data limit. When there is no network, connected features show a clear "needs internet" icon and the offline core carries on.

## 9. Content Strategy

The strategy is **existing content first, new recordings last.** A large amount of ISL video made by Deaf signers already exists, above all ISLRTC's dictionary and the NCERT–ISLRTC e-content. Using as much of it as possible gives learners more signs, more signers and more chapters than a small team could record. It also means the product is tested and refined with real content from the start. New recordings are kept for the gaps that remain at the end (Phase 5).

### Development-phase content policy

- **Licences are not a gate.** Existing content is used as it is, in development builds, pilots, shared test APKs and public releases alike. No build or pack is refused because of a licence.
- **Get content through each source's own channels.** Use official downloads, the sources' own sites and apps, DIKSHA, and dataset repositories. Do not bypass logins, DRM or other technical protections. Respect each site's terms and rate limits.
- **Track where everything came from.** Every asset records its source, origin URL and signer credit. The content pipeline's provenance report lists where each asset came from. It is a record, not a gate.
- **Credit signers from day one.** Each Chain Card shows the signer's name and source, even in development builds, so credits are right from the start.

### Sources

| Source | What it provides | Use in IsharaSetu | Status in development | Needed before going public |
| --- | --- | --- | --- | --- |
| **ISLRTC ISL Dictionary**: 10,000 terms in the third edition (Feb 2021), up from 3,000 (Mar 2018) and 6,000 (Feb 2019); includes regional signs | Word signs by Deaf signers, English and Hindi terms, regional variants, fingerspelling alphabet and numbers | Backbone vocabulary for the starter pack, Browse, chapter packs and the regional variant toggle | Used, `dev-only` | Formal written licence or MoU for offline, in-app redistribution |
| **ISLRTC September 2025 additions**: 3,189 ISL e-content videos, 100 STEM terms | Subject terms and e-content | Priority source for Class 6 science vocabulary | Used | Same source as the dictionary |
| **NCERT–ISLRTC ISL e-content**: NCERT textbooks in ISL for Classes I–VI, on DIKSHA and PM eVidya | Chapter videos in ISL | Chapter packs, Story Signs, example sentences | Used; each item's source is recorded | Items under a suitable Creative Commons licence can ship with attribution; others need NCERT/ISLRTC permission |
| **ISLRTC ISL editions of National Book Trust titles**: 18 titles, 2025 | Signed stories | Story Signs and reading for fun | Used | Source: ISLRTC/NBT |
| **Research datasets**: INCLUDE, CISLR, ISL-CSLRT, iSign | Many signers per word, sentence videos | Training and testing Sign Check (Phase 4); temporary stand-ins for missing words during development | Used; source recorded per dataset | Stand-ins and model work only; words that rely on them go on the Phase 5 recording list |
| **Open picture libraries**: ARASAAC, OpenMoji, Mulberry Symbols | Pictograms for concrete and abstract words | Concept pictures, Browse category icons | Used; source recorded | Shown with the credit each library asks for |
| **NCERT textbook illustrations** | Pictures that match the learner's own textbook | Concept pictures for chapter terms | Used | Replace with open or custom pictures where they do not fit |
| **Original recordings with Deaf signers** (Phase 5) | Gap words, Story Signs, Deaf achiever and career videos, custom pictures | Anything the sources above cannot cover | Not started | Deaf signers are paid, credited on screen and keep moral rights; content released under CC BY-SA 4.0 where possible so schools can reuse it |

### Using existing clips

- **Acceptance check.** An existing clip can be used if the sign is complete, the hands and face are clearly visible, and the frame rate is at least 25 fps. Borderline clips are allowed during development but are marked for replacement in Phase 5.
- **Allowed changes.** Trimming the start and end, cropping to the signer, and transcoding to the delivery format (480p H.264). Never cut inside a sign, change its speed, mirror it in the file (mirroring is a playback option), or place captions over the hands.
- **Keep every signer.** Where the sources show the same word signed by different people or in different regions, keep the alternatives. Learners then see more than one signer, and the regional toggle has content.
- **Content gap report.** The pipeline lists every starter and chapter word with no approved clip, plus the clips that failed the acceptance check. This list sets the scope of Phase 5.

**Video production specification (new recordings in Phase 5)**

- Frame rate ≥ 25 fps (the ITU-T Q.26/16 recommendation cited in the literature is at least 25 fps and 100 kbps for sign language video; ITU-T H-Series Supplement 1 describes > 20 fps as good usability and necessary for fingerspelling). Record at 30 fps; deliver 480p H.264 at \~500–800 kbps for word clips.
- Framing: from above the head to the waist, with elbow reach on both sides, so handshapes, movement and facial grammar (non-manual markers) are all visible.
- Plain, contrasting background; signer's clothing contrasts with skin; even front lighting; no captions over the hands.
- Each word: sign (2–4 s), fingerspelling, and one example sentence in ISL. The example sentence comes from existing e-content in Phase 3 where available, and is otherwise recorded in Phase 5.

**Regional variation.** ISL varies by region, and some Deaf leaders (e.g., Sibaji Panda) have argued that standardisation is unnecessary and that variation is not a problem within the Deaf community. The app therefore labels the ISLRTC sign as "standard," shows regional alternatives where available, and lets a school set its default variant. Delhi is the pilot region.

**Quality review.** A Deaf Content Review Board (minimum three Deaf ISL experts, at least one teacher of the deaf) approves every sign, picture and Story Sign; each record in `words` stores `reviewer_id` and `version`. Hearing staff never approve sign content alone. This applies to existing content too. The Board chooses which existing clip represents each word and checks that it suits children, so reusing content never skips Deaf review.

**Community contribution (opens in Phase 5).** Teachers and Deaf community members can submit missing words through a separate, adult-only contributor workflow (outside the child app); submissions enter the review queue, and approved signs ship in the next pack update.

## 10. Accessibility and UX Requirements

- No information conveyed by sound alone; all alerts visual + vibration.
- Icon-first navigation with at most one or two words per label; pictures for every category.
- Tap targets ≥ 48 × 48 dp; primary actions in the lower half of the screen for one-handed use.
- Sign video always large (≥ 60% of screen width) and never covered by UI; speed control (0.5×–1×), loop, frame-step, mirror.
- Calm screens: no animated elements at the screen edges during sign playback (peripheral attention); one task per screen.
- Captions/print always available but secondary; Hindi and English toggles.
- High-contrast mode and scalable text; supports Android TalkBack for deafblind or low-vision users where feasible.
- Consistent, predictable layouts; celebration animations are short (< 2 s) and skippable.
- Deaf-led usability tests with children at each phase.

## 11. Privacy and Safety for Minors and Adult Learners

- **Local-first by default.** Unless connected features are switched on, all learner profiles, journals, review states and quiz history live only on the device in an encrypted SQLite database, with no accounts or cloud profiles. The one exception, once it is switched on, is an adult's own Google sign-in, saved online only if that adult agrees (section 15). The app never includes analytics SDKs that collect identifiers, and never shows ads.
- **DPDP Act 2023 and DPDP Rules 2025.** The Act treats everyone under 18 as a child. The DPDP Rules were notified on 13 November 2025; Rule 10 requires verifiable parental consent before processing a child's personal data, and the Act prohibits tracking, behavioural monitoring and targeted advertising directed at children. Core obligations apply from May 2027 (a date computed by commentators from the 18-month commencement clause; confirm with counsel). In the offline core, because IsharaSetu processes learner data only on the device and the publisher never receives it, the publisher may not be acting as a Data Fiduciary for that data — but we design as if the Rules apply: an age-band step when each profile is created, a parent-facing consent screen for any learner under 18, clear plain-language notice, one-tap "delete this profile," and no data collection that would need Rule 10 identity verification.
- **Adult learners (18+).** Some students, like Meera, enrol as adults. An adult consents for herself; a parent or teacher cannot consent on her behalf (consistent with the RPwD Act 2016's recognition of equal legal capacity). When a profile is created, the learner or teacher picks an age band (under 18 / 18 or older); if the age is uncertain, the profile is treated as under 18 until confirmed, and no ID documents are collected. For adults, the consent notice is a short ISL video by a Deaf signer, with the same three points in simple Hindi/English text and pictures: what is saved, that it stays on this phone, and how to delete it. The learner confirms with a large "I agree" button after the video. She may ask a trusted person to help explain, but the decision is hers. Her profile can have its own PIN, a family member's Family Mode profile sees her weekly words only if she allows it, and she can withdraw consent or delete the profile at any time.
- **Opt-in, aggregate-only telemetry** (crash reports and anonymous feature counts) only after consent from a parent (for learners under 18) or from the learner (for adults), with no learner identifiers; can be switched off at any time.
- **When connected features are switched on.** Cloud sync, tutoring, video homework and the Class Sign Wall are off by default and are switched on by a parent (for learners under 18) or by the learner (for adults), each with its own plain notice in ISL, Hindi and English. From that point the publisher is a Data Fiduciary for the synced data, so Rule 10's verifiable parental consent applies in full for under-18 learners. That means checking the parent's identity (for example through a government-backed token such as DigiLocker), which is a real cost and an extra step to plan for. The Rules include some exemptions for educational institutions; whether they cover an app run by a publisher rather than by the school needs legal advice. Synced data is limited to learning progress, hosted in India, encrypted, and deleted when the account is closed.
- **Camera safety.** Frames are processed in memory; nothing is saved or uploaded unless the learner explicitly records a practice clip or sends a video homework clip to a teacher.
- **Shared devices.** Profiles protected by picture choice; teacher and parent modes behind a PIN; child cannot access settings, downloads or sharing.
- **RPwD Act 2016 alignment.** The product supports the Act's intent of promoting sign language and accessible education; schools can use it as an accessible learning resource.

## 12. Non-Functional Requirements

| Area | Requirement |
| --- | --- |
| Target devices | Android 8.0+ (API 26), 2 GB RAM minimum, 3 GB recommended; must run on devices with 32 GB storage and < 2 GB free |
| App size | ≤ 80 MB initial download; each chapter pack ≤ 40 MB |
| Offline | 100% of core learning features (scan, downloaded word cards, journal, review) offline after install/pack download; connected features show a clear "needs internet" state |
| Performance | Cold start < 3 s on target device; scanner ≥ 24 FPS preview |
| Battery | Scanner auto-pauses after 60 s of no tap; OCR throttled to \~5 recognitions/sec |
| Reliability | Crash-free sessions > 99.5%; database migrations tested on upgrade |
| Security | SQLCipher-encrypted DB; PINs hashed; signed pack manifests |
| Content provenance | Every asset records its source and signer credit; pack builds check Review Board approval, hashes and size |
| Localisation | UI in Hindi and English; content in ISL |
| Maintainability | Open-source core under Apache 2.0 |
| Observability | On-device error log exportable by teacher for support (no auto-upload) |
| Connected video | Streamed sign video and live calls at ≥ 25 fps; adaptive bitrate (HLS) with a 480p data-saver option |
| Backend | Learner data hosted in an Indian region; content served from a CDN with Indian edge locations; a backend outage never blocks the offline core |

## 13. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| Existing clips vary in framing, background, speed or signer, so the app feels inconsistent | High | Medium | Acceptance check, Review Board curation, consistent trimming and transcoding, replacement list for Phase 5 |
| Too many words rely on research datasets that are not suitable as teaching clips | Medium | Medium | Use datasets for model work and temporary stand-ins only; the gap report shows how many words depend on them |
| Poor OCR on worn textbooks, low light | Medium | Medium | Torch toggle, "freeze frame" mode, browse-by-picture fallback |
| Low-end devices can't run camera + OCR + video smoothly | High | High | Bundled lightweight models, frame throttling, WebP fallback, device testing matrix in Delhi schools |
| AI sign feedback is wrong and discourages children | Medium | High | Limit to curated set, "hint" framing, Deaf-reviewer agreement ≥ 85% before release, easy opt-out |
| Regional sign disagreement | Medium | Medium | Show variants, school-level default, Deaf Review Board decisions documented |
| Gamification becomes addictive or shaming | Low | Medium | No leaderboards, gentle streaks, daily session cap suggestion |
| Library abandonment (e.g., OpenHands no longer maintained) | High | Low | Use OpenHands only as model/weights source; own the inference path via TFLite |
| DPDP interpretation changes | Medium | Medium | Local-only data, legal review before each phase |
| A child is harmed through live video or shared posts | Low | Very high | No unsupervised adult–child one-to-one calls, vetted tutors, short-term recordings, report button with POCSO-compliant escalation, teacher-approved posts |
| Video, server and tutor costs outgrow funding | Medium | High | Aggressive caching, R2/CDN for packs, capped free live hours, school licences or CSR funding for tutor time |
| Weak classroom signal makes online features unreliable | High | Medium | Offline core first; downloads over home or school Wi-Fi; clear "needs internet" states |

## 14. Open Questions

1. Which Class 6 textbooks does the pilot school actually use in 2026–27 (new NCERT editions change vocabulary)?
2. Should Phase 1 ship iOS at all, given the target users' devices?
3. How should the app handle students who use home signs or regional signs not in the dictionary?
4. What evaluation design (pre/post with a comparison class) will the school and an academic partner accept for learning metrics?
5. Is the publisher a Data Fiduciary under DPDP for purely on-device data? (Legal opinion needed.)
6. What is the sustainable funding model — CSR, government procurement, or school licences — given the no-ads commitment?
7. How will Deaf tutor hours be funded and scheduled, and who employs and vets the tutors?
8. Do the DPDP Rules' exemptions for educational institutions cover a publisher-run app used by schools, and which parental identity check is least burdensome for families?

## 15. Implemented

What has been built, newest first. Details are in the linked documents.

- **2026-12-31 — Optional online record of an adult's Google sign-in (built, switched off).** After a parent or teacher signs in with Google, the app asks whether that sign-in may be saved on our server. It saves the Google id and email, the role, the notice agreed to, a random install id, the app and Android version, and the language. It saves nothing about a learner, and learners are never asked. The app sends it in the background and tries again later, so no screen waits. The Parent Area shows the state, asks adults who signed in earlier, and deletes the online record. The server can also delete an account after an email request. Nothing is sent until the owner completes the switch-on steps below. See `isharaar-mobile/docs/plans/2026-12-31-account-sign-in-sync.md` and `isharaar-mobile/docs/onboarding.md`, section 7.

## 16. To-Do and Improvements

- **Switch on sign-in records (owner).** In this order: sign ADR-0002 and get the legal check, deploy the server, publish the privacy and deletion pages, update the Play Data safety form, then set the server address and ship a build (W-12 in the plan above).
- **Publish the current privacy page in any case.** On 2026-12-31 the live page was dated 9 November 2026 and did not mention Cloudflare, which released builds use for sign videos.
- **Check the new Hindi text** (`signInSync.*` and the consent notice) with a fluent reader before switching on.
- **Host the account API in India** before the full account (PIN, parent details, learner records, teacher profiles) is switched on. The present server is in Singapore (ADR-0002).
- **Limit what the Singapore server accepts.** The app sends only sign-in records, but the server still has the routes for the full account. Consider a server setting that switches them off there.
- **Adult learners who sign in themselves** are asked in the Parent Area whether they are a parent or a teacher, and neither fits. Decide whether to hide the question from them or to add a third choice.
- **Purge accounts marked for deletion.** `DELETE /v1/me` only schedules a full account for deletion and no job erases it. Needed before the full account is switched on.
- **Three server tests fail on `main`:** `auth.test.ts` (`suspended` status), `connection.test.ts` (pool error listener) and `tutors.test.ts` (cancelled deletion).
- **Database backups.** The free database plan has none to rely on. If backups are added, the privacy policy must say how long a deleted record stays in them.

## Appendix A — Tools, Repositories and Datasets

| Item | What it is | Use in IsharaSetu | Status |
| --- | --- | --- | --- |
| ISLRTC ISL Dictionary (3rd ed., 10,000 terms) | Official ISL video dictionary with English/Hindi terms, incl. regional signs | Core vocabulary (used in development) | Government content; source recorded |
| Sign Learn (ISLRTC app) | Official dictionary app, Android/iOS | Reference/benchmark | Proprietary; reviews report playback issues |
| NCERT–ISLRTC ISL e-content (DIKSHA) | ISL versions of NCERT textbooks, Classes I–VI | Chapter packs / Story Signs | DIKSHA items; source recorded per item |
| ISLRTC ISL editions of NBT books (2025) | 18 National Book Trust titles in ISL | Story Signs, signed stories | Source recorded |
| ARASAAC | Large pictogram library used in AAC | Concept pictures | CC BY-NC-SA 4.0 |
| OpenMoji | Open-source emoji and icon set | Concept pictures, category icons | CC BY-SA 4.0 |
| Mulberry Symbols | Open symbol set for communication aids | Concept pictures | CC BY-SA |
| INCLUDE / INCLUDE-50 (AI4Bharat, ACM MM 2020) | 4,287 videos, 263 word signs, 15 categories, 7 signers; best model 94.5% on INCLUDE-50, 85.6% on INCLUDE | Training/evaluating Sign Check | Public on Zenodo; check terms |
| OpenHands (AI4Bharat) | Pose-based sign recognition toolkit, checkpoints for 6 sign languages incl. ISL, Indian-SL pretraining data | Starting weights for Sign Check | Apache 2.0; no longer actively maintained |
| CISLR (EMNLP 2022) | \~4,765 words, 7,050 videos, 71 signers | Research/one-shot recognition | Data-use agreement needed |
| ISL-CSLRT | 100 sentences, 700 videos | Sentence research | Research use |
| iSign (ACL Findings 2024) | 118K+ ISL video–sentence pairs; tasks incl. SignVideo2Text, Text2Pose | Research track | Research use |
| MediaPipe Holistic / Tasks | 543 landmarks (33 pose, 468 face, 21 per hand), on-device Android/iOS | Mirror hints, Sign Check input | Apache 2.0 |
| sign.mt / spoken-to-signed-translation | Text → gloss → pose → video pipeline; pose-format | Research track only | sign.mt CC BY-NC-SA 4.0 (non-commercial) |
| SignWriting, HamNoSys, SiGML/JASigning | Sign notation and avatar systems | Research track | Various |
| react-native-vision-camera | Camera with frame processors | Scanner, Mirror, QR | MIT; actively maintained |
| Google ML Kit Text Recognition v2 | On-device OCR for Latin and Devanagari; API 21+ | Scanner | Free, proprietary SDK; bundled (larger) or unbundled |
| react-native-fast-tflite | TFLite with GPU delegate in RN | Sign Check inference | MIT; maintained by Margelo |
| onnxruntime-react-native | ONNX inference | Alternative inference path | MIT |
| op-sqlite | JSI SQLite, SQLCipher support, KV store | Local database | MIT; actively maintained |
| react-native-mmkv | Fast synchronous key-value store | Settings, current profile | MIT |
| WatermelonDB | Reactive DB on SQLite | Considered; not chosen (simpler direct SQLite preferred) | MIT |
| react-native-video | Video playback (ExoPlayer) | Sign clips | MIT |
| lottie-react-native, react-native-reanimated | Animations | Rewards, card transitions | MIT / MIT |
| react-native-blob-util / expo-file-system | File downloads with resume | Pack manager | MIT |
| notifee | Local notifications | Daily reminder | Apache 2.0 |
| react-native-haptic-feedback | Haptics | Feedback cues | MIT |
| FSRS (open-spaced-repetition) | Spaced-repetition scheduling algorithm | Sign Back review | MIT |
| compromise | English NLP/lemmatisation in JS | Lemma fallback | MIT |
| Supabase | Open-source Postgres, auth and storage backend; Mumbai region or self-hosted | Accounts, sync target, teacher dashboard, video homework storage | Apache 2.0 core; hosted plans |
| PowerSync | Sync engine between on-device SQLite and Postgres, with a React Native SDK | Offline-first cloud sync | Open-source SDKs; hosted or self-hosted service (check licence) |
| LiveKit | Open-source WebRTC video server with a React Native SDK | Tutor calls, Story Hour, family classes | Apache 2.0; hosted cloud available |
| 100ms | Indian live-video platform with a React Native SDK | Alternative for live video | Proprietary SaaS |
| Cloudflare Stream / Mux; Cloudflare R2 | Adaptive-bitrate video hosting; object storage without egress fees | Streaming library; chapter pack hosting | Proprietary SaaS |

## Appendix B — Competitive Gap Summary

| App | Strength | Gap IsharaSetu fills |
| --- | --- | --- |
| Sign Learn (ISLRTC) | Official 10,000-word ISL dictionary, Hindi/English search | No lessons, practice or memory loop; playback issues; not offline-first |
| Talking Hands (India) | Works offline; alphabets, numbers, common sentences | Not updated since 2019; ads; static images for some letters |
| DEF-ISL (Deaf Enabled Foundation) | Claims 50,000+ signs and phrases (publisher figure) | No documented lessons, quizzes or textbook link |
| Hand Talk | Avatar translation, 38,000+ words, speed control, 360° view | Not ISL; avatar criticised for fingerspelling basic words |
| Lingvano | Deaf teachers, Sign Mirror practice, structured course | No ISL; subscription cost (\~$17.99/month) |
| The ASL App | Native signers, speed control and slow-motion | No ISL; phrasebook style, no production feedback |
| SignSchool | Thousands of signs, games, fingerspelling game | No ISL; no offline access |
