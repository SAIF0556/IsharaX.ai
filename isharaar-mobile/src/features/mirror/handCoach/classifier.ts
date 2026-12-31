/**
 * Nearest-template handshape classifier for the fingerspelling coach (FRD AGENT-02).
 *
 * Templates are recorded samples (landmarks, as a detector produced them), loaded from a JSON file
 * and turned into feature vectors once. A frame is given the label of the closest template, with a
 * confidence that falls as it moves away from every template or as another letter gets as close.
 * Below the threshold the answer is `unknown`: the coach stays quiet rather than guess.
 *
 * Templates must come from real signing reviewed by Deaf ISL signers. Never write landmark values
 * for a letter by hand.
 */
import { featuresOfFrame, frameFeatures, vectorDistance } from '@/features/mirror/handCoach/geometry';
import { LANDMARKS_PER_HAND, type Hand, type HandFrame, type Handedness } from '@/features/mirror/handCoach/types';
import { spellableSymbols } from '@/features/chaincard/fingerspelling';

/** Label for "not sure". Reserved: no template may use it. */
export const UNKNOWN_LABEL = 'unknown';

/** FRD 3.9: a letter counts only at confidence 0.80 or more. */
export const DEFAULT_CONFIDENCE_THRESHOLD = 0.8;

/**
 * Feature distance at which a lone match drops to 50% confidence. A starting value for the
 * weighted features in geometry.ts; tune it with real recordings.
 */
export const DEFAULT_MATCH_RADIUS = 0.5;

export const TEMPLATE_FILE_VERSION = 1;

/** Lowercase letter, digit, or a handshape name such as `flat-b`. */
const LABEL_PATTERN = /^[a-z0-9][a-z0-9_-]*$/;

/** A template as stored in the JSON file: one recorded sample of one letter. */
export interface TemplateSampleJson {
  label: string;
  /** Recorded signer's dominant hand. Default right. */
  dominantHand?: Handedness;
  mirrored?: boolean;
  aspectRatio?: number;
  /** 1 or 2 hands, each with 21 `[x, y, z]` landmarks. */
  hands: { handedness: Handedness; landmarks: [number, number, number][] }[];
}

export interface TemplateFileJson {
  version: number;
  templates: TemplateSampleJson[];
}

export interface CompiledTemplate {
  readonly label: string;
  readonly handCount: 1 | 2;
  readonly vector: readonly number[];
}

