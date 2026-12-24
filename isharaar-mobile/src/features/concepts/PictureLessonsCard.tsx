import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '@/design/components/AppText';
import { Icon } from '@/design/icons/Icon';
import { chunky } from '@/design/elevation';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { useTranslation } from '@/i18n';
import { chapterForTopic, classOfChapter } from '@/lineart/lessons';

export interface PictureLessonsCardProps {
  topicId: string;
  /** Called with the chapter number whose lessons to open, and its class (1 to 6). */
  onOpen: (chapter: number, klass: number) => void;
}

/** Shown at the top of a library topic whose chapter has picture lessons. */
export function PictureLessonsCard({ topicId, onOpen }: PictureLessonsCardProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const chapter = chapterForTopic(topicId);
  if (!chapter) {
    return null;
  }
  const count = chapter.lessons.length;
  return (
    <Pressable
      testID="picture-lessons"
      accessibilityRole="button"
      accessibilityLabel={`${t('concepts.open')}, ${t('concepts.lessonCount', { count })}`}
      onPress={() => onOpen(chapter.number, classOfChapter(chapter))}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.primaryTint, borderColor: colors.primary },
        chunky(colors.primaryEdge, pressed),
      ]}>
      <View style={[styles.icon, { backgroundColor: colors.surface }]}>
        <Icon name="picture" color={colors.primary} size={36} />
      </View>
      <View style={styles.text}>
        <AppText variant="body">{t('concepts.open')}</AppText>
        <AppText variant="label" muted>
          {t('concepts.openBody')} · {t('concepts.lessonCount', { count })}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(2),
    minHeight: 72,
    padding: space(1),
    borderWidth: 2,
    borderRadius: radius.md,
  },
  icon: { width: 56, height: 56, borderRadius: radius.sm, alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1 },
});
