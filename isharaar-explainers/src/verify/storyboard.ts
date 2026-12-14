/**
 * Turns a model-proposed storyboard into a resolved one where every number is computed by code,
 * or returns the reasons it cannot be trusted. This is the substitute for a human fact-check on
 * maths, physics and chemistry. It says nothing about whether the captions read well for a
 * deaf learner; that needs people (see releaseBlockers).
 */
import { storyboardSchema, type Scene, type Storyboard } from '../storyboard/schema.ts';
import { balance, parseFormula } from './chemistry.ts';
import { solvePhysics } from './physics.ts';
import { solvePythagoras } from './maths.ts';

export type ResolvedScene =
  | (Extract<Scene, { kind: 'pythagoras' }> & { result: ReturnType<typeof solvePythagoras> })
  | (Extract<Scene, { kind: 'chemEquation' }> & { coefficients: number[] })
  | (Extract<Scene, { kind: 'physicsLaw' }> & {
      result: Extract<ReturnType<typeof solvePhysics>, { ok: true }>;
    })
  | Extract<Scene, { kind: 'processLoop' }>;

export interface ResolvedStoryboard extends Omit<Storyboard, 'scenes'> {
  scenes: ResolvedScene[];
}

/** Subjects each scene kind may appear in, so a chemistry lesson cannot carry a physics scene by accident. */
const KIND_SUBJECTS: Record<Scene['kind'], Storyboard['subject'][]> = {
  pythagoras: ['maths'],
  chemEquation: ['chemistry'],
  physicsLaw: ['physics'],
  processLoop: ['biology', 'chemistry', 'physics'],
};

export const MAX_CAPTION_WORDS = 18;

export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;

function allowedCaptionNumbers(scene: Scene): number[] {
  switch (scene.kind) {
    case 'pythagoras':
      return [scene.a, scene.b];
    case 'physicsLaw':
      return Object.values(scene.given);
    case 'chemEquation':
    case 'processLoop':
      return [];
  }
}

/**
 * Extracts digit tokens from a caption that are not allowed scene inputs.
 * Note: number words (e.g. "six") are not caught by this check.
 */
function unexpectedCaptionNumbers(scene: Scene): string[] {
  let text = scene.caption;
  if (scene.kind === 'chemEquation') {
    for (const formula of [...scene.reactants, ...scene.products]) {
      text = text.split(formula).join(' ');
    }
    text = text.replace(/[A-Z][a-z]?\d+/g, ' ');
  }
  const allowed = allowedCaptionNumbers(scene);
  const matches = text.match(/\d+(?:\.\d+)?/g) ?? [];
  return matches.filter((tok) => !allowed.includes(Number(tok)));
}

export type VerifyResult = { ok: true; storyboard: ResolvedStoryboard } | { ok: false; problems: string[] };

export function verifyStoryboard(input: unknown): VerifyResult {
  const parsed = storyboardSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      problems: parsed.error.issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`),
    };
  }
  const sb = parsed.data;
  const problems: string[] = [];
  const scenes: ResolvedScene[] = [];

  sb.scenes.forEach((scene, i) => {
    const at = `scenes.${i} (${scene.kind})`;
    if (!KIND_SUBJECTS[scene.kind].includes(sb.subject)) {
      problems.push(`${at}: not allowed in a ${sb.subject} storyboard`);
    }
    if (wordCount(scene.caption) > MAX_CAPTION_WORDS) {
      problems.push(`${at}: caption has more than ${MAX_CAPTION_WORDS} words`);
    }
    const extraNumbers = unexpectedCaptionNumbers(scene);
    if (extraNumbers.length > 0) {
      problems.push(`${at}: caption contains ungrounded number(s): ${extraNumbers.join(', ')}`);
    }
    switch (scene.kind) {
      case 'pythagoras':
        scenes.push({ ...scene, result: solvePythagoras(scene.a, scene.b) });
        break;
      case 'chemEquation': {
        for (const f of [...scene.reactants, ...scene.products]) {
          try {
            parseFormula(f);
          } catch (e) {
            problems.push(`${at}: ${(e as Error).message}`);
          }
        }
        const b = balance(scene.reactants, scene.products);
        if (!b.ok) problems.push(`${at}: ${b.error}`);
        else scenes.push({ ...scene, coefficients: b.coefficients });
        break;
      }
      case 'physicsLaw': {
        const r = solvePhysics(scene.law, scene.solveFor, scene.given);
        if (!r.ok) problems.push(`${at}: ${r.error}`);
        else scenes.push({ ...scene, result: r });
        break;
      }
      case 'processLoop':
        scenes.push(scene);
        break;
    }
  });

  return problems.length ? { ok: false, problems } : { ok: true, storyboard: { ...sb, scenes } };
}
