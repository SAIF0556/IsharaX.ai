# Fingerspelling clips (dev flavour)

The Chain Card spells a word by chaining one clip per letter/digit (`fs/a.mp4` … `fs/9.mp4`,
Frontend Tech Doc FE-1.8). This folder builds those clips from the official ISLRTC posters
"English Alphabets in Indian Sign Language" and "Numbers in Indian Sign Language"
(islrtc.nic.in → Awareness Material).

    scripts/fingerspelling/build.sh draw     # drawn on from the wrist upward (default)
    scripts/fingerspelling/build.sh poster   # official drawing eases in and holds

Output goes to `android/app/src/dev/assets/starter/fs/`, which only the `dev` flavour packages, so
the clips cannot reach a pilot or prod build. The generated media is git-ignored; rebuild with the
command above.

## Licence status: `dev-only`

The posters are owned by ISLRTC and state no licence, and both styles are derived from them. Per
PRD section 9 they are fine for development and must be licensed by ISLRTC (or replaced by clips
recorded with Deaf signers in Phase 5) before any pilot or public release. Credit: ISLRTC.

## Review

The posters show static handshapes; some letters use movement (e.g. J, Z are shown with arrows or
a path). The Deaf Content Review Board must approve every letter and digit before release.
