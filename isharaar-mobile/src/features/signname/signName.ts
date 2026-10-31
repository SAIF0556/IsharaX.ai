/**
 * Sign Your Name: a typed name, fingerspelled letter by letter with the real letter clips.
 * Nothing here is stored; the name lives only on the screen that shows it.
 */
export const MAX_NAME_LENGTH = 24;

const LATIN = /[A-Za-z]/;

/** The name as it will be spelled: letters and single spaces only, trimmed and capped. */
export function cleanName(input: string): string {
  return input
    .replace(/[^A-Za-z ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_NAME_LENGTH)
    .trim();
}

/** True when the learner typed letters of another script (for example Devanagari), which cannot be fingerspelled here. */
export function hasOtherScript(input: string): boolean {
  return [...input].some(ch => /\p{L}/u.test(ch) && !LATIN.test(ch));
}

export interface NameTile {
  /** Upper-case letter shown on the tile, or null for the gap between two names. */
  letter: string | null;
  /** Position among the spelled letters (the index of its clip), null for a gap. */
  clipIndex: number | null;
}

/** One tile per letter, with a gap where the name has a space. */
export function nameTiles(name: string): NameTile[] {
  let clipIndex = 0;
  return [...cleanName(name)].map(ch =>
    ch === ' ' ? { letter: null, clipIndex: null } : { letter: ch.toUpperCase(), clipIndex: clipIndex++ },
  );
}

/** The tile showing clip number `clipIndex`, so the right letter can light up. */
export function tileForClip(tiles: readonly NameTile[], clipIndex: number): number {
  return tiles.findIndex(t => t.clipIndex === clipIndex);
}
