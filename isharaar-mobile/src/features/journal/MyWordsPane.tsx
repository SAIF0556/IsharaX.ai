/**
 * "My Words" journal (FE-1.13): picture tiles, a "difficult" star, and icon filters.
 * No counts are shown, so nothing can shame a slow week.
 */
import { FlashList } from '@shopify/flash-list';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useCurrentProfile, useSession } from '@/app/session';
import { mediaUri } from '@/data/content/media';
import { repos } from '@/data/repositories';
import type { JournalFilter } from '@/data/repositories/journalRepo';
import type { LibraryWordFilter } from '@/data/repositories/libraryWordsRepo';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Tile } from '@/design/components/Tile';
import type { IconName } from '@/design/icons/Icon';
import { space } from '@/design/tokens';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { useTranslation } from '@/i18n';
import type { Word } from '@/data/repositories/wordsRepo';
import { useLocalQuery } from '@/lib/useLocalQuery';

type FilterId = 'all' | 'scanned' | 'browsed' | 'difficult' | 'thisWeek';

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const FILTERS: ReadonlyArray<{ id: FilterId; icon: IconName; label: 'all' | 'scanned' | 'browsed' | 'difficult' | 'thisWeek' }> = [
  { id: 'all', icon: 'words', label: 'all' },
  { id: 'scanned', icon: 'scan', label: 'scanned' },
  { id: 'browsed', icon: 'browse', label: 'browsed' },
  { id: 'difficult', icon: 'star', label: 'difficult' },
  { id: 'thisWeek', icon: 'replay', label: 'thisWeek' },
];

function toFilter(id: FilterId): JournalFilter {
  switch (id) {
    case 'all':
      return {};
    case 'scanned':
      return { source: 'scan' };
    case 'browsed':
      return { source: 'browse' };
    case 'difficult':
      return { difficultOnly: true };
    case 'thisWeek':
      return { since: Date.now() - WEEK_MS };
  }
}

function toLibraryFilter(id: FilterId): LibraryWordFilter | null {
  // Library signs are neither scanned nor browsed by category, so those filters leave them out.
  switch (id) {
    case 'all':
      return {};
    case 'difficult':
      return { difficultOnly: true };
    case 'thisWeek':
      return { since: Date.now() - WEEK_MS };
    default:
      return null;
  }
}

type Item =
  | { kind: 'word'; key: string; firstSeen: number; label: string; word: Word; isDifficult: boolean }
  | { kind: 'sign'; key: string; firstSeen: number; label: string; driveId: string; isDifficult: boolean };

export function MyWordsPane({
  onOpenWord,
  onOpenSign,
}: {
  onOpenWord: (target: ChainTarget) => void;
  onOpenSign: (driveId: string) => void;
}) {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const language = useSession(s => s.language);
  const { colors } = useTheme();
  const [filter, setFilter] = useState<FilterId>('all');

  const { data: items = [], loading } = useLocalQuery(async () => {
    const entries = await repos().journal.list(profile.id, toFilter(filter));
    const words = await repos().words.getMany(entries.map(e => e.wordId));
    const byId = new Map(entries.map(e => [e.wordId, e]));
    const fromWords: Item[] = words.map(word => ({
      kind: 'word',
      key: word.id,
      firstSeen: byId.get(word.id)?.firstSeen ?? 0,
      label: language === 'hi' && word.lemmaHi ? word.lemmaHi : word.lemmaEn,
      word,
      isDifficult: byId.get(word.id)?.isDifficult ?? false,
    }));
    const libraryFilter = toLibraryFilter(filter);
    const signs = libraryFilter ? await repos().libraryWords.list(profile.id, libraryFilter) : [];
    const fromSigns: Item[] = signs.map(s => ({
      kind: 'sign',
      key: `lib:${s.driveId}`,
      firstSeen: s.firstSeen,
      label: s.title,
      driveId: s.driveId,
      isDifficult: s.isDifficult,
    }));
    return [...fromWords, ...fromSigns].sort((a, b) => b.firstSeen - a.firstSeen);
  }, [profile.id, filter, language]);

  return (
    <View style={styles.root}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterBar}
        contentContainerStyle={styles.filters}>
        {FILTERS.map(f => (
          <IconButton
            key={f.id}
            icon={f.icon}
            layout="row"
            label={t(`journal.${f.label}`)}
            accessibilityLabel={t(`journal.${f.label}`)}
            selected={filter === f.id}
            onPress={() => setFilter(f.id)}
          />
        ))}
      </ScrollView>

      {!loading && items.length === 0 ? (
        <View style={[styles.emptyCard, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <Icon name="words" color={colors.textMuted} size={48} />
          <AppText variant="body" muted center>
            {t('journal.empty')}
          </AppText>
        </View>
      ) : (
        <FlashList
          data={items}
          numColumns={3}
          keyExtractor={item => item.key}
          renderItem={({ item }) => {
            if (item.kind === 'sign') {
              return (
                <Tile
                  label={item.label}
                  accessibilityLabel={item.label}
                  art={<Icon name="hand" color={colors.primary} size={48} />}
                  starred={item.isDifficult}
                  onPress={() => onOpenSign(item.driveId)}
                />
              );
            }
            const target: ChainTarget = { kind: 'word', wordId: item.word.id };
            return (
              <Tile
                label={item.label}
                accessibilityLabel={item.label}
                pictureUri={mediaUri(item.word.picture)}
                starred={item.isDifficult}
                onPressIn={() => prefetchChainCard(target)}
                onPress={() => onOpenWord(target)}
              />
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  // A horizontal ScrollView grows to fill its parent by default; keep it chip-height.
  filterBar: { flexGrow: 0 },
  filters: { gap: space(1), paddingBottom: space(1.5), alignItems: 'flex-start' },
  emptyCard: {
    marginTop: space(4),
    padding: space(3),
    borderRadius: 16,
    borderWidth: 2,
    alignItems: 'center',
    gap: space(1.5),
  },
});
