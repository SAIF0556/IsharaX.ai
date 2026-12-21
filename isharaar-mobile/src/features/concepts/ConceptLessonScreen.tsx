/**
 * One picture lesson: an animated line drawing, a sentence under it, and Previous / Next at the
 * bottom. Linked signs for the step's key words sit under the sentence.
 */
import { useKeepAwake } from 'expo-keep-awake';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';
import type { ScreenProps } from '@/app/navigation/types';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { ProgressBar } from '@/design/components/ProgressBar';
import { Screen } from '@/design/components/Screen';
import { Icon } from '@/design/icons/Icon';
import { chunky } from '@/design/elevation';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { CheckCard } from '@/features/concepts/CheckCard';
import { rolePalette } from '@/features/concepts/palette';
import { chapterProgress, useLessonsDone } from '@/features/concepts/progress';
import { Confetti } from '@/features/play/Confetti';
import { LineArtView } from '@/features/concepts/LineArtView';
import { useSceneClock, useStillPictures } from '@/features/concepts/useSceneClock';
import { useContentLanguage } from '@/features/study/useContentLanguage';
import { useTranslation } from '@/i18n';
import { frameAt } from '@/lineart/frame';
import { chapterOfLesson, lessonById } from '@/lineart/lessons';
import { haptic } from '@/lib/haptics';
import { errorField, log } from '@/lib/logger';
import { useConfirmLeave } from '@/lib/useConfirmLeave';

const MAX_CHIPS = 4;

