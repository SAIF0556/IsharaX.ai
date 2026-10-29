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
import { AVAILABLE_CLASSES, classTopicId, MEDIA, topicName, type StudyMedium } from '@/features/library/studyChoice';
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
  const [draftClass, setDraftClass] = useState<number | null>(klass);
  const [draftMedium, setDraftMedium] = useState<StudyMedium | null>(medium);
  const chosen = klass !== null && medium !== null;

  const { data: subjects = [] } = useLocalQuery(
    async () => (chosen ? ((await repos().library?.topics(classTopicId(klass))) ?? []) : []),
    [klass, chosen],
  );

  if (!chosen || editing) {
    const ready = draftClass !== null && draftMedium !== null;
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
          disabled={!ready}
          label={t('library.showMyBooks')}
          accessibilityLabel={t('library.showMyBooks')}
          onPress={() => {
            onChange(draftClass, draftMedium);
            setEditing(false);
          }}
        />
      </View>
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
            setDraftClass(klass);
            setDraftMedium(medium);
            setEditing(true);
          }}
        />
      </View>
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
  card: { gap: space(1.5), padding: space(2), borderRadius: radius.md, borderWidth: 2 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  section: { gap: space(1) },
  heading: { flexDirection: 'row', alignItems: 'center' },
  headingText: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '50%' },
});
