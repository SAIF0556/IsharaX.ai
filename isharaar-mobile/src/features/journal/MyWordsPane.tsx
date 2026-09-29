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
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Tile } from '@/design/components/Tile';
import type { IconName } from '@/design/icons/Icon';
import { space } from '@/design/tokens';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { useTranslation } from '@/i18n';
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

export function MyWordsPane({ onOpenWord }: { onOpenWord: (target: ChainTarget) => void }) {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const language = useSession(s => s.language);
  const [filter, setFilter] = useState<FilterId>('all');

  const { data: items = [], loading } = useLocalQuery(async () => {
    const entries = await repos().journal.list(profile.id, toFilter(filter));
    const words = await repos().words.getMany(entries.map(e => e.wordId));
    const starred = new Map(entries.map(e => [e.wordId, e.isDifficult]));
    return words.map(word => ({ word, isDifficult: starred.get(word.id) ?? false }));
  }, [profile.id, filter]);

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
        <AppText muted center style={styles.empty}>
          {t('journal.empty')}
        </AppText>
      ) : (
        <FlashList
          data={items}
          numColumns={3}
          keyExtractor={item => item.word.id}
          renderItem={({ item }) => {
            const label = language === 'hi' && item.word.lemmaHi ? item.word.lemmaHi : item.word.lemmaEn;
            const target: ChainTarget = { kind: 'word', wordId: item.word.id };
            return (
              <Tile
                label={label}
                accessibilityLabel={label}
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
  empty: { marginTop: space(6) },
});
