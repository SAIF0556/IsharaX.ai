import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useRef, useState } from 'react';
import { errorField, log } from '@/lib/logger';

export interface LocalQuery<T> {
  data: T | undefined;
  error: unknown;
  loading: boolean;
  reload: () => void;
}

/**
 * Loads on-device data whenever the screen gains focus, so lists are fresh after returning
 * from another screen. TanStack Query is reserved for Online Plus (Frontend Tech Doc §1);
 * local SQL is fast enough (< 5 ms) not to need a cache layer.
 */
export function useLocalQuery<T>(load: () => Promise<T>, deps: readonly unknown[]): LocalQuery<T> {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<unknown>();
  const [loading, setLoading] = useState(true);
  const generation = useRef(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const run = useCallback(load, deps);

  const reload = useCallback(() => {
    const current = ++generation.current;
    setLoading(true);
    run().then(
      result => {
        if (current === generation.current) {
          setData(result);
          setError(undefined);
          setLoading(false);
        }
      },
      err => {
        if (current === generation.current) {
          log.error('local_query.failed', { error: errorField(err) });
          setError(err);
          setLoading(false);
        }
      },
    );
  }, [run]);

  useFocusEffect(reload);

  return { data, error, loading, reload };
}
