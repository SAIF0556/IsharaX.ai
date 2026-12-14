/**
 * Chapter games, first screen: the class (the learner's study class first; a class with no games yet says
 * "coming soon") and its subjects, each with how many stars the learner has earned in it.
 */
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { chapterGamesOf, classHasGames, GAME_CLASSES, subjectsForClass, type ChapterGames } from '@/chapterGames';
import { gamesProgress } from '@/chapterGames/engine';
import { signMatchId } from '@/chapterGames/signMatch';
import { settings } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { Row } from '@/features/chapterGames/Row';
import { useGameStars } from '@/features/chapterGames/useGameStars';
import { useContentLanguage } from '@/features/study/useContentLanguage';
import { useTranslation } from '@/i18n';
import { SUBJECTS_INFO, type Subject } from '@/lineart/lessons/subjects';

/**
 * The game ids that count towards a chapter's stars: its authored games, plus its sign game once played
 * (whether a chapter has a sign game depends on the Signs Library, so an unplayed one is not counted).
 */
export const chapterGameIds = (c: ChapterGames, best: Readonly<Record<string, number>>): string[] => {
  const sign = signMatchId(c.subject, c.chapter);
  return [...c.games.map(g => g.id), ...(best[sign] ? [sign] : [])];
};

/** Every counted game id of a subject. */
export const subjectGameIds = (klass: number, subject: Subject, best: Readonly<Record<string, number>>): string[] =>
  chapterGamesOf(klass, subject).flatMap(c => chapterGameIds(c, best));

export function ChapterGamesScreen({ navigation, route }: ScreenProps<'ChapterGames'>) {
  const { t } = useTranslation();
  const language = useContentLanguage();
  const { best } = useGameStars();
  const [klass, setKlass] = useState<number>(() => route?.params?.klass ?? settings.getStudyClass() ?? 6);
  const studyClass = settings.getStudyClass();
  const subjects = subjectsForClass(klass);

  return (
    <Screen title={t('chapterGames.title')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="label" muted accessibilityRole="header">
          {t('chapterGames.classTitle')}
        </AppText>
        <View style={styles.classes} accessibilityRole="radiogroup" accessibilityLabel={t('chapterGames.classTitle')}>
          {GAME_CLASSES.map(n => (
            <IconButton
              key={n}
              testID={`games-class-${n}`}
              icon={n === studyClass ? 'starFilled' : 'books'}
              layout="row"
              label={String(n)}
              accessibilityLabel={`${t('chapterGames.classN', { n })}${n === studyClass ? `, ${t('chapterGames.yourClass')}` : ''}${classHasGames(n) ? '' : `, ${t('chapterGames.comingSoon')}`}`}
              selected={klass === n}
              onPress={() => setKlass(n)}
            />
          ))}
        </View>

        <AppText variant="title" accessibilityRole="header">
          {t('chapterGames.classN', { n: klass })}
        </AppText>
        {subjects.length === 0 ? (
          <AppText testID="games-class-soon" muted>
            {t('chapterGames.classSoon', { n: klass })}
          </AppText>
        ) : (
          <>
            <AppText variant="label" muted accessibilityRole="header">
              {t('chapterGames.subjectsTitle')}
            </AppText>
            {subjects.map(subject => {
              const info = SUBJECTS_INFO[subject];
              const progress = gamesProgress(subjectGameIds(klass, subject, best), best);
              const other = language === 'hi' ? 'en' : 'hi';
              return (
                <Row
                  key={subject}
                  testID={`games-subject-${subject}`}
                  icon="books"
                  title={info.name[language]}
                  subtitle={`${info.name[other]} · ${t('chapterGames.starsOf', { stars: progress.stars, max: progress.maxStars })}`}
                  accessibilityLabel={`${info.name[language]}, ${t('chapterGames.starsOf', { stars: progress.stars, max: progress.maxStars })}`}
                  onPress={() => navigation.navigate('ChapterGamesSubject', { klass, subject })}
                />
              );
            })}
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  classes: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});
