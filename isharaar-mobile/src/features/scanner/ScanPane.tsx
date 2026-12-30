/**
 * Camera scanner with live word boxes (Frontend Tech Doc FE-1.9, FE-1.2).
 *
 * - Tap a box: press-in resolves the lemma and prefetches the Chain Card; release opens it.
 * - Tap elsewhere: focus at that point.
 * - Torch and freeze-frame are large buttons in the lower half. Freeze keeps an in-memory
 *   preview snapshot and the last boxes so a learner can steady a worn page. The snapshot
 *   is never written to disk.
 * - A 1×/2× zoom chip in the preview corner, for small print (hidden if the camera cannot reach 2×).
 * - Keyboard button ("type it"): when the camera cannot read a word (glare, handwriting, a curved page), the learner
 *   types it and it opens exactly as a tapped box would.
 * - Gallery button (W-5): a photo from the Android Photo Picker replaces the preview, with its words boxed
 *   (the book page view). A tapped word opens exactly as a tapped box would. The photo is copied, downscaled
 *   and without metadata, into the app's private cache, OCR'd on the phone and deleted when it is closed,
 *   replaced or the scanner closes. Back closes the photo first.
 * - A held picture or a photo is a still page, read like a book page: words with a sign are marked
 *   (phrases too), Sentence Mode opens word help for a tapped sentence, and "play" turns the
 *   words into a short game. Those controls appear only when the screen that owns the scanner
 *   handles them (Home does; the scan hunt does not). The live camera only taps and holds: its
 *   boxes change about 5 times a second, so signs are not looked up for them.
 * - Press and hold a word (live, held or photo) to keep it in My Words, when the owner handles it.
 * - "Save" keeps a still page in My scans (Books), when the owner handles it. A held camera picture is
 *   saved as its words and their boxes only, never as a picture; a gallery photo (the learner's own)
 *   is kept as a private copy with its words.
 * - Auto-pause after 60 s without a tap; Android back pauses the camera instead of exiting.
 * - The camera stops whenever the app is backgrounded or the pane is not visible.
 */
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AppState, BackHandler, Linking, Pressable, StyleSheet, TextInput, View, type GestureResponderEvent } from 'react-native';
import { NitroImage, type Image as NitroImageObject } from 'react-native-nitro-image';
import { Camera, useCameraDevice, useCameraPermission, type CameraRef } from 'react-native-vision-camera';
import type { PageWord } from '@/data/repositories/booksRepo';
import type { LibraryVideo } from '@/data/repositories/libraryRepo';
import { settings } from '@/data/kv/settings';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { fontSize, radius, space, touch } from '@/design/tokens';
import { booksNative, type PickedImage } from '@/features/books/booksNative';
import { PageView } from '@/features/books/PageView';
import { usePagePlay } from '@/features/books/usePagePlay';
import type { ChainTarget } from '@/features/chaincard/loadChainCard';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { warmVideo } from '@/features/library/libraryCache';
import { resolveLibrarySign } from '@/features/library/librarySigns';
import type { ScanToSave } from '@/features/scans/saveScan';
import { hitTest, type Size } from '@/features/scanner/geometry';
import { PhotoScan } from '@/features/scanner/PhotoScan';
import { readingOrder } from '@/features/scanner/readingOrder';
import { resolveScannedWord } from '@/features/scanner/resolveWord';
import { useOcrFrameOutput } from '@/features/scanner/useOcrFrameOutput';
import { usePhotoWords } from '@/features/scanner/usePhotoWords';
import { WordBoxOverlay } from '@/features/scanner/WordBoxOverlay';
import { studyTime } from '@/features/studyTime';
import { useStudyActive } from '@/features/studyTime/useStudyActive';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import type { ScanScript } from '@/lib/lemmatiser/script';
import { errorField, log } from '@/lib/logger';