export class TemplateFileError extends Error {
  override name = 'TemplateFileError';
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isHandedness(value: unknown): value is Handedness {
  return value === 'left' || value === 'right';
}

function parseHand(raw: unknown, where: string): Hand {
  if (!isRecord(raw) || !isHandedness(raw.handedness) || !Array.isArray(raw.landmarks)) {
    throw new TemplateFileError(`${where}: a hand needs "handedness" (left/right) and "landmarks"`);
  }
  if (raw.landmarks.length !== LANDMARKS_PER_HAND) {
    throw new TemplateFileError(`${where}: expected ${LANDMARKS_PER_HAND} landmarks, got ${raw.landmarks.length}`);
  }
  const landmarks = raw.landmarks.map((point: unknown, i) => {
    if (!Array.isArray(point) || point.length !== 3 || !point.every(v => typeof v === 'number' && Number.isFinite(v))) {
      throw new TemplateFileError(`${where}: landmark ${i} must be three finite numbers`);
    }
    const [x, y, z] = point as [number, number, number];
    return { x, y, z };
  });
  return { handedness: raw.handedness, landmarks, score: 1 };
}

function parseSample(raw: unknown, index: number): { label: string; hands: Hand[]; frame: Omit<HandFrame, 'hands' | 'timestamp'>; dominantHand: Handedness } {
  const where = `template ${index}`;
  if (!isRecord(raw)) {
    throw new TemplateFileError(`${where}: not an object`);
  }
  const { label, hands, dominantHand, mirrored, aspectRatio } = raw;
  if (typeof label !== 'string' || !LABEL_PATTERN.test(label) || label === UNKNOWN_LABEL) {
    throw new TemplateFileError(`${where}: label must be lowercase letters, digits, "-" or "_", and not "${UNKNOWN_LABEL}"`);
  }
  if (!Array.isArray(hands) || hands.length < 1 || hands.length > 2) {
    throw new TemplateFileError(`${where} (${label}): needs 1 or 2 hands`);
  }
  if (dominantHand !== undefined && !isHandedness(dominantHand)) {
    throw new TemplateFileError(`${where} (${label}): dominantHand must be left or right`);
  }
  if (mirrored !== undefined && typeof mirrored !== 'boolean') {
    throw new TemplateFileError(`${where} (${label}): mirrored must be true or false`);
  }
  if (aspectRatio !== undefined && !(typeof aspectRatio === 'number' && aspectRatio > 0 && Number.isFinite(aspectRatio))) {
    throw new TemplateFileError(`${where} (${label}): aspectRatio must be a positive number`);
  }
  return {
    label,
    hands: hands.map((hand: unknown, h) => parseHand(hand, `${where} (${label}) hand ${h}`)),
    frame: { mirrored, aspectRatio },
    dominantHand: dominantHand ?? 'right',
  };
}

/** Validates a template file and turns every sample into a feature vector. Throws `TemplateFileError`. */
export function compileTemplateFile(raw: unknown): CompiledTemplate[] {
  if (!isRecord(raw) || raw.version !== TEMPLATE_FILE_VERSION || !Array.isArray(raw.templates)) {
    throw new TemplateFileError(`Template file must have "version": ${TEMPLATE_FILE_VERSION} and a "templates" array`);
  }
  return raw.templates.map((entry: unknown, index) => {
    const sample = parseSample(entry, index);
    const features = frameFeatures(sample.hands, { ...sample.frame, dominantHand: sample.dominantHand });
    if (!features || features.handCount !== sample.hands.length) {
      throw new TemplateFileError(`template ${index} (${sample.label}): a hand has collapsed or unusable landmarks`);
    }
    return { label: sample.label, handCount: features.handCount, vector: features.vector };
  });
}

export interface Classification {
  /** The matched label, or `UNKNOWN_LABEL` below the threshold, with no hands, or with no templates. */
  label: string;
  /** Confidence for `nearest`, 0..1. */
  confidence: number;
  /** Closest label whatever its confidence; null when nothing could be compared. */
  nearest: string | null;
}

export interface ClassifierOptions {
  /** Default 0.8 (FRD 3.9). */
  threshold?: number;
  /** Default `DEFAULT_MATCH_RADIUS`. */
  matchRadius?: number;
  /** The learner's dominant hand. Default right. */
  dominantHand?: Handedness;
}

const NOTHING: Classification = { label: UNKNOWN_LABEL, confidence: 0, nearest: null };

/**
 * Turns per-label distances into a confidence for the closest label. Every label scores
 * exp(-4(d/R)²); a "none of these" score sits at distance R. So a lone exact match is ~98%, a
 * lone match at R is 50%, and two letters equally close share their confidence.
 */
function confidenceOf(best: number, rivals: readonly number[], radius: number): number {
  const score = (d: number) => Math.exp(-4 * (d / radius) ** 2);
  const none = score(radius);
  const total = rivals.reduce((sum, d) => sum + score(d), score(best) + none);
  return score(best) / total;
}

/** Classifies a detector frame against compiled templates. */
export function classifyFrame(
  frame: HandFrame,
  templates: readonly CompiledTemplate[],
  options: ClassifierOptions = {},
): Classification {
  const features = featuresOfFrame(frame, options.dominantHand ?? 'right');
  if (!features) {
    return NOTHING;
  }
  // Closest sample per label, among templates with the same number of hands.
  const closest = new Map<string, number>();
  for (const template of templates) {
    if (template.handCount !== features.handCount) {
      continue;
    }
    const d = vectorDistance(features.vector, template.vector);
    const previous = closest.get(template.label);
    if (previous === undefined || d < previous) {
      closest.set(template.label, d);
    }
  }
  let nearest: string | null = null;
  let best = Infinity;
  for (const [label, d] of closest) {
    if (d < best) {
      best = d;
      nearest = label;
    }
  }
  if (nearest === null) {
    return NOTHING;
  }
  const rivals = [...closest].filter(([label]) => label !== nearest).map(([, d]) => d);
  const confidence = confidenceOf(best, rivals, options.matchRadius ?? DEFAULT_MATCH_RADIUS);
  const threshold = options.threshold ?? DEFAULT_CONFIDENCE_THRESHOLD;
  return { label: confidence >= threshold ? nearest : UNKNOWN_LABEL, confidence, nearest };
}

/** Letters the coach would ask for in this word (a-z, 0-9, lowercase, in order). */
export function coachLetters(word: string): string[] {
  return spellableSymbols(word);
}

/**
 * True when the coach can watch every letter of this word. It never asks for a letter it has no
 * template for, so a partial template set coaches only the words it fully covers.
 */
export function canCoachWord(word: string, templates: readonly CompiledTemplate[]): boolean {
  const letters = coachLetters(word);
  if (letters.length === 0) {
    return false;
  }
  const known = new Set(templates.map(t => t.label));
  return letters.every(letter => known.has(letter));
}
