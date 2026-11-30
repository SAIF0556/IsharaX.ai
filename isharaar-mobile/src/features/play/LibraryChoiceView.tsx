/**
 * "Which word is this sign?" over the learner's class pool. The sign loops; the choices are printed
 * words in the learner's medium. A wrong tap greys that choice out (no red state, no penalty beyond
 * the missed first try), the right one finishes the question.
 */
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSession } from '@/app/session';
import { AppText } from '@/design/components/AppText';
import { ChoiceCard } from '@/design/components/ChoiceCard';
import { SignVideoFrame } from '@/design/components/SignVideoFrame';
import { space } from '@/design/tokens';
import { SignPlayer } from '@/features/library/SignPlayer';
import type { LibraryChoiceQuestion, Outcome } from '@/features/play/gameEngine';
import { useTranslation } from '@/i18n';
import { haptic } from '@/lib/haptics';

export function LibraryChoiceView({ question, onComplete }: { question: LibraryChoiceQuestion; onComplete: (outcome: Outcome) => void }) {
  const { t } = useTranslation();
  const rate = useSession(s => s.videoSpeed);
  const shownAt = useRef(Date.now());
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [wrong, setWrong] = useState<ReadonlySet<string>>(() => new Set());
  const [solved, setSolved] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  const choose = (id: string) => {
    if (solved || wrong.has(id)) {
      return;
    }
    if (id === question.answerId) {
      haptic('correct');
      setSolved(true);
      timer.current = setTimeout(
        () => onComplete({ wordId: question.wordId, correct: wrong.size === 0, hinted: false, responseMs: Date.now() - shownAt.current }),
        700,
      );
    } else {
      haptic('tapConfirm');
      setWrong(new Set([...wrong, id]));
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <AppText variant="label" muted center>
        {t('play.ask.library_choice')}
      </AppText>
      <SignVideoFrame playing={!solved && !failed}>
        {failed ? (
          <View style={styles.failed}>
            <AppText color="#FFFFFF" center>
              {t('library.playFailed')}
            </AppText>
          </View>
        ) : (
          <SignPlayer driveId={question.driveId} rate={rate} onFail={() => setFailed(true)} />
        )}
      </SignVideoFrame>
      <View style={styles.options}>
        {question.options.map(option => (
          <View key={option.id} style={wrong.has(option.id) ? styles.wrong : undefined}>
            <ChoiceCard testID={`answer-${option.id}`} icon={solved && option.id === question.answerId ? 'check' : 'words'} label={option.label} onPress={() => choose(option.id)} />
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { gap: space(1.5), paddingBottom: space(3) },
  options: { gap: space(1) },
  wrong: { opacity: 0.35 },
  failed: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center', padding: space(2) },
});
