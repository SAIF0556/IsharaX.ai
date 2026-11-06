/**
 * The scenes the app can play, and how to find the one for a sentence. Scenes are authored or
 * extracted ahead of time and bundled; the phone never calls a model. A sentence without a scene
 * shows no picture.
 */
import extracted from '@/lineart/figure/extracted.json';
import { figureFrameAt, periodOf, cueIds as figureCueIds } from '@/lineart/figure/frame';
import { DOG_SCENES, RAM_SCENES, validateScene, type AnyScene } from '@/lineart/figure/schema';
import { sentenceKey } from '@/lineart/figure/sentenceKey';
import { TRANSFER_PERIOD, transferFrameAt } from '@/lineart/figure/stage';
import type { Frame } from '@/lineart/scene';

export { sentenceKey };

/**
 * Hand-written scenes first, then the ones the extraction job wrote to `extracted.json`. Every scene is
 * validated again here, and the first scene for a sentence wins, so a hand-written scene overrides the model's.
 */
export const PICTURE_SCENES: AnyScene[] = (() => {
  const seen = new Set<string>();
  const out: AnyScene[] = [];
  for (const raw of [...RAM_SCENES, ...DOG_SCENES, ...(extracted.scenes as unknown[])]) {
    const v = validateScene(raw);
    if (v.ok && !seen.has(sentenceKey(v.scene.text))) {
      seen.add(sentenceKey(v.scene.text));
      out.push(v.scene);
    }
  }
  return out;
})();

const BY_KEY = new Map(PICTURE_SCENES.map(s => [sentenceKey(s.text), s]));

export const sceneForSentence = (text: string): AnyScene | undefined => BY_KEY.get(sentenceKey(text));

const isTransfer = (s: AnyScene): s is Extract<AnyScene, { kind: 'transfer' }> => 'kind' in s && s.kind === 'transfer';

export const scenePeriod = (s: AnyScene): number => (isTransfer(s) ? TRANSFER_PERIOD : periodOf(s));
export const sceneFrameAt = (s: AnyScene, t: number): Frame => (isTransfer(s) ? transferFrameAt(s, t) : figureFrameAt(s, t));
export const sceneCueIds = (s: AnyScene): string[] =>
  isTransfer(s) ? [`action.${s.verb}`, 'path.to', `object.${s.object}`] : figureCueIds(s);
