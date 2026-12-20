/**
 * Offline fingerspelling coach (FRD AGENT-02): the shapes every hand detector must produce.
 *
 * How landmarks are detected is not decided yet (a Kotlin MediaPipe module, react-native-fast-tflite
 * or something else). Whatever it is plugs in as a `HandLandmarkSource`; everything after that
 * (geometry, classifier, hold timer, session, UI) is plain TypeScript and needs no native code.
 *
 * Camera frames never reach this code: a source hands over 21 points per hand and nothing else.
 */

/** Landmarks per hand, in the MediaPipe Hand Landmarker order (see `LM`). */
export const LANDMARKS_PER_HAND = 21;

/** Landmark indices, MediaPipe Hand Landmarker order. */
export const LM = {
  WRIST: 0,
  THUMB_CMC: 1,
  THUMB_MCP: 2,
  THUMB_IP: 3,
  THUMB_TIP: 4,
  INDEX_MCP: 5,
  INDEX_PIP: 6,
  INDEX_DIP: 7,
  INDEX_TIP: 8,
  MIDDLE_MCP: 9,
  MIDDLE_PIP: 10,
  MIDDLE_DIP: 11,
  MIDDLE_TIP: 12,
  RING_MCP: 13,
  RING_PIP: 14,
  RING_DIP: 15,
  RING_TIP: 16,
  PINKY_MCP: 17,
  PINKY_PIP: 18,
  PINKY_DIP: 19,
  PINKY_TIP: 20,
} as const;

/**
 * One landmark. `x` and `y` are 0..1 across the image width and height (MediaPipe's normalised
 * landmarks). `z` is depth relative to the wrist, on roughly the same scale as `x`; smaller is
 * closer to the camera.
 */
export interface Landmark {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}

/** The learner's real hand, not the side of the picture it appears on. */
export type Handedness = 'left' | 'right';

export interface Hand {
  /** Exactly `LANDMARKS_PER_HAND` points. */
  readonly landmarks: readonly Landmark[];
  readonly handedness: Handedness;
  /** Detector confidence that this is a hand, 0..1. */
  readonly score: number;
}

/** One detector result. ISL fingerspelling is mostly two-handed, so a frame holds 0, 1 or 2 hands. */
export interface HandFrame {
  readonly hands: readonly Hand[];
  /** Milliseconds on a clock that only moves forward (frame time, not wall time). */
  readonly timestamp: number;
  /**
   * True when the landmarks were measured on a horizontally flipped (selfie) image. Handedness must
   * still be the learner's real hand either way; the geometry undoes the flip.
   */
  readonly mirrored?: boolean;
  /** Width divided by height of the image the landmarks were measured on. Default 1. */
  readonly aspectRatio?: number;
}

/**
 * Where a detector plugs in. The coach subscribes while the Mirror screen is focused and the learner
 * has the coach switched on, and unsubscribes otherwise.
 *
 * A source should start the camera analysis and load its model on the first subscriber, and stop
 * and free both when the last one leaves (FRD 3.10: release when not focused). Frames go to memory
 * only: never to disk, never off the phone.
 */
export interface HandLandmarkSource {
  /**
   * Starts sending frames to `onFrame` (about 10-15 per second is plenty; call it on the JS thread)
   * and returns the function that stops them. Throwing here, or calling `onError` later, turns the
   * coach off and the screen falls back to the plain mirror.
   */
  subscribe(onFrame: (frame: HandFrame) => void, onError: (error: unknown) => void): () => void;
}
