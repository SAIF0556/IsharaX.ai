/**
 * "Class 7 · Science": the subject the games, the daily review and the garden draw words from. The
 * choice is remembered per learner. Shown only once a class is chosen and the class has subjects.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { space } from '@/design/tokens';
import type { StudyScopeInfo } from '@/features/study/useStudyScope';
import { useTranslation } from '@/i18n';

export function SubjectChooser({ info }: { info: Pick<StudyScopeInfo, 'scope' | 'subjects' | 'label' | 'setSubject'> }) {
  const { t } = useTranslation();
  const { scope, subjects, label, setSubject } = info;
  if (!scope || subjects.length === 0) {
    return null;
  }
  return (
    <View testID="subject-chooser" style={styles.root}>
      <AppText variant="label" muted accessibilityRole="header">
        {t('study.playingFrom', { scope: label })}
      </AppText>
      <View style={styles.row} accessibilityRole="radiogroup" accessibilityLabel={t('study.subjectTitle')}>
        <IconButton
          testID="subject-all"
          icon="books"
          layout="row"
          label={t('study.allSubjects')}
          accessibilityLabel={t('study.allSubjects')}
          selected={scope.subjectId === null}
          onPress={() => setSubject(null)}
        />
        {subjects.map(subject => (
          <IconButton
            key={subject.id}
            testID={`subject-${subject.id}`}
            icon="books"
            layout="row"
            label={subject.name}
            accessibilityLabel={subject.name}
            selected={scope.subjectId === subject.id}
            onPress={() => setSubject(subject.id)}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: space(1) },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});
