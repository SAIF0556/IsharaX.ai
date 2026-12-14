/** Chapter games: the chapters of one subject (title in both languages), with games played and stars. */
import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { chapterGamesOf } from '@/chapterGames';
import { gamesProgress } from '@/chapterGames/engine';
import { AppText } from '@/design/components/AppText';
import { ProgressBar } from '@/design/components/ProgressBar';
import { Screen } from '@/design/components/Screen';
import { space } from '@/design/tokens';
import { chapterGameIds } from '@/features/chapterGames/ChapterGamesScreen';
import { Row } from '@/features/chapterGames/Row';
import { useGameStars } from '@/features/chapterGames/useGameStars';
import { useContentLanguage } from '@/features/study/useContentLanguage';
import { useTranslation } from '@/i18n';
import { chapterTitle, SUBJECTS_INFO } from '@/lineart/lessons/subjects';

export function ChapterGamesSubjectScreen({ navigation, route }: ScreenProps<'ChapterGamesSubject'>) {
  const { t } = useTranslation();
  const language = useContentLanguage();
  const other = language === 'hi' ? 'en' : 'hi';
  const { best } = useGameStars();
  const { klass, subject } = route.params;
  const chapters = chapterGamesOf(klass, subject);

  return (
    <Screen title={`${SUBJECTS_INFO[subject].name[language]} · ${t('chapterGames.classN', { n: klass })}`} back>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="label" muted accessibilityRole="header">
          {t('chapterGames.chaptersTitle')}
        </AppText>
        {chapters.length === 0 ? <AppText muted>{t('chapterGames.classSoon', { n: klass })}</AppText> : null}
        {chapters.map(c => {
          const title = chapterTitle(subject, c.chapter);
          const progress = gamesProgress(chapterGameIds(c, best), best);
          const summary =
            c.games.length > 0
              ? `${t('chapterGames.gameCount', { count: c.games.length })} · ${t('chapterGames.starsOf', { stars: progress.stars, max: progress.maxStars })}`
              : t('chapterGames.comingSoon');
          return (
            <Row
              key={c.chapter}
              testID={`games-chapter-${c.chapter}`}
              badge={String(c.chapter)}
              title={title[language]}
              subtitle={`${title[other]} · ${summary}`}
              accessibilityLabel={`${t('chapterGames.chapterN', { n: c.chapter })}, ${title[language]}, ${summary}`}
              onPress={() => navigation.navigate('ChapterGameList', { klass, subject, chapter: c.chapter })}>
              {c.games.length > 0 ? <ProgressBar fraction={progress.maxStars === 0 ? 0 : progress.stars / progress.maxStars} height={10} /> : null}
            </Row>
          );
        })}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
});
