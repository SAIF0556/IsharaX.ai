import { FlashList } from '@shopify/flash-list';
import React from 'react';
import { StyleSheet } from 'react-native';
import { useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { mediaUri } from '@/data/content/media';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { Screen } from '@/design/components/Screen';
import { Tile } from '@/design/components/Tile';
import { space } from '@/design/tokens';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

export function CategoryWordsScreen({ navigation, route }: ScreenProps<'CategoryWords'>) {
  const { categoryId, title } = route.params;
  const { t } = useTranslation();
  const language = useSession(s => s.language);
  const { data: words = [], loading } = useLocalQuery(() => repos().words.listByCategory(categoryId), [categoryId]);

  return (
    <Screen title={title} back>
      {!loading && words.length === 0 ? (
        <AppText muted center style={styles.empty}>
          {t('browse.empty')}
        </AppText>
      ) : (
        <FlashList
          data={words}
          numColumns={3}
          keyExtractor={w => w.id}
          renderItem={({ item }) => {
            const label = language === 'hi' && item.lemmaHi ? item.lemmaHi : item.lemmaEn;
            const target: ChainTarget = { kind: 'word', wordId: item.id };
            return (
              <Tile
                testID={`word-${item.id}`}
                label={label}
                accessibilityLabel={label}
                pictureUri={mediaUri(item.picture)}
                onPressIn={() => prefetchChainCard(target)}
                onPress={() => navigation.navigate('ChainCard', { target, source: 'browse' })}
              />
            );
          }}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { marginTop: space(6) },
});
