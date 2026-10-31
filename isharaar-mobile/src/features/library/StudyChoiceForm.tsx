/** "Which class do you read in, and in which medium?": two choices and a save button. */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { AVAILABLE_CLASSES, MEDIA, type StudyMedium } from '@/features/library/studyChoice';
import { useTranslation } from '@/i18n';

export interface StudyChoiceFormProps {
  klass: number | null;
  medium: StudyMedium | null;
  onSave: (klass: number, medium: StudyMedium) => void;
}

export function StudyChoiceForm({ klass, medium, onSave }: StudyChoiceFormProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [draftClass, setDraftClass] = useState<number | null>(klass);
  const [draftMedium, setDraftMedium] = useState<StudyMedium | null>(medium);

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <AppText variant="title" accessibilityRole="header">
        {t('library.chooseTitle')}
      </AppText>
      <AppText variant="label" muted>
        {t('library.chooseClass')}
      </AppText>
      <View style={styles.row}>
        {AVAILABLE_CLASSES.map(c => (
          <IconButton
            key={c}
            testID={`study-class-${c}`}
            icon="books"
            layout="row"
            label={t('library.classN', { n: c })}
            accessibilityLabel={t('library.classN', { n: c })}
            selected={draftClass === c}
            onPress={() => setDraftClass(c)}
          />
        ))}
      </View>
      <AppText variant="label" muted>
        {t('library.chooseMedium')}
      </AppText>
      <View style={styles.row}>
        {MEDIA.map(m => (
          <IconButton
            key={m}
            testID={`study-medium-${m}`}
            icon="language"
            layout="row"
            label={t(`library.medium.${m}`)}
            accessibilityLabel={t(`library.medium.${m}`)}
            selected={draftMedium === m}
            onPress={() => setDraftMedium(m)}
          />
        ))}
      </View>
      <IconButton
        testID="study-save"
        icon="check"
        layout="row"
        variant="primary"
        disabled={draftClass === null || draftMedium === null}
        label={t('library.showMyBooks')}
        accessibilityLabel={t('library.showMyBooks')}
        onPress={() => {
          if (draftClass !== null && draftMedium !== null) {
            onSave(draftClass, draftMedium);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space(1.5), padding: space(2), borderRadius: radius.md, borderWidth: 2 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});
