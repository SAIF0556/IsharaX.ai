# Explainers: maths and science, silent and captioned

Turns a **storyboard** (JSON) into a short 480p video with captions. First scope: maths, physics,
chemistry and biology for Class 6-10 deaf learners.

    npm install
    npm test
    node src/cli.ts samples/pythagoras.json out    # → out/<id>.mp4, .vtt, .provenance.json

## Generating a storyboard with Claude

    export ANTHROPIC_API_KEY=...
    node src/generate/cli.ts --topic "Balancing equations" --subject chemistry --class 10 \
      --source-label "NCERT Science Class 10, ch. 1" --source-file chapter1.txt

The model (`claude-opus-5-5`) gets the source text and proposes a storyboard of inputs only. The
checker rejects anything invalid, unsourced or ungrounded and sends the exact reasons back for up
to three attempts. The cost of each run is printed. Output is written to `samples/generated/`.

Not yet exercised against the live API (no key was available when this was built); the tests use
a scripted stand-in client.

## How it stays correct without reviewers

**The model proposes, code computes.** A storyboard holds inputs only (side lengths, formulas,
given values). `src/verify/` computes every number shown on screen: the hypotenuse, balanced
coefficients (exact rational arithmetic), and the unknown in a physics law. Anything the model
adds beyond the schema, such as a stated answer, is dropped. Invalid storyboards render nothing
and list every problem.

This proves **factual correctness of the numbers**. It does not prove that captions read well for
a deaf learner, that a picture is clear, or that a _concept_ is explained well (biology has no
computable check; `processLoop` is labels only).

## Status: unreviewed, dev builds only

There is no Deaf Content Review Board yet (PRD section 9), so every output is stamped
`reviewStatus: "unreviewed"` with its release blockers (`src/release.ts`). Do not ship these in a
pilot or release build. The content pipeline cannot ingest them yet either: its ingest model is
word- and signer-centric, so a new asset kind would be needed.

## Scene templates

| Kind           | Subject          | Input                         |
| -------------- | ---------------- | ----------------------------- |
| `pythagoras`   | maths            | two legs                      |
| `chemEquation` | chemistry        | reactant and product formulas |
| `physicsLaw`   | physics          | law, unknown, given SI values |
| `processLoop`  | biology and more | 3-6 ordered step labels       |

## Tuning assumptions (see `src/timeline.ts`)

Reading speed (2 words/s), minimum scene length, and a 3 s hold on the finished picture are
starting guesses. Tune them with real learners.

## Rendering

Remotion renders in headless Chrome (downloaded on first run, about 94 MB). Remotion's licence has
a company-size threshold; check it before any commercial use. Output is a master (H.264 High,
full range); the content pipeline's transcode step normalises to the delivery spec.
