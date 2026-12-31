/**
 * Who writes the weekly practice plan (AGENT-03 Part B, FRD routing order):
 * 1. a model on this phone (Gemini Nano through ML Kit GenAI / AICore), when the phone has one;
 * 2. the learner API (`POST /v1/study-help/parent-summary`), only when online study help is available;
 * 3. the template made from the counts, which always works.
 * Any failure or unusable answer moves on to the next step. The result says which step made it.
 */
import {
  cleanSummaryBullets,
  type ParentSummaryFn,
  type ParentSummaryRequest,
} from '@/features/online/studyHelp/parentSummaryClient';
import { templateSummary } from '@/features/parent/summaryTemplate';
import { errorField, log } from '@/lib/logger';

export type SummarySource = 'on-device' | 'online' | 'template';

export interface StudySummary {
  bullets: string[];
  source: SummarySource;
}

/** A model that runs on the phone itself: nothing leaves the device. */
export interface OnDeviceSummaryModel {
  /** Whether the model can run now on this phone. */
  isAvailable(): Promise<boolean>;
  /** Three bullets for the request. May throw; the answer is checked before it is used. */
  summarise(request: ParentSummaryRequest): Promise<string[]>;
}

/**
 * Gemini Nano via ML Kit GenAI (AICore) on supported Android phones. Not wired up yet: it needs a native
 * module (FRD Phase C). Until then it says it is unavailable, so the router moves on.
 */
export const geminiNanoSummary: OnDeviceSummaryModel = {
  isAvailable: async () => false,
  summarise: async () => {
    throw new Error('Gemini Nano is not available in this build');
  },
};

export interface SummaryRoute {
  onDevice: OnDeviceSummaryModel;
  /** The online call, or null when online study help cannot be used on this build or sign-in. */
  online: ParentSummaryFn | null;
  /** The last fallback; injectable for tests. */
  template?: (request: ParentSummaryRequest) => string[];
}

async function fromDevice(model: OnDeviceSummaryModel, request: ParentSummaryRequest): Promise<string[] | null> {
  try {
    if (!(await model.isAvailable())) {
      return null;
    }
    const bullets = cleanSummaryBullets(await model.summarise(request));
    if (!bullets) {
      log.info('parent_summary.on_device_unusable');
    }
    return bullets;
  } catch (error) {
    log.warn('parent_summary.on_device_failed', { error: errorField(error) });
    return null;
  }
}

async function fromServer(online: ParentSummaryFn, request: ParentSummaryRequest): Promise<string[] | null> {
  try {
    const outcome = await online(request);
    if (outcome.ok) {
      return outcome.result.bullets;
    }
    log.info('parent_summary.online_failed', { reason: outcome.reason });
    return null;
  } catch (error) {
    // The client maps failures itself; this only catches a bug, and the template still answers.
    log.warn('parent_summary.online_failed', { error: errorField(error) });
    return null;
  }
}

/** Runs the steps in order and returns the first usable plan. Never rejects. */
export async function routeStudySummary(request: ParentSummaryRequest, route: SummaryRoute): Promise<StudySummary> {
  const onDevice = await fromDevice(route.onDevice, request);
  if (onDevice) {
    return { bullets: onDevice, source: 'on-device' };
  }
  if (route.online) {
    const online = await fromServer(route.online, request);
    if (online) {
      return { bullets: online, source: 'online' };
    }
  }
  return { bullets: (route.template ?? templateSummary)(request), source: 'template' };
}
