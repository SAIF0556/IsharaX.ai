/**
 * Caption-driven timing for silent video. There is no audio to sync to, so a scene lasts as long
 * as a learner needs to read the caption and look at the picture.
 *
 * READING_WPS and the floor/pad values are starting assumptions to tune with real learners; they
 * are deliberately slow (PRD section 5: short visual chunks, no rushing).
 */
import { wordCount, type ResolvedStoryboard } from './verify/storyboard.ts';

export const READING_WPS = 2;
export const MIN_SCENE_MS = 4000;
export const PAD_MS = 1500;
/** How long a learner gets to study the finished picture after its animation ends. */
export const HOLD_MS = 3000;
/** Frames between highlighted steps in a process loop (shared with the renderer). */
export const PROCESS_STEP_FRAMES = 24;

/**
 * When each scene's animation finishes. These mirror the frame numbers in src/render/scenes;
 * change them together.
 */
export function animationMs(scene: ResolvedStoryboard['scenes'][number]): number {
  switch (scene.kind) {
    case 'pythagoras':
      return 4200; // equation line fades in at frames 100-124
    case 'chemEquation':
      return 4000; // atom table fades in at frames 90-120
    case 'physicsLaw':
      return 4000; // result appears at frames 100-118
    case 'processLoop':
      return Math.round(
        ((scene.steps.length * 10 + 14 + scene.steps.length * PROCESS_STEP_FRAMES) / 30) * 1000,
      );
  }
}

export interface TimedScene {
  startMs: number;
  endMs: number;
}

export function timeline(sb: ResolvedStoryboard): TimedScene[] {
  let t = 0;
  return sb.scenes.map((s) => {
    const reading = Math.round((wordCount(s.caption) / READING_WPS) * 1000) + PAD_MS;
    const ms = Math.max(MIN_SCENE_MS, reading, animationMs(s) + HOLD_MS);
    const out = { startMs: t, endMs: t + ms };
    t += ms;
    return out;
  });
}

const pad = (n: number, w = 2) => String(n).padStart(w, '0');
const stamp = (ms: number) =>
  `${pad(Math.floor(ms / 3_600_000))}:${pad(Math.floor(ms / 60_000) % 60)}:${pad(Math.floor(ms / 1000) % 60)}.${pad(ms % 1000, 3)}`;

const escapeVtt = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function toWebVtt(sb: ResolvedStoryboard, times = timeline(sb)): string {
  const cues = sb.scenes.map(
    (s, i) => `${i + 1}\n${stamp(times[i]!.startMs)} --> ${stamp(times[i]!.endMs)}\n${escapeVtt(s.caption)}`,
  );
  return `WEBVTT\n\n${cues.join('\n\n')}\n`;
}
