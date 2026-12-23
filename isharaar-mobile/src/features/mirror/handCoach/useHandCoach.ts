/**
 * Runs the fingerspelling coach on a `HandLandmarkSource`: classify each frame, time the hold, move
 * through the word, and report letters and the word as done (FRD AGENT-02).
 *
 * Subscribes only while `active` (screen focused, coach switched on), so the detector can free the
 * camera analysis and model as soon as the learner leaves. If the source throws or reports an
 * error, `status` becomes 'failed' and the screen falls back to the plain mirror.
 *
 * Nothing is saved here: the screen decides what to do with `onLetterDone` / `onWordDone`.
 */
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  classifyFrame,
  DEFAULT_CONFIDENCE_THRESHOLD,
  type ClassifierOptions,
  type Classification,
  type CompiledTemplate,
} from '@/features/mirror/handCoach/classifier';
import {
  coachEvents,
  coachReducer,
  currentLetter,
  startSession,
  type CoachAction,
  type CoachSession,
  type CoachSummary,
} from '@/features/mirror/handCoach/coachSession';
import { nearEdge } from '@/features/mirror/handCoach/geometry';
import { INITIAL_HOLD, stepHold, type HoldOptions, type HoldStep } from '@/features/mirror/handCoach/holdTimer';
import type { HandFrame, HandLandmarkSource, Handedness } from '@/features/mirror/handCoach/types';
import { errorField, log } from '@/lib/logger';

export type HandCoachStatus = 'off' | 'running' | 'failed';

/** A gentle hint, only when tracking is lost or the coach is nearly sure (FRD 3.9). */
export type HandCoachCue = 'none' | 'showHands' | 'moveToCentre' | 'holdSteady' | 'repeat';

export interface HandCoachView {
  cue: HandCoachCue;
  /** 0..1 progress of holding the asked-for letter; 0 when it is not being held. */
  holdProgress: number;
}

export interface LetterDoneEvent {
  letter: string;
  index: number;
}

export interface UseHandCoachOptions {
  /** The word to fingerspell. Its a-z / 0-9 letters are asked for in order. */
  word: string;
  templates: readonly CompiledTemplate[];
  /** Subscribe to the source only while true. */
  active: boolean;
  /** The learner's dominant hand. Default right. */
  dominantHand?: Handedness;
  hold?: HoldOptions;
  classifier?: Omit<ClassifierOptions, 'dominantHand'>;
  onLetterDone?: (event: LetterDoneEvent) => void;
  onWordDone?: (summary: CoachSummary) => void;
}

export interface HandCoach {
  status: HandCoachStatus;
  session: CoachSession;
  view: HandCoachView;
  skip(): void;
  finish(): void;
  restart(): void;
}

const IDLE_VIEW: HandCoachView = { cue: 'none', holdProgress: 0 };

/** Confidence from which a near-miss on the asked-for letter earns a "hold steady". */
const NEARLY_SURE = 0.5;

/** The hint and hold progress for one frame. Exported for tests. */
export function coachView(
  frame: HandFrame,
  result: Classification,
  hold: HoldStep,
  target: string | null,
  threshold = DEFAULT_CONFIDENCE_THRESHOLD,
): HandCoachView {
  if (frame.hands.length === 0) {
    return { cue: 'showHands', holdProgress: 0 };
  }
  if (nearEdge(frame)) {
    return { cue: 'moveToCentre', holdProgress: 0 };
  }
  if (target === null) {
    return IDLE_VIEW;
  }
  if (hold.state.label === target) {
    // Holding the asked-for letter. If this hold already counted, it counted for the previous,
    // identical letter (a double letter such as "oo"), so it has to be shown again.
    return hold.state.fired
      ? { cue: 'repeat', holdProgress: 0 }
      : { cue: 'holdSteady', holdProgress: Math.round(hold.progress * 20) / 20 };
  }
  if (result.nearest === target && result.confidence >= NEARLY_SURE && result.confidence < threshold) {
    return { cue: 'holdSteady', holdProgress: 0 };
  }
  return IDLE_VIEW;
}

