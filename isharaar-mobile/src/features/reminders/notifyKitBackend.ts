/**
 * react-native-notify-kit (the maintained, Notifee-compatible fork; Notifee was archived on
 * 7 April 2026) behind `ReminderBackend`. Inexact scheduling only, so SCHEDULE_EXACT_ALARM is
 * not needed. The channel is low importance (no sound) with a soft vibration pattern.
 */
import notifee, { AndroidImportance, AuthorizationStatus, RepeatFrequency, TriggerType } from 'react-native-notify-kit';
import type { ReminderBackend } from '@/features/reminders/reminderService';
import { REMINDER_VIBRATION_PATTERN } from '@/features/reminders/vibration';

const CHANNEL_ID = 'daily-reminder';
const NOTIFICATION_ID = 'daily-reminder';

export const notifyKitBackend: ReminderBackend = {
  async requestPermission() {
    const result = await notifee.requestPermission();
    return result.authorizationStatus >= AuthorizationStatus.AUTHORIZED;
  },

  async scheduleDaily(firstAt, text) {
    await notifee.createChannel({
      id: CHANNEL_ID,
      name: 'Daily practice',
      importance: AndroidImportance.LOW,
      vibration: true,
      vibrationPattern: REMINDER_VIBRATION_PATTERN,
      badge: false,
    });
    await notifee.createTriggerNotification(
      {
        id: NOTIFICATION_ID,
        title: text.title,
        body: text.body,
        android: {
          channelId: CHANNEL_ID,
          smallIcon: 'ic_stat_reminder',
          pressAction: { id: 'default' },
          autoCancel: true,
        },
      },
      { type: TriggerType.TIMESTAMP, timestamp: firstAt, repeatFrequency: RepeatFrequency.DAILY },
    );
  },

  async cancel() {
    await notifee.cancelTriggerNotification(NOTIFICATION_ID);
  },
};
