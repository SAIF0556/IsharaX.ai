/**
 * "Save this topic for offline": downloads every sign of a topic to the phone, one at a time,
 * after showing how much space it will use. Streaming keeps working without it.
 */
import React, { useEffect, useRef, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { space } from '@/design/tokens';
import { saveMany, type SaveProgress } from '@/features/library/libraryCache';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { readOnline } from '@/lib/useOnline';

const MB = 1024 * 1024;

export function SaveTopic({ topicId }: { topicId: string }) {
  const { t } = useTranslation();
  const showToast = useToast(s => s.show);
  const [totals, setTotals] = useState<{ videos: number; bytes: number } | null>(null);
  const [progress, setProgress] = useState<SaveProgress | null>(null);
  const stop = useRef(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    let cancelled = false;
    repos()
      .library?.topicBytes(topicId)
      .then(r => !cancelled && setTotals(r))
      .catch(error => log.warn('library.topic_bytes_failed', { error: errorField(error) }));
    return () => {
      cancelled = true;
      mounted.current = false;
      stop.current = true;
    };
  }, [topicId]);

  if (!totals || totals.videos === 0) {
    return null;
  }

  const start = async () => {
    try {
      const ids = (await repos().library?.topicDriveIds(topicId)) ?? [];
      if (!mounted.current) {
        return;
      }
      stop.current = false;
      setProgress({ done: 0, failed: 0, total: ids.length });
      const result = await saveMany(ids, p => mounted.current && setProgress(p), () => stop.current);
      if (mounted.current) {
        setProgress(null);
      }
      log.info('library.topic_saved', { done: result.done, failed: result.failed, total: result.total });
      if (stop.current || !mounted.current || result.done < result.total) {
        return;
      }
      showToast(
        result.failed > 0 ? 'question' : 'check',
        t(result.failed > 0 ? 'library.savedSome' : 'library.savedAll', { failed: result.failed }),
      );
    } catch (error) {
      log.error('library.topic_save_failed', { error: errorField(error) });
      if (mounted.current) {
        setProgress(null);
      }
    }
  };

  const confirm = () => {
    if (!readOnline()) {
      showToast('noNetwork', t('library.needsInternetToSave'));
      return;
    }
    Alert.alert(
      t('library.saveTopicTitle'),
      t('library.saveTopicBody', { count: totals.videos, mb: Math.max(1, Math.round(totals.bytes / MB)) }),
      [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('library.saveOffline'), onPress: start },
      ],
    );
  };

  if (progress) {
    return (
      <View style={styles.row}>
        <AppText variant="label" style={styles.text}>
          {t('library.saving', { done: progress.done, total: progress.total })}
        </AppText>
        <IconButton
          icon="close"
          label={t('common.cancel')}
          accessibilityLabel={t('common.cancel')}
          layout="row"
          onPress={() => {
            stop.current = true;
          }}
        />
      </View>
    );
  }

  return (
    <IconButton
      testID="library-save-topic"
      icon="plus"
      layout="row"
      label={t('library.saveOffline')}
      accessibilityLabel={t('library.saveTopicTitle')}
      onPress={confirm}
    />
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space(1.5) },
  text: { flex: 1 },
});