export function ConceptLessonScreen({ navigation, route }: ScreenProps<'ConceptLesson'>) {
  const { t } = useTranslation();
  const { colors, highContrast } = useTheme();
  // The screen stays on while a lesson is open: a learner reading and watching slowly is not idle.
  useKeepAwake('picture-lesson');
  // Captions follow the study medium (Hindi medium -> Hindi), else the app language.
  const language = useContentLanguage();
  const lesson = lessonById(route.params.lessonId);
  const chapter = lesson ? chapterOfLesson(lesson.id) : undefined;
  const { done, markDone } = useLessonsDone();
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);
  // Steps whose quick check has been answered (right, or shown after two wrong tries).
  const [solved, setSolved] = useState<ReadonlySet<string>>(new Set());
  const still = useStillPictures();
  const palette = useMemo(() => rolePalette(colors, highContrast), [colors, highContrast]);

  const current = lesson?.steps[index];
  const { t: time, replay } = useSceneClock(current?.scene.duration ?? 0, `${lesson?.id}:${index}`, still);
  const frame = useMemo(() => (current ? frameAt(current.scene, time, language) : null), [current, time, language]);
  const pictureDone = current ? time >= current.scene.duration + 1 : false;

  const [signs, setSigns] = useState<Array<{ term: string; video: LibraryVideo }>>([]);
  const terms = current?.terms;
  useEffect(() => {
    let alive = true;
    setSigns([]);
    const library = repos().library;
    if (!library || !terms || terms.length === 0) {
      return undefined;
    }
    library.byLowerTitles(terms).then(
      found => {
        if (!alive) {
          return;
        }
        const list = terms.flatMap(term => {
          const video = found.get(term)?.[0];
          return video ? [{ term, video }] : [];
        });
        setSigns(list.slice(0, MAX_CHIPS));
      },
      error => {
        if (alive) {
          setSigns([]);
        }
        log.error('concepts.signs_failed', { error: errorField(error) });
      },
    );
    return () => {
      alive = false;
    };
  }, [terms]);

  const stepId = current?.id;
  const markSolved = useCallback(() => {
    if (stepId) {
      setSolved(prev => new Set(prev).add(stepId));
    }
  }, [stepId]);

  // The lesson counts as done only at the end, so ask before leaving part-way.
  useConfirmLeave(!finished && (index > 0 || solved.size > 0));

  if (!lesson || !current || !frame) {
    return (
      <Screen title={t('concepts.title')} back>
        <AppText muted center>
          {t('concepts.notFound')}
        </AppText>
      </Screen>
    );
  }

  const lessons = chapter?.lessons ?? [lesson];
  const position = lessons.findIndex(l => l.id === lesson.id);
  const nextLesson = lessons[position + 1];
  const last = index === lesson.steps.length - 1;
  const caption = current.caption[language];
  const waiting = Boolean(current.check) && !solved.has(current.id);

  const goNext = () => {
    if (!last) {
      setIndex(index + 1);
      return;
    }
    haptic('correct');
    markDone(lesson.id);
    setFinished(true);
  };

  if (finished) {
    const after = chapter ? chapterProgress(chapter, [...done.filter(id => id !== lesson.id), lesson.id]) : undefined;
    const chapterDone = after ? after.done === after.total : false;
    return (
      <Screen title={lesson.title[language]} back>
        <View style={styles.finish}>
          <Animated.View
            entering={still ? undefined : ZoomIn.springify().damping(9).stiffness(200)}
            style={[styles.finishBadge, { backgroundColor: colors.primary, borderBottomColor: colors.primaryEdge }]}>
            <Icon name="check" color={colors.onPrimary} size={64} strokeWidth={3} />
          </Animated.View>
          <AppText testID="concept-finished" variant="display" center accessibilityRole="header">
            {chapterDone ? t('concepts.chapterDone') : t('concepts.lessonDone')}
          </AppText>
          <AppText center muted>
            {t('concepts.lessonDoneBody', { title: lesson.title[language] })}
          </AppText>
          {after ? (
            <View style={styles.finishProgress}>
              <ProgressBar fraction={after.fraction} accessibilityLabel={t('concepts.progress', { done: after.done, total: after.total })} />
              <AppText variant="label" muted center>
                {t('concepts.progress', { done: after.done, total: after.total })}
              </AppText>
            </View>
          ) : null}
        </View>
        <View style={styles.buttons}>
          <IconButton
            testID="concept-all"
            icon="back"
            label={t('concepts.backToLessons')}
            accessibilityLabel={t('concepts.backToLessons')}
            onPress={() => navigation.goBack()}
          />
          {nextLesson ? (
            <IconButton
              testID="concept-finish-next"
              icon="stepForward"
              variant="primary"
              label={t('concepts.nextLesson')}
              accessibilityLabel={t('concepts.nextLesson')}
              onPress={() => navigation.replace('ConceptLesson', { lessonId: nextLesson.id })}
            />
          ) : null}
        </View>
        {!still ? <Confetti burst={1} level={chapterDone ? 'big' : 'medium'} origin={{ x: 0.5, y: 0.28 }} /> : null}
      </Screen>
    );
  }

  return (
    <Screen title={lesson.title[language]} back>
      <ProgressBar
        fraction={index / lesson.steps.length}
        accessibilityLabel={t('concepts.stepOf', { n: index + 1, total: lesson.steps.length })}
        style={styles.progress}
      />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={[styles.picture, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <LineArtView frame={frame} palette={palette} label={`${t('concepts.picture')}. ${caption}`} />
        </View>
        <View style={[styles.bubble, { backgroundColor: colors.infoTint, borderColor: colors.infoBorder }]}>
          <AppText testID="concept-caption" variant="body" style={styles.caption}>
            {caption}
          </AppText>
        </View>
        {current.check && (pictureDone || still) ? (
          <CheckCard key={current.id} check={current.check} language={language} onSolved={markSolved} still={still} />
        ) : null}
        {signs.length > 0 ? (
          <View style={styles.signs}>
            <AppText variant="label" muted>
              {t('concepts.signsFor')}
            </AppText>
            <View style={styles.chips}>
              {signs.map(({ term, video }) => (
                <Pressable
                  key={term}
                  testID={`concept-sign-${term}`}
                  accessibilityRole="button"
                  accessibilityLabel={video.title}
                  onPress={() => navigation.navigate('LibraryVideo', { videoId: video.id })}
                  style={({ pressed }) => [
                    styles.chip,
                    { backgroundColor: colors.surface, borderColor: colors.border },
                    chunky(colors.border, pressed),
                  ]}>
                  <Icon name="hand" color={colors.primary} size={24} />
                  <AppText variant="label">{video.title}</AppText>
                </Pressable>
              ))}
            </View>
          </View>
        ) : null}
      </ScrollView>

      <View style={styles.bar}>
        <View style={styles.buttons}>
          <IconButton
            testID="concept-previous"
            icon="stepBack"
            accessibilityLabel={t('concepts.previous')}
            disabled={index === 0}
            onPress={() => setIndex(index - 1)}
          />
          {!still ? (
            <IconButton testID="concept-replay" icon="replay" accessibilityLabel={t('concepts.replay')} onPress={replay} />
          ) : null}
          <IconButton
            testID="concept-next"
            icon={last ? 'check' : 'stepForward'}
            layout="row"
            variant="primary"
            style={styles.continue}
            label={last ? t('concepts.done') : t('concepts.continue')}
            accessibilityLabel={last ? t('concepts.done') : t('concepts.continue')}
            disabled={waiting}
            onPress={goNext}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { marginBottom: space(1) },
  content: { paddingBottom: space(2), gap: space(1.5) },
  picture: { borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md, overflow: 'hidden', padding: space(1) },
  bubble: { borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md, padding: space(1.5) },
  caption: { lineHeight: 28 },
  signs: { gap: space(1) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    minHeight: 56,
    paddingHorizontal: space(2),
    borderWidth: 2,
    borderRadius: radius.pill,
  },
  bar: { paddingTop: space(1), paddingBottom: space(1) },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', gap: space(1) },
  continue: { flex: 1 },
  finish: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(2) },
  finishBadge: { width: 120, height: 120, borderRadius: 60, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 6 },
  finishProgress: { alignSelf: 'stretch', gap: space(0.5), paddingHorizontal: space(2) },
});
