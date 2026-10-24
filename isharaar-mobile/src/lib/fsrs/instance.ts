import type { FSRS, FSRSParameters } from 'ts-fsrs';
import { settings } from '@/data/kv/settings';
import { createScheduler, defaultParams, FSRS_PARAMS_VERSION } from '@/lib/fsrs/scheduler';

let cached: FSRS | undefined;

/**
 * The app's scheduler. Parameters live in MMKV next to `fsrsParamsVersion` (FE-2.1). If the
 * stored version differs from the code's, the defaults for this version replace them; a
 * future ts-fsrs upgrade re-derives card state from quiz history before bumping the version.
 */
export function getScheduler(): FSRS {
  if (cached) {
    return cached;
  }
  let params: FSRSParameters | undefined;
  if (settings.getFsrsParamsVersion() === FSRS_PARAMS_VERSION) {
    try {
      const stored = settings.getFsrsParamsJson();
      params = stored ? defaultParams(JSON.parse(stored) as Partial<FSRSParameters>) : undefined;
    } catch {
      params = undefined;
    }
  }
  if (!params) {
    params = defaultParams();
    settings.setFsrsParamsJson(JSON.stringify(params));
    settings.setFsrsParamsVersion(FSRS_PARAMS_VERSION);
  }
  cached = createScheduler(params);
  return cached;
}
