import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { AccountRole } from '@/features/online/account/accountService';
import { useTranslation } from '@/i18n';

/**
 * Asks an adult whether their Google sign-in may be saved online, and says exactly what and where. When the text
 * here changes, bump `SIGN_IN_NOTICE_VERSION`. Without a known `role` (a sign-in from before this card existed), the
 * person says whether they are a parent or a teacher first.
 */
export function SignInConsentCard({ role, onAgree, onDecline }: { role?: AccountRole; onAgree: (role: AccountRole) => void; onDecline: () => void }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [picked, setPicked] = useState<AccountRole | null>(role ?? null);

  return (
    <View testID="sign-in-record-card" style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="label" accessibilityRole="header">
        {t('signInSync.title')}
      </AppText>
      <AppText>{t('signInSync.what')}</AppText>
      <AppText>{t('signInSync.where')}</AppText>
      <AppText>{t('signInSync.learner')}</AppText>
      <AppText>{t('signInSync.delete')}</AppText>
      {role ? null : (
        <>
          <AppText variant="label">{t('signInSync.roleQuestion')}</AppText>
          <View style={styles.roles}>
            <IconButton
              testID="sign-in-record-role-parent"
              icon="parent"
              layout="row"
              label={t('onboarding.parent')}
              accessibilityLabel={t('onboarding.parent')}
              selected={picked === 'parent'}
              onPress={() => setPicked('parent')}
            />
            <IconButton
              testID="sign-in-record-role-teacher"
              icon="askTeacher"
              layout="row"
              label={t('onboarding.teacher')}
              accessibilityLabel={t('onboarding.teacher')}
              selected={picked === 'teacher'}
              onPress={() => setPicked('teacher')}
            />
          </View>
        </>
      )}
      <IconButton
        testID="sign-in-record-agree"
        icon="check"
        layout="row"
        label={t('signInSync.agree')}
        accessibilityLabel={t('signInSync.agree')}
        disabled={picked === null}
        onPress={() => picked && onAgree(picked)}
      />
      <IconButton
        testID="sign-in-record-not-now"
        icon="close"
        layout="row"
        label={t('signInSync.notNow')}
        accessibilityLabel={t('signInSync.notNow')}
        onPress={onDecline}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space(1), padding: space(2), borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4 },
  roles: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});
