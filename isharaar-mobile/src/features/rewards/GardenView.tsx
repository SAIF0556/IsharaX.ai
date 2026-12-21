/**
 * The sign garden (FE-2.4): one flower per mastered word. Drawn with react-native-svg rather
 * than Lottie: there is no illustrator asset yet, and static vector art keeps the garden
 * under the size budget and completely calm. Flowers differ by SHAPE, not only colour.
 */
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { AppText } from '@/design/components/AppText';
import { useTheme } from '@/design/theme';
import { space } from '@/design/tokens';
import { GARDEN_MAX_PLANTS, type GardenKind, type GardenState } from '@/features/rewards/rewardsRules';
import { useTranslation } from '@/i18n';

const PETAL: Record<GardenKind, { fill: string; center: string }> = {
  tulip: { fill: '#D9467A', center: '#8A1F4B' },
  sunflower: { fill: '#F4B400', center: '#5B3A12' },
  daisy: { fill: '#FFFFFF', center: '#F4B400' },
  lotus: { fill: '#F0A6CA', center: '#B8468A' },
  marigold: { fill: '#F28C28', center: '#A2480B' },
};

const STEM = '#2F7D4F';

export function Flower({ kind, size = 56 }: { kind: GardenKind; size?: number }) {
  const { fill, center } = PETAL[kind];
  const petals = (count: number, rx: number, ry: number, dist: number) =>
    Array.from({ length: count }, (_, i) => (
      <Ellipse
        key={i}
        cx={20}
        cy={16 - dist}
        rx={rx}
        ry={ry}
        fill={fill}
        stroke={center}
        strokeWidth={0.8}
        transform={`rotate(${(360 / count) * i} 20 16)`}
      />
    ));
  return (
    <Svg width={size} height={size * 1.2} viewBox="0 0 40 48" accessible={false}>
      <Rect x={19} y={22} width={2} height={24} fill={STEM} />
      <Path d="M20 38c-6-1-8-5-8-8 5 0 8 3 8 8z" fill={STEM} />
      <G>
        {kind === 'tulip' ? (
          <Path d="M11 8c0 9 4 14 9 14s9-5 9-14l-4 4-5-6-5 6-4-4z" fill={fill} stroke={center} strokeWidth={1} />
        ) : null}
        {kind === 'sunflower' ? petals(12, 2.6, 6, 8) : null}
        {kind === 'daisy' ? petals(8, 2.4, 6.5, 8) : null}
        {kind === 'lotus' ? petals(6, 4, 8, 6) : null}
        {kind === 'marigold' ? petals(10, 4.2, 4.2, 7) : null}
        {kind !== 'tulip' ? <Circle cx={20} cy={16} r={kind === 'sunflower' ? 6 : 4.2} fill={center} /> : null}
      </G>
    </Svg>
  );
}

export function GardenView({ garden }: { garden: GardenState }) {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const plants = garden.plants.slice(-GARDEN_MAX_PLANTS);

  if (plants.length === 0) {
    return (
      <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Flower kind="daisy" size={72} />
        <AppText muted center>
          {t('rewards.gardenEmpty')}
        </AppText>
      </View>
    );
  }
  return (
    <View
      style={[styles.garden, { backgroundColor: colors.surface, borderColor: colors.border }]}
      accessible
      accessibilityLabel={`${t('rewards.garden')}, ${t('rewards.flowers', { count: garden.plants.length })}`}>
      {plants.map(plant => (
        <View key={plant.wordId} style={styles.plant}>
          <Flower kind={plant.kind} />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  garden: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', padding: space(1), borderRadius: 16, borderWidth: 2 },
  plant: { width: '25%', alignItems: 'center', paddingVertical: space(0.5) },
  empty: { alignItems: 'center', gap: space(1), padding: space(3), borderRadius: 16, borderWidth: 2 },
});
