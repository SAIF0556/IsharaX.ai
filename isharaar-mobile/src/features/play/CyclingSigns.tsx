/**
 * A grid of sign choices that share ONE video decoder (FE-2.3): the highlighted tile plays
 * its clip, then the next tile takes over. Other tiles show a hand icon. On tier C the
 * animated WebP is cheap enough for every tile to animate at once.
 *
 * Tapping any tile is an answer; the child does not need to wait for a tile's turn.
 */
import React, { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { WordImage } from '@/design/components/WordImage';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';
import { radius } from '@/design/tokens';
import type { ClipRef } from '@/features/chaincard/chainMachine';
import { ClipSequence } from '@/features/play/ClipSequence';
import { optionBorder, optionOpacity } from '@/features/play/optionStyle';
import { useTranslation } from '@/i18n';
import type { DeviceTier } from '@/lib/deviceTier';

export interface SignChoice {
  id: string;
  clip: ClipRef;
}

export interface CyclingSignsProps {
  choices: readonly SignChoice[];
  tier: DeviceTier;
  rate?: number;
  /** Tried and wrong: dimmed and marked, never red. */
  wrongIds: ReadonlySet<string>;
  /** Removed by a hint: greyed out and not tappable. */
  removedIds: ReadonlySet<string>;
  disabled?: boolean;
  onChoose: (id: string) => void;
  testIDPrefix: string;
  /**
   * Explicit tile size in dp (see answerLayout.ts). Tiles used a percentage width plus an
   * aspect ratio, and with only an absolutely-positioned video inside they collapsed to a sliver.
   */
  tileWidth: number;
  tileHeight: number;
  gap: number;
}

export function CyclingSigns({
  choices,
  tier,
  rate = 1,
  wrongIds,
  removedIds,
  disabled,
  onChoose,
  testIDPrefix,
  tileWidth,
  tileHeight,
  gap,
}: CyclingSignsProps) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [active, setActive] = useState(0);

  const firstAvailable = useCallback(
    (start: number): number | null => {
      for (let step = 0; step < choices.length; step += 1) {
        const candidate = (start + step) % choices.length;
        const id = choices[candidate]?.id;
        if (id && !removedIds.has(id) && !wrongIds.has(id)) {
          return candidate;
        }
      }
      return null;
    },
    [choices, removedIds, wrongIds],
  );

  const playing = firstAvailable(active);

  const next = useCallback(() => {
    setActive(current => {
      const from = firstAvailable(current) ?? current;
      return firstAvailable(from + 1) ?? from;
    });
  }, [firstAvailable]);

  return (
    <View style={[styles.grid, { gap }]}>
      {choices.map((choice, i) => {
        const removed = removedIds.has(choice.id);
        const wrong = wrongIds.has(choice.id);
        const isActive = !removed && !wrong && (tier === 'C' || i === playing);
        return (
          <Pressable
            key={choice.id}
            testID={`${testIDPrefix}-${choice.id}`}
            accessibilityRole="button"
            accessibilityLabel={t('play.signOption', { number: i + 1 })}
            accessibilityState={{
              disabled: removed || wrong || Boolean(disabled),
            }}
            disabled={removed || wrong || disabled}
            onPress={() => onChoose(choice.id)}
            style={[
              styles.tile,
              {
                width: tileWidth,
                height: tileHeight,
                backgroundColor: colors.videoBackdrop,
                borderColor: isActive ? colors.primary : colors.border,
                borderWidth: optionBorder(isActive),
                opacity: optionOpacity(wrong, removed),
              },
            ]}
          >
            {isActive ? (
              <ClipSequence
                clips={[choice.clip]}
                tier={tier}
                rate={rate}
                loop={tier === 'C'}
                onSequenceEnd={tier === 'C' ? undefined : next}
              />
            ) : choice.clip.webp && tier === 'C' ? (
              <WordImage
                uri={choice.clip.webp}
                animated
                style={StyleSheet.absoluteFill}
              />
            ) : (
              <View style={styles.centered}>
                <Icon
                  name={wrong ? 'close' : 'hand'}
                  color="#FFFFFF"
                  size={36}
                />
              </View>
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  tile: { borderRadius: radius.md, overflow: 'hidden' },
  centered: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
