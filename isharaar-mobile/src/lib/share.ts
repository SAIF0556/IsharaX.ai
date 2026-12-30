import { Share } from 'react-native';
import { settings } from '@/data/kv/settings';
import { isStudyRunning } from '@/data/studyClock';
import { errorField, log } from '@/lib/logger';

/**
 * Sharing is off until a parent turns it on (Frontend Tech Doc FE-2.7). What is shared is only
 * the word and a line about the app: never a learner's name, progress, answers or recordings.
 * It is also off during study time, because the share sheet leads to other apps.
 */
export function canShare(): boolean {
  const session = settings.getStudySession();
  if (session !== null && isStudyRunning(session, Date.now())) {
    return false;
  }
  return settings.getShareEnabled();
}

export async function shareText(message: string): Promise<boolean> {
  if (!canShare()) {
    return false;
  }
  try {
    const result = await Share.share({ message });
    return result.action === Share.sharedAction;
  } catch (error) {
    log.warn('share.failed', { error: errorField(error) });
    return false;
  }
}
