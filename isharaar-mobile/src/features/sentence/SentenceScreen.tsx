/**
 * Sentence Mode (Frontend Tech Doc FE-3.5): "word help" for the sentence the learner tapped.
 * The key words are signed one after another, with a time word first when the tense needs one.
 * It is labelled as word help and is NOT a translation of the sentence.
 */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import type { Word } from '@/data/repositories/wordsRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import { useStillPictures } from '@/features/concepts/useSceneClock';
import { ClipSequence } from '@/features/play/ClipSequence';
import { fingerspellClips, signClip, wordLabel } from '@/features/play/clips';
import { LibrarySignAction } from '@/features/library/LibrarySignAction';
import { findLibrarySigns } from '@/features/library/librarySigns';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { normaliseKey } from '@/features/books/signHighlights';
import { ONLINE_STUDY_HELP_ENABLED, simplifySentence, studyHelpAvailable } from '@/features/online/studyHelp';
import { PictureMeaning } from '@/features/sentence/PictureMeaning';
import { SimplifyCard } from '@/features/sentence/SimplifyCard';
import { readStudyScope } from '@/features/study/studyScope';
import { buildSentenceHelp, type SentenceHelp } from '@/features/sentence/sentenceHelp';
import { useTranslation } from '@/i18n';
import { DEFAULT_HINDI_RULES } from '@/lib/lemmatiser/hindiRules';
import { buildHindiLemmatiser } from '@/lib/lemmatiser/hindiTrie';
import { useLocalQuery } from '@/lib/useLocalQuery';

const hindi = buildHindiLemmatiser(DEFAULT_HINDI_RULES);

interface Loaded {
  help: SentenceHelp;
  words: ReadonlyMap<string, Word>;
  clips: ClipRef[];
  /** For each clip, the index of the sentence item whose sign it belongs to. */
  owner: number[];
  /** Library signs for words the pack has no sign for, by item index. */
  library: ReadonlyMap<number, readonly LibraryVideo[]>;
}

async function load(text: string, lang: 'en' | 'hi'): Promise<Loaded> {
  const help = await buildSentenceHelp(text, lang, {
    lookup: (l, form) => repos().words.lookupSurfaceForm(l, form),
    hindi,
  });
  const found = await repos().words.getMany(help.items.flatMap(i => (i.wordId ? [i.wordId] : [])));
  const words = new Map(found.map(w => [w.id, w]));
  const clips: ClipRef[] = [];
  const owner: number[] = [];
  const library = new Map<number, readonly LibraryVideo[]>();
  for (const [i, item] of help.items.entries()) {
    const word = item.wordId ? words.get(item.wordId) : undefined;
    const before = clips.length;
    if (word) {
      clips.push(signClip(word));
    } else {
      if (lang === 'en') {
        // No approved sign: fingerspell it, never guess a nearby sign.
        clips.push(...(await fingerspellClips(item.surface.toLowerCase(), repos().words)));
      }
      // The Signs Library may still have a real sign for it: offered below the video.
      const signs = await findLibrarySigns(item.surface);
      if (signs.length > 0) {
        library.set(i, signs);
      }
    }
    for (let k = before; k < clips.length; k += 1) {
      owner.push(i);
    }
  }
  return { help, words, clips, owner, library };
}

