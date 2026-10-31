import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { ConsentPoints } from '@/features/consent/ConsentPoints';
import { useFinishProfile } from '@/features/profiles/useFinishProfile';
import { useTranslation } from '@/i18n';

/** Under-18 branch: a parent-facing notice; agreeing creates the profile (FE-1.5 step 2; there is no PIN step). */
export function ConsentParentScreen(_props: ScreenProps<'ConsentParent'>) {
  const { t } = useTranslation();
  const { finish, busy, message } = useFinishProfile();
  return (
    <Screen title={t('consent.parentTitle')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <ConsentPoints points={[t('consent.parentPoint1'), t('consent.parentPoint2'), t('consent.parentPoint3')]} />
        {message ? <AppText accessibilityLiveRegion="polite">{message}</AppText> : null}
      </ScrollView>
      <IconButton
        testID="consent-parent-agree"
        icon="check"
        variant="primary"
        size="lg"
        layout="row"
        label={t('consent.parentAgree')}
        accessibilityLabel={t('consent.parentAgree')}
        disabled={busy}
        onPress={finish}
        style={styles.agree}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: space(2) },
  agree: { marginBottom: space(2) },
});
