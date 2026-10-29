import { useEffect } from 'react';
import { setLandscapeAllowed } from '@/lib/secure';
import { errorField, log } from '@/lib/logger';

/**
 * The app is portrait only, except while `active` (a sign playing full screen), when the phone
 * may turn sideways. Leaving full screen, or the screen itself, locks portrait again.
 */
export function useLandscapeWhile(active: boolean): void {
  useEffect(() => {
    if (!active) {
      return;
    }
    const set = (allowed: boolean) => {
      try {
        setLandscapeAllowed(allowed);
      } catch (error) {
        log.warn('orientation.failed', { error: errorField(error) });
      }
    };
    set(true);
    return () => set(false);
  }, [active]);
}
