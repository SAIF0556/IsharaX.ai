import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { studyTime } from '@/features/studyTime';
import { useTranslation } from '@/i18n';

/** "Study time is over. Well done!", shown when study time ends on time (not when a grown-up ends it). */
export function StudyDoneModal() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [minutes, setMinutes] = useState<number | null>(null);

  useEffect(
    () =>
      studyTime().subscribe(event => {
        if (event.type === 'ended' && event.reason === 'time') {
          setMinutes(event.minutes);
        }
      }),
    [],
  );

  if (minutes === null) {
    return null;
  }

  const close = () => setMinutes(null);

  return (
    <Modal transparent visible animationType="none" onRequestClose={close}>
      <View style={[styles.scrim, { backgroundColor: colors.scrim }]}>
        <View accessibilityViewIsModal style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText variant="title" center accessibilityRole="header">
            {t('study.doneTitle')}
          </AppText>
          <AppText center>{t('study.doneBody', { count: minutes })}</AppText>
          <IconButton
            testID="study-done-ok"
            icon="check"
            variant="primary"
            size="lg"
            layout="row"
            label={t('study.ok')}
            accessibilityLabel={t('study.ok')}
            onPress={close}
            style={styles.ok}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  scrim: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space(3) },
  card: { alignSelf: 'stretch', gap: space(2), padding: space(3), borderRadius: radius.lg, borderWidth: 2 },
  ok: { alignSelf: 'stretch' },
});
