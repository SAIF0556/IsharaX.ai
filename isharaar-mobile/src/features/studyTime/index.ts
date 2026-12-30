import { settings } from '@/data/kv/settings';
import { notifyKitBuzzBackend } from '@/features/studyTime/buzzBackend';
import { createStudyTimeService, type StudyTimeService } from '@/features/studyTime/studyTimeService';
import { focusDevice } from '@/lib/focus';
import i18next from 'i18next';

let service: StudyTimeService | undefined;

/** The app's study time service, wired to the saved session, IsharaFocus, notify-kit and the current UI language. */
export function studyTime(): StudyTimeService {
  service ??= createStudyTimeService({
    store: settings,
    device: focusDevice,
    buzz: notifyKitBuzzBackend,
    text: () => ({
      title: i18next.t('study.notifTitle'),
      body: i18next.t('study.notifBody'),
    }),
  });
  return service;
}
