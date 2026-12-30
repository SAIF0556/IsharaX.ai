import notifee, { AndroidImportance, AuthorizationStatus, TriggerType } from 'react-native-notify-kit';
import { REMINDER_VIBRATION_PATTERN, isValidVibrationPattern } from '@/features/reminders/vibration';
import { STUDY_VIBRATION_PATTERN, notifyKitBuzzBackend } from '@/features/studyTime/buzzBackend';

jest.mock('react-native-notify-kit', () => ({
  __esModule: true,
  default: {
    createChannel: jest.fn(),
    displayNotification: jest.fn(),
    createTriggerNotification: jest.fn(),
    cancelNotification: jest.fn(),
    requestPermission: jest.fn(),
  },
  AndroidImportance: { HIGH: 4 },
  TriggerType: { TIMESTAMP: 0 },
  AuthorizationStatus: { DENIED: 0, AUTHORIZED: 1 },
}));

const mocked = jest.mocked(notifee);
const android = {
  channelId: 'study-time',
  smallIcon: 'ic_stat_reminder',
  pressAction: { id: 'default' },
  autoCancel: true,
};

describe('study time come-back notification', () => {
  beforeEach(() => jest.clearAllMocks());

  it('uses a valid vibration pattern that differs from the reminder', () => {
    expect(isValidVibrationPattern(STUDY_VIBRATION_PATTERN)).toBe(true);
    expect(STUDY_VIBRATION_PATTERN).not.toEqual(REMINDER_VIBRATION_PATTERN);
  });

  it('creates a high-importance channel with no sound', async () => {
    await notifyKitBuzzBackend.showNow({ title: 'T', body: 'B' });
    const channel = mocked.createChannel.mock.calls[0]![0];
    expect(channel).toEqual({
      id: 'study-time',
      name: 'Study time',
      importance: AndroidImportance.HIGH,
      vibration: true,
      vibrationPattern: STUDY_VIBRATION_PATTERN,
      badge: false,
    });
    expect(channel.sound).toBeUndefined();
  });

  it('shows the notification now, after creating the channel', async () => {
    await notifyKitBuzzBackend.showNow({ title: 'T', body: 'B' });
    expect(mocked.displayNotification).toHaveBeenCalledWith({ id: 'study-come-back-0', title: 'T', body: 'B', android });
    expect(mocked.createChannel.mock.invocationCallOrder[0]!).toBeLessThan(
      mocked.displayNotification.mock.invocationCallOrder[0]!,
    );
  });

  it('schedules follow-ups as one-off timestamp triggers', async () => {
    await notifyKitBuzzBackend.scheduleAt(1, 5_000, { title: 'T', body: 'B' });
    const [n, trigger] = mocked.createTriggerNotification.mock.calls[0]!;
    expect(n).toEqual({ id: 'study-come-back-1', title: 'T', body: 'B', android });
    expect(trigger).toEqual({ type: TriggerType.TIMESTAMP, timestamp: 5_000 });
    expect(mocked.createChannel.mock.invocationCallOrder[0]!).toBeLessThan(
      mocked.createTriggerNotification.mock.invocationCallOrder[0]!,
    );
  });

  // notify-kit's cancelNotification removes the displayed notification AND the pending trigger for an id.
  it('cancels all three ids', async () => {
    await notifyKitBuzzBackend.cancelAll();
    expect(mocked.cancelNotification.mock.calls).toEqual([
      ['study-come-back-0'],
      ['study-come-back-1'],
      ['study-come-back-2'],
    ]);
  });

  it('reports whether notifications are allowed', async () => {
    mocked.requestPermission.mockResolvedValueOnce({ authorizationStatus: AuthorizationStatus.AUTHORIZED } as never);
    await expect(notifyKitBuzzBackend.requestPermission()).resolves.toBe(true);
    mocked.requestPermission.mockResolvedValueOnce({ authorizationStatus: AuthorizationStatus.DENIED } as never);
    await expect(notifyKitBuzzBackend.requestPermission()).resolves.toBe(false);
  });
});
