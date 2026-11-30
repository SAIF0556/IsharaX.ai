/**
 * The 4 profile avatars: 2 boys and 2 girls. Each differs in hair shape AND background
 * colour, so learners with colour-vision differences can tell profiles apart. Placeholder
 * art until the illustrator's set lands; the IDs are stable and stored in profiles.avatar.
 * Profiles saved with a retired avatar id render as the first avatar (see Avatar below).
 */
import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';

const SKIN = '#F2C9A0';
const SKIN_DARK = '#C68E5E';

export const AVATARS = {
  boy1: { gender: 'boy', bg: '#1D4ED8', skin: SKIN, hair: '#2B1B12', hairPath: 'M7 11c0-4 2.2-6 5-6s5 2 5 6c-1.5-1.8-3.2-2.6-5-2.6S8.500 9.200 7 11z' },
  boy2: { gender: 'boy', bg: '#15803D', skin: SKIN_DARK, hair: '#111111', hairPath: 'M7 11l.5-3.500 2 1 1.200-3 1.300 2.800 1.500-2.300.800 3 1.700-.500L17 11c-1.500-1.500-3.200-2-5-2s-3.500.500-5 2z' },
  girl1: { gender: 'girl', bg: '#BE185D', skin: SKIN, hair: '#5B3A1E', hairPath: 'M6.500 18V11c0-4 2.500-6 5.500-6s5.500 2 5.500 6v7h-2.200v-6.500c-1.500-.5-2.800-1.700-3.300-3-1 1.800-2.500 2.800-4 3.200V18H6.500z' },
  girl2: { gender: 'girl', bg: '#7C3AED', skin: SKIN_DARK, hair: '#1A1A1A', hairPath: 'M7 11c0-3.500 2.200-5.500 5-5.500s5 2 5 5.500c-1.500-1.500-3.200-2.200-5-2.200S8.500 9.500 7 11zM5 9.500a1.800 1.800 0 1 0 3.600 0 1.800 1.800 0 0 0-3.600 0zM15.400 9.500a1.800 1.800 0 1 0 3.600 0 1.800 1.800 0 0 0-3.600 0z' },
} as const;

export type AvatarId = keyof typeof AVATARS;
export const AVATAR_IDS = Object.keys(AVATARS) as AvatarId[];

export function isAvatarId(value: string): value is AvatarId {
  return value in AVATARS;
}

export function Avatar({ id, size = 72 }: { id: string; size?: number }) {
  const avatar = isAvatarId(id) ? AVATARS[id] : AVATARS.boy1;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false}>
      <Circle cx={12} cy={12} r={12} fill={avatar.bg} />
      {/* Long hair sits behind the face; short styles are drawn over it. */}
      {avatar.gender === 'girl' && id !== 'girl2' ? <Path d={avatar.hairPath} fill={avatar.hair} /> : null}
      {/* Shoulders */}
      <Path d="M4.500 22c.500-3.800 3.500-5.500 7.500-5.500s7 1.700 7.500 5.500a12 12 0 0 1-15 0z" fill="#FFFFFF" />
      {/* Neck and head */}
      <Path d="M10.500 14.500h3v2.500h-3z" fill={avatar.skin} />
      <Circle cx={12} cy={11.500} r={4.600} fill={avatar.skin} />
      {id === 'girl2' || avatar.gender === 'boy' ? <Path d={avatar.hairPath} fill={avatar.hair} /> : null}
      {/* Eyes and smile */}
      <Circle cx={10.200} cy={11.700} r={0.600} fill="#1F2937" />
      <Circle cx={13.800} cy={11.700} r={0.600} fill="#1F2937" />
      <Path d="M10.600 13.600c.800.700 1.900.700 2.800 0" fill="none" stroke="#1F2937" strokeWidth={0.600} strokeLinecap="round" />
    </Svg>
  );
}
