/**
 * The reminder's soft double buzz, in the format react-native-notify-kit (Notifee) validates:
 * alternating vibrate/pause durations in milliseconds, an EVEN number of values, every one
 * POSITIVE. The previous pattern, [0, 250, 150, 250], started with 0 and an odd-looking
 * lead-in, so channel creation threw and the reminder could never be turned on.
 */
export const REMINDER_VIBRATION_PATTERN: number[] = [250, 150, 250, 150];

export function isValidVibrationPattern(pattern: readonly number[]): boolean {
  return (
    pattern.length > 0 &&
    pattern.length % 2 === 0 &&
    pattern.every(v => Number.isFinite(v) && v > 0)
  );
}
