import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { boot, freshStartAndBoot, type BootResult } from '@/app/bootstrap';
import { LanguageChoice } from '@/app/LanguageChoice';
import { SplashIntro, SPLASH_BACKGROUND } from '@/app/SplashIntro';
import { settings } from '@/data/kv/settings';
import { Logo } from '@/design/components/Logo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { useTranslation } from '@/i18n';

/** Shows the app only once both databases are open; explains failures with pictures. */
export function BootGate({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [state, setState] = useState<BootResult | { kind: 'booting' }>({ kind: 'booting' });
  // First launch plays the whole opening clip; after that it is cut short.
  const [seenBefore] = useState(() => settings.getIntroSeen());
  const [introDone, setIntroDone] = useState(false);
  // Asked once, before anything else, until a language has been picked.
  const [languageChosen, setLanguageChosen] = useState(() => settings.getLanguageChosen());

  useEffect(() => {
    boot().then(setState, () => setState({ kind: 'fatal' }));
  }, []);

  const finishIntro = useCallback(() => {
    settings.setIntroSeen(true);
    setIntroDone(true);
  }, []);

  // A boot problem is shown straight away, never behind the clip.
  const failed = state.kind !== 'booting' && state.kind !== 'ready';

  if (state.kind === 'ready' && introDone) {
    return languageChosen ? <>{children}</> : <LanguageChoice onChosen={() => setLanguageChosen(true)} />;
  }
  if (!introDone && !failed) {
    return (
      <View style={styles.fill}>
        <SplashIntro maxMs={seenBefore ? 2500 : undefined} onDone={finishIntro} />
      </View>
    );
  }

  const retry = (run: () => Promise<BootResult>) => {
    setState({ kind: 'booting' });
    run().then(setState, () => setState({ kind: 'fatal' }));
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: colors.background }]}>
      {state.kind === 'booting' ? (
        <View style={styles.centered} accessibilityLabel={t('common.loading')}>
          <Logo size={160} />
          <ActivityIndicator color={colors.primary} size="large" />
        </View>
      ) : (
        <View style={styles.centered}>
          <Icon name={state.kind === 'keyLost' ? 'lock' : 'question'} color={colors.primary} size={72} />
          <AppText variant="title" center>
            {state.kind === 'keyLost'
              ? t('boot.keyLostTitle')
              : state.kind === 'schemaTooNew'
                ? t('boot.schemaTooNew')
                : t('boot.fatal')}
          </AppText>
          {state.kind === 'keyLost' ? <AppText center>{t('boot.keyLostBody')}</AppText> : null}
          {state.kind === 'keyLost' ? (
            <IconButton
              testID="boot-fresh-start"
              icon="replay"
              variant="primary"
              size="lg"
              layout="row"
              label={t('boot.freshStart')}
              accessibilityLabel={t('boot.freshStart')}
              onPress={() => retry(freshStartAndBoot)}
            />
          ) : null}
          {state.kind === 'fatal' ? (
            <IconButton
              icon="replay"
              layout="row"
              label={t('boot.tryAgain')}
              accessibilityLabel={t('boot.tryAgain')}
              onPress={() => retry(boot)}
            />
          ) : null}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  fill: { flex: 1, backgroundColor: SPLASH_BACKGROUND },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space(3), padding: space(3) },
});
