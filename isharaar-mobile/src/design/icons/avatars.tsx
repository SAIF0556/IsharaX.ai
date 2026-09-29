/**
 * The 12 profile avatars (FE-1.5). Each is distinct in BOTH shape and colour, so learners
 * with colour-vision differences can tell profiles apart. Placeholder art until the
 * illustrator's set lands; the IDs are stable and stored in profiles.avatar.
 */
import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

export const AVATARS = {
  sun: { color: '#B45309', glyph: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v2M12 19v2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M3 12h2M19 12h2M5.6 18.4L7 17M17 7l1.4-1.4' },
  moon: { color: '#3730A3', glyph: 'M19 14.5A7.5 7.5 0 1 1 9.5 5a6 6 0 0 0 9.5 9.5z' },
  star: { color: '#A16207', glyph: 'M12 4l2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6L12 4z' },
  leaf: { color: '#166534', glyph: 'M6 18c0-7 5-12 13-12 0 8-5 13-12 13M6 18l6-6' },
  fish: { color: '#0E7490', glyph: 'M4 12c3-4 7-5 11-2l4-3v10l-4-3c-4 3-8 2-11-2z' },
  kite: { color: '#BE123C', glyph: 'M12 3l6 7-6 9-6-9 6-7zM12 19v2' },
  boat: { color: '#1D4ED8', glyph: 'M4 15h16l-3 4H7l-3-4zM12 4v11M12 5l5 7h-5' },
  house: { color: '#9A3412', glyph: 'M4 11l8-7 8 7M6.5 9.5V19h11V9.5M10.5 19v-4h3v4' },
  tree: { color: '#15803D', glyph: 'M12 3l5.5 7H14l4 5H6l4-5H6.5L12 3zM12 15v5' },
  drop: { color: '#0369A1', glyph: 'M12 4c3.5 4.5 5.5 7.5 5.5 10a5.5 5.5 0 0 1-11 0c0-2.5 2-5.5 5.5-10z' },
  cloud: { color: '#475569', glyph: 'M7.5 18a3.5 3.5 0 0 1-.4-7 5 5 0 0 1 9.7 1.3A2.9 2.9 0 0 1 16.5 18h-9z' },
  heart: { color: '#9D174D', glyph: 'M12 19s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7a3.8 3.8 0 0 1 7 2.5C19 14.6 12 19 12 19z' },
} as const;

export type AvatarId = keyof typeof AVATARS;
export const AVATAR_IDS = Object.keys(AVATARS) as AvatarId[];

export function isAvatarId(value: string): value is AvatarId {
  return value in AVATARS;
}

export function Avatar({ id, size = 72 }: { id: string; size?: number }) {
  const avatar = isAvatarId(id) ? AVATARS[id] : AVATARS.star;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false}>
      <Circle cx={12} cy={12} r={12} fill={avatar.color} />
      <Path d={avatar.glyph} fill="none" stroke="#FFFFFF" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
