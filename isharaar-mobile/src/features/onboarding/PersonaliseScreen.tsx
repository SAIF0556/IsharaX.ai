import { CommonActions } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { useSession } from '@/app/session';
import { settings } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { account, ACCOUNT_API_CONFIGURED } from '@/features/online/account';
import { AVAILABLE_CLASSES, MEDIA, type StudyMedium } from '@/features/library/studyChoice';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

/**
 * "Make it yours": the class and the medium the learner reads in, which decide which textbooks the library
 * shows first. Both are optional, and can be changed later from My Books.
 */
export function PersonaliseScreen({ navigation }: ScreenProps<'Personalise'>) {
  const { t } = useTranslation();
  const [klass, setKlass] = useState<number | null>(settings.getStudyClass());
  const [medium, setMedium] = useState<StudyMedium | null>(settings.getStudyMedium());

  const { colors } = useTheme();
  const profileId = useSession(s => s.profile?.id);
  // Set only when the account server is on and this learner was sent to it at the consent step.
  const serverStudentId = ACCOUNT_API_CONFIGURED && profileId ? settings.getServerStudentId(profileId) : undefined;
  const [nickname, setNickname] = useState('');
  const [busy, setBusy] = useState(false);
  const busyRef = useRef(false);

  const toHome = () => navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }));

  // The last onboarding step: send the class, medium and nickname to the account (best effort), forget the PIN, go home.
  const finish = async (patch: { studyClass?: number; medium?: 'hi' | 'en'; nickname?: string }) => {
    if (busyRef.current) {
      return;
    }
    busyRef.current = true;
    setBusy(true);
    if (ACCOUNT_API_CONFIGURED) {
      if (serverStudentId && Object.keys(patch).length > 0) {
        let timer: ReturnType<typeof setTimeout> | undefined;
        try {
          const timeout = new Promise<'timeout'>(resolve => {
            timer = setTimeout(() => resolve('timeout'), 10_000);
          });
          const outcome = await Promise.race([account().updateStudent(serverStudentId, patch), timeout]);
          if (outcome === 'timeout') {
            log.info('account.personalise_timeout');
          }
        } catch (error) {
          log.info('account.personalise_not_saved', { error: errorField(error) });
        } finally {
          clearTimeout(timer);
        }
      }
      account().forgetPin();
    }
    toHome();
  };
  const typedNickname = serverStudentId && nickname.trim() ? { nickname: nickname.trim() } : {};
  const save = () => {
    settings.setStudyClass(klass);
    settings.setStudyMedium(medium);
    return finish({ ...(klass !== null ? { studyClass: klass } : {}), ...(medium !== null ? { medium } : {}), ...typedNickname });
  };
  const skip = () => finish(typedNickname);

  return (
    <Screen title={t('onboarding.classTitle')}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.row}>
            {AVAILABLE_CLASSES.map(n => (
              <IconButton
                key={n}
                testID={`personalise-class-${n}`}
                icon="books"
                layout="row"
                label={t('onboarding.classN', { n })}
                accessibilityLabel={t('onboarding.classN', { n })}
                selected={klass === n}
                onPress={() => setKlass(n)}
              />
            ))}
          </View>

          <AppText variant="title" accessibilityRole="header">
            {t('onboarding.mediumTitle')}
          </AppText>
          <View style={styles.row}>
            {MEDIA.map(m => (
              <IconButton
                key={m}
                testID={`personalise-medium-${m}`}
                icon="language"
                layout="row"
                label={t(m === 'hi' ? 'onboarding.mediumHi' : 'onboarding.mediumEn')}
                accessibilityLabel={t(m === 'hi' ? 'onboarding.mediumHi' : 'onboarding.mediumEn')}
                selected={medium === m}
                onPress={() => setMedium(m)}
              />
            ))}
          </View>
          {serverStudentId ? (
            <>
              <AppText variant="label" muted>
                {t('onboarding.nicknameLabel')}
              </AppText>
              <TextInput
                testID="personalise-nickname"
                value={nickname}
                onChangeText={setNickname}
                maxLength={40}
                placeholder={t('onboarding.nicknamePlaceholder')}
                placeholderTextColor={colors.textMuted}
                accessibilityLabel={t('onboarding.nicknameLabel')}
                // A child's nickname: never offer the phone owner's saved name or other autofill data.
                autoComplete="off"
                importantForAutofill="no"
                returnKeyType="done"
                style={[styles.input, { color: colors.text, borderColor: colors.border, backgroundColor: colors.surface }]}
              />
            </>
          ) : null}
        </ScrollView>
        <View style={styles.actions}>
          <IconButton
            testID="personalise-start"
            icon="check"
            variant="primary"
            size="lg"
            layout="row"
            disabled={busy}
            label={t('onboarding.start')}
            accessibilityLabel={t('onboarding.start')}
            onPress={save}
          />
          <IconButton
            testID="personalise-skip"
            icon="stepForward"
            variant="ghost"
            layout="row"
            disabled={busy}
            label={t('onboarding.skip')}
            accessibilityLabel={t('onboarding.skip')}
            onPress={skip}
          />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: space(2), paddingBottom: space(2) },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  input: { minHeight: 56, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(2), fontSize: 18 },
  actions: { gap: space(1), paddingBottom: space(2) },
});
