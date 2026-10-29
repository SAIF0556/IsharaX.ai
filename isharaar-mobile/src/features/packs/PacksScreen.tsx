/**
 * Chapters and storage (Frontend Tech Doc FE-3.2): installed chapter packs, a storage meter,
 * the Wi-Fi-only switch and the auto-free limit. Behind the parent PIN. Downloading new
 * chapters joins this screen when the native download engine ships (see DEPENDENCIES.md).
 */
import React, { useEffect, useState } from 'react';
import { RefreshControl, ScrollView, StyleSheet, View } from 'react-native';
import type { ScreenProps } from '@/app/navigation/types';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { Screen } from '@/design/components/Screen';
import { useToast } from '@/design/components/Toast';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { MB, storageMeter } from '@/features/packs/storagePolicy';
import { removePackFiles } from '@/features/packs/packFiles';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

const LIMIT_STEP_MB = 100;

export function PacksScreen(_props: ScreenProps<'Packs'>) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const showToast = useToast(s => s.show);
  const [wifiOnly, setWifiOnly] = useState(settings.getWifiOnly());
  const [limitMB, setLimitMB] = useState(settings.getAutoFreeLimitMB());
  const { data: packs = [], reload, loading } = useLocalQuery(() => repos().packs.list(), []);
  const [pulled, setPulled] = useState(false);

  // Pull down to reread the installed chapters and the storage used.
  useEffect(() => {
    if (pulled && !loading) {
      setPulled(false);
    }
  }, [pulled, loading]);

  const chapters = packs.filter(p => p.kind === 'chapter');
  const meter = storageMeter({
    packsBytes: chapters.reduce((n, p) => n + p.sizeBytes, 0),
    clipsBytes: 0,
    cacheBytes: 0,
    limitBytes: limitMB * MB,
  });
  const mb = (bytes: number) => Math.round(bytes / MB);

  const changeLimit = (delta: number) => {
    const next = Math.max(100, limitMB + delta);
    settings.setAutoFreeLimitMB(next);
    setLimitMB(settings.getAutoFreeLimitMB());
  };

  return (
    <Screen title={t('packs.title')} back>
      <ScrollView
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={pulled}
            colors={[colors.primary]}
            onRefresh={() => {
              setPulled(true);
              reload();
            }}
          />
        }>
        <AppText variant="label" muted>
          {t('packs.storage')}
        </AppText>
        <View
          accessible
          accessibilityRole="progressbar"
          accessibilityLabel={t('packs.mb', { used: mb(meter.totalBytes), limit: limitMB })}
          style={[styles.track, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
          <View style={[styles.fill, { backgroundColor: colors.primary, width: `${Math.round(meter.fraction * 100)}%` }]} />
        </View>
        <AppText>{t('packs.mb', { used: mb(meter.totalBytes), limit: limitMB })}</AppText>

        <IconButton
          testID="packs-wifi"
          icon="noNetwork"
          layout="row"
          label={t('packs.wifiOnly')}
          accessibilityLabel={t('packs.wifiOnly')}
          selected={wifiOnly}
          onPress={() => {
            settings.setWifiOnly(!wifiOnly);
            setWifiOnly(settings.getWifiOnly());
          }}
        />
        <AppText variant="label" muted>
          {t('packs.limit', { mb: limitMB })}
        </AppText>
        <View style={styles.row}>
          <IconButton icon="minus" label={t('packs.smaller')} accessibilityLabel={t('packs.smaller')} onPress={() => changeLimit(-LIMIT_STEP_MB)} />
          <IconButton icon="plus" label={t('packs.larger')} accessibilityLabel={t('packs.larger')} onPress={() => changeLimit(LIMIT_STEP_MB)} />
        </View>

        {chapters.length === 0 ? <AppText muted>{t('packs.empty')}</AppText> : null}
        {chapters.map(pack => (
          <View key={pack.id} style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <AppText variant="title">{t('teacher.chapterName', { subject: pack.subject ?? '', chapter: pack.chapter ?? '' })}</AppText>
            <AppText muted>{t('packs.size', { mb: mb(pack.sizeBytes) })}</AppText>
            {pack.protected ? (
              <AppText muted>{t('packs.kept')}</AppText>
            ) : (
              <IconButton
                testID={`packs-delete-${pack.id}`}
                icon="trash"
                layout="row"
                label={t('packs.delete')}
                accessibilityLabel={t('packs.delete')}
                onPress={async () => {
                  if (await removePackFiles(pack.id)) {
                    showToast('trash', t('packs.deleted'));
                  }
                  reload();
                }}
              />
            )}
          </View>
        ))}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(4) },
  track: { height: 20, borderRadius: radius.pill, borderWidth: 1.5, overflow: 'hidden' },
  fill: { height: '100%' },
  row: { flexDirection: 'row', gap: space(1) },
  card: { gap: space(1), padding: space(2), borderRadius: radius.md, borderWidth: 1 },
});
