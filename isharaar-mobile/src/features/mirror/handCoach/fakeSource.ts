/**
 * A `HandLandmarkSource` driven by hand, for tests (and for trying the coach UI without a detector).
 * Not registered anywhere in the app.
 */
import type { HandFrame, HandLandmarkSource } from '@/features/mirror/handCoach/types';

interface Listener {
  onFrame: (frame: HandFrame) => void;
  onError: (error: unknown) => void;
}

export interface FakeHandLandmarkSource extends HandLandmarkSource {
  /** Sends a frame to every subscriber. */
  emit(frame: HandFrame): void;
  /** Reports an error to every subscriber, as a crashing detector would. */
  fail(error: unknown): void;
  readonly subscriberCount: number;
  /** Make the next `subscribe` call throw, as a missing native module would. */
  throwOnSubscribe: unknown;
}

export function createFakeHandLandmarkSource(): FakeHandLandmarkSource {
  const listeners = new Set<Listener>();
  return {
    throwOnSubscribe: undefined,
    subscribe(onFrame, onError) {
      if (this.throwOnSubscribe !== undefined) {
        throw this.throwOnSubscribe;
      }
      const listener = { onFrame, onError };
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    emit(frame) {
      [...listeners].forEach(l => l.onFrame(frame));
    },
    fail(error) {
      [...listeners].forEach(l => l.onError(error));
    },
    get subscriberCount() {
      return listeners.size;
    },
  };
}
