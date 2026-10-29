/**
 * Camera frame → ML Kit → word boxes (Frontend Tech Doc FE-1.9).
 *
 * Frame thread (worklet): throttles by frame timestamp, runs the native recogniser
 * synchronously on the YUV frame, always disposes the frame. Frames never touch JS and are
 * never persisted. Only compact results (≤ 120 words, sensor coordinates) cross to JS, at
 * most ~5 times/s.
 *
 * JS thread: maps boxes onto the preview with the preview's own sensor→view transform,
 * smooths them with the IoU tracker, derives the OCR region of interest from what is
 * visible, and adapts the OCR interval from measured latency and thermal status.
 */
import { createDevanagariRecognizer, createLatinRecognizer, type OcrRect, type OcrResult } from '@isharaar/ocr';
import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { useFrameOutput, type CameraRef, type Frame } from 'react-native-vision-camera';
import { createSynchronizable, scheduleOnRN } from 'react-native-worklets';
import { createBoxTracker, type TrackedBox } from '@/features/scanner/boxTracker';
import { affineFromPoints, invertAffine, mapRect, type Affine, type Size } from '@/features/scanner/geometry';
import { chooseOcrInterval, OCR_INTERVAL_MS, pushLatency } from '@/features/scanner/ocrRate';
import type { ScanScript } from '@/lib/lemmatiser/script';
import { log } from '@/lib/logger';
import { getThermalStatus } from '@/lib/secure';

/** A word box in preview-view pixels. */
export type ViewBox = TrackedBox;

const NO_ROI: OcrRect = { x: 0, y: 0, width: 0, height: 0 };
/**
 * 4:3, like CameraX's default Preview, so OCR sees exactly the field of view the learner sees.
 * A 16:9 analysis stream covers a different part of the sensor than a 4:3 preview, and some
 * camera HALs scale rather than crop it, which skews boxes (seen on the emulator: ~15%).
 * 960×720 keeps ML Kit fast on 2 GB phones while staying readable for textbook print.
 */
const OCR_RESOLUTION = { width: 720, height: 960 };
const THERMAL_POLL_MS = 10_000;
// Android ImageInfo timestamps are nanoseconds.
const NS_PER_MS = 1_000_000;

/**
 * Sensor→view transform of the live preview. Recovered from the camera points under three
 * view corners: large spans keep it precise even if the sensor space uses pixel units.
 */
function sensorToView(camera: CameraRef, view: Size): Affine | null {
  try {
    const src = [
      { x: 0, y: 0 },
      { x: view.width, y: 0 },
      { x: 0, y: view.height },
    ] as const;
    const dst = [
      camera.convertViewPointToCameraPoint(src[0]),
      camera.convertViewPointToCameraPoint(src[1]),
      camera.convertViewPointToCameraPoint(src[2]),
    ] as const;
    return invertAffine(affineFromPoints(src, dst));
  } catch {
    return null; // Preview not ready yet.
  }
}

export function useOcrFrameOutput(
  viewSize: Size | null,
  enabled: boolean,
  camera: RefObject<CameraRef | null>,
  script: ScanScript = 'latin',
) {
  // One recogniser at a time: Latin and Devanagari alternate, never run together (low-end phones).
  const recognizer = useMemo(
    () => (script === 'devanagari' ? createDevanagariRecognizer() : createLatinRecognizer()),
    [script],
  );
  useEffect(() => () => recognizer.dispose(), [recognizer]);

  // Cross-thread state read by the frame worklet.
  const intervalMs = useMemo(() => createSynchronizable<number>(OCR_INTERVAL_MS.normal), []);
  const lastRunMs = useMemo(() => createSynchronizable<number>(0), []);
  const roi = useMemo(() => createSynchronizable<OcrRect>(NO_ROI), []);
  const active = useMemo(() => createSynchronizable<boolean>(true), []);

  const tracker = useMemo(() => createBoxTracker(), []);
  const latencies = useRef<number[]>([]);
  const thermal = useRef(0);
  const viewSizeRef = useRef(viewSize);
  viewSizeRef.current = viewSize;
  const [boxes, setBoxes] = useState<ViewBox[]>([]);

  useEffect(() => {
    active.setBlocking(enabled);
  }, [active, enabled]);

  useEffect(() => {
    const poll = () => {
      thermal.current = getThermalStatus();
    };
    poll();
    const timer = setInterval(poll, THERMAL_POLL_MS);
    return () => clearInterval(timer);
  }, []);

  const onResult = useCallback(
    (result: OcrResult) => {
      latencies.current = pushLatency(latencies.current, result.latencyMs);
      const nextInterval = chooseOcrInterval(latencies.current, thermal.current);
      if (nextInterval !== intervalMs.getDirty()) {
        intervalMs.setBlocking(nextInterval);
        log.info('ocr.interval_changed', { ms: nextInterval, thermal: thermal.current });
      }

      const view = viewSizeRef.current;
      const cam = camera.current;
      const toView = view && cam ? sensorToView(cam, view) : null;
      if (!view || !toView) {
        return;
      }
      // Only recognise what the learner can actually see on the preview.
      roi.setBlocking(mapRect(invertAffine(toView), { x: 0, y: 0, width: view.width, height: view.height }));

      const inView = result.words.map(w => ({ text: w.text, ...mapRect(toView, w) }));
      setBoxes([...tracker.update(inView)]);
    },
    [camera, intervalMs, roi, tracker],
  );

  const onFrame = useCallback(
    (frame: Frame) => {
      'worklet';
      const now = frame.timestamp / NS_PER_MS;
      if (!active.getDirty() || now - lastRunMs.getDirty() < intervalMs.getDirty()) {
        frame.dispose();
        return;
      }
      lastRunMs.setBlocking(now);
      try {
        const result = recognizer.recognize(frame, roi.getDirty());
        // latencyMs < 0: the recogniser is shutting down (scanner unmounting).
        if (result.latencyMs >= 0) {
          scheduleOnRN(onResult, result);
        }
      } catch {
        // A single failed frame is not worth surfacing; the next frame retries.
      } finally {
        frame.dispose();
      }
    },
    [active, intervalMs, lastRunMs, onResult, recognizer, roi],
  );

  const frameOutput = useFrameOutput({
    targetResolution: OCR_RESOLUTION,
    pixelFormat: 'yuv',
    dropFramesWhileBusy: true,
    onFrame,
    onFrameDropped: () => {},
  });

  const clear = useCallback(() => {
    tracker.reset();
    setBoxes([]);
  }, [tracker]);

  return { frameOutput, boxes, clear };
}
