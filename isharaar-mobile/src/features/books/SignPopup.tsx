/**
 * A sign playing in a pop-up over the book page, so the learner never leaves the text they are
 * reading. It shows the word, loops the sign (slow and mirror available), lists other signs for
 * the same word, and keeps the sign in My Words like opening it in the library does.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import { useCurrentProfile, useSession } from '@/app/session';
import { settings, type VideoSpeed } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import { spellableSymbols } from '@/features/chaincard/fingerspelling';
import { ClipSequence } from '@/features/play/ClipSequence';
import { fingerspellClips } from '@/features/play/clips';
import { LetterTiles } from '@/features/library/LetterTiles';
import { splitLetters } from '@/features/library/letterBreak';
import { hasDevanagari } from '@/lib/lemmatiser/script';
import { SignPlayer } from '@/features/library/SignPlayer';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

const SPEEDS: readonly VideoSpeed[] = [0.5, 0.75, 1];

export interface SignPopupProps {
  /** The signs for the tapped word: the first is shown, the rest are offered as alternates. */
  videos: readonly LibraryVideo[];
  /** The word as printed in the book. */
  text: string;
  /** The English word whose sign is shown, when the Hindi word has no sign of its own. */
  viaEnglish?: string;
  onClose: () => void;
  /** Opens the full word card (fingerspelling, picture) when the pack has one for this word. */
  onOpenCard?: () => void;
}

