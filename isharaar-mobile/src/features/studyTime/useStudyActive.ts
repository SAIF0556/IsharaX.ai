import { useEffect, useState } from 'react';
import { studyTime } from '@/features/studyTime';
import type { StudySession } from '@/data/kv/settings';

/** How often study time is reread while something on screen depends on it. */
const REFRESH_MS = 30_000;

/**
 * A value read from the running study time, reread on every study time event and on a clock.
 * `read` must be a stable function that returns a primitive, so nothing redraws when it is unchanged.
 */
export function useStudyValue<T extends boolean | number | null>(read: (session: StudySession | null) => T): T {
  const [value, setValue] = useState(() => read(studyTime().current()));

  useEffect(() => {
    const reread = () => setValue(read(studyTime().current()));
    const unsubscribe = studyTime().subscribe(reread);
    const timer = setInterval(reread, REFRESH_MS);
    reread();
    return () => {
      clearInterval(timer);
      unsubscribe();
    };
  }, [read]);

  return value;
}

/** `current()` is already null once the end time has passed. */
const isRunning = (session: StudySession | null) => session !== null;

/** True while a study time is running. */
export function useStudyActive(): boolean {
  return useStudyValue(isRunning);
}
