/**
 * Signs Library: browse by topic (subject → topic → sub-topic), search every sign, or go
 * through A–Z. Each sign opens in a player that streams from Google Drive.
 */
import { FlashList } from '@shopify/flash-list';
import { useFocusEffect } from '@react-navigation/native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, RefreshControl, StyleSheet, TextInput, View } from 'react-native';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { LIBRARY_PAGE, type LibraryTopic, type LibraryVideo } from '@/data/repositories/libraryRepo';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { Tile } from '@/design/components/Tile';
import { useToast } from '@/design/components/Toast';
import { Icon } from '@/design/icons/Icon';
import { chunky } from '@/design/elevation';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { savedIds } from '@/features/library/libraryCache';
import { MyBooks } from '@/features/library/MyBooks';
import { PictureLessonsCard } from '@/features/concepts/PictureLessonsCard';
import { subjectOfTopic } from '@/lineart/lessons';
import { useAskNcertDownload } from '@/features/books/NcertDownloadCard';
import { topicName, type StudyMedium } from '@/features/library/studyChoice';
import { SaveTopic } from '@/features/library/SaveTopic';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';
import { useOnline } from '@/lib/useOnline';

const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', '#'];

type Mode = { kind: 'topic' } | { kind: 'letters'; letter: string };

export function appendPage(prev: readonly LibraryVideo[], next: readonly LibraryVideo[]): LibraryVideo[] {
  const seen = new Set(prev.map(v => v.id));
  return [...prev, ...next.filter(v => !seen.has(v.id))];
}

function topicLabel(topic: LibraryTopic, language: 'en' | 'hi', medium: StudyMedium | null): string {
  return topicName(topic, language, medium);
}

