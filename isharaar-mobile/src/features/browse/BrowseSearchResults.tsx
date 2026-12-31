/**
 * Results for the Browse search field (UX audit W-8): starter-pack words first, then Signs
 * Library signs. Words open their Chain Card and signs open the library player, the same as
 * from a category or the library. Scrolling the list puts the keyboard away.
 */
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import { mediaUri } from '@/data/content/media';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import type { Word } from '@/data/repositories/wordsRepo';
import { AppText } from '@/design/components/AppText';
import { WordImage } from '@/design/components/WordImage';
import { chunky } from '@/design/elevation';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { BrowseSearchResult } from '@/features/browse/browseSearch';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';

type Row =
  | { kind: 'heading'; key: string; icon: IconName; title: string }
  | { kind: 'word'; key: string; word: Word }
  | { kind: 'sign'; key: string; video: LibraryVideo };

export function BrowseSearchResults({ result, done }: { result: BrowseSearchResult | null; done: boolean }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const rows: Row[] = result
    ? [
        ...(result.words.length > 0
          ? [{ kind: 'heading', key: 'heading-words', icon: 'words', title: t('browse.starterWords') } as const]
          : []),
        ...result.words.map(word => ({ kind: 'word', key: `word-${word.id}`, word }) as const),
        ...(result.signs.length > 0
          ? [{ kind: 'heading', key: 'heading-signs', icon: 'hand', title: t('library.title') } as const]
          : []),
        ...result.signs.map(video => ({ kind: 'sign', key: `sign-${video.id}`, video }) as const),
      ]
    : [];

  return (
    <FlashList
      testID="browse-search-results"
      data={rows}
      keyExtractor={row => row.key}
      getItemType={row => row.kind}
      // The first tap on a result opens it, instead of only closing the keyboard.
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      ListEmptyComponent={
        done ? (
          <View testID="browse-search-empty" style={styles.empty}>
            <Icon name="search" color={colors.textMuted} size={48} />
            <AppText muted center>
              {t('browse.searchEmpty')}
            </AppText>
          </View>
        ) : null
      }
      renderItem={({ item }) => {
        switch (item.kind) {
          case 'heading':
            return (
              <View style={styles.heading}>
                <Icon name={item.icon} color={colors.textMuted} size={20} />
                <AppText variant="label" muted accessibilityRole="header">
                  {item.title}
                </AppText>
              </View>
            );
          case 'word':
            return <WordRow word={item.word} />;
          case 'sign':
            return <SignRow video={item.video} />;
        }
      }}
    />
  );
}

function ResultRow({
  testID,
  title,
  subtitle,
  accessibilityLabel,
  art,
  onPressIn,
  onPress,
}: {
  testID: string;
  title: string;
  subtitle: string | null;
  accessibilityLabel: string;
  art: React.ReactNode;
  onPressIn?: () => void;
  onPress: () => void;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPressIn={onPressIn}
      onPress={() => {
        haptic('tapConfirm');
        onPress();
      }}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
        chunky(colors.border, pressed),
      ]}>
      <View style={[styles.thumb, { backgroundColor: colors.surfaceAlt }]}>{art}</View>
      <View style={styles.rowText}>
        <AppText variant="body" numberOfLines={2}>
          {title}
        </AppText>
        {subtitle ? (
          <AppText variant="label" muted numberOfLines={1}>
            {subtitle}
          </AppText>
        ) : null}
      </View>
    </Pressable>
  );
}

function WordRow({ word }: { word: Word }) {
  const navigation = useNavigation();
  const language = useSession(s => s.language);
  const title = language === 'hi' && word.lemmaHi ? word.lemmaHi : word.lemmaEn;
  // The other language's lemma, so a Hindi search in the English app still shows what matched.
  const other = title === word.lemmaEn ? word.lemmaHi : word.lemmaEn;
  const target: ChainTarget = { kind: 'word', wordId: word.id };
  return (
    <ResultRow
      testID={`browse-result-word-${word.id}`}
      title={title}
      subtitle={other}
      accessibilityLabel={other ? `${title}, ${other}` : title}
      art={<WordImage uri={mediaUri(word.picture)} />}
      onPressIn={() => prefetchChainCard(target)}
      onPress={() => navigation.navigate('ChainCard', { target, source: 'browse' })}
    />
  );
}

function SignRow({ video }: { video: LibraryVideo }) {
  const navigation = useNavigation();
  const { colors } = useTheme();
  const title = video.variant > 1 ? `${video.title} (${video.variant})` : video.title;
  return (
    <ResultRow
      testID={`browse-result-sign-${video.id}`}
      title={title}
      subtitle={video.gloss || null}
      accessibilityLabel={video.gloss ? `${title}, ${video.gloss}` : title}
      art={<Icon name="hand" color={colors.primary} size={36} />}
      onPress={() => navigation.navigate('LibraryVideo', { videoId: video.id })}
    />
  );
}

const styles = StyleSheet.create({
  heading: { flexDirection: 'row', alignItems: 'center', gap: space(0.75), paddingTop: space(1), paddingBottom: space(1) },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1.5),
    padding: space(1.5),
    marginBottom: space(1),
    borderRadius: radius.md,
    borderWidth: 2,
    minHeight: 64,
  },
  thumb: { width: 64, height: 64, borderRadius: radius.sm, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  rowText: { flex: 1 },
  empty: { alignItems: 'center', gap: space(1.5), marginTop: space(6) },
});
