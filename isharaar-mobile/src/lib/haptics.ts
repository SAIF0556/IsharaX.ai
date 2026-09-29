/**
 * Named haptic patterns (Frontend Tech Doc FE-1.3). Every cue in the app is visual plus
 * haptic, never sound. Patterns are gentle by design: never an alarming buzz.
 */
import HapticFeedback, { type HapticEvent } from 'react-native-haptic-feedback';

const OPTIONS = { enableVibrateFallback: true, ignoreAndroidSystemSettings: false } as const;

const PATTERNS = {
  /** 10 ms tick when a tap is registered. */
  tapConfirm: [{ time: 0, type: 'continuous', duration: 10, intensity: 0.5, sharpness: 0.5 }],
  /** Two short pulses. */
  correct: [
    { time: 0, type: 'continuous', duration: 30, intensity: 0.6, sharpness: 0.6 },
    { time: 90, type: 'continuous', duration: 30, intensity: 0.6, sharpness: 0.6 },
  ],
  /** One soft, long pulse. Low intensity so it never feels like a punishment. */
  tryAgain: [{ time: 0, type: 'continuous', duration: 180, intensity: 0.25, sharpness: 0.1 }],
} satisfies Record<string, HapticEvent[]>;

export type HapticName = keyof typeof PATTERNS;

export function haptic(name: HapticName): void {
  HapticFeedback.triggerPattern(PATTERNS[name], OPTIONS);
}
