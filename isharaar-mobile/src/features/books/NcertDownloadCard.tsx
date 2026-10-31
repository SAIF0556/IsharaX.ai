/**
 * Download the NCERT books of the learner's class and medium: the question ("Do you want to download your
 * Class 6 NCERT books?"), and a card that shows progress, the result, or the button to start.
 */
import React from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { bundledPathFor, ncertBooks, ncertPath, totalBytes, type NcertMedium } from '@/features/books/ncertCatalog';
import { useNcertDownload } from '@/features/books/ncertStore';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';
import { readOnline } from '@/lib/useOnline';

const MB = 1024 * 1024;

/** Asks, then downloads. Returns false when there is nothing to ask about (no books listed for the class). */
export function useAskNcertDownload(): (klass: number, medium: NcertMedium) => boolean {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const showToast = useToast(s => s.show);
  return (klass: number, medium: NcertMedium) => {
    const books = ncertBooks(klass, medium);
    if (books.length === 0) {
      return false;
    }
    if (!readOnline()) {
      showToast('noNetwork', t('ncert.offline'));
      return true;
    }
    Alert.alert(
      t('ncert.askTitle'),
      t('ncert.askBody', { n: klass, count: books.length, mb: Math.max(1, Math.round(totalBytes(books) / MB)) }),
      [
        { text: t('ncert.notNow'), style: 'cancel' },
        { text: t('ncert.download'), onPress: () => {
            useNcertDownload.getState().start(profile.id, klass, medium);
          } },
      ],
    );
    return true;
  };
}

export function NcertDownloadCard({ klass, medium }: { klass: number; medium: NcertMedium }) {
  // No books listed for this class yet: show nothing (and run no hooks that need the database).
  if (ncertBooks(klass, medium).length === 0) {
    return null;
  }
  return <Card klass={klass} medium={medium} />;
}

function Card({ klass, medium }: { klass: number; medium: NcertMedium }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const ask = useAskNcertDownload();
  const books = ncertBooks(klass, medium);
  const running = useNcertDownload(s => (s.klass === klass ? s.progress : null));
  const last = useNcertDownload(s => (s.last?.klass === klass ? s.last : null));
  const finishedRuns = useNcertDownload(s => s.last);

  const { data: have = 0 } = useLocalQuery(async () => {
    const mine = new Set((await repos().books.list(profile.id)).map(b => b.filePath));
    return books.filter(b => mine.has(ncertPath(klass, b)) || mine.has(bundledPathFor(b.file))).length;
  }, [profile.id, klass, medium, finishedRuns, running?.done]);

  const complete = have >= books.length;
  const message = last?.stopped === 'offline' ? 'ncert.offline' : last?.stopped === 'noSpace' ? 'ncert.noSpace' : last?.stopped === 'cancelled' ? 'ncert.stopped' : last && (last.failed > 0 || last.stopped) ? 'ncert.someFailed' : null;

  return (
    <View testID="ncert-card" style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      {running ? (
        <View style={styles.row} accessibilityLiveRegion="polite">
          <ActivityIndicator color={colors.primary} />
          <AppText variant="label" style={styles.text}>
            {t('ncert.downloading', { done: running.done, total: running.total })}
          </AppText>
          <IconButton
            testID="ncert-stop"
            icon="close"
            variant="ghost"
            accessibilityLabel={t('common.cancel')}
            onPress={() => useNcertDownload.getState().stop()}
          />
        </View>
      ) : complete ? (
        <View style={styles.row}>
          <Icon name="check" color={colors.primary} size={28} />
          <AppText variant="label" style={styles.text}>
            {t('ncert.complete', { n: klass })}
          </AppText>
        </View>
      ) : (
        <>
          {message ? (
            <AppText testID="ncert-message" variant="label" accessibilityLiveRegion="polite">
              {t(message)}
            </AppText>
          ) : null}
          <IconButton
            testID="ncert-download"
            icon="plus"
            layout="row"
            label={t('ncert.button', { mb: Math.max(1, Math.round(totalBytes(books) / MB)) })}
            accessibilityLabel={t('ncert.askTitle')}
            onPress={() => ask(klass, medium)}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: { gap: space(1), padding: space(1.5), borderRadius: radius.md, borderWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  text: { flex: 1 },
});
