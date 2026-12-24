/**
 * Chapter games: the games of one chapter (authored games, then the sign game when the chapter's Signs
 * Library topic has enough signs in the learner's medium), each with the learner's best stars, and a link
 * to the chapter's picture lessons when it has some.
 */
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { chapterGames } from '@/chapterGames';
import type { PlayableGame } from '@/chapterGames/types';
import { AppText } from '@/design/components/AppText';
import { Screen } from '@/design/components/Screen';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { KIND_ICON } from '@/features/chapterGames/kindIcon';
import { Row } from '@/features/chapterGames/Row';
import { StarRow } from '@/features/chapterGames/StarRow';
import { useChapterSignGame } from '@/features/chapterGames/useChapterSignGame';
import { useGameStars } from '@/features/chapterGames/useGameStars';
import { useContentLanguage } from '@/features/study/useContentLanguage';
import { useTranslation } from '@/i18n';
import { classChapter } from '@/lineart/lessons';
import { chapterTitle, topicIdOf } from '@/lineart/lessons/subjects';

export function ChapterGameListScreen({ navigation, route }: ScreenProps<'ChapterGameList'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const language = useContentLanguage();
  const other = language === 'hi' ? 'en' : 'hi';
  const { best } = useGameStars();
  const { klass, subject, chapter } = route.params;
  const entry = chapterGames(klass, subject, chapter);
  const title = chapterTitle(klass, subject, chapter);
  const signGame = useChapterSignGame(klass, subject, chapter, entry?.topicId ?? topicIdOf(klass, subject, chapter), language);
  const lessons = classChapter(klass, subject, chapter);
  const games: PlayableGame[] = [...(entry?.games ?? []), ...(signGame ? [signGame] : [])];

  const open = (gameId: string) => navigation.navigate('ChapterGamePlay', { klass, subject, chapter, gameId });

  return (
    <Screen title={t('chapterGames.title')} back>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={[styles.hero, { backgroundColor: colors.primaryTint, borderColor: colors.primary }]}>
          <AppText variant="label" color={colors.primaryText}>
            {t('chapterGames.chapterN', { n: chapter })}
          </AppText>
          <AppText variant="title" accessibilityRole="header">
            {title[language]}
          </AppText>
          <AppText variant="label" muted>
            {title[other]}
          </AppText>
        </View>

        {lessons && lessons.lessons.length > 0 ? (
          <Row
            testID="games-open-lessons"
            icon="picture"
            title={t('chapterGames.lessons')}
            accessibilityLabel={t('chapterGames.lessons')}
            onPress={() => navigation.navigate('ConceptList', { klass, chapter, subject })}
          />
        ) : null}

        {games.map(game => {
          const stars = best[game.id] ?? 0;
          return (
            <Row
              key={game.id}
              testID={`game-${game.id}`}
              icon={KIND_ICON[game.kind]}
              title={game.title[language]}
              subtitle={t(`chapterGames.kind.${game.kind}`)}
              accessibilityLabel={`${game.title[language]}, ${t(`chapterGames.kind.${game.kind}`)}, ${stars > 0 ? t('chapterGames.bestStars', { count: stars }) : t('chapterGames.notPlayed')}`}
              onPress={() => open(game.id)}>
              <StarRow stars={stars} size={18} label={stars > 0 ? t('chapterGames.bestStars', { count: stars }) : t('chapterGames.notPlayed')} />
            </Row>
          );
        })}

        {signGame === undefined ? (
          <AppText testID="games-loading-signs" variant="label" muted>
            {t('chapterGames.loadingSigns')}
          </AppText>
        ) : null}
        {signGame !== undefined && games.length === 0 ? (
          <View style={[styles.empty, { borderColor: colors.border }]}>
            <AppText testID="games-none" muted center>
              {t('chapterGames.noGames')}
            </AppText>
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  hero: { gap: space(0.5), padding: space(2), borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.lg },
  empty: { padding: space(2), borderWidth: 2, borderStyle: 'dashed', borderRadius: radius.md },
});
