/**
 * Line-art scenes: drawings stored as data, animated by a pure function of time (`frameAt`).
 * Nothing here imports React or react-native, so the same scenes can be drawn on the phone
 * (react-native-svg) and in the pipeline or a test (`toSvg`), and extracted into its own package later.
 * Design notes: docs/design-notes/maths-module-and-line-art-kit.md.
 */

export type Pt = readonly [number, number];
export type Lang = 'en' | 'hi';

/** Words shown to the learner, in both app languages. */
export interface Bi {
  en: string;
  hi: string;
}

/** Numbers, letters and symbols read the same in both languages. */
export const both = (text: string): Bi => ({ en: text, hi: text });

/**
 * Colours are roles, not hex values: the renderer maps them to the current palette, so calm and
 * high-contrast themes both work. Emphasis is never colour alone (see `dash` and `stroke`).
 */
export type Role = 'ink' | 'grid' | 'primary' | 'accent' | 'tint' | 'glow';

/** Every scene is drawn in this coordinate box (4:3). */
export const VIEW_W = 320;
export const VIEW_H = 240;

export interface Move {
  at: number;
  dur: number;
  /** Turn about `c` by `deg` degrees (clockwise on screen when positive). */
  rotate?: { c: Pt; deg: number };
  /** Slide by this much. */
  translate?: Pt;
  /**
   * Fold over the line through `a` and `b`: each point travels straight to its mirror image, so halfway
   * through it lies on the line. Shows a paper fold or a reflection.
   */
  flip?: { a: Pt; b: Pt };
}

export interface Item {
  /**
   * `path`: open or closed polyline, drawn on from its first point. `circle`: `pts[0]` is the centre.
   * `text`: `pts[0]` is the anchor point. `dot`: a filled marker that travels along `pts`.
   */
  kind: 'path' | 'circle' | 'text' | 'dot';
  pts: Pt[];
  closed?: boolean;
  r?: number;
  text?: Bi;
  size?: number;
  anchor?: 'start' | 'middle' | 'end';
  role: Role;
  fill?: Role;
  fillOpacity?: number;
  stroke?: number;
  dash?: boolean;
  noStroke?: boolean;
  /** Seconds from the start of the step; the item draws on over `dur`. */
  at: number;
  dur: number;
  /** The item disappears at this time. */
  hideAt?: number;
  move?: Move;
}

export interface Scene {
  w: number;
  h: number;
  items: Item[];
  /** Seconds until everything has finished moving. */
  duration: number;
}

export interface FrameItem {
  kind: 'path' | 'circle' | 'text';
  pts: Pt[];
  closed: boolean;
  r: number;
  text: string;
  size: number;
  anchor: 'start' | 'middle' | 'end';
  role: Role;
  fill?: Role;
  fillOpacity: number;
  opacity: number;
  stroke: number;
  dash: boolean;
  noStroke: boolean;
}

export interface Frame {
  w: number;
  h: number;
  items: FrameItem[];
}
