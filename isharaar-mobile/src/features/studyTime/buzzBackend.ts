/**
 * The "come back to your lesson" notification shown when a child leaves the app during study
 * time. High importance with a strong vibration and no sound (notify-kit plays none when the
 * channel's `sound` is unset).
 */
import notifee, { AndroidImportance, AuthorizationStatus, TriggerType } from 'react-native-notify-kit';

export type BuzzText = { title: string; body: string };

export interface BuzzBackend {
  requestPermission(): Promise<boolean>;
  showNow(text: BuzzText): Promise<void>;
  scheduleAt(index: 0 | 1 | 2, timestamp: number, text: BuzzText): Promise<void>;
  cancelAll(): Promise<void>;
}

export const STUDY_VIBRATION_PATTERN: number[] = [500, 250, 500, 250, 500, 250];

const CHANNEL_ID = 'study-time';
const notificationId = (index: number) => `study-come-back-${index}`;

async function createChannel() {
  await notifee.createChannel({
    id: CHANNEL_ID,
    name: 'Study time',
    importance: AndroidImportance.HIGH,
    vibration: true,
    vibrationPattern: STUDY_VIBRATION_PATTERN,
    badge: false,
  });
}

function notification(index: number, text: BuzzText) {
  return {
    id: notificationId(index),
    title: text.title,
    body: text.body,
    android: {
      channelId: CHANNEL_ID,
      smallIcon: 'ic_stat_reminder',
      pressAction: { id: 'default' },
      autoCancel: true,
    },
  };
}

export const notifyKitBuzzBackend: BuzzBackend = {
  async requestPermission() {
    const result = await notifee.requestPermission();
    return result.authorizationStatus >= AuthorizationStatus.AUTHORIZED;
  },

  async showNow(text) {
    await createChannel();
    await notifee.displayNotification(notification(0, text));
  },

  async scheduleAt(index, timestamp, text) {
    await createChannel();
    await notifee.createTriggerNotification(notification(index, text), { type: TriggerType.TIMESTAMP, timestamp });
  },

  async cancelAll() {
    // cancelNotification covers both the displayed notification and the pending trigger.
    await Promise.all([0, 1, 2].map(index => notifee.cancelNotification(notificationId(index))));
  },
};
