/**
 * Icon set. Stroke icons on a 24-unit grid, drawn with react-native-svg so they stay crisp
 * at 200% font scaling and recolour for high contrast. Icons are decorative on their own:
 * the pressable that contains one always carries a bilingual accessibilityLabel.
 */
import React from 'react';
import Svg, { Path } from 'react-native-svg';

const STROKE = {
  scan: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10',
  words: 'M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15zM5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3',
  books: 'M4 20V5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v15M9 20V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v13M14.5 20l2.6-12.4a1 1 0 0 1 1.2-.8l2.7.6a1 1 0 0 1 .8 1.2L19 20.6M3 20h18',
  zoom: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5M11 8v6M8 11h6',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16.2 16.2L21 21',
  browse: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  back: 'M15 5l-7 7 7 7',
  torch: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  freeze: 'M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7',
  loop: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
  mirror: 'M12 3v18M9 7l-5 5 5 5V7zM15 7l5 5-5 5V7z',
  star: 'M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8L12 2.8z',
  lock: 'M6 11h12v10H6zM8.5 11V7.5a3.5 3.5 0 0 1 7 0V11',
  trash: 'M4 7h16M9.5 7V4h5v3M6 7l1 14h10l1-14',
  check: 'M4 12.5l5 5L20 6.5',
  close: 'M6 6l12 12M18 6L6 18',
  parent: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a2.5 2.5 0 1 0 0-5M16.5 14.6A5 5 0 0 1 21 20',
  askTeacher: 'M4 4h16v12H9l-5 4V4zM10 8.6a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.5M12 13.6v.1',
  stepBack: 'M18 5v14l-9-7 9-7zM6 5v14',
  stepForward: 'M6 5v14l9-7-9-7zM18 5v14',
  language: 'M4 5h9M8.5 3v2M6 5c.5 3 2.5 6 6 7.5M11 5c-.8 3.5-3 6.5-7 8M13 21l4-10 4 10M14.5 17.5h5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  wake: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  settings: 'M4 7h9M17 7h3M15 5v4M4 17h3M11 17h9M9 15v4M4 12h14',
  speed: 'M4 17a8 8 0 1 1 16 0M12 17l4-5.5',
  replay: 'M4 12a8 8 0 1 0 2.4-5.7M4 3.5v4h4',
  camera: 'M4 8h3l2-3h6l2 3h3v11H4zM12 16.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  hand: 'M8 13V6a1.5 1.5 0 0 1 3 0v5M11 11V4.5a1.5 1.5 0 0 1 3 0V11M14 11V6a1.5 1.5 0 0 1 3 0v7M8 13l-1.5-2a1.5 1.5 0 0 0-2.5 1.7L7.5 18a5 5 0 0 0 4.2 3H13a4 4 0 0 0 4-4v-4',
  picture: 'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9.5v.1',
  contrast: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18',
  // Small figure standing low beside a tall one: reads as "child" without relying on words.
  child: 'M16 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM13.5 21l.8-4.5-1.8-2 1.8-1.2h3.4l1.8 1.2-1.8 2 .8 4.5M6 6.5a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6zM3.5 21.5l.8-8.5-1.8-2.5 2-2h3l2 2-1.8 2.5.8 8.5',
  adult: 'M12 7a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM7 23l1.5-9L6 10.5 8 8h8l2 2.5-2.5 3.5L17 23',
  question: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9.5a2.5 2.5 0 1 1 3.8 2.1c-.8.5-1.3 1-1.3 1.9M12 16.5v.1',
  phone: 'M8 2h8a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18.5h2',
  thumbUp: 'M7 11v9H4v-9h3zM7 11l4-8a2 2 0 0 1 2 2v4h5.5a2 2 0 0 1 2 2.3l-1.2 6a2 2 0 0 1-2 1.7H7',
  thumbDown: 'M7 13V4H4v9h3zM7 13l4 8a2 2 0 0 0 2-2v-4h5.5a2 2 0 0 0 2-2.3l-1.2-6A2 2 0 0 0 17.3 5H7',
  garden: 'M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM12 9.5V4M12 14.5V20M9.5 12H4M14.5 12H20M10.2 10.2L6.5 6.5M13.8 13.8l3.7 3.7M13.8 10.2l3.7-3.7M10.2 13.8l-3.7 3.7',
  games: 'M7 8h10a4 4 0 0 1 4 4v2a3 3 0 0 1-5.2 2l-1-1.2H9.2l-1 1.2A3 3 0 0 1 3 14v-2a4 4 0 0 1 4-4zM8 10.5v3M6.5 12h3M16 11.5v.1M18 13v.1',
  share: 'M12 15V3M8 7l4-4 4 4M5 12v8h14v-8',
  noNetwork: 'M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5v.1M3 3l18 18',
  keyboard: 'M3 6h18v12H3zM7 10v.1M10.5 10v.1M14 10v.1M17.5 10v.1M8 14.5h8',
  // Speech bubble with lines of writing (send feedback); askTeacher is the same bubble with a "?".
  message: 'M4 4h16v12H9l-5 4V4zM8 8.5h8M8 12h5',
  // In-tray (incoming requests).
  inbox: 'M3 13l3-8h12l3 8v6H3v-6zM3 13h5l1.5 2.5h5L16 13h5',
  // Bookmark (keep this page in My scans).
  save: 'M6 3h12v18l-6-4.5L6 21V3z',
  // Pencil (rename).
  edit: 'M4 20h4L19 9l-4-4L4 16v4zM13 7l4 4',
} as const;

const FILLED = {
  play: 'M7 4l13 8-13 8V4z',
  pause: 'M6.5 4h4v16h-4zM13.5 4h4v16h-4z',
  starFilled: STROKE.star,
} as const;

export type IconName = keyof typeof STROKE | keyof typeof FILLED;

export interface IconProps {
  name: IconName;
  size?: number;
  color: string;
  strokeWidth?: number;
}

function isFilled(name: IconName): name is keyof typeof FILLED {
  return name in FILLED;
}

export function Icon({ name, size = 28, color, strokeWidth = 2 }: IconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessible={false}>
      {isFilled(name) ? (
        <Path d={FILLED[name]} fill={color} stroke={color} strokeWidth={1} strokeLinejoin="round" />
      ) : (
        <Path
          d={STROKE[name]}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </Svg>
  );
}
