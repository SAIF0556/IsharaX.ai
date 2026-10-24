import { settings } from '@/data/kv/settings';
import { notifyKitBackend } from '@/features/reminders/notifyKitBackend';
import { createReminderService, type ReminderService } from '@/features/reminders/reminderService';
import i18next from 'i18next';

let service: ReminderService | undefined;

/** The app's reminder service, wired to notify-kit and the current UI language. */
export function reminders(): ReminderService {
  service ??= createReminderService(notifyKitBackend, settings, () => ({
    title: i18next.t('reminder.notifTitle'),
    body: i18next.t('reminder.notifBody'),
  }));
  return service;
}