export function SignPopup({ videos, text, viaEnglish, onClose, onOpenCard }: SignPopupProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const [index, setIndex] = useState(0);
  const [rate, setRate] = useState<VideoSpeed>(useSession.getState().videoSpeed);
  const [mirror, setMirror] = useState(settings.getMirror());
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = videos[index] as LibraryVideo;
  const tier = useSession(s => s.tier);
  // The sign video is the default; fingerspelling is one tap away when the word has letters to spell.
  const [view, setView] = useState<'video' | 'spelling'>('video');
  const [spelled, setSpelled] = useState<{ word: string; clips: ClipRef[] } | null>(null);
  const [letter, setLetter] = useState(0);
  const spellWord = useMemo(() => {
    const letters = (s: string) => spellableSymbols(s).length > 0;
    return letters(text) ? text : video.gloss && letters(video.gloss) ? video.gloss : null;
  }, [text, video.gloss]);

  useEffect(() => {
    let current = true;
    setSpelled(null);
    if (spellWord) {
      fingerspellClips(spellWord.toLowerCase(), repos().words).then(
        clips => current && setSpelled({ word: spellWord, clips }),
        error => log.warn('library.spelling_failed', { error: errorField(error) }),
      );
    }
    return () => {
      current = false;
    };
  }, [spellWord]);
  // Hindi has no fingerspelling: its "spelling" view is the word broken into letters, with the sign
  // video offered underneath.
  const hindi = hasDevanagari(text) && splitLetters(text).length > 0;
  const letters = hindi && view === 'spelling';
  const [belowVideo, setBelowVideo] = useState(false);
  const spelling = !hindi && view === 'spelling' && spelled !== null && spelled.clips.length > 0;
  const symbols = spelled ? spellableSymbols(spelled.word) : [];

  useEffect(() => {
    setFailed(false);
    repos()
      .libraryWords.recordView(profile.id, { driveId: video.driveId, title: video.title, gloss: video.gloss }, Date.now())
      .catch(error => log.error('library.record_failed', { error: errorField(error) }));
  }, [profile.id, video.driveId, video.title, video.gloss]);

  const frame = (
    <SignVideoFrame playing={!paused && !failed} accessibilityLabel={video.title}>
      {spelling && spelled ? (
        <View style={[StyleSheet.absoluteFill, mirror && styles.mirrored]}>
          <ClipSequence clips={spelled.clips} tier={tier} rate={rate} loop paused={paused} onIndexChange={setLetter} />
        </View>
      ) : failed ? (
        <View style={styles.failed}>
          <AppText color="#FFFFFF" center>
            {t('library.playFailed')}
          </AppText>
        </View>
      ) : (
        <SignPlayer
          key={video.driveId}
          driveId={video.driveId}
          rate={rate}
          mirror={mirror}
          paused={paused}
          onFail={() => setFailed(true)}
        />
      )}
    </SignVideoFrame>
  );

  return (
    <Modal transparent animationType="fade" onRequestClose={onClose} statusBarTranslucent>
      <Animated.View entering={FadeIn.duration(180)} style={[styles.backdrop, { backgroundColor: colors.scrim }]}>
        <Pressable
          testID="sign-popup-backdrop"
          style={styles.backdropPress}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel={t('common.close')}
        />
        {/* The card sits as a sibling above the backdrop, so taps inside it do not dismiss the popup. */}
        <Animated.View entering={ZoomIn.springify().damping(14).stiffness(180)}>
          <View
            testID="sign-popup-card-surface"
            style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderBottomColor: colors.border }]}>
          <View style={styles.header}>
            <AppText variant="title" style={styles.title} numberOfLines={2} accessibilityRole="header">
              {text}
            </AppText>
            <IconButton testID="sign-popup-close" icon="close" variant="ghost" accessibilityLabel={t('common.close')} onPress={onClose} />
          </View>

          {viaEnglish ? (
            <AppText variant="label" muted center testID="sign-via-english">
              {t('library.viaEnglish', { word: viaEnglish })}
            </AppText>
          ) : null}
          {/* CC BY-SA 4.0 attribution for the Wiktionary-derived Hindi-English meanings. */}
          {viaEnglish ? (
            <AppText variant="label" muted center testID="sign-wiktionary-credit">
              {t('library.wiktionaryCredit')}
            </AppText>
          ) : null}

          {!letters ? frame : null}

          {spelled || hindi ? (
            <View style={styles.row}>
              <IconButton
                testID="sign-popup-view-video"
                icon="hand"
                layout="row"
                label={t('library.viewVideo')}
                accessibilityLabel={t('library.viewVideo')}
                selected={!spelling && !letters}
                onPress={() => setView('video')}
              />
              <IconButton
                testID="sign-popup-view-spelling"
                icon="words"
                layout="row"
                label={t(hindi ? 'library.viewLetters' : 'library.viewSpelling')}
                accessibilityLabel={t(hindi ? 'library.viewLetters' : 'library.viewSpelling')}
                selected={spelling || letters}
                onPress={() => setView('spelling')}
              />
            </View>
          ) : null}

          {letters ? (
            <>
              <LetterTiles word={text} />
              {belowVideo ? (
                frame
              ) : (
                <IconButton
                  testID="sign-popup-show-sign"
                  icon="hand"
                  layout="row"
                  variant="primary"
                  label={t('library.showSignBelow')}
                  accessibilityLabel={t('library.showSignBelow')}
                  onPress={() => setBelowVideo(true)}
                />
              )}
            </>
          ) : null}

          {spelling ? (
            <AppText variant="title" center accessibilityLabel={spelled?.word}>
              {symbols.map((ch, i) => (
                <AppText key={i} variant="title" style={i === letter ? [styles.currentLetter, { color: colors.accentText }] : undefined}>
                  {ch}
                </AppText>
              ))}
            </AppText>
          ) : null}

          <View style={styles.row}>
            <IconButton
              icon={paused ? 'play' : 'pause'}
              accessibilityLabel={paused ? t('chain.play') : t('chain.pause')}
              onPress={() => setPaused(p => !p)}
            />
            {SPEEDS.map(speed => (
              <IconButton
                key={speed}
                icon="speed"
                label={`${speed}×`}
                accessibilityLabel={t('chain.speed', { rate: `${speed}×` })}
                selected={rate === speed}
                onPress={() => {
                  setRate(speed);
                  useSession.getState().setVideoSpeed(speed);
                }}
              />
            ))}
            <IconButton
              icon="mirror"
              accessibilityLabel={t('chain.mirror')}
              selected={mirror}
              onPress={() => {
                settings.setMirror(!mirror);
                setMirror(m => !m);
              }}
            />
          </View>

          {videos.length > 1 || onOpenCard ? (
            <View style={styles.row}>
              {videos.length > 1
                ? videos.map((v, i) => (
                    <IconButton
                      key={v.driveId}
                      icon="hand"
                      layout="row"
                      label={t('library.signN', { n: i + 1 })}
                      accessibilityLabel={t('library.signN', { n: i + 1 })}
                      selected={i === index}
                      onPress={() => setIndex(i)}
                    />
                  ))
                : null}
              {onOpenCard ? (
                <IconButton
                  testID="sign-popup-card"
                  icon="words"
                  layout="row"
                  label={t('books.wordCard')}
                  accessibilityLabel={t('books.wordCard')}
                  onPress={() => {
                    onClose();
                    onOpenCard();
                  }}
                />
              ) : null}
            </View>
          ) : null}
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdropPress: StyleSheet.absoluteFill,
  backdrop: { flex: 1, justifyContent: 'center', padding: space(2) },
  card: { borderRadius: radius.lg, borderWidth: 2, borderBottomWidth: 6, padding: space(1.5), gap: space(1.5), alignItems: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', alignSelf: 'stretch' },
  title: { flex: 1 },
  row: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: space(1) },
  currentLetter: { textDecorationLine: 'underline' },
  mirrored: { transform: [{ scaleX: -1 }] },
  failed: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', padding: space(2) },
});
