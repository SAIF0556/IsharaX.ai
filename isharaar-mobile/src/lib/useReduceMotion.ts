import { useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useSession } from '@/app/session';

/**
 * Returns true if either the app's Reduce Motion toggle or the OS setting is enabled,
 * false when neither is, and null while the OS setting is still being queried.
 */
export function useReduceMotion(): boolean | null {
  const calmMode = useSession(s => s.reducedMotion);
  const [systemReduced, setSystemReduced] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then(enabled => {
        if (active) {
          setSystemReduced(enabled);
        }
      })
      .catch(() => {
        if (active) {
          setSystemReduced(false);
        }
      });
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', enabled => {
      setSystemReduced(enabled);
    });
    return () => {
      active = false;
      sub?.remove?.();
    };
  }, []);

  if (calmMode) {
    return true;
  }
  return systemReduced;
}
