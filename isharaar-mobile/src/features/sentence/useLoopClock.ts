import { useEffect, useState } from 'react';

const FRAME_SECONDS = 1 / 24;

/**
 * Time (seconds) of a looping animation: counts up forever at about 24 frames a second. When `still`
 * is set (motion turned off) it holds one mid-stride moment instead of moving.
 */
export function useLoopClock(period: number, still: boolean): number {
  const hold = period / 4;
  const [t, setT] = useState(still ? hold : 0);
  useEffect(() => {
    if (still) {
      setT(hold);
      return undefined;
    }
    const start = Date.now();
    let last = -1;
    let frame = 0;
    const tick = () => {
      const now = (Date.now() - start) / 1000;
      if (now - last >= FRAME_SECONDS) {
        last = now;
        // Wrapping at the period keeps the number small; the motion is periodic so nothing jumps.
        setT(now % period);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [period, hold, still]);
  return t;
}
