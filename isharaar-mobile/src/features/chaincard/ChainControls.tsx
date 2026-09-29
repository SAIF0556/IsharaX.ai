/**
 * Chain Card controls, always BELOW the video (PRD §10): play/pause, replay, frame-step,
 * speed 0.5/0.75/1×, loop and mirror. Tier C (animated WebP) has no speed or frame-step.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import type { VideoSpeed } from '@/data/kv/settings';
import { IconButton } from '@/design/components/IconButton';
import { space } from '@/design/tokens';
import type { ChainEvent, ChainState } from '@/features/chaincard/chainMachine';
import { useTranslation } from '@/i18n';

const SPEEDS: readonly VideoSpeed[] = [0.5, 0.75, 1];

export interface ChainControlsProps {
  state: ChainState;
  dispatch: (event: ChainEvent) => void;
  onStepFrame: (direction: -1 | 1) => void;
  onRateChange: (rate: VideoSpeed) => void;
  onMirrorChange: (mirror: boolean) => void;
  lightMode: boolean;
}

export function ChainControls({ state, dispatch, onStepFrame, onRateChange, onMirrorChange, lightMode }: ChainControlsProps) {
  const { t } = useTranslation();
  const playing = state.status === 'playing';

  return (
    <View style={styles.root}>
      <View style={styles.row}>
        {!lightMode ? (
          <IconButton icon="stepBack" accessibilityLabel={t('chain.stepBack')} onPress={() => onStepFrame(-1)} />
        ) : null}
        <IconButton
          testID="chain-play"
          icon={playing ? 'pause' : 'play'}
          variant="primary"
          size="lg"
          accessibilityLabel={playing ? t('chain.pause') : t('chain.play')}
          onPress={() => {
            if (state.status === 'done') {
              dispatch({ type: 'REPLAY' });
            } else {
              dispatch({ type: playing ? 'PAUSE' : 'RESUME' });
            }
          }}
          style={styles.play}
        />
        {!lightMode ? (
          <IconButton icon="stepForward" accessibilityLabel={t('chain.stepForward')} onPress={() => onStepFrame(1)} />
        ) : null}
        <IconButton
          testID="chain-replay"
          icon="replay"
          accessibilityLabel={t('chain.replay')}
          onPress={() => dispatch({ type: 'REPLAY' })}
        />
      </View>
      <View style={styles.row}>
        {!lightMode
          ? SPEEDS.map(rate => (
              <IconButton
                key={rate}
                icon="speed"
                label={`${rate}×`}
                accessibilityLabel={t('chain.speed', { rate: `${rate}×` })}
                selected={state.rate === rate}
                onPress={() => {
                  dispatch({ type: 'SET_RATE', rate });
                  onRateChange(rate);
                }}
              />
            ))
          : null}
        <IconButton
          icon="loop"
          accessibilityLabel={t('chain.loop')}
          selected={state.loop}
          onPress={() => dispatch({ type: 'TOGGLE_LOOP' })}
        />
        <IconButton
          icon="mirror"
          accessibilityLabel={t('chain.mirror')}
          selected={state.mirror}
          onPress={() => {
            dispatch({ type: 'TOGGLE_MIRROR' });
            onMirrorChange(!state.mirror);
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { gap: space(1) },
  row: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: space(1), flexWrap: 'wrap' },
  play: { minWidth: 88 },
});
