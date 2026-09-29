/**
 * Browse by picture category (FE-1.14). Also the fallback when OCR cannot read a page.
 * Category → word → Chain Card keeps every starter word within 3 taps of Home.
 */
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import { mediaUri } from '@/data/content/media';
import { repos } from '@/data/repositories';
import { Tile } from '@/design/components/Tile';
import { useLocalQuery } from '@/lib/useLocalQuery';

export function BrowsePane() {
  const navigation = useNavigation();
  const language = useSession(s => s.language);
  const { data: categories = [] } = useLocalQuery(() => repos().words.listCategories(), []);

  return (
    <View style={styles.root}>
      <FlashList
        data={categories}
        numColumns={2}
        keyExtractor={c => c.id}
        renderItem={({ item }) => {
          const label = language === 'hi' ? item.labelHi : item.labelEn;
          return (
            <Tile
              testID={`category-${item.id}`}
              label={label}
              accessibilityLabel={label}
              pictureUri={mediaUri(item.picture)}
              onPress={() => navigation.navigate('CategoryWords', { categoryId: item.id, title: label })}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
});
