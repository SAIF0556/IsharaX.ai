import { useEffect } from 'react';
import { AppState } from 'react-native';
import { grownUpGate, studyTime } from '@/features/studyTime';
import { errorField, log } from '@/lib/logger';

/** How often the open app checks whether study time has reached its end. */
export const EXPIRY_CHECK_MS = 15_000;

/** Connects study time to the running app. Call once, at the root. */
export function useStudyTimeLifecycle(): void {
  useEffect(() => {
    const service = studyTime();
    // The grown-up PIN is held in memory for one study time only.
    const unsubscribe = service.subscribe(event => {
      if (event.type === 'ended') {
        grownUpGate().clearSessionPin();
      }
    });
    const subscription = AppState.addEventListener('change', state => service.onAppStateChange(state));
    service.resume().catch(error => log.warn('studyTime.resume_failed', { error: errorField(error) }));
    const timer = setInterval(() => {
      service.checkExpiry().catch(error => log.warn('studyTime.expiry_failed', { error: errorField(error) }));
    }, EXPIRY_CHECK_MS);
    return () => {
      clearInterval(timer);
      subscription.remove();
      unsubscribe();
    };
  }, []);
}