const IDLE_PAUSE_MS = 60_000;
const IDLE_CHECK_MS = 5_000;
// 30 fps target; the session falls back (e.g. to 24) when a device cannot reach it.
const CONSTRAINTS = [{ fps: 30 }];
/** Zoom steps the chip cycles through, kept to those the back camera can reach. 2× is enough for footnotes. */
const ZOOM_STEPS = [1, 2] as const;
/** As on a book page: how long a press is held before the word is kept. */
const HOLD_MS = 450;
const NO_WORDS: readonly PageWord[] = [];

export interface ScannedLibrarySign {
  text: string;
  videos: readonly LibraryVideo[];
  viaEnglish?: string;
}

type PendingScanAction =
  | { kind: 'card'; target: ChainTarget }
  | { kind: 'library'; sign: ScannedLibrarySign };

function cleanScannedText(raw: string): string {
  const cleaned = raw.normalize('NFC').replace(/^[^\p{L}\p{M}\p{N}]+|[^\p{L}\p{M}\p{N}]+$/gu, '');
  return cleaned.length > 0 ? cleaned : raw.trim();
}

function useAppIsActive(): boolean {
  const [active, setActive] = useState(AppState.currentState === 'active');
  useEffect(() => {
    const sub = AppState.addEventListener('change', state => setActive(state === 'active'));
    return () => sub.remove();
  }, []);
  return active;
}

export interface ScanPaneProps {
  onOpenWord: (target: ChainTarget) => void;
  onOpenLibrarySign?: (sign: ScannedLibrarySign) => void;
  /** Sentence Mode on a held picture or a photo: word help for the tapped sentence. No control without it. */
  onOpenSentence?: (text: string, lang: 'en' | 'hi') => void;
  /** "Play the words on this page" for a held picture or a photo. No control without it. */
  onPlayWords?: (wordIds: string[]) => void;
  /** Press and hold a word to keep it in My Words; `videos` are its library signs, when known. */
  onSaveWord?: (text: string, videos?: readonly LibraryVideo[]) => void;
  /** Saves the still page to My scans; resolves the saved scan's id, or null if it was not saved. No control without it. */
  onSaveScan?: (scan: ScanToSave) => Promise<string | null>;
  paused?: boolean;
}

