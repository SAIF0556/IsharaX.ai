/**
 * 18+ branch: the learner consents for herself (FE-1.5 step 3, RPwD Act 2016).
 *
 * The notice is shown as three points in pictures and plain text (no video). Nobody else can
 * consent on an adult's behalf.
 */
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { ConsentPoints } from '@/features/consent/ConsentPoints';
import { useFinishProfile } from '@/features/profiles/useFinishProfile';
import { useTranslation } from '@/i18n';

export function ConsentSelfScreen(_props: ScreenProps<'ConsentSelf'>) {
  const { t } = useTranslation();
  const { finish, busy, message } = useFinishProfile();

  return (
    <Screen title={t('consent.selfTitle')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <ConsentPoints points={[t('consent.selfPoint1'), t('consent.selfPoint2'), t('consent.selfPoint3')]} />
        <AppText muted>{t('consent.trustedPerson')}</AppText>
        {message ? <AppText accessibilityLiveRegion="polite">{message}</AppText> : null}
      </ScrollView>

      <View style={styles.actions}>
        <IconButton
          testID="consent-self-agree"
          icon="hand"
          variant="primary"
          size="lg"
          layout="row"
          label={t('consent.selfAgree')}
          accessibilityLabel={t('consent.selfAgree')}
          disabled={busy}
          onPress={finish}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(2), paddingBottom: space(2) },
  actions: { gap: space(1.5), paddingBottom: space(2) },
});
