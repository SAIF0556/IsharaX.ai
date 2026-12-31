/**
 * "My scans", beside the books in the Books tab: the pages the learner saved from the scanner.
 * Open one to read it like a book page, rename it, or delete it (and its kept photo).
 * Hidden until the first scan is saved.
 */
import React, { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import { MAX_SCAN_TITLE, type SavedScanSummary } from '@/data/repositories/savedScansRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { fontSize, radius, space, touch } from '@/design/tokens';
import { booksNative } from '@/features/books/booksNative';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';

const KIND_LABEL = {
  photo: 'scans.kindPhoto',
  camera: 'scans.kindCamera',
} as const satisfies Record<SavedScanSummary['kind'], string>;

/** Day/month/year, as dates are usually written in India; no locale data needed. */
function shortDate(ts: number): string {
  const d = new Date(ts);
  return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

export function MyScans({ onOpenScan }: { onOpenScan: (scan: SavedScanSummary) => void }) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  // Reloaded whenever Books comes back into view: opening a scan moves it to the top.
  const { data: scans = [], reload } = useLocalQuery(() => repos().savedScans.list(profile.id), [profile.id]);
  const [open, setOpen] = useState(true);
  const [renaming, setRenaming] = useState<{ id: string; text: string } | null>(null);
  const [confirming, setConfirming] = useState<string | null>(null);

  if (scans.length === 0) {
    return null;
  }

  const saveName = async () => {
    const edit = renaming;
    setRenaming(null);
    if (!edit) {
      return;
    }
    try {
      await repos().savedScans.rename(profile.id, edit.id, edit.text);
    } catch (error) {
      log.warn('scans.rename_failed', { error: errorField(error) });
    }
    reload();
  };

  const remove = async (scan: SavedScanSummary) => {
    setConfirming(null);
    try {
      const removed = await repos().savedScans.remove(profile.id, scan.id);
      if (removed?.imagePath) {
        await booksNative.deleteScanImage(removed.imagePath);
      }
      useToast.getState().show('check', t('scans.removed'));
    } catch (error) {
      log.warn('scans.remove_failed', { error: errorField(error) });
    }
    reload();
  };

  return (
    <View style={styles.section}>
      <Pressable
        testID="my-scans-toggle"
        accessibilityRole="button"
        accessibilityLabel={`${t('scans.title')}, ${t('scans.count', { count: scans.length })}`}
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen(!open)}
        style={[styles.header, { backgroundColor: colors.surfaceAlt, borderColor: colors.border }]}>
        <Icon name="scan" size={28} color={colors.primary} />
        <AppText variant="body" style={styles.grow} numberOfLines={1}>
          {t('scans.title')} · {scans.length}
        </AppText>
        <Icon name={open ? 'minus' : 'plus'} size={28} color={colors.text} />
      </Pressable>
      {open
        ? scans.map(scan => {
            const kind = t(KIND_LABEL[scan.kind]);
            const date = shortDate(scan.createdAt);
            return (
              <View key={scan.id} style={[styles.row, { backgroundColor: colors.surface, borderColor: colors.border }]}>
                {renaming?.id === scan.id ? (
                  <View style={styles.rowMain}>
                    <TextInput
                      testID={`scan-name-${scan.id}`}
                      value={renaming.text}
                      onChangeText={text => setRenaming({ id: scan.id, text })}
                      onSubmitEditing={saveName}
                      accessibilityLabel={t('scans.renameField')}
                      placeholder={t('scans.renameField')}
                      placeholderTextColor={colors.textMuted}
                      maxLength={MAX_SCAN_TITLE}
                      autoFocus
                      returnKeyType="done"
                      style={[styles.input, { color: colors.text, backgroundColor: colors.background, borderColor: colors.border }]}
                    />
                    <IconButton
                      testID={`scan-name-save-${scan.id}`}
                      icon="check"
                      variant="primary"
                      disabled={renaming.text.trim() === ''}
                      accessibilityLabel={t('scans.renameSave')}
                      onPress={saveName}
                    />
                    <IconButton icon="close" accessibilityLabel={t('common.cancel')} onPress={() => setRenaming(null)} />
                  </View>
                ) : (
                  <>
                    <Pressable
                      testID={`scan-${scan.id}`}
                      accessibilityRole="button"
                      accessibilityLabel={`${scan.title}, ${kind}, ${date}`}
                      onPress={() => onOpenScan(scan)}
                      style={styles.rowMain}>
                      <Icon name={scan.kind === 'photo' ? 'picture' : 'scan'} size={32} color={colors.primary} />
                      <View style={styles.grow}>
                        <AppText numberOfLines={1}>{scan.title}</AppText>
                        <AppText variant="label" muted numberOfLines={1}>
                          {kind} · {date}
                        </AppText>
                      </View>
                    </Pressable>
                    {confirming === scan.id ? (
                      <View style={styles.confirm}>
                        <AppText variant="label">{t('scans.removeAsk')}</AppText>
                        <View style={styles.buttons}>
                          <IconButton
                            testID={`scan-remove-yes-${scan.id}`}
                            icon="check"
                            accessibilityLabel={t('common.yes')}
                            onPress={() => {
                              remove(scan).catch(() => undefined);
                            }}
                          />
                          <IconButton icon="close" accessibilityLabel={t('common.no')} onPress={() => setConfirming(null)} />
                        </View>
                      </View>
                    ) : (
                      <View style={styles.buttons}>
                        <IconButton
                          testID={`scan-rename-${scan.id}`}
                          icon="edit"
                          variant="ghost"
                          accessibilityLabel={t('scans.rename')}
                          onPress={() => {
                            setConfirming(null);
                            setRenaming({ id: scan.id, text: scan.title });
                          }}
                        />
                        <IconButton
                          testID={`scan-remove-${scan.id}`}
                          icon="trash"
                          variant="ghost"
                          accessibilityLabel={t('common.delete')}
                          onPress={() => {
                            setRenaming(null);
                            setConfirming(scan.id);
                          }}
                        />
                      </View>
                    )}
                  </>
                )}
              </View>
            );
          })
        : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: space(1) },
  header: { flexDirection: 'row', alignItems: 'center', gap: space(1), minHeight: 56, paddingHorizontal: space(1.5), borderRadius: radius.md, borderWidth: 1 },
  grow: { flex: 1 },
  row: { flexDirection: 'row', alignItems: 'center', gap: space(0.5), paddingHorizontal: space(1), borderWidth: 2, borderBottomWidth: 4, borderRadius: radius.md },
  rowMain: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: space(1), minHeight: touch.min, paddingVertical: space(0.5) },
  buttons: { flexDirection: 'row', alignItems: 'center' },
  confirm: { alignItems: 'center', gap: space(0.25), paddingVertical: space(0.5) },
  input: { flex: 1, minHeight: touch.min, borderWidth: 2, borderRadius: radius.md, paddingHorizontal: space(1.5), fontSize: fontSize.body },
});
