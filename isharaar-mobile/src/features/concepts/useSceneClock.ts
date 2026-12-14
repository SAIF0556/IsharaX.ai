import { useCallback, useEffect, useState } from 'react';
import { AccessibilityInfo } from 'react-native';
import { useSession } from '@/app/session';

const FRAME_SECONDS = 1 / 24;

/**
 * Time (seconds) of the running animation. Redraws about 24 times a second, which is enough for line
 * drawings and kind to a low-end phone. When `still` is set the finished picture shows at once.
 * `resetKey` restarts the clock (a new step); `replay` restarts it on demand.
 */
export function useSceneClock(duration: number, resetKey: string, still: boolean): { t: number; replay: () => void } {
  const done = duration + 1;
  const [t, setT] = useState(still ? done : 0);
  const [round, setRound] = useState(0);

  useEffect(() => {
    if (still) {
      setT(done);
      return undefined;
    }
    const start = Date.now();
    let last = -1;
    let frame = 0;
    const tick = () => {
      const now = (Date.now() - start) / 1000;
      if (now >= duration) {
        setT(done);
        return;
      }
      if (now - last >= FRAME_SECONDS) {
        last = now;
        setT(now);
      }
      frame = requestAnimationFrame(tick);
    };
    setT(0);
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, done, resetKey, round, still]);

  const replay = useCallback(() => setRound(r => r + 1), []);
  return { t, replay };
}

/** True when the learner (or a parent's calm mode) turned motion off. */
export function useStillPictures(): boolean {
  const calm = useSession(s => s.reducedMotion);
  const [system, setSystem] = useState(false);
  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then(v => {
      if (alive) {
        setSystem(v);
      }
    });
    const sub = AccessibilityInfo.addEventListener?.('reduceMotionChanged', setSystem);
    return () => {
      alive = false;
      sub?.remove?.();
    };
  }, []);
  return calm || system;
}
