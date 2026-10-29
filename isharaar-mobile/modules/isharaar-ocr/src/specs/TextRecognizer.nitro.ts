import type { HybridObject } from 'react-native-nitro-modules';
import type { Frame } from 'react-native-vision-camera';

/**
 * An axis-aligned rectangle in CAMERA SENSOR coordinates: the space shared by the Frame
 * (`Frame.convertFramePointToCameraPoint`) and the preview (`CameraRef.convertCameraPointToViewPoint`).
 * Using it keeps boxes aligned with the preview whatever the crop, aspect ratio or rotation.
 */
export interface OcrRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** One recognised word (ML Kit "element"); x/y/width/height are in camera sensor coordinates. */
export interface OcrWord {
  text: string;
  x: number;
  y: number;
  width: number;
  height: number;
  /** 0–1. ML Kit returns 0 when it has no score for the element. */
  confidence: number;
  /** Index of the ML Kit line this word belongs to (used by Sentence Mode, Phase 3). */
  lineIndex: number;
}

export interface OcrResult {
  words: OcrWord[];
  /** Wall-clock time spent inside ML Kit for this frame; -1 when the recogniser was shutting down. */
  latencyMs: number;
}

export interface TextRecognizer extends HybridObject<{ android: 'kotlin' }> {
  /**
   * Synchronously recognises text in `frame`. Call it from the frame-output worklet only.
   * Words whose centre is outside `roi` (sensor coordinates) are dropped natively so they
   * never cross to JS. Pass a zero-size `roi` to keep every word.
   */
  recognize(frame: Frame, roi: OcrRect): OcrResult;
}

export interface TextRecognizerFactory extends HybridObject<{ android: 'kotlin' }> {
  /** Bundled Latin model (`com.google.mlkit:text-recognition`), works offline on day one. */
  createLatinRecognizer(): TextRecognizer;
  /** Bundled Devanagari model (`com.google.mlkit:text-recognition-devanagari`), reads Hindi offline. It also reads embedded Latin text. */
  createDevanagariRecognizer(): TextRecognizer;
}