export function ScanPane({
  onOpenWord,
  onOpenLibrarySign,
  onOpenSentence,
  onPlayWords,
  onSaveWord,
  onSaveScan,
  paused = false,
}: ScanPaneProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { hasPermission, requestPermission, status } = useCameraPermission();
  const studying = useStudyActive();
  const focused = useIsFocused();
  const appActive = useAppIsActive();
  const camera = useRef<CameraRef>(null);

  const [awake, setAwake] = useState(true);
  const [torch, setTorch] = useState(false);
  const [zoomIndex, setZoomIndex] = useState(0);
  const backDevice = useCameraDevice('back');
  const zoomLevels = useMemo(
    () => (backDevice ? ZOOM_STEPS.filter(z => z >= backDevice.minZoom && z <= backDevice.maxZoom) : []),
    [backDevice],
  );
  const canZoom = zoomLevels.length > 1;
  const zoom = zoomLevels[zoomIndex] ?? 1;
  const [snapshot, setSnapshot] = useState<NitroImageObject | null>(null);
  const [viewSize, setViewSize] = useState<Size | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const [typed, setTyped] = useState('');
  const [photo, setPhoto] = useState<PickedImage | null>(null);
  const [picking, setPicking] = useState(false);
  // Guards a second tap that lands before `picking` re-renders the button disabled.
  const pickingNow = useRef(false);
  const mounted = useRef(true);
  const pendingAction = useRef<Promise<PendingScanAction> | null>(null);
  // The live box under the finger, for press and hold.
  const pressedText = useRef<string | null>(null);
  const [sentenceMode, setSentenceMode] = useState(false);
  // The still page in My scans, with the words it was saved with. A new still page starts unsaved.
  const [saved, setSaved] = useState<{ id: string; words: readonly PageWord[] } | null>(null);
  const stillPage = useRef(0);
  const savingNow = useRef(false);
  const lastInteraction = useRef(Date.now());

  const frozen = snapshot !== null;
  const cameraActive = hasPermission && focused && appActive && awake && !frozen && !paused && photo === null;
  const [script, setScript] = useState<ScanScript>(() => settings.getScanScript());
  const { frameOutput, boxes, clear } = useOcrFrameOutput(viewSize, cameraActive, camera, script);
  // Stable identity: the scanner re-renders ~5×/s as boxes update.
  const outputs = useMemo(() => [frameOutput], [frameOutput]);
  const photoWords = usePhotoWords(photo?.path ?? null, script);
  const lang: 'en' | 'hi' = script === 'devanagari' ? 'hi' : 'en';
  // A held picture keeps the last boxes. They are put in reading order once, when the picture is held.
  const frozenPage = useMemo(
    () =>
      frozen && viewSize
        ? {
            width: viewSize.width,
            height: viewSize.height,
            words: readingOrder(boxes).map(({ text, x, y, width, height }) => ({ text, x, y, width, height })),
          }
        : null,
    [frozen, viewSize, boxes],
  );
  const still = frozenPage !== null || photo !== null;
  const stillWords = photo ? (photoWords.status === 'ready' ? photoWords.words : NO_WORDS) : (frozenPage?.words ?? NO_WORDS);
  const sentenceOn = sentenceMode && still && onOpenSentence !== undefined;
  const playWords = usePagePlay(onPlayWords);

  // Sentence Mode belongs to one still page; the live camera and the next picture start with words.
  useEffect(() => {
    if (!still) {
      setSentenceMode(false);
    }
  }, [still]);

  useEffect(() => {
    stillPage.current += 1;
    setSaved(null);
  }, [photo, snapshot]);
  // Saved, and the words have not been read again since (a photo is read again in the other script).
  const savedNow = saved !== null && saved.words === stillWords;

  const noteInteraction = () => {
    lastInteraction.current = Date.now();
  };

  useEffect(() => {
    if (!cameraActive) {
      return;
    }
    lastInteraction.current = Date.now();
    const timer = setInterval(() => {
      if (Date.now() - lastInteraction.current >= IDLE_PAUSE_MS) {
        setAwake(false);
        setTorch(false);
        setZoomIndex(0);
        clear();
      }
    }, IDLE_CHECK_MS);
    return () => clearInterval(timer);
  }, [cameraActive, clear]);

  useEffect(() => () => snapshot?.dispose(), [snapshot]);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  // The photo's copy lives only while it is on screen: closing it, picking another one or
  // leaving the scanner deletes it.
  useEffect(() => {
    if (!photo) {
      return;
    }
    return () => {
      booksNative
        .deleteOcrImage(photo.path)
        .catch(error => log.warn('scanner.photo_delete_failed', { error: errorField(error) }));
    };
  }, [photo]);

  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (photo && !paused) {
          setPhoto(null);
          return true;
        }
        if (awake && !frozen && !paused) {
          setAwake(false);
          setTorch(false);
          setZoomIndex(0);
          clear();
          return true;
        }
        return false;
      });
      return () => sub.remove();
    }, [awake, frozen, paused, clear, photo]),
  );

  const wake = () => {
    noteInteraction();
    setAwake(true);
  };

  const cycleZoom = () => {
    noteInteraction();
    haptic('tapConfirm');
    setZoomIndex(i => (i + 1) % zoomLevels.length);
  };

  const toggleScript = () => {
    noteInteraction();
    const next: ScanScript = script === 'latin' ? 'devanagari' : 'latin';
    settings.setScanScript(next);
    setScript(next);
    setSelectedId(null);
    clear();
  };

  const toggleFreeze = async () => {
    noteInteraction();
    if (frozen) {
      setSnapshot(null);
      clear();
      return;
    }
    try {
      const image = await camera.current?.takeSnapshot();
      if (image) {
        setSnapshot(image);
      }
    } catch (error) {
      log.warn('scanner.snapshot_failed', { error: errorField(error) });
    }
  };

  /** What a scanned or typed word stands for: its Chain Card, or a Signs Library sign when only the library has it. */
  const matchText = (text: string): Promise<PendingScanAction> => {
    const wordPromise = resolveScannedWord(text);
    const libraryPromise = onOpenLibrarySign ? resolveLibrarySign(text).catch(() => null) : Promise.resolve(null);
    return Promise.all([wordPromise, libraryPromise]).then(([target, match]) =>
      target.kind === 'word' || !match
        ? { kind: 'card', target }
        : { kind: 'library', sign: { text: cleanScannedText(text), videos: match.videos, viaEnglish: match.viaEnglish } },
    );
  };

  /** What a scanned or typed word opens, with its Chain Card or sign fetched ahead of the release. */
  const resolveText = (text: string): Promise<PendingScanAction> =>
    matchText(text).then(action => {
      if (action.kind === 'card') {
        prefetchChainCard(action.target);
      } else {
        const first = action.sign.videos[0];
        if (first) {
          warmVideo(first.driveId).catch(() => undefined);
        }
      }
      return action;
    });

  /**
   * Press and hold keeps a word in My Words. A word with no sign known yet is matched like a tap:
   * a Signs Library sign is kept as that sign, anything else as the printed word.
   */
  const saveWord = (text: string, videos?: readonly LibraryVideo[]) => {
    noteInteraction();
    if (!onSaveWord) {
      return;
    }
    if (videos && videos.length > 0) {
      onSaveWord(text, videos);
      return;
    }
    matchText(text)
      .then(action =>
        action.kind === 'library' ? onSaveWord(action.sign.text, action.sign.videos) : onSaveWord(cleanScannedText(text)),
      )
      .catch(error => log.error('scanner.save_word_failed', { error: errorField(error) }));
  };

  const openSentence = (text: string) => {
    noteInteraction();
    haptic('tapConfirm');
    onOpenSentence?.(text, lang);
  };

  const onPressIn = (event: GestureResponderEvent) => {
    noteInteraction();
    const point = { x: event.nativeEvent.locationX, y: event.nativeEvent.locationY };
    const hit = hitTest(boxes, point);
    pressedText.current = hit?.text ?? null;
    if (!hit) {
      pendingAction.current = null;
      setSelectedId(null);
      if (cameraActive) {
        camera.current?.focusTo(point).catch(() => {});
      }
      return;
    }
    haptic('tapConfirm');
    setSelectedId(hit.id);
    const promise = resolveText(hit.text);
    // Prevent an unhandled rejection if the finger drags off before onPress fires.
    promise.catch(() => undefined);
    pendingAction.current = promise;
  };

  const openPending = (pending: Promise<PendingScanAction> | null) => {
    pending
      ?.then(action => {
        if (action.kind === 'library' && onOpenLibrarySign) {
          onOpenLibrarySign(action.sign);
        } else if (action.kind === 'card') {
          onOpenWord(action.target);
        }
      })
      .catch(error => log.error('scanner.resolve_failed', { error: errorField(error) }));
  };

  const onPress = () => {
    const pending = pendingAction.current;
    pendingAction.current = null;
    openPending(pending);
  };

  // Held instead of tapped: keep the word, and open nothing.
  const onLongPress = () => {
    const text = pressedText.current;
    pendingAction.current = null;
    pressedText.current = null;
    if (text) {
      saveWord(text);
    }
  };

  const pickPhoto = async () => {
    noteInteraction();
    if (pickingNow.current) {
      return;
    }
    pickingNow.current = true;
    setPicking(true);
    try {
      const picked = await booksNative.pickImageForOcr();
      if (!picked) {
        return; // The picker was closed: nothing changes.
      }
      if (!mounted.current) {
        booksNative.deleteOcrImage(picked.path).catch(() => undefined);
        return;
      }
      setSnapshot(null);
      setTorch(false);
      setSelectedId(null);
      setAwake(true);
      clear();
      setPhoto(picked);
    } catch (error) {
      log.warn('scanner.photo_pick_failed', { error: errorField(error) });
      if (mounted.current) {
        useToast.getState().show('picture', t('scanner.photoFailed'), 'tapConfirm');
      }
    } finally {
      pickingNow.current = false;
      if (mounted.current) {
        setPicking(false);
      }
    }
  };

  const closePhoto = () => {
    noteInteraction();
    setPhoto(null);
  };

  /** A word tapped on a still page (a held picture or a photo) opens exactly as a tapped box would. */
  const openStillWord = (text: string) => {
    noteInteraction();
    haptic('tapConfirm');
    openPending(resolveText(text));
  };

  const openStillSign = (videos: readonly LibraryVideo[], text: string, viaEnglish?: string) => {
    noteInteraction();
    haptic('tapConfirm');
    onOpenLibrarySign?.({ text, videos, viaEnglish });
  };

  // What a still page hands up: the same for a held picture and a photo.
  const stillHandlers = {
    onWord: openStillWord,
    onSign: onOpenLibrarySign ? openStillSign : undefined,
    sentenceMode: sentenceOn,
    onSentence: onOpenSentence ? openSentence : undefined,
    onSaveWord: onSaveWord ? saveWord : undefined,
  };

  const saveStill = async () => {
    noteInteraction();
    if (!onSaveScan || savingNow.current || stillWords.length === 0) {
      return;
    }
    if (savedNow) {
      useToast.getState().show('check', t('scans.savedToast'));
      return;
    }
    const words = stillWords;
    const base = { id: saved?.id, script, words };
    const scan: ScanToSave | null = photo
      ? { ...base, kind: 'photo', imagePath: photo.path, width: photo.width, height: photo.height }
      : frozenPage
        ? { ...base, kind: 'camera', width: frozenPage.width, height: frozenPage.height }
        : null;
    if (!scan) {
      return;
    }
    const page = stillPage.current;
    savingNow.current = true;
    try {
      const id = await onSaveScan(scan);
      if (id && mounted.current && page === stillPage.current) {
        setSaved({ id, words });
      }
    } finally {
      savingNow.current = false;
    }
  };

  const hint = sentenceOn
    ? t('sentence.readerHint')
    : photo
      ? t('scanner.photoHint')
      : frozen
        ? t('scanner.frozenHint')
        : t('scanner.hint');

  const submitTyped = () => {
    noteInteraction();
    const text = typed.trim();
    if (text === '') {
      return;
    }
    haptic('tapConfirm');
    setTyped('');
    setTyping(false);
    openPending(resolveText(text));
  };

  if (!hasPermission) {
    return (
      <View style={styles.centered}>
        <Icon name="camera" color={colors.primary} size={72} />
        <AppText variant="title" center>
          {t('scanner.permissionTitle')}
        </AppText>
        {status === 'denied' || status === 'restricted' ? (
          studying ? null : (
            <IconButton
              icon="settings"
              layout="row"
              variant="primary"
              size="lg"
              label={t('scanner.permissionSettings')}
              accessibilityLabel={t('scanner.permissionSettings')}
              onPress={() => Linking.openSettings()}
            />
          )
        ) : (
          <IconButton
            testID="scanner-allow"
            icon="camera"
            layout="row"
            variant="primary"
            size="lg"
            label={t('scanner.permissionAllow')}
            accessibilityLabel={t('scanner.permissionAllow')}
            onPress={() => {
              // The camera dialog is a system screen; that leave must not buzz.
              studyTime().expectLeave();
              requestPermission();
            }}
          />
        )}
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View
        testID="scanner-preview"
        style={[styles.preview, { backgroundColor: colors.videoBackdrop }]}
        onLayout={e => setViewSize({ width: e.nativeEvent.layout.width, height: e.nativeEvent.layout.height })}>
        <Camera
          ref={camera}
          style={StyleSheet.absoluteFill}
          device="back"
          isActive={cameraActive}
          outputs={outputs}
          constraints={CONSTRAINTS}
          torchMode={torch && cameraActive ? 'on' : 'off'}
          zoom={canZoom ? zoom : undefined}
          resizeMode="cover"
          onError={error => log.error('scanner.camera_error', { error: errorField(error) })}
        />
        {snapshot ? <NitroImage image={snapshot} style={StyleSheet.absoluteFill} resizeMode="cover" /> : null}
        {photo && viewSize ? (
          <PhotoScan key={photo.path} photo={photo} ocr={photoWords} lang={lang} size={viewSize} {...stillHandlers} />
        ) : null}
        {awake && !photo && !frozenPage ? <WordBoxOverlay boxes={boxes} selectedId={selectedId} /> : null}
        {awake && !photo && !frozenPage ? (
          <Pressable
            testID="scanner-surface"
            accessibilityRole="none"
            style={StyleSheet.absoluteFill}
            onPressIn={onPressIn}
            onPress={onPress}
            onLongPress={onSaveWord ? onLongPress : undefined}
            delayLongPress={HOLD_MS}
          />
        ) : null}
        {awake && !photo && frozenPage ? (
          // The held picture reads like a book page over the snapshot drawn underneath (memory only).
          <View style={StyleSheet.absoluteFill}>
            <PageView
              page={frozenPage}
              lang={lang}
              width={frozenPage.width}
              label={t('scanner.frozenHint')}
              testID="scanner-frozen"
              onUnsupportedTap={() => undefined}
              outlineWords
              {...stillHandlers}
            />
          </View>
        ) : null}
        {awake && !frozen && !photo && canZoom ? (
          <Pressable
            testID="scanner-zoom"
            accessibilityRole="button"
            accessibilityLabel={t('scanner.zoom', { level: `${zoom}×` })}
            onPress={cycleZoom}
            hitSlop={8}
            style={[styles.zoom, { backgroundColor: colors.scrim }]}>
            <Icon name="zoom" color="#FFFFFF" size={22} />
            <AppText variant="label" color="#FFFFFF">{`${zoom}×`}</AppText>
          </Pressable>
        ) : null}
        {photo ? (
          <IconButton
            testID="scanner-photo-close"
            icon="close"
            accessibilityLabel={t('scanner.photoClose')}
            onPress={closePhoto}
            style={styles.photoClose}
          />
        ) : null}
        {awake ? (
          <View pointerEvents="none" style={[styles.hint, { backgroundColor: colors.scrim }]}>
            <AppText color="#FFFFFF" center>
              {hint}
            </AppText>
          </View>
        ) : (
          <Pressable
            testID="scanner-wake"
            accessibilityRole="button"
            accessibilityLabel={t('scanner.wake')}
            onPress={wake}
            style={[styles.sleeping, { backgroundColor: colors.scrim }]}>
            <Icon name="wake" color="#FFFFFF" size={72} />
            <AppText variant="title" color="#FFFFFF" center>
              {t('scanner.sleeping')}
            </AppText>
            <AppText color="#FFFFFF" center>
              {t('scanner.wake')}
            </AppText>
          </Pressable>
        )}
      </View>

      <View style={styles.controls}>
        <IconButton
          testID="scanner-torch"
          icon="torch"
          size="lg"
          layout="row"
          selected={torch}
          disabled={!cameraActive}
          label={torch ? t('scanner.torchOff') : t('scanner.torchOn')}
          accessibilityLabel={torch ? t('scanner.torchOff') : t('scanner.torchOn')}
          onPress={() => {
            noteInteraction();
            setTorch(on => !on);
          }}
          style={styles.control}
        />
        <IconButton
          testID="scanner-script"
          icon="language"
          size="lg"
          layout="row"
          disabled={!cameraActive && photo === null}
          label={script === 'latin' ? t('scanner.readHindi') : t('scanner.readEnglish')}
          accessibilityLabel={script === 'latin' ? t('scanner.readHindi') : t('scanner.readEnglish')}
          onPress={toggleScript}
          style={styles.control}
        />
        <IconButton
          testID="scanner-freeze"
          icon="freeze"
          size="lg"
          layout="row"
          selected={frozen}
          disabled={!awake || photo !== null}
          label={frozen ? t('scanner.unfreeze') : t('scanner.freeze')}
          accessibilityLabel={frozen ? t('scanner.unfreeze') : t('scanner.freeze')}
          onPress={toggleFreeze}
          style={styles.control}
        />
      </View>

      {typing ? (
        <View style={styles.typeRow}>
          <TextInput
            testID="scanner-type-input"
            value={typed}
            onChangeText={text => {
              noteInteraction();
              setTyped(text);
            }}
            onSubmitEditing={submitTyped}
            placeholder={t('scanner.typePlaceholder')}
            placeholderTextColor={colors.textMuted}
            accessibilityLabel={t('scanner.typePlaceholder')}
            autoFocus
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="go"
            maxLength={40}
            style={[styles.typeInput, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
          />
          <IconButton
            testID="scanner-type-go"
            icon="stepForward"
            variant="primary"
            disabled={typed.trim() === ''}
            accessibilityLabel={t('scanner.typeGo')}
            onPress={submitTyped}
          />
          <IconButton
            testID="scanner-type-close"
            icon="close"
            accessibilityLabel={t('common.close')}
            onPress={() => {
              setTyping(false);
              setTyped('');
            }}
          />
        </View>
      ) : (
        <View style={styles.extraRow}>
          <IconButton
            testID="scanner-type"
            icon="keyboard"
            variant="ghost"
            accessibilityLabel={t('scanner.typeWordHint')}
            onPress={() => {
              noteInteraction();
              setTyping(true);
            }}
          />
          {studying ? null : (
            <IconButton
              testID="scanner-gallery"
              icon="picture"
              variant="ghost"
              disabled={picking}
              accessibilityLabel={t('scanner.gallery')}
              onPress={pickPhoto}
            />
          )}
          {still && onOpenSentence ? (
            <IconButton
              testID="scanner-sentence"
              icon="words"
              variant="ghost"
              selected={sentenceOn}
              accessibilityLabel={t('sentence.modeHint')}
              onPress={() => {
                noteInteraction();
                setSentenceMode(on => !on);
              }}
            />
          ) : null}
          {still && onPlayWords ? (
            <IconButton
              testID="scanner-play"
              icon="games"
              variant="ghost"
              disabled={stillWords.length === 0}
              accessibilityLabel={t('books.questHint')}
              onPress={() => {
                noteInteraction();
                playWords(stillWords).catch(() => undefined);
              }}
            />
          ) : null}
          {still && onSaveScan ? (
            <IconButton
              testID="scanner-save"
              icon="save"
              variant="ghost"
              selected={savedNow}
              disabled={stillWords.length === 0}
              accessibilityLabel={savedNow ? t('scans.saved') : t('scans.save')}
              onPress={() => {
                saveStill().catch(error => log.error('scanner.save_scan_failed', { error: errorField(error) }));
              }}
            />
          ) : null}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, gap: space(1.5) },
  preview: { flex: 1, borderRadius: radius.lg, overflow: 'hidden', borderWidth: 3, borderColor: 'transparent' },
  hint: {
    position: 'absolute',
    top: space(1.5),
    alignSelf: 'center',
    paddingHorizontal: space(2),
    paddingVertical: space(0.75),
    borderRadius: radius.pill,
  },
  zoom: {
    position: 'absolute',
    right: space(1.5),
    bottom: space(1.5),
    minWidth: touch.min,
    height: touch.min,
    paddingHorizontal: space(1),
    borderRadius: radius.pill,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space(0.5),
  },
  sleeping: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', gap: space(1.5) },
  photoClose: { position: 'absolute', right: space(1.5), bottom: space(1.5) },
  controls: { flexDirection: 'row', gap: space(1.5) },
  control: { flex: 1 },
  // Up to five icons on a 360 dp phone: keyboard, gallery, then the still-page tools.
  extraRow: { flexDirection: 'row', justifyContent: 'center', gap: space(1) },
  typeRow: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  typeInput: { flex: 1, minHeight: touch.min, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(1.5), fontSize: fontSize.body },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(3), padding: space(2) },
});
