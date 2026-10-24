import {
  isValidVibrationPattern,
  REMINDER_VIBRATION_PATTERN,
} from '@/features/reminders/vibration';

describe('reminder vibration pattern', () => {
  it('is in the format the notification library accepts (even count, all positive)', () => {
    expect(isValidVibrationPattern(REMINDER_VIBRATION_PATTERN)).toBe(true);
  });

  it('rejects the pattern that used to break the reminder, and other malformed ones', () => {
    expect(isValidVibrationPattern([0, 250, 150, 250])).toBe(false); // leading 0
    expect(isValidVibrationPattern([250, 150, 250])).toBe(false); // odd count
    expect(isValidVibrationPattern([])).toBe(false);
    expect(isValidVibrationPattern([250, -1])).toBe(false);
    expect(isValidVibrationPattern([250, Number.NaN])).toBe(false);
  });

  it('stays gentle: no single buzz longer than half a second', () => {
    const buzzes = REMINDER_VIBRATION_PATTERN.filter((_, i) => i % 2 === 0);
    expect(Math.max(...buzzes)).toBeLessThanOrEqual(500);
  });
});
