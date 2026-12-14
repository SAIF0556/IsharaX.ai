/**
 * The NCERT picker: an expandable Subject -> Book -> Chapters tree with a checkbox on every node, a running
 * total and a Download button. Nothing is ticked when it opens; chapters already on the phone show as
 * "downloaded". The list is virtualised and starts collapsed (a class has hundreds of chapters), every row is
 * 56 dp tall and spoken with its state, so it works on small phones and with a screen reader.
 */
import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCurrentProfile } from '@/app/session';
import { repos } from '@/data/repositories';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { useToast } from '@/design/components/Toast';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { bundledPathFor, ncertBooks, ncertPath, type NcertMedium } from '@/features/books/ncertCatalog';
import {
  buildTree,
  checkOf,
  chaptersOf,
  isDone,
  nodeBytes,
  selectable,
  selectedBooks,
  toggle,
  totals,
  visibleRows,
  type Node,
} from '@/features/books/ncertSelection';
import { useNcertDownload } from '@/features/books/ncertStore';
import { useTranslation } from '@/i18n';
import { errorField, log } from '@/lib/logger';
import { useLocalQuery } from '@/lib/useLocalQuery';
import { readOnline } from '@/lib/useOnline';

const MB = 1024 * 1024;
/** Fixed row height (two short lines, 48 dp target inside), so the long list can be laid out without measuring. */
const ROW = 64;
export const mbOf = (bytes: number): number => Math.max(1, Math.round(bytes / MB));
const sizeText = (bytes: number): string => (bytes < MB ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / MB).toFixed(bytes < 10 * MB ? 1 : 0)} MB`);

export interface NcertPickerProps {
  klass: number;
  medium: NcertMedium;
  visible: boolean;
  onClose: () => void;
}

export function NcertPicker({ klass, medium, visible, onClose }: NcertPickerProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const profile = useCurrentProfile();
  const books = useMemo(() => ncertBooks(klass, medium), [klass, medium]);
  const finished = useNcertDownload(s => s.last);

  // Which chapters are on the phone already, by Drive id.
  const { data: have } = useLocalQuery(async () => {
    const mine = new Set((await repos().books.list(profile.id)).map(b => b.filePath));
    return new Set(books.filter(b => mine.has(ncertPath(klass, b)) || mine.has(bundledPathFor(b.file))).map(b => b.driveId));
  }, [profile.id, klass, medium, finished, visible]);

  const tree = useMemo(() => buildTree(books, have ?? new Set()), [books, have]);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());

  // Nothing is ticked when the picker opens: a remembered, unfinished selection is resumed from the card instead.
  React.useEffect(() => {
    if (visible) {
      setSelected(new Set());
      setExpanded(new Set());
    }
  }, [visible, klass, medium]);

  const rows = useMemo(() => visibleRows(tree, expanded), [tree, expanded]);
  const total = useMemo(() => totals(tree, selected), [tree, selected]);

  const flip = useCallback((key: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (!next.delete(key)) {
        next.add(key);
      }
      return next;
    });
  }, []);

  const start = () => {
    if (total.chapters === 0) {
      return;
    }
    if (!readOnline()) {
      useToast.getState().show('noNetwork', t('ncert.offline'));
      return;
    }
    const current = useNcertDownload.getState();
    if (current.klass !== null) {
      useToast
        .getState()
        .show('books', t('ncert.downloading', { done: current.progress?.done ?? 0, total: current.progress?.total ?? 1 }));
      return;
    }
    const chosen = selectedBooks(tree, selected);
    current
      .start(profile.id, klass, medium, chosen)
      ?.catch(error => log.warn('ncert.start_failed', { error: errorField(error) }));
    onClose();
  };

  const renderRow = useCallback(
    ({ item }: { item: { node: Node; depth: 0 | 1 | 2 } }) => (
      <Row
        node={item.node}
        depth={item.depth}
        selected={selected}
        open={expanded.has(item.node.key)}
        onToggle={node => setSelected(prev => toggle(node, prev))}
        onFlip={flip}
      />
    ),
    [selected, expanded, flip],
  );

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose} transparent={false}>
      <SafeAreaView testID="ncert-picker" style={[styles.root, { backgroundColor: colors.background }]}>
        <View style={styles.header}>
          <View style={styles.headerText}>
            <AppText variant="title" accessibilityRole="header">
              {t('ncert.pickerTitle')}
            </AppText>
            <AppText variant="label" muted>
              {t('library.classN', { n: klass })} · {t(`library.medium.${medium}`)}
            </AppText>
          </View>
          <IconButton testID="ncert-picker-close" icon="close" variant="ghost" accessibilityLabel={t('ncert.close')} onPress={onClose} />
        </View>
        <AppText variant="label" muted style={styles.hint}>
          {t('ncert.pickerHint')}
        </AppText>
        {rows.length === 0 ? (
          <AppText testID="ncert-picker-empty" style={styles.hint}>
            {t('ncert.emptyPicker')}
          </AppText>
        ) : (
          <FlatList
            testID="ncert-picker-list"
            data={rows}
            keyExtractor={item => item.node.key}
            renderItem={renderRow}
            extraData={selected}
            getItemLayout={(_, index) => ({ length: ROW, offset: ROW * index, index })}
            initialNumToRender={14}
            maxToRenderPerBatch={14}
            windowSize={7}
            removeClippedSubviews
          />
        )}
        <View style={[styles.footer, { borderColor: colors.border, backgroundColor: colors.surface }]}>
          <AppText testID="ncert-picker-total" variant="label" style={styles.total} accessibilityLiveRegion="polite">
            {total.chapters === 0 ? t('ncert.totalNone') : t('ncert.total', { count: total.chapters, mb: mbOf(total.bytes) })}
          </AppText>
          <IconButton
            testID="ncert-picker-download"
            icon="plus"
            layout="row"
            variant="primary"
            disabled={total.chapters === 0}
            label={t('ncert.downloadChosen')}
            accessibilityLabel={total.chapters === 0 ? t('ncert.downloadChosen') : t('ncert.downloadChosenA11y', { count: total.chapters, mb: mbOf(total.bytes) })}
            onPress={start}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
}

interface RowProps {
  node: Node;
  depth: 0 | 1 | 2;
  selected: ReadonlySet<string>;
  open: boolean;
  onToggle: (node: Node) => void;
  onFlip: (key: string) => void;
}

const Row = React.memo(function NcertRow({ node, depth, selected, open, onToggle, onFlip }: RowProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const done = isDone(node);
  const check = done ? 'all' : checkOf(node, selected);
  const left = selectable(node);
  const isChapter = node.kind === 'chapter';
  const name = node.kind === 'chapter' ? node.book.title : node.name;
  const count = chaptersOf(node).length;
  const chosen = left.filter(c => selected.has(c.key)).length;
  const detail = isChapter
    ? node.downloaded
      ? t('ncert.downloadedState')
      : sizeText(node.book.bytes)
    : done
      ? t('ncert.allDownloaded')
      : `${t('ncert.chaptersOf', { count })} · ${sizeText(nodeBytes(node))}${chosen > 0 ? ` · ${t('ncert.chosenOf', { chosen, count: left.length })}` : ''}`;
  const spoken = `${name}, ${detail}`;
  const boxColors = {
    borderColor: done ? colors.textMuted : colors.primary,
    backgroundColor: check === 'none' ? 'transparent' : done ? colors.textMuted : colors.primary,
  };

  return (
    <View testID={`ncert-row-${node.key}`} style={[styles.row, { paddingLeft: space(1) + depth * space(2), borderColor: colors.border }]}>
      <Pressable
        testID={`ncert-check-${node.key}`}
        accessibilityRole="checkbox"
        accessibilityLabel={spoken}
        accessibilityState={{ checked: check === 'some' ? 'mixed' : check === 'all', disabled: done }}
        disabled={done}
        onPress={() => onToggle(node)}
        style={styles.box}>
        <View style={[styles.checkbox, boxColors]}>
          {check === 'all' ? <Icon name="check" size={20} color={colors.onPrimary} /> : check === 'some' ? <Icon name="minus" size={20} color={colors.onPrimary} /> : null}
        </View>
      </Pressable>
      {isChapter ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={spoken}
          disabled={done}
          onPress={() => onToggle(node)}
          style={styles.label}>
          <AppText variant="label" numberOfLines={1} muted={done}>
            {name}
          </AppText>
          <AppText variant="label" muted>
            {detail}
          </AppText>
        </Pressable>
      ) : (
        <Pressable
          testID={`ncert-open-${node.key}`}
          accessibilityRole="button"
          accessibilityLabel={`${name}, ${detail}. ${open ? t('ncert.collapse') : t('ncert.expand')}`}
          accessibilityState={{ expanded: open }}
          onPress={() => onFlip(node.key)}
          style={styles.label}>
          <View style={styles.labelRow}>
            <View style={styles.labelText}>
              <AppText variant={depth === 0 ? 'title' : 'label'} numberOfLines={1}>
                {name}
              </AppText>
              <AppText variant="label" muted numberOfLines={1}>
                {detail}
              </AppText>
            </View>
            <Icon name={open ? 'minus' : 'plus'} size={24} color={colors.text} />
          </View>
        </Pressable>
      )}
    </View>
  );
});

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: space(2), paddingTop: space(1), gap: space(1) },
  headerText: { flex: 1 },
  hint: { paddingHorizontal: space(2), paddingVertical: space(1) },
  row: { height: ROW, flexDirection: 'row', alignItems: 'center', borderBottomWidth: StyleSheet.hairlineWidth, paddingRight: space(2) },
  box: { width: 48, height: ROW, alignItems: 'center', justifyContent: 'center' },
  checkbox: { width: 28, height: 28, borderRadius: 6, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  label: { flex: 1, minHeight: 48, justifyContent: 'center' },
  labelRow: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  labelText: { flex: 1 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: space(1), padding: space(1.5), borderTopWidth: 2 },
  total: { flex: 1 },
});
