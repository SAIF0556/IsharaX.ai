/**
 * Download the NCERT books of the learner's class and medium: an entry to the picker (choose subjects, books
 * and chapters), a card that shows progress, the result, or the button to continue an interrupted choice.
 */
import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { create } from 'zustand';
import { useCurrentProfile } from '@/app/session';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { bundledPathFor, ncertBooks, ncertPath, type NcertMedium } from '@/features/books/ncertCatalog';
import { NcertPicker } from '@/features/books/NcertPicker';
import { useNcertDownload } from '@/features/books/ncertStore';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

/** Which class and medium the picker is open for (null: closed). Shared so the class form can open it. */
export const useNcertPicker = create<{ request: { klass: number; medium: NcertMedium } | null }>(() => ({ request: null }));

/** Opens the picker for a class and medium. Returns false when there is nothing to choose (no books listed). */
export function useAskNcertDownload(): (klass: number, medium: NcertMedium) => boolean {
  return (klass: number, medium: NcertMedium) => {
    if (ncertBooks(klass, medium).length === 0) {
      return false;
    }
    useNcertPicker.setState({ request: { klass, medium } });
    return true;
  };
}

export function NcertDownloadCard({ klass, medium }: { klass: number; medium: NcertMedium }) {
  const request = useNcertPicker(s => s.request);
  // No books listed for this class yet: show nothing (and run no hooks that need the database).
  if (ncertBooks(klass, medium).length === 0) {
    return null;
  }
  return (
    <>
      <Card klass={klass} medium={medium} />
      <NcertPicker
        klass={klass}
        medium={medium}
        visible={request?.klass === klass && request.medium === medium}
        onClose={() => useNcertPicker.setState({ request: null })}
      />
    </>
  );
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

  const { data: haveIds } = useLocalQuery(async () => {
    const mine = new Set((await repos().books.list(profile.id)).map(b => b.filePath));
    return books.filter(b => mine.has(ncertPath(klass, b)) || mine.has(bundledPathFor(b.file))).map(b => b.driveId);
  }, [profile.id, klass, medium, finishedRuns, running?.done]);

  const have = new Set(haveIds ?? []);
  const complete = haveIds !== undefined && have.size >= books.length;
  // An earlier choice that was interrupted: what is still missing from it.
  const saved = new Set(settings.getNcertSelection(klass, medium));
  const pending = books.filter(b => saved.has(b.driveId) && !have.has(b.driveId));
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
          {pending.length > 0 ? (
            <IconButton
              testID="ncert-resume"
              icon="play"
              layout="row"
              variant="primary"
              label={t('ncert.resume')}
              accessibilityLabel={t('ncert.resumeA11y', { count: pending.length })}
              onPress={() => {
                useNcertDownload
                  .getState()
                  .start(profile.id, klass, medium, pending)
                  ?.catch(error => log.warn('ncert.start_failed', { error: errorField(error) }));
              }}
            />
          ) : null}
          <IconButton
            testID="ncert-download"
            icon="books"
            layout="row"
            label={t('ncert.choose')}
            accessibilityLabel={t('ncert.chooseA11y')}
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
