import React, { useState } from 'react';
import { StyleSheet } from 'react-native';
import { settings } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { space } from '@/design/tokens';
import { reminders } from '@/features/reminders';
import {
  formatReminder,
  stepReminder,
} from '@/features/reminders/reminderTime';
import { studyTime } from '@/features/studyTime';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

/** Parent-chosen daily reminder (FE-2.6): one local notification, no sound, off by default. */
export function ReminderSection() {
  const { t } = useTranslation();
  const showToast = useToast(s => s.show);
  const [value, setValue] = useState(() => settings.getReminder());

  const run = async (action: () => Promise<unknown>) => {
    try {
      await action();
    } catch (error) {
      log.error('reminder.failed', { error: errorField(error) });
      // Never fail silently: a parent who taps the button must learn that it did not work.
      showToast('close', t('reminder.failed'), 'tryAgain');
    }
    setValue(settings.getReminder());
  };

  const toggle = () =>
    run(async () => {
      if (value.enabled) {
        await reminders().disable();
        return;
      }
      // The notification permission dialog is a system screen: that leave must not buzz.
      studyTime().expectLeave();
      const result = await reminders().enable(value);
      if (result === 'permission-denied') {
        showToast('noNetwork', t('reminder.denied'), 'tryAgain');
      }
    });

  const shift = (direction: -1 | 1) =>
    run(async () => {
      const next = stepReminder(value, direction);
      if (value.enabled) {
        await reminders().changeTime(next);
      } else {
        settings.setReminder({ ...next, enabled: false });
      }
    });

  return (
    <>
      <IconButton
        testID="reminder-toggle"
        icon="wake"
        layout="row"
        label={value.enabled ? t('reminder.on') : t('reminder.off')}
        accessibilityLabel={t('reminder.title')}
        selected={value.enabled}
        onPress={toggle}
      />
      <IconButton
        testID="reminder-earlier"
        icon="minus"
        accessibilityLabel={t('reminder.earlier')}
        onPress={() => shift(-1)}
      />
      <AppText
        variant="title"
        accessibilityLabel={t('reminder.time', { time: formatReminder(value) })}
        style={styles.time}
      >
        {formatReminder(value)}
      </AppText>
      <IconButton
        testID="reminder-later"
        icon="plus"
        accessibilityLabel={t('reminder.later')}
        onPress={() => shift(1)}
      />
    </>
  );
}

const styles = StyleSheet.create({
  time: { alignSelf: 'center', paddingHorizontal: space(1) },
});
