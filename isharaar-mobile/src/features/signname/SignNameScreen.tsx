/**
 * Sign Your Name: type a name and watch it fingerspelled, letter by letter, with the real ISL letter
 * clips. Tap a letter to practise it alone. The name is never saved or shared; it is gone when the
 * learner leaves the screen.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSession } from '@/app/session';
import type { ScreenProps } from '@/app/navigation/types';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import { ClipSequence } from '@/features/play/ClipSequence';
import { fingerspellClips } from '@/features/play/clips';
import { NameLetters } from '@/features/signname/NameLetters';
import { cleanName, hasOtherScript, MAX_NAME_LENGTH, nameTiles, tileForClip } from '@/features/signname/signName';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';

const SLOW = 0.5;

export function SignNameScreen(_props: ScreenProps<'SignName'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const tier = useSession(s => s.tier);
  const [text, setText] = useState('');
  const [shown, setShown] = useState('');
  const [clips, setClips] = useState<ClipRef[] | null>(null);
  const [slow, setSlow] = useState(false);
  const [restart, setRestart] = useState(0);
  const [clipIndex, setClipIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);

  const tiles = useMemo(() => nameTiles(shown), [shown]);
  const otherScript = hasOtherScript(text);

  useEffect(() => {
    setChosen(null);
    setClipIndex(0);
    if (!shown) {
      setClips(null);
      return undefined;
    }
    let alive = true;
    fingerspellClips(shown, repos().words).then(
      list => alive && setClips(list),
      error => {
        log.error('signname.clips_failed', { error: errorField(error) });
        if (alive) {
          setClips([]);
        }
      },
    );
    return () => {
      alive = false;
    };
  }, [shown]);

  const chosenClipIndex = chosen === null ? null : (tiles[chosen]?.clipIndex ?? null);
  const playing = chosenClipIndex === null ? clips : clips && clips[chosenClipIndex] ? [clips[chosenClipIndex] as ClipRef] : clips;
  const current = chosenClipIndex === null ? tileForClip(tiles, clipIndex) : (chosen ?? -1);
  const noClips = clips !== null && clips.every(c => c.mp4 === null && c.webp === null);

  const show = () => {
    const name = cleanName(text);
    if (name) {
      setShown(name);
      setRestart(r => r + 1);
    }
  };

  return (
    <Screen title={t('signName.title')} back>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <AppText variant="label" muted>
            {t('signName.prompt')}
          </AppText>
          <TextInput
            testID="sign-name-input"
            value={text}
            onChangeText={setText}
            maxLength={MAX_NAME_LENGTH}
            placeholder={t('signName.placeholder')}
            placeholderTextColor={colors.textMuted}
            accessibilityLabel={t('signName.prompt')}
            autoCapitalize="words"
            autoCorrect={false}
            // The name is never saved: do not offer (or keep) autofill data for it either.
            autoComplete="off"
            importantForAutofill="no"
            returnKeyType="done"
            onSubmitEditing={show}
            style={[styles.input, { color: colors.text, backgroundColor: colors.surface, borderColor: colors.border }]}
          />
          {otherScript ? (
            <AppText testID="sign-name-english-only" variant="label" accessibilityLiveRegion="polite">
              {t('signName.englishOnly')}
            </AppText>
          ) : null}
          <IconButton
            testID="sign-name-show"
            icon="hand"
            layout="row"
            variant="primary"
            label={t('signName.show')}
            accessibilityLabel={t('signName.show')}
            disabled={cleanName(text) === ''}
            onPress={show}
          />

          {shown && playing ? (
            <>
              {noClips ? (
                <AppText testID="sign-name-no-clips" muted center>
                  {t('signName.noClips')}
                </AppText>
              ) : (
                <SignVideoFrame playing accessibilityLabel={shown}>
                  <ClipSequence
                    clips={playing}
                    tier={tier}
                    rate={slow ? SLOW : 1}
                    restartToken={restart}
                    loop={chosenClipIndex !== null}
                    onIndexChange={setClipIndex}
                  />
                </SignVideoFrame>
              )}
              <NameLetters tiles={tiles} current={current} chosen={chosen} onChoose={i => setChosen(chosen === i ? null : i)} />
              <AppText variant="label" muted center>
                {t('signName.tapLetter')}
              </AppText>
              <View style={styles.controls}>
                <IconButton
                  testID="sign-name-again"
                  icon="replay"
                  layout="row"
                  label={t('signName.again')}
                  accessibilityLabel={t('signName.again')}
                  onPress={() => {
                    setChosen(null);
                    setRestart(r => r + 1);
                  }}
                />
                <IconButton
                  testID="sign-name-slow"
                  icon="speed"
                  layout="row"
                  label={t('signName.slow')}
                  accessibilityLabel={t('signName.slow')}
                  selected={slow}
                  onPress={() => setSlow(!slow)}
                />
              </View>
            </>
          ) : null}

          <AppText variant="label" muted center>
            {t('signName.notSaved')}
          </AppText>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { gap: space(2), paddingBottom: space(3) },
  input: { minHeight: 56, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(2), fontSize: 24 },
  controls: { flexDirection: 'row', gap: space(1), flexWrap: 'wrap', justifyContent: 'center' },
});
