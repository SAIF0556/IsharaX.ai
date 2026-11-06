import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Chip } from '@/features/tutors/Chip';
import { settings } from '@/data/kv/settings';
import { crashReportingAvailable, setCrashReporting } from '@/lib/crash';
import { useTranslation } from '@/i18n';
import { space } from '@/design/tokens';

/** The parent's switch for crash reports. Hidden until a Sentry key is configured, and off until turned on. */
export function CrashReportingSection({ available = crashReportingAvailable() }: { available?: boolean }) {
  const { t } = useTranslation();
  const [on, setOn] = useState(settings.getCrashReporting());
  if (!available) {
    return null;
  }
  return (
    <View style={styles.box}>
      <Chip
        testID="crash-toggle"
        label={t('crash.toggle')}
        selected={on}
        onPress={() => {
          setCrashReporting(!on);
          setOn(!on);
        }}
      />
      <AppText variant="label" muted>
        {t('crash.explain')}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: space(1) },
});
