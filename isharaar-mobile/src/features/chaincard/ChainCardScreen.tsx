/**
 * Chain Card (Frontend Tech Doc FE-1.10): sign → fingerspelling with letter highlight →
 * print (EN + HI) → concept picture → sign again, auto-played as one sequence.
 * Also the Not Found card (FE-1.12): runtime fingerspelling plus "Ask my teacher".
 */
import React, { useEffect, useReducer, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useCurrentProfile, useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { useToast } from '@/design/components/Toast';
import { space } from '@/design/tokens';
import { ChainControls } from '@/features/chaincard/ChainControls';
import {
  chainReducer,
  currentStep,
  highlightedCharIndex,
  initialChainState,
  type ChainState,
} from '@/features/chaincard/chainMachine';
import { ChainPlayer, type ChainPlayerHandle } from '@/features/chaincard/ChainPlayer';
import type { ChainCardData } from '@/features/chaincard/loadChainCard';
import { prefetchChainCard } from '@/features/chaincard/prefetch';
import { PrintRow } from '@/features/chaincard/PrintRow';
import { LetterTiles } from '@/features/library/LetterTiles';
import { LibrarySignAction } from '@/features/library/LibrarySignAction';
import { useTranslation } from '@/i18n';
import { hasDevanagari } from '@/lib/lemmatiser/script';
import { errorField, log } from '@/lib/logger';
import { canShare, shareText } from '@/lib/share';

export function ChainCardScreen({ route }: ScreenProps<'ChainCard'>) {
  const { t } = useTranslation();
  const { target, source } = route.params;
  const openedAt = useRef(Date.now()).current;
  const [data, setData] = useState<ChainCardData | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setFailed(false);
    prefetchChainCard(target).then(
      loaded => !cancelled && setData(loaded),
      error => {
        log.error('chain.load_failed', { error: errorField(error) });
        if (!cancelled) {
          setFailed(true);
        }
      },
    );
    return () => {
      cancelled = true;
    };
  }, [target]);

  if (!data) {
    // Usually < 5 ms; keep the frame so the layout does not jump.
    return (
      <Screen back>
        <SignVideoFrame playing={false}>
          {failed ? (
            <View style={styles.unavailable}>
              <AppText color="#FFFFFF" center>
                {t('chain.clipUnavailable')}
              </AppText>
            </View>
          ) : null}
        </SignVideoFrame>
      </Screen>
    );
  }
  return <ChainCardBody data={data} source={source} openedAt={openedAt} />;
}