export function LibraryScreen({ navigation, route }: ScreenProps<'Library'>) {
  const topicId = route.params?.topicId;
  const { t } = useTranslation();
  const { colors } = useTheme();
  const language = useSession(s => s.language);
  const library = repos().library;
  const [mode, setMode] = useState<Mode>({ kind: 'topic' });
  const [klass, setKlass] = useState<number | null>(() => settings.getStudyClass());
  const [medium, setMedium] = useState<StudyMedium | null>(() => settings.getStudyMedium());
  const [query, setQuery] = useState('');
  const [debounced, setDebounced] = useState('');
  const [extra, setExtra] = useState<LibraryVideo[]>([]);
  const [exhausted, setExhausted] = useState(false);
  const [pulled, setPulled] = useState(false);
  const [saved, setSaved] = useState<ReadonlySet<string>>(() => savedIds());
  const { online } = useOnline();
  const askNcert = useAskNcertDownload();
  const loadingMore = useRef(false);
  const loadIdRef = useRef(0);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(query.trim()), 250);
    return () => clearTimeout(timer);
  }, [query]);

  const searching = debounced.length > 0;
  const lettering = mode.kind === 'letters' && !searching;
  const requestKey = `${topicId ?? ''}|${searching ? debounced : ''}|${mode.kind === 'letters' ? mode.letter : ''}`;
  const requestKeyRef = useRef(requestKey);
  requestKeyRef.current = requestKey;

  useFocusEffect(
    useCallback(() => {
      setSaved(savedIds());
    }, []),
  );

  const { data, loading, reload } = useLocalQuery(async () => {
    if (!library) {
      return { topic: null, children: [] as LibraryTopic[], videos: [] as LibraryVideo[] };
    }
    if (searching) {
      return { topic: null, children: [], videos: await library.search(debounced) };
    }
    if (mode.kind === 'letters') {
      return { topic: null, children: [], videos: await library.byLetter(mode.letter) };
    }
    const topic = topicId ? await library.topic(topicId) : null;
    const children = await library.topics(topicId ?? null);
    const videos = topicId ? await library.videos(topicId) : [];
    return { topic, children, videos };
  }, [library, topicId, searching, debounced, mode]);

  // A new query, letter or topic starts the list again from the first page.
  useEffect(() => {
    loadIdRef.current += 1;
    loadingMore.current = false;
    setExtra([]);
    setExhausted(false);
  }, [topicId, debounced, mode]);

  // Pull down to reread the list and which signs are saved on the phone.
  useEffect(() => {
    if (pulled && !loading) {
      setPulled(false);
    }
  }, [pulled, loading]);

  const refresh = () => {
    loadIdRef.current += 1;
    loadingMore.current = false;
    setPulled(true);
    setSaved(savedIds());
    setExtra([]);
    setExhausted(false);
    reload();
  };

  const first = data?.videos ?? [];
  const videos = [...first, ...extra];

  const loadMore = async () => {
    if (loadingMore.current || !library || exhausted || first.length < LIBRARY_PAGE) {
      return;
    }
    loadingMore.current = true;
    const key = requestKey;
    const loadId = loadIdRef.current;
    const offset = videos.length;
    try {
      const next = searching
        ? await library.search(debounced, offset)
        : mode.kind === 'letters'
          ? await library.byLetter(mode.letter, offset)
          : topicId
            ? await library.videos(topicId, offset)
            : [];
      if (requestKeyRef.current !== key || loadIdRef.current !== loadId) {
        return;
      }
      if (next.length < LIBRARY_PAGE) {
        setExhausted(true);
      }
      setExtra(prev => appendPage(prev, next));
    } finally {
      if (loadIdRef.current === loadId) {
        loadingMore.current = false;
      }
    }
  };

  if (!library) {
    return (
      <Screen title={t('library.title')} back>
        <AppText muted center style={styles.empty}>
          {t('library.notBundled')}
        </AppText>
      </Screen>
    );
  }

  // The class's books get their own section (MyBooks), so their root topic is not repeated in the grid.
  const children = (!searching && !lettering ? (data?.children ?? []) : []).filter(topic => topicId || !topic.id.startsWith('class'));
  const title = data?.topic ? topicLabel(data.topic, language, medium) : t('library.title');

  const header = (
    <View style={styles.header}>
      {!online ? (
        <View
          accessible
          accessibilityRole="alert"
          style={[styles.offline, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <Icon name="noNetwork" color={colors.text} size={24} />
          <AppText variant="label" style={styles.rowText}>
            {t('library.offlineBanner')}
          </AppText>
        </View>
      ) : null}
      {!topicId ? (
        <View style={[styles.search, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Icon name="search" color={colors.textMuted} size={24} />
          <TextInput
            testID="library-search"
            value={query}
            onChangeText={setQuery}
            placeholder={t('library.searchPlaceholder')}
            placeholderTextColor={colors.textMuted}
            accessibilityLabel={t('library.searchPlaceholder')}
            returnKeyType="search"
            autoCorrect={false}
            style={[styles.input, { color: colors.text }]}
          />
          {query.length > 0 ? (
            <Pressable accessibilityRole="button" accessibilityLabel={t('library.clearSearch')} onPress={() => setQuery('')} hitSlop={12}>
              <Icon name="close" color={colors.text} size={24} />
            </Pressable>
          ) : null}
        </View>
      ) : null}

      {!topicId && !searching && mode.kind === 'topic' ? (
        <MyBooks
          klass={klass}
          medium={medium}
          onChange={(nextClass, nextMedium) => {
            settings.setStudyClass(nextClass);
            settings.setStudyMedium(nextMedium);
            setKlass(nextClass);
            setMedium(nextMedium);
            // Ask once per class and medium whether to download the NCERT books.
            if (nextClass !== null && nextMedium !== null && !settings.getNcertAsked(nextClass, nextMedium) && askNcert(nextClass, nextMedium)) {
              settings.setNcertAsked(nextClass, nextMedium);
            }
          }}
          onOpenSubject={id => navigation.push('Library', { topicId: id })}
        />
      ) : null}

      {!topicId && !searching ? (
        <View style={styles.letters} accessibilityRole="tablist">
          <IconButton
            icon="browse"
            label={t('library.topics')}
            accessibilityLabel={t('library.topics')}
            selected={mode.kind === 'topic'}
            onPress={() => setMode({ kind: 'topic' })}
          />
          <IconButton
            icon="language"
            label="A–Z"
            accessibilityLabel={t('library.allSigns')}
            selected={mode.kind === 'letters'}
            onPress={() => setMode({ kind: 'letters', letter: 'A' })}
          />
        </View>
      ) : null}

      {lettering ? (
        <View style={styles.letterRow}>
          {LETTERS.map(letter => (
            <Pressable
              key={letter}
              accessibilityRole="button"
              accessibilityLabel={letter}
              accessibilityState={{ selected: mode.kind === 'letters' && mode.letter === letter }}
              onPress={() => setMode({ kind: 'letters', letter })}
              style={({ pressed }) => [
                styles.letter,
                {
                  backgroundColor: mode.kind === 'letters' && mode.letter === letter ? colors.primary : colors.surface,
                  borderColor: mode.kind === 'letters' && mode.letter === letter ? colors.primary : colors.border,
                },
                chunky(mode.kind === 'letters' && mode.letter === letter ? colors.primaryEdge : colors.border, pressed),
              ]}>
              <AppText
                variant="label"
                color={mode.kind === 'letters' && mode.letter === letter ? colors.onPrimary : colors.text}>
                {letter}
              </AppText>
            </Pressable>
          ))}
        </View>
      ) : null}

      {children.length > 0 ? (
        <View style={styles.grid}>
          {children.map(topic => (
            <View key={topic.id} style={styles.cell}>
              <Tile
                testID={`topic-${topic.id}`}
                label={`${topicLabel(topic, language, medium)} · ${topic.videoCount}`}
                accessibilityLabel={`${topicLabel(topic, language, medium)}, ${t('library.signCount', { count: topic.videoCount })}`}
                art={<Icon name="hand" color={colors.primary} size={48} />}
                onPress={() => navigation.push('Library', { topicId: topic.id })}
              />
            </View>
          ))}
        </View>
      ) : null}

      {topicId ? <PictureLessonsCard topicId={topicId} onOpen={(chapter, chapterClass) => navigation.navigate('ConceptList', { klass: chapterClass, chapter, subject: subjectOfTopic(topicId) ?? 'maths' })} /> : null}

      {topicId && data?.topic ? (
        <>
          <AppText variant="label" muted>
            {t('library.signCount', { count: data.topic.videoCount })}
          </AppText>
          <SaveTopic topicId={topicId} />
        </>
      ) : null}
    </View>
  );

  return (
    <Screen title={title} back={Boolean(topicId)}>
      {/* The keyboard shrinks the list instead of covering the results. */}
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <FlashList
        data={videos}
        keyExtractor={v => String(v.id)}
        ListHeaderComponent={header}
        onEndReached={loadMore}
        onEndReachedThreshold={0.6}
        // The first tap on a result opens it, instead of only closing the keyboard.
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshControl={<RefreshControl refreshing={pulled} onRefresh={refresh} colors={[colors.primary]} />}
        ListEmptyComponent={
          searching || lettering || topicId ? (
            <AppText muted center style={styles.empty}>
              {t('library.empty')}
            </AppText>
          ) : null
        }
        renderItem={({ item }) => (
          <VideoRow
            video={item}
            saved={saved.has(item.driveId)}
            onOpen={() => navigation.navigate('LibraryVideo', { videoId: item.id })}
          />
        )}
      />
      </KeyboardAvoidingView>
    </Screen>
  );
}

function VideoRow({ video, saved, onOpen }: { video: LibraryVideo; saved: boolean; onOpen: () => void }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const showToast = useToast(s => s.show);
  const label = video.variant > 1 ? `${video.title} (${video.variant})` : video.title;
  // Press and hold keeps the sign in My Words without opening it.
  const addToWords = () => {
    repos()
      .libraryWords.recordView(profile.id, { driveId: video.driveId, title: video.title, gloss: video.gloss }, Date.now())
      .then(() => showToast('check', t('library.addedToWords')))
      .catch(error => log.error('library.record_failed', { error: errorField(error) }));
  };
  return (
    <Pressable
      testID={`video-${video.id}`}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onOpen}
      onLongPress={addToWords}
      style={({ pressed }) => [
        styles.row,
        { backgroundColor: colors.surface, borderColor: colors.border },
        chunky(colors.border, pressed),
      ]}>
      {/* One fixed preview for every sign: real pictures would add tens of MB to the app. */}
      <View style={[styles.thumb, { backgroundColor: colors.surfaceAlt }]}>
        <Icon name="hand" color={colors.primary} size={40} />
      </View>
      <View style={styles.rowText}>
        <AppText variant="body" numberOfLines={2}>
          {label}
        </AppText>
        {video.gloss ? (
          <AppText variant="label" muted numberOfLines={1}>
            {video.gloss}
          </AppText>
        ) : null}
        {video.inBooks ? (
          <AppText variant="label" muted>
            {t('library.inBooks')}
          </AppText>
        ) : null}
      </View>
      {saved ? <Icon name="check" color={colors.primary} size={28} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  header: { gap: space(1.5), paddingBottom: space(1.5) },
  offline: { flexDirection: 'row', alignItems: 'center', gap: space(1), padding: space(1.5), borderRadius: radius.md, borderWidth: 2 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(1),
    paddingHorizontal: space(1.5),
    borderRadius: radius.md,
    borderWidth: 2,
    minHeight: 56,
  },
  input: { flex: 1, fontSize: 18, paddingVertical: space(1) },
  letters: { flexDirection: 'row', gap: space(1.5) },
  letterRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space(0.75) },
  letter: { minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, borderWidth: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '50%' },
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
  rowText: { flex: 1 },
  thumb: { width: 96, height: 64, borderRadius: radius.sm, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  empty: { marginTop: space(6) },
});
