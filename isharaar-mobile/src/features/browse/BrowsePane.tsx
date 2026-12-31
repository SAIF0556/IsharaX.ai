/**
 * Browse by picture category (FE-1.14). Also the fallback when OCR cannot read a page.
 * Category → word → Chain Card keeps every starter word within 3 taps of Home.
 * A search field at the top finds a starter word or a library sign by typing, in Hindi or
 * English, from the phone's own databases (UX audit W-8).
 */
import { useNavigation } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list';
import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import { useSession } from '@/app/session';
import { mediaUri } from '@/data/content/media';
import { repos } from '@/data/repositories';
import { IconButton } from '@/design/components/IconButton';
import { Tile } from '@/design/components/Tile';
import { usePinchColumns } from '@/design/usePinchColumns';
import { useTheme } from '@/design/theme';
import { fontSize, radius, space, touch } from '@/design/tokens';
import { AppText } from '@/design/components/AppText';
import { searchBrowse } from '@/features/browse/browseSearch';
import { BrowseSearchResults } from '@/features/browse/BrowseSearchResults';
import { useStudyScope } from '@/features/study/useStudyScope';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

/** Wait for a short pause in typing before searching, like the Signs Library search. */
export const SEARCH_DEBOUNCE_MS = 250;

export function BrowsePane() {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const { colors } = useTheme();
  const language = useSession(s => s.language);
  const hasLibrary = Boolean(repos().library);
  const study = useStudyScope();
  const { data: categories = [] } = useLocalQuery(() => repos().words.listCategories(), []);
  // Pinch out for bigger pictures, in for more of them.
  const { columns, panHandlers } = usePinchColumns(2, 1, 3);
  const input = useRef<TextInput>(null);
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');

  useEffect(() => {
    const text = query.trim();
    if (text.length === 0) {
      // Emptying the field brings the categories back at once.
      setDebounced('');
      return;
    }
    const timer = setTimeout(() => setDebounced(text), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const searching = debounced.length > 0;
  const { data: result, loading } = useLocalQuery(
    () => (debounced.length > 0 ? searchBrowse(debounced) : Promise.resolve(null)),
    [debounced],
  );
  // The previous list stays up while the next search runs; "no match" waits for this query's answer.
  const done = !loading && result?.query === debounced;

  const clearSearch = () => {
    setQuery('');
    setDebounced('');
    input.current?.focus();
  };

  return (
    <View style={styles.root}>
      <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <IconButton
          testID="browse-search-icon"
          icon="search"
          variant="ghost"
          accessibilityLabel={t('browse.searchFocus')}
          onPress={() => input.current?.focus()}
        />
        <TextInput
          ref={input}
          testID="browse-search"
          value={query}
          onChangeText={setQuery}
          // The keyboard's search key shows results at once, without waiting for the pause.
          onSubmitEditing={() => setDebounced(query.trim())}
          placeholder={t('browse.searchPlaceholder')}
          placeholderTextColor={colors.textMuted}
          accessibilityLabel={t('browse.searchPlaceholder')}
          returnKeyType="search"
          autoCapitalize="none"
          autoCorrect={false}
          maxLength={40}
          style={[styles.input, { color: colors.text }]}
        />
        {query.length > 0 ? (
          <IconButton
            testID="browse-search-clear"
            icon="close"
            variant="ghost"
            accessibilityLabel={t('browse.clearSearch')}
            onPress={clearSearch}
          />
        ) : null}
      </View>

      {searching ? (
        <BrowseSearchResults result={result ?? null} done={done} />
      ) : (
        <View style={styles.root} {...panHandlers}>
          <FlashList
            key={`columns-${columns}`}
            data={categories}
            numColumns={columns}
            keyboardShouldPersistTaps="handled"
            keyboardDismissMode="on-drag"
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
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: space(1.5),
    borderRadius: radius.md,
    borderWidth: 2,
    minHeight: touch.min,
  },
  input: { flex: 1, fontSize: fontSize.body, paddingVertical: space(1) },
  library: { paddingBottom: space(1.5), gap: space(1.5) },
  subjects: { gap: space(1) },
  subjectRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});