function ChainCardBody({ data, source, openedAt }: { data: ChainCardData; source: ScreenProps<'ChainCard'>['route']['params']['source']; openedAt: number }) {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const tier = useSession(s => s.tier);
  const videoSpeed = useSession(s => s.videoSpeed);
  const language = useSession(s => s.language);
  const showToast = useToast(s => s.show);
  const navigation = useNavigation();
  const player = useRef<ChainPlayerHandle>(null);
  const printedInHindi = hasDevanagari(data.printEn);
  const [hindiFirst, setHindiFirst] = useState(language === 'hi' || printedInHindi);
  const [difficult, setDifficult] = useState(false);
  const [asked, setAsked] = useState(false);
  const [state, dispatch] = useReducer(
    chainReducer,
    undefined,
    (): ChainState => initialChainState(data.steps, { rate: videoSpeed, mirror: settings.getMirror() }),
  );

  const wordId = data.word?.id;

  useEffect(() => {
    if (!wordId) {
      return;
    }
    const journal = repos().journal;
    journal
      .recordView(profile.id, wordId, source, Date.now())
      .then(() => journal.get(profile.id, wordId))
      .then(entry => setDifficult(entry?.isDifficult ?? false))
      .catch(error => log.error('journal.record_failed', { error: errorField(error) }));
  }, [profile.id, wordId, source]);

  useEffect(() => {
    setAsked(false);
  }, [data.printEn]);

  const toggleDifficult = () => {
    if (!wordId) {
      return;
    }
    const next = !difficult;
    setDifficult(next);
    repos()
      .journal.setDifficult(profile.id, wordId, next)
      .catch(error => {
        log.error('journal.difficult_failed', { error: errorField(error) });
        setDifficult(!next);
      });
  };

  const askTeacher = async () => {
    if (asked) {
      return;
    }
    try {
      await repos().flags.add(profile.id, data.printEn, printedInHindi ? 'hi' : 'en', Date.now());
      setAsked(true);
      showToast('askTeacher', t('chain.askTeacherDone'));
    } catch (error) {
      log.error('flags.add_failed', { error: errorField(error) });
    }
  };

  const phase = currentStep(state)?.phase;
  const lightMode = tier === 'C';

  return (
    <Screen
      back
      title={data.found ? undefined : t('chain.notFoundTitle')}
      headerRight={
        data.found ? (
          <View style={styles.headerButtons}>
            {canShare() ? (
              <IconButton
                testID="chain-share"
                icon="share"
                variant="ghost"
                accessibilityLabel={t('share.word')}
                onPress={() => shareText(t('share.message', { word: data.printEn }))}
              />
            ) : null}
            <IconButton
              testID="chain-star"
              icon={difficult ? 'starFilled' : 'star'}
              selected={difficult}
              accessibilityLabel={difficult ? t('chain.unmarkDifficult') : t('chain.markDifficult')}
              onPress={toggleDifficult}
            />
          </View>
        ) : null
      }>
      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        <SignVideoFrame
          playing={state.status === 'playing'}
          accessibilityLabel={phase ? t(`chain.phase.${phase}`) : undefined}
          zoomable
          zoomResetKey={state.index}>
          <ChainPlayer
            ref={player}
            state={state}
            dispatch={dispatch}
            tier={tier}
            printEn={data.printEn}
            printHi={data.printHi}
            pictureUri={data.pictureUri}
            openedAt={openedAt}
          />
        </SignVideoFrame>

        {phase ? (
          <AppText variant="label" muted center accessibilityLiveRegion="polite">
            {t(`chain.phase.${phase}`)}
          </AppText>
        ) : null}

        <PrintRow
          printEn={data.printEn}
          printHi={data.printHi}
          highlightIndex={highlightedCharIndex(state)}
          hindiFirst={hindiFirst}
          onToggleLanguage={() => setHindiFirst(h => !h)}
        />

        {data.found && wordId ? (
          <IconButton
            testID="chain-mirror"
            icon="mirror"
            size="lg"
            accessibilityLabel={t('mirror.open')}
            onPress={() => navigation.navigate('Mirror', { wordId })}
            style={styles.mirror}
          />
        ) : null}

        {!data.found ? (
          <IconButton
            testID="chain-ask-teacher"
            icon="askTeacher"
            layout="row"
            disabled={asked}
            label={t('chain.askTeacher')}
            accessibilityLabel={t('chain.askTeacher')}
            onPress={askTeacher}
          />
        ) : null}
      </ScrollView>

      <View style={styles.controls}>
        {/* A word with no pack sign is fingerspelled; the library may still have its real sign. */}
        {!data.found && printedInHindi ? <LetterTiles word={data.printEn} /> : null}
        {!data.found ? <LibrarySignAction text={data.printEn} /> : null}
        <ChainControls
          state={state}
          dispatch={dispatch}
          lightMode={lightMode}
          onStepFrame={direction => player.current?.stepFrame(direction)}
          onRateChange={rate => useSession.getState().setVideoSpeed(rate)}
          onMirrorChange={settings.setMirror}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(2) },
  headerButtons: { flexDirection: 'row', alignItems: 'center' },
  mirror: { alignSelf: 'center' },
  controls: { paddingBottom: space(2) },
  unavailable: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space(2) },
});
