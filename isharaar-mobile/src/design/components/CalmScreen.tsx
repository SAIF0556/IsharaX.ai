/**
 * Calm-screen rule (FE-1.3, PRD §5 "visual attention is redistributed to the periphery").
 *
 * While any sign video is playing, nothing may animate at the screen edges. Components that
 * animate (toasts, celebrations, future Lottie garden) read `useSignPlaying()` and render
 * statically while it is true. `SignVideoFrame` reports playback automatically.
 */
import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

interface CalmContextValue {
  signPlaying: boolean;
  register: (playing: boolean) => () => void;
}

const CalmContext = createContext<CalmContextValue>({ signPlaying: false, register: () => () => {} });

export function CalmProvider({ children }: { children: React.ReactNode }) {
  const [count, setCount] = useState(0);
  const value = useMemo<CalmContextValue>(
    () => ({
      signPlaying: count > 0,
      register: playing => {
        if (!playing) {
          return () => {};
        }
        setCount(c => c + 1);
        return () => setCount(c => Math.max(0, c - 1));
      },
    }),
    [count],
  );
  return <CalmContext.Provider value={value}>{children}</CalmContext.Provider>;
}

export function useSignPlaying(): boolean {
  return useContext(CalmContext).signPlaying;
}

/** Reports that a sign video is playing while `playing` is true. */
export function useReportSignPlaying(playing: boolean): void {
  const { register } = useContext(CalmContext);
  const registerRef = useRef(register);
  registerRef.current = register;
  useEffect(() => registerRef.current(playing), [playing]);
}
