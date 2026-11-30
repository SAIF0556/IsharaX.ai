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
import { IconButton } from '@/design/components/IconButton';
import { Tile } from '@/design/components/Tile';
import { usePinchColumns } from '@/design/usePinchColumns';
import { space } from '@/design/tokens';
import { AppText } from '@/design/components/AppText';
import { useStudyScope } from '@/features/study/useStudyScope';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

export function BrowsePane() {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const language = useSession(s => s.language);
  const hasLibrary = Boolean(repos().library);
  const study = useStudyScope();
  const { data: categories = [] } = useLocalQuery(() => repos().words.listCategories(), []);
  // Pinch out for bigger pictures, in for more of them.
  const { columns, panHandlers } = usePinchColumns(2, 1, 3);

  return (
    <View style={styles.root} {...panHandlers}>
      <FlashList
        key={`columns-${columns}`}
        data={categories}
        numColumns={columns}
        ListHeaderComponent={
          hasLibrary ? (
            <View style={styles.library}>
              {study.scope && study.subjects.length > 0 ? (
                <View testID="browse-subjects" style={styles.subjects}>
                  <AppText variant="label" muted accessibilityRole="header">
                    {`${t('library.classN', { n: study.scope.klass })} · ${t('study.yourSubjects')}`}
                  </AppText>
                  <View style={styles.subjectRow}>
                    {study.subjects.map(subject => (
                      <IconButton
                        key={subject.id}
                        testID={`browse-subject-${subject.id}`}
                        icon="books"
                        layout="row"
                        label={subject.name}
                        accessibilityLabel={t('study.openSubject', { subject: subject.name })}
                        onPress={() => navigation.navigate('Library', { topicId: subject.topicId })}
                      />
                    ))}
                  </View>
                </View>
              ) : null}
              <IconButton
                testID="browse-library"
                icon="hand"
                size="lg"
                layout="row"
                variant="primary"
                label={t('library.title')}
                accessibilityLabel={t('library.openLibrary')}
                onPress={() => navigation.navigate('Library')}
              />
            </View>
          ) : null
        }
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
  library: { paddingBottom: space(1.5), gap: space(1.5) },
  subjects: { gap: space(1) },
  subjectRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});
