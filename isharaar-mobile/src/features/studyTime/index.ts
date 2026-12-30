import { settings } from '@/data/kv/settings';
import { notifyKitBuzzBackend } from '@/features/studyTime/buzzBackend';
import { createGrownUpGate, type GrownUpGate } from '@/features/studyTime/grownUpGate';
import { createStudyTimeService, type StudyTimeService } from '@/features/studyTime/studyTimeService';
import { createBackgroundTimers, focusDevice } from '@/lib/focus';
import i18next from 'i18next';

let service: StudyTimeService | undefined;

/** The app's study time service, wired to the saved session, IsharaFocus, notify-kit and the current UI language. */
export function studyTime(): StudyTimeService {
  service ??= createStudyTimeService({
    store: settings,
    device: focusDevice,
    ...createBackgroundTimers(focusDevice),
    buzz: notifyKitBuzzBackend,
    text: () => ({
      title: i18next.t('study.notifTitle'),
      body: i18next.t('study.notifBody'),
    }),
  });
  return service;
}

let gate: GrownUpGate | undefined;

/** The app's grown-up check, wired to the phone's unlock screen and the current UI language. */
export function grownUpGate(): GrownUpGate {
  gate ??= createGrownUpGate({
    device: focusDevice,
    text: () => ({
      title: i18next.t('study.grownUpTitle'),
      body: i18next.t('study.grownUpBody'),
    }),
    // The phone's confirm screen sends the app to the background; that leave must not buzz.
    onBeforeConfirm: () => studyTime().expectLeave(),
  });
  return gate;
}
