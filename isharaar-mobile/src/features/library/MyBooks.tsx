/**
 * "My books": the learner picks a class and a medium once, and the library then opens on their
 * textbooks: subject → chapter → the signs for that chapter. Until they choose, it asks.
 */
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Tile } from '@/design/components/Tile';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { NcertDownloadCard } from '@/features/books/NcertDownloadCard';
import { StudyChoiceForm } from '@/features/library/StudyChoiceForm';
import { classTopicId, topicName, type StudyMedium } from '@/features/library/studyChoice';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

export interface MyBooksProps {
  klass: number | null;
  medium: StudyMedium | null;
  onChange: (klass: number | null, medium: StudyMedium | null) => void;
  onOpenSubject: (topicId: string) => void;
}

export function MyBooks({ klass, medium, onChange, onOpenSubject }: MyBooksProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const language = useSession(s => s.language);
  const [editing, setEditing] = useState(false);
  const chosen = klass !== null && medium !== null;

  const { data: subjects = [] } = useLocalQuery(
    async () => (chosen ? ((await repos().library?.topics(classTopicId(klass))) ?? []) : []),
    [klass, chosen],
  );

  if (!chosen || editing) {
    return (
      <StudyChoiceForm
        klass={klass}
        medium={medium}
        onSave={(nextClass, nextMedium) => {
          onChange(nextClass, nextMedium);
          setEditing(false);
        }}
      />
    );
  }

  return (
    <View style={styles.section}>
      <View style={styles.heading}>
        <AppText variant="title" style={styles.headingText} accessibilityRole="header">
          {t('library.myBooks', { n: klass, medium: t(`library.medium.${medium}`) })}
        </AppText>
        <IconButton
          testID="study-change"
          icon="settings"
          variant="ghost"
          accessibilityLabel={t('library.changeClass')}
          onPress={() => {
            setEditing(true);
          }}
        />
      </View>
      <NcertDownloadCard klass={klass} medium={medium} />
      <View style={styles.grid}>
        {subjects.map(subject => (
          <View key={subject.id} style={styles.cell}>
            <Tile
              testID={`book-${subject.id}`}
              label={`${topicName(subject, language, medium)} · ${subject.videoCount}`}
              accessibilityLabel={`${topicName(subject, language, medium)}, ${t('library.signCount', { count: subject.videoCount })}`}
              art={<Icon name="books" color={colors.primary} size={48} />}
              onPress={() => onOpenSubject(subject.id)}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space(1.5), padding: space(2), borderRadius: radius.md, borderWidth: 2, borderBottomWidth: 4 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  section: { gap: space(1) },
  heading: { flexDirection: 'row', alignItems: 'center' },
  headingText: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '50%' },
});
