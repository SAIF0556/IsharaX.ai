import { CommonActions } from '@react-navigation/native';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { settings } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { AVAILABLE_CLASSES, MEDIA, type StudyMedium } from '@/features/library/studyChoice';
import { useTranslation } from '@/i18n';

/**
 * "Make it yours": the class and the medium the learner reads in, which decide which textbooks the library
 * shows first. Both are optional, and can be changed later from My Books.
 */
export function PersonaliseScreen({ navigation }: ScreenProps<'Personalise'>) {
  const { t } = useTranslation();
  const [klass, setKlass] = useState<number | null>(settings.getStudyClass());
  const [medium, setMedium] = useState<StudyMedium | null>(settings.getStudyMedium());

  const toHome = () => navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }));
  const save = () => {
    settings.setStudyClass(klass);
    settings.setStudyMedium(medium);
    toHome();
  };

  return (
    <Screen title={t('onboarding.classTitle')}>
      <ScrollView contentContainerStyle={styles.content}>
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
        <AppText variant="label" muted>
          {t('onboarding.moreClasses')}
        </AppText>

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
      </ScrollView>
      <View style={styles.actions}>
        <IconButton
          testID="personalise-start"
          icon="check"
          variant="primary"
          size="lg"
          layout="row"
          label={t('onboarding.start')}
          accessibilityLabel={t('onboarding.start')}
          onPress={save}
        />
        <IconButton
          testID="personalise-skip"
          icon="stepForward"
          variant="ghost"
          layout="row"
          label={t('onboarding.skip')}
          accessibilityLabel={t('onboarding.skip')}
          onPress={toHome}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(2), paddingBottom: space(2) },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  actions: { gap: space(1), paddingBottom: space(2) },
});
