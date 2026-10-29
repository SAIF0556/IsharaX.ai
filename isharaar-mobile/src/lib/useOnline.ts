import { useCallback, useEffect, useState } from 'react';
import { AppState } from 'react-native';
import { isOnline } from '@/lib/secure';

const CHECK_EVERY_MS = 5000;

/** The phone's own view of the connection. If it cannot be read, assume online rather than block. */
export function readOnline(): boolean {
  try {
    return isOnline();
  } catch {
    return true;
  }
}

/**
 * Whether the phone has internet, rechecked while the screen is open and whenever the app comes
 * back to the front. Reading it sends no traffic. `refresh` rereads at once (after a failed load).
 */
export function useOnline(): { online: boolean; refresh: () => boolean } {
  const [online, setOnline] = useState(readOnline);

  const refresh = useCallback(() => {
    const now = readOnline();
    setOnline(now);
    return now;
  }, []);

  useEffect(() => {
    const timer = setInterval(refresh, CHECK_EVERY_MS);
    const subscription = AppState.addEventListener('change', state => state === 'active' && refresh());
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [refresh]);

  return { online, refresh };
}
