/**
 * The picture lessons of one chapter as a learning path: a progress card on top, then every lesson
 * under its textbook section on a numbered rail (a tick once finished). Tapping a lesson opens it.
 */
import React from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { ProgressBar } from '@/design/components/ProgressBar';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { chunky } from '@/design/elevation';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { chapterProgress, useLessonsDone } from '@/features/concepts/progress';
import { useContentLanguage } from '@/features/study/useContentLanguage';
import { useTranslation } from '@/i18n';
import { CHAPTERS, chapterLessonsIn, classChapter, classOfChapter } from '@/lineart/lessons';
import { chapterGames } from '@/chapterGames';

const NODE = 56;
/** Distance from the top of a row to the middle of its node (the node sits `space(1)` down). */
const NODE_CENTRE = space(1) + NODE / 2;

export function ConceptListScreen({ navigation, route }: ScreenProps<'ConceptList'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const language = useContentLanguage();
  const { done } = useLessonsDone();
  const subject = route?.params?.subject ?? 'maths';
  const chapter = classChapter(route?.params?.klass ?? 6, subject, route?.params?.chapter ?? 6) ?? (CHAPTERS[5] as (typeof CHAPTERS)[number]);
  const klass = classOfChapter(chapter);
  const games = chapterGames(klass, chapter.subject, chapter.number);
  const progress = chapterProgress(chapter, done);
  const finished = new Set(done);
  const open = (lessonId: string) => navigation.navigate('ConceptLesson', { lessonId });
  const target = progress.next ?? chapter.lessons[0]?.id;

  let counter = 0;
  return (
    <Screen title={chapter.title[language]} back>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.hero, { backgroundColor: colors.primaryTint, borderColor: colors.primary, borderBottomColor: colors.primaryEdge }]}>
          <View style={styles.heroTop}>
            <View style={[styles.badge, { backgroundColor: colors.primary, borderBottomColor: colors.primaryEdge }]}>
              <AppText variant="display" color={colors.onPrimary} accessibilityLabel={t('concepts.chapterTitle', { n: chapter.number })}>
                {chapter.number}
              </AppText>
            </View>
            <View style={styles.heroText}>
              <AppText variant="label" color={colors.primaryText}>
                {t('concepts.chapterTitle', { n: chapter.number })}
              </AppText>
              <AppText variant="title" numberOfLines={2}>
                {chapter.title[language]}
              </AppText>
            </View>
          </View>
          <ProgressBar
            fraction={progress.fraction}
            accessibilityLabel={t('concepts.progress', { done: progress.done, total: progress.total })}
          />
          <AppText variant="label" muted>
            {t('concepts.progress', { done: progress.done, total: progress.total })}
          </AppText>
          {target ? (
            <IconButton
              testID="concept-continue"
              icon={progress.next ? 'stepForward' : 'replay'}
              layout="row"
              variant="primary"
              size="lg"
              label={progress.done === 0 ? t('concepts.start') : progress.next ? t('concepts.continue') : t('concepts.review')}
              accessibilityLabel={progress.done === 0 ? t('concepts.start') : progress.next ? t('concepts.continue') : t('concepts.review')}
              onPress={() => open(target)}
            />
          ) : null}
        </View>

        {games ? (
          <Pressable
            testID="concept-chapter-games"
            accessibilityRole="button"
            accessibilityLabel={`${t('chapterGames.title')}, ${t('chapterGames.linkBody')}`}
            onPress={() => navigation.navigate('ChapterGameList', { klass, subject: chapter.subject, chapter: chapter.number })}
            style={({ pressed }) => [styles.gamesLink, { backgroundColor: colors.surface, borderColor: colors.border }, chunky(colors.border, pressed)]}>
            <Icon name="games" color={colors.primary} size={32} />
            <View style={styles.text}>
              <AppText variant="body">{t('chapterGames.title')}</AppText>
              <AppText variant="label" muted>
                {games.games.length > 0 ? `${t('chapterGames.linkBody')} · ${t('chapterGames.gameCount', { count: games.games.length })}` : t('chapterGames.linkBody')}
              </AppText>
            </View>
            <Icon name="stepForward" color={colors.textMuted} size={24} />
          </Pressable>
        ) : null}

        {chapter.sections.map(section => {
          const lessons = chapterLessonsIn(chapter, section.id);
          if (lessons.length === 0) {
            return null;
          }
          return (
            <View key={section.id} style={styles.section}>
              <View style={[styles.sectionHeader, { backgroundColor: colors.infoTint, borderColor: colors.infoBorder }]}>
                <AppText variant="title" color={colors.infoText} accessibilityRole="header" style={styles.sectionTitle}>
                  {section.title[language]}
                </AppText>
                <AppText variant="label" color={colors.infoText}>
                  {t('concepts.sectionRef', { ref: section.ref })}
                </AppText>
              </View>
              {lessons.map((lesson, i) => {
                counter += 1;
                const isDone = finished.has(lesson.id);
                const isNext = lesson.id === progress.next;
                const isFirst = i === 0;
                const isLast = i === lessons.length - 1;
                return (
                  <View key={lesson.id} style={styles.pathRow}>
                    <View style={styles.rail}>
                      {isFirst && isLast ? null : (
                        <View
                          style={[
                            styles.railLine,
                            { backgroundColor: colors.border },
                            isFirst ? styles.railFirst : isLast ? styles.railLast : styles.railMiddle,
                          ]}
                        />
                      )}
                      <View
                        style={[
                          styles.node,
                          isDone
                            ? { backgroundColor: colors.primary, borderColor: colors.primaryEdge }
                            : isNext
                              ? { backgroundColor: colors.infoTint, borderColor: colors.info }
                              : { backgroundColor: colors.surfaceAlt, borderColor: colors.border },
                        ]}>
                        {isDone ? (
                          <Icon name="check" color={colors.onPrimary} size={28} strokeWidth={3} />
                        ) : (
                          <AppText variant="title" color={isNext ? colors.infoText : colors.textMuted}>
                            {counter}
                          </AppText>
                        )}
                      </View>
                    </View>
                    <Pressable
                      testID={`concept-${lesson.id}`}
                      accessibilityRole="button"
                      accessibilityLabel={`${lesson.title[language]}${isDone ? `, ${t('concepts.done')}` : ''}`}
                      onPress={() => open(lesson.id)}
                      style={({ pressed }) => [
                        styles.row,
                        isNext
                          ? { backgroundColor: colors.infoTint, borderColor: colors.infoBorder }
                          : { backgroundColor: colors.surface, borderColor: colors.border },
                        chunky(isNext ? colors.infoBorder : colors.border, pressed),
                      ]}>
                      <View style={styles.text}>
                        <AppText variant="body" numberOfLines={3}>
                          {lesson.title[language]}
                        </AppText>
                        <AppText variant="label" muted>
                          {t('concepts.stepCount', { count: lesson.steps.length })}
                        </AppText>
                      </View>
                    </Pressable>
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(2.5), paddingBottom: space(3) },
  hero: { gap: space(1.25), padding: space(2), borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.lg },
  heroTop: { flexDirection: 'row', alignItems: 'center', gap: space(1.5) },
  heroText: { flex: 1 },
  badge: { width: 64, height: 64, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 4 },
  section: { gap: space(0.5) },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    padding: space(1.5),
    marginBottom: space(1),
    borderWidth: 2,
    borderRadius: radius.md,
  },
  sectionTitle: { flex: 1 },
  pathRow: { flexDirection: 'row', alignItems: 'stretch', gap: space(1.5) },
  rail: { width: NODE, alignItems: 'center' },
  railFirst: { top: NODE_CENTRE, bottom: 0 },
  railLast: { top: 0, height: NODE_CENTRE },
  railMiddle: { top: 0, bottom: 0 },
  railLine: { position: 'absolute', width: 6, borderRadius: 3, left: NODE / 2 - 3 },
  node: {
    width: NODE,
    height: NODE,
    marginTop: space(1),
    borderRadius: NODE / 2,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  row: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 72,
    padding: space(1.5),
    marginBottom: space(1),
    borderWidth: 2,
    borderRadius: radius.md,
  },
  text: { flex: 1 },
  gamesLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1.5),
    minHeight: 64,
    padding: space(1.5),
    borderWidth: 2,
    borderRadius: radius.md,
  },
});