export function useHandCoach(source: HandLandmarkSource | null, options: UseHandCoachOptions): HandCoach {
  const { word, active } = options;
  const [session, setSession] = useState(() => startSession(word));
  const [view, setView] = useState<HandCoachView>(IDLE_VIEW);
  const [status, setStatus] = useState<HandCoachStatus>('off');
  const sessionRef = useRef(session);
  const holdRef = useRef(INITIAL_HOLD);
  // Latest options for the frame handler, without re-subscribing when callbacks change.
  const optionsRef = useRef(options);
  useEffect(() => {
    optionsRef.current = options;
  });

  const apply = useCallback((action: CoachAction) => {
    const prev = sessionRef.current;
    const next = coachReducer(prev, action);
    if (next === prev) {
      return;
    }
    sessionRef.current = next;
    setSession(next);
    for (const event of coachEvents(prev, next)) {
      if (event.type === 'letterDone') {
        optionsRef.current.onLetterDone?.({ letter: event.letter, index: event.index });
      } else {
        optionsRef.current.onWordDone?.(event.summary);
      }
    }
  }, []);

  // A new word starts over.
  useEffect(() => {
    if (sessionRef.current.word !== word) {
      const fresh = startSession(word);
      sessionRef.current = fresh;
      holdRef.current = INITIAL_HOLD;
      setSession(fresh);
      setView(IDLE_VIEW);
    }
  }, [word]);

  const onFrame = useCallback(
    (frame: HandFrame) => {
      const opts = optionsRef.current;
      const result = classifyFrame(frame, opts.templates, { ...opts.classifier, dominantHand: opts.dominantHand });
      const hold = stepHold(holdRef.current, { label: result.label, confidence: result.confidence, timestamp: frame.timestamp }, opts.hold);
      holdRef.current = hold.state;
      if (hold.completed !== null) {
        apply({ type: 'letterHeld', label: hold.completed });
      }
      const next = coachView(frame, result, hold, currentLetter(sessionRef.current), opts.classifier?.threshold);
      setView(prev => (prev.cue === next.cue && prev.holdProgress === next.holdProgress ? prev : next));
    },
    [apply],
  );

  useEffect(() => {
    if (!source || !active) {
      setStatus('off');
      return;
    }
    let stopped = false;
    let unsubscribe: (() => void) | null = null;
    const stop = () => {
      stopped = true;
      holdRef.current = INITIAL_HOLD;
      try {
        unsubscribe?.();
      } catch (error) {
        log.warn('mirror.coach_unsubscribe_failed', { error: errorField(error) });
      }
      unsubscribe = null;
    };
    const fail = (error: unknown) => {
      if (stopped) {
        return;
      }
      log.warn('mirror.coach_source_failed', { error: errorField(error) });
      stop();
      setStatus('failed');
      setView(IDLE_VIEW);
    };
    try {
      const off = source.subscribe(frame => {
        if (!stopped) {
          onFrame(frame);
        }
      }, fail);
      if (stopped) {
        // The source reported an error before subscribe returned.
        off();
      } else {
        unsubscribe = off;
        setStatus('running');
      }
    } catch (error) {
      fail(error);
    }
    return () => {
      if (!stopped) {
        stop();
      }
      setView(IDLE_VIEW);
    };
  }, [source, active, onFrame]);

  const skip = useCallback(() => {
    holdRef.current = INITIAL_HOLD;
    apply({ type: 'skip' });
  }, [apply]);
  const finish = useCallback(() => apply({ type: 'finish' }), [apply]);
  const restart = useCallback(() => {
    holdRef.current = INITIAL_HOLD;
    apply({ type: 'restart' });
  }, [apply]);

  return { status, session, view, skip, finish, restart };
}
