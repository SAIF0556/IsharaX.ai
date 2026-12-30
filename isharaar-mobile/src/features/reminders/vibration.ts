/**
 * The reminder's soft double buzz, in the format react-native-notify-kit (Notifee) validates: an
 * EVEN number of durations in milliseconds, every one POSITIVE. Android reads index 0 as an off
 * delay before the first buzz, then on and off in turn. The previous pattern, [0, 250, 150, 250],
 * started with 0, so channel creation threw and the reminder could never be turned on.
 */
export const REMINDER_VIBRATION_PATTERN: number[] = [250, 150, 250, 150];

export function isValidVibrationPattern(pattern: readonly number[]): boolean {
  return (
    pattern.length > 0 &&
    pattern.length % 2 === 0 &&
    pattern.every(v => Number.isFinite(v) && v > 0)
  );
}