export function SentenceScreen({ navigation, route }: ScreenProps<'Sentence'>) {
  const { text, lang } = route.params;
  const { t } = useTranslation();
  const { colors } = useTheme();
  const language = useSession(s => s.language);
  const tier = useSession(s => s.tier);
  const videoSpeed = useSession(s => s.videoSpeed);
  const [restart, setRestart] = useState(0);
  const [clipIndex, setClipIndex] = useState(0);
  const { data, error, reload } = useLocalQuery(() => load(text, lang), [text, lang]);
  const profileId = useSession(s => s.profile?.id ?? null);
  // AGENT-01 extras: class and subject help the model pitch the reading level; on-screen words it can reuse.
  const study = useMemo(() => {
    try {
      const scope = profileId ? readStudyScope(profileId, language) : null;
      return scope ? { grade: scope.klass, subject: scope.subjectId ?? undefined } : {};
    } catch {
      return {};
    }
  }, [profileId, language]);
  const knownWords = useMemo(
    () => (data ? data.help.items.filter(item => item.wordId !== null).map(item => item.surface) : undefined),
    [data],
  );

  // Whose sign is playing right now: its word is marked in the sentence, in the list and below the video.
  const currentItem = data ? (data.owner[clipIndex] ?? -1) : -1;
  const currentWord = currentItem >= 0 ? data?.help.items[currentItem] : undefined;
  const currentKey = currentWord ? normaliseKey(currentWord.surface) : '';
  const libraryForCurrent = currentItem >= 0 ? data?.library.get(currentItem) : undefined;

  return (
    <Screen back title={t('sentence.title')}>
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="label" muted>
          {t('sentence.notTranslation')}
        </AppText>

        <View style={[styles.sentence, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <AppText accessibilityLanguage={lang === 'hi' ? 'hi-IN' : 'en-IN'}>
            {text.split(/(\s+)/).map((token, i) =>
              currentKey !== '' && normaliseKey(token) === currentKey ? (
                <AppText key={i} style={[styles.current, { backgroundColor: colors.accent, color: colors.onAccent }]}>
                  {token}
                </AppText>
              ) : (
                token
              ),
            )}
          </AppText>
        </View>

        {ONLINE_STUDY_HELP_ENABLED ? (
          <SimplifyCard
            text={text}
            lang={lang}
            available={studyHelpAvailable()}
            simplify={simplifySentence()}
            grade={study.grade}
            subject={study.subject}
            knownWords={knownWords}
            onOpenWord={wordId => navigation.navigate('ChainCard', { target: { kind: 'word', wordId }, source: 'scan' })}
            onOpenLibrary={videoId => navigation.navigate('LibraryVideo', { videoId })}
          />
        ) : null}

        {lang === 'en' ? <PictureMeaning text={text} /> : null}

        {data?.help.marker ? (
          <View style={[styles.marker, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
            <AppText variant="label">
              {t(data.help.marker === 'PAST' ? 'sentence.markerPast' : 'sentence.markerFuture')}
            </AppText>
          </View>
        ) : null}

        {data && data.clips.length > 0 ? (
          <>
            <SignVideoFrame playing accessibilityLabel={t('sentence.title')}>
              <ClipSequence
                clips={data.clips}
                tier={tier}
                restartToken={restart}
                rate={videoSpeed}
                loop={false}
                onIndexChange={setClipIndex}
              />
            </SignVideoFrame>
            {currentWord ? (
              <AppText variant="title" center accessibilityLiveRegion="polite">
                {currentWord.surface}
              </AppText>
            ) : null}
            <View style={styles.row}>
              <IconButton
                testID="sentence-replay"
                icon="replay"
                layout="row"
                label={t('chain.replay')}
                accessibilityLabel={t('chain.replay')}
                onPress={() => setRestart(r => r + 1)}
              />
            </View>
          </>
        ) : null}

        {!data && !error ? (
          <AppText testID="sentence-loading" muted center accessibilityLiveRegion="polite">
            {t('play.loading')}
          </AppText>
        ) : null}

        {data && data.help.items.length === 0 ? (
          <AppText muted center>
            {t('sentence.noWords')}
          </AppText>
        ) : null}

        {error && !data ? (
          <View style={styles.retry}>
            <AppText muted center>
              {t('boot.fatal')}
            </AppText>
            <IconButton
              testID="sentence-retry"
              icon="replay"
              layout="row"
              label={t('boot.tryAgain')}
              accessibilityLabel={t('boot.tryAgain')}
              onPress={reload}
            />
          </View>
        ) : null}

        <View style={styles.chips}>
          {data?.help.items.map((item, i) => {
            const word = item.wordId ? data.words.get(item.wordId) : undefined;
            const label = word ? wordLabel(word, language) : item.surface;
            return (
              <ActiveMark key={`${i}-${item.surface}`} active={i === currentItem}>
              <IconButton
                testID={`sentence-word-${i}`}
                selected={i === currentItem}
                icon={word ? 'hand' : 'askTeacher'}
                layout="row"
                label={`${i + 1}. ${label}`}
                accessibilityLabel={`${i + 1}. ${word ? label : t('sentence.noSign', { word: item.surface })}`}
                onPress={() =>
                  navigation.navigate('ChainCard', {
                    target: item.wordId ? { kind: 'word', wordId: item.wordId } : { kind: 'notFound', text: item.surface },
                    source: 'scan',
                  })
                }
              />
              </ActiveMark>
            );
          })}
        </View>
      </ScrollView>

      {libraryForCurrent ? (
        <View style={styles.bottom}>
          <LibrarySignAction key={currentItem} text={currentWord?.surface ?? ''} videos={libraryForCurrent} />
        </View>
      ) : null}
    </Screen>
  );
}

/** Gives the word whose sign is playing a little pop, unless reduce-motion is on. */
function ActiveMark({ active, children }: { active: boolean; children: React.ReactNode }) {
  const calm = useStillPictures();
  const scale = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (calm) {
      return undefined;
    }
    const run = Animated.spring(scale, { toValue: active ? 1.12 : 1, friction: 5, tension: 140, useNativeDriver: true });
    run.start();
    return () => run.stop();
  }, [active, calm, scale]);
  return <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  current: { fontWeight: '700' },
  bottom: { paddingTop: space(1), alignItems: 'center' },
  content: { gap: space(1.5), paddingBottom: space(3) },
  sentence: { padding: space(1.5), borderRadius: radius.md, borderWidth: 2 },
  marker: { alignSelf: 'flex-start', paddingHorizontal: space(1.5), paddingVertical: space(0.75), borderRadius: radius.pill, borderWidth: 2 },
  row: { flexDirection: 'row', justifyContent: 'center' },
  retry: { alignItems: 'center', gap: space(1) },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: space(1) },
});
