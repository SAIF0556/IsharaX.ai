import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View, type ImageStyle, type StyleProp } from 'react-native';
import { Icon } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme';

export interface WordImageProps {
  uri: string | null;
  style?: StyleProp<ImageStyle>;
  /** Animated WebP (tier C sign clips) should autoplay; concept pictures are static. */
  animated?: boolean;
  /** Handle for start/stop of an animated image (tier-C pacing). */
  imageRef?: React.Ref<Image>;
  /** Start stopped; the caller starts it with the ref. Only meaningful with `animated`. */
  startPaused?: boolean;
}

/**
 * Concept pictures and tier-C animated sign clips via expo-image (replaces the unmaintained
 * react-native-fast-image). Local files only: memory cache, no disk cache.
 */
export function WordImage({ uri, style, animated = false, imageRef, startPaused = false }: WordImageProps) {
  const { colors } = useTheme();
  const [failed, setFailed] = useState(false);
  // A picture that cannot be read (missing or broken file) shows the same placeholder as no picture.
  useEffect(() => setFailed(false), [uri]);
  if (!uri || failed) {
    return (
      <View style={[styles.placeholder, { backgroundColor: colors.surfaceAlt }]}>
        <Icon name="picture" color={colors.textMuted} size={36} />
      </View>
    );
  }
  return (
    <Image
      ref={imageRef}
      source={{ uri }}
      style={[styles.image, style]}
      contentFit="contain"
      cachePolicy="memory"
      autoplay={animated && !startPaused}
      transition={0}
      accessible={false}
      onError={() => setFailed(true)}
    />
  );
}

const styles = StyleSheet.create({
  image: { width: '100%', height: '100%' },
  placeholder: { width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' },
});
