import { Image } from 'expo-image';
import React from 'react';
import type { StyleProp, ImageStyle } from 'react-native';

const LOGO = require('../../assets/brand/logo.png');

/** The IsharaX.ai app logo. Decorative: screens carry their own titles and labels. */
export function Logo({ size = 128, style }: { size?: number; style?: StyleProp<ImageStyle> }) {
  return (
    <Image
      source={LOGO}
      style={[{ width: size, height: size }, style]}
      contentFit="contain"
      cachePolicy="memory"
      transition={0}
      accessible={false}
    />
  );
}
