import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { ConsentPoints } from '@/features/consent/ConsentPoints';
import { useTranslation } from '@/i18n';

/** Under-18 branch: a parent-facing notice, then the parent sets a PIN (FE-1.5 step 2). */
export function ConsentParentScreen({ navigation }: ScreenProps<'ConsentParent'>) {
  const { t } = useTranslation();
  return (
    <Screen title={t('consent.parentTitle')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <ConsentPoints points={[t('consent.parentPoint1'), t('consent.parentPoint2'), t('consent.parentPoint3')]} />
      </ScrollView>
      <IconButton
        testID="consent-parent-agree"
        icon="check"
        variant="primary"
        size="lg"
        layout="row"
        label={t('consent.parentAgree')}
        accessibilityLabel={t('consent.parentAgree')}
        onPress={() => navigation.navigate('PinSetup')}
        style={styles.agree}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { paddingBottom: space(2) },
  agree: { marginBottom: space(2) },
});
