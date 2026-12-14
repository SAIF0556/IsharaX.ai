/**
 * What to do with a book: read the PDF (the page reader with tappable words) or learn its chapter
 * using picture lessons. The picture option is shown for every book; it is switched off, with a
 * reason, for books that have no lessons yet.
 */
import React from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import Animated, { FadeIn, SlideInDown } from 'react-native-reanimated';
import { useSession } from '@/app/session';
import type { Book } from '@/data/repositories/booksRepo';
import { AppText } from '@/design/components/AppText';
import { IconButton } from '@/design/components/IconButton';
import { ProgressBar } from '@/design/components/ProgressBar';
import { chunky } from '@/design/elevation';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius, space } from '@/design/tokens';
import { bookCardLabel } from '@/features/books/bookLabel';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';
import type { Chapter } from '@/lineart/lessons';

export interface BookChooserProps {
  book: Book;
  /** The chapter's picture lessons; undefined when this book has none yet. */
  chapter?: Chapter;
  /** How many of the chapter's lessons this learner has finished. */
  done: number;
  onPdf: () => void;
  onLearn: () => void;
  onClose: () => void;
}

interface OptionProps {
  testID: string;
  icon: IconName;
  title: string;
  body: string;
  tone: 'blue' | 'green';
  disabled?: boolean;
  onPress: () => void;
  children?: React.ReactNode;
}

function Option({ testID, icon, title, body, tone, disabled, onPress, children }: OptionProps) {
  const { colors } = useTheme();
  const tint = tone === 'green' ? colors.primaryTint : colors.infoTint;
  const edge = tone === 'green' ? colors.primaryEdge : colors.infoBorder;
  const line = tone === 'green' ? colors.primary : colors.infoBorder;
  const ink = tone === 'green' ? colors.primaryText : colors.infoText;
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${body}`}
      accessibilityState={{ disabled: Boolean(disabled) }}
      disabled={disabled}
      onPress={() => {
        haptic('tapConfirm');
        onPress();
      }}
      style={({ pressed }) => [
        styles.option,
        disabled
          ? { backgroundColor: colors.surfaceAlt, borderColor: colors.border }
          : { backgroundColor: colors.surface, borderColor: line },
        chunky(disabled ? colors.border : edge, pressed && !disabled),
      ]}>
      <View style={[styles.iconTile, { backgroundColor: disabled ? colors.border : tint }]}>
        <Icon name={icon} color={disabled ? colors.textMuted : ink} size={36} />
      </View>
      <View style={styles.optionText}>
        <AppText variant="title" color={disabled ? colors.textMuted : colors.text}>
          {title}
        </AppText>
        <AppText variant="label" muted>
          {body}
        </AppText>
        {children}
      </View>
    </Pressable>
  );
}

export function BookChooser({ book, chapter, done, onPdf, onLearn, onClose }: BookChooserProps) {
  const { t } = useTranslation();
  const language = useSession(s => s.language);
  const { colors } = useTheme();
  const total = chapter?.lessons.length ?? 0;
  const hasLessons = total > 0;

  return (
    <Modal transparent animationType="none" onRequestClose={onClose} statusBarTranslucent>
      <Animated.View entering={FadeIn.duration(150)} style={[styles.backdrop, { backgroundColor: colors.scrim }]}>
        <Pressable style={styles.dismiss} onPress={onClose} accessibilityRole="button" accessibilityLabel={t('common.close')} />
        <Animated.View
          entering={SlideInDown.springify().damping(18).stiffness(160)}
          style={[styles.sheet, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.header}>
            <View style={styles.headerText}>
              <AppText variant="label" muted>
                {t('books.chooseTitle')}
              </AppText>
              <AppText variant="title" numberOfLines={2} accessibilityRole="header">
                {bookCardLabel(book, language)}
              </AppText>
            </View>
            <IconButton testID="book-chooser-close" icon="close" variant="ghost" accessibilityLabel={t('common.close')} onPress={onClose} />
          </View>

          <Option testID="book-show-pdf" icon="books" tone="blue" title={t('books.showPdf')} body={t('books.showPdfBody')} onPress={onPdf} />

          <Option
            testID="book-learn-visuals"
            icon="picture"
            tone="green"
            title={t('books.learnVisuals')}
            body={hasLessons ? t('books.learnVisualsBody') : t('books.learnSoon')}
            disabled={!hasLessons}
            onPress={onLearn}>
            {hasLessons ? (
              <View style={styles.progress}>
                <ProgressBar fraction={total === 0 ? 0 : done / total} height={12} />
                <AppText variant="label" muted>
                  {t('books.learnProgress', { done, total })}
                </AppText>
              </View>
            ) : null}
          </Option>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: 'flex-end' },
  dismiss: { flex: 1 },
  sheet: {
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    borderWidth: 2,
    borderBottomWidth: 0,
    padding: space(2),
    paddingBottom: space(3),
    gap: space(1.5),
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: space(1) },
  headerText: { flex: 1 },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space(2),
    minHeight: 96,
    padding: space(1.5),
    borderWidth: 2,
    borderRadius: radius.md,
  },
  iconTile: { width: 64, height: 64, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  optionText: { flex: 1, gap: space(0.25) },
  progress: { gap: space(0.5), marginTop: space(0.75) },
});
