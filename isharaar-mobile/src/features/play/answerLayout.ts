/**
 * Sizes for the answer tiles of a question, from the space the screen really has.
 *
 * Why this exists: tiles used `width: '47%'` plus `aspectRatio`. The sign tiles (whose only
 * content is an absolutely-positioned video) collapsed to a few dp, and the picture tiles were
 * taller than the space left under the sign video, so they overflowed upward and covered it.
 * Explicit sizes computed from the measured container cannot do either.
 */

export interface TileFitInput {
  /** Measured width of the answer area, in dp. 0 or less means "not measured yet". */
  width: number;
  /** Measured height of the answer area, in dp. 0 or less means "not measured yet". */
  height: number;
  count: number;
  columns: number;
  /** Tile width / height. */
  ratio: number;
  gap: number;
  /** Smallest tile height that is still comfortable to see and tap. */
  minTileHeight: number;
}

export interface TileFit {
  tileWidth: number;
  tileHeight: number;
  rows: number;
  /** False when even the smallest allowed tiles do not fit the height. */
  fits: boolean;
}

export function fitTiles({
  width,
  height,
  count,
  columns,
  ratio,
  gap,
  minTileHeight,
}: TileFitInput): TileFit {
  const cols = Math.max(1, Math.min(columns, Math.max(count, 1)));
  const rows = Math.max(1, Math.ceil(count / cols));
  const safeRatio = ratio > 0 ? ratio : 1;

  // Not measured yet: a sensible guess from the width alone, so nothing is ever zero-sized.
  const usableWidth = width > 0 ? width : 320;
  let tileWidth = Math.floor((usableWidth - gap * (cols - 1)) / cols);
  let tileHeight = tileWidth / safeRatio;

  if (height > 0) {
    const rowBudget = (height - gap * (rows - 1)) / rows;
    if (tileHeight > rowBudget) {
      tileHeight = Math.max(rowBudget, minTileHeight);
      tileWidth = Math.min(tileWidth, Math.floor(tileHeight * safeRatio));
    }
  }

  tileHeight = Math.floor(tileHeight);
  const needed = rows * tileHeight + gap * (rows - 1);
  return {
    tileWidth,
    tileHeight,
    rows,
    fits: height <= 0 || needed <= height + 0.5,
  };
}

/**
 * The sign video frame is 4:3 by default. When the answers cannot fit beneath it, show the
 * same video in a wider, shorter frame (the clip is letterboxed inside it, never cropped).
 */
export const STIMULUS_ASPECTS = [4 / 3, 16 / 9, 2] as const;

export function nextStimulusAspect(current: number): number | null {
  const index = STIMULUS_ASPECTS.findIndex(a => a === current);
  return STIMULUS_ASPECTS[index + 1] ?? null;
}

export interface PlanInput {
  /** Height of the region the whole question gets. It does not depend on our choices. */
  outerHeight: number;
  /** Width of that region. */
  width: number;
  /** Measured heights of everything except the sign frame and the answers (title, prompt, buttons). */
  fixedHeight: number;
  /** Gaps between the question's children (children - 1). */
  gapCount: number;
  gap: number;
  /** Width of the sign frame, or 0 when this question has no sign on top. */
  frameWidth: number;
  count: number;
  columns: number;
  ratio: number;
  minTileHeight: number;
  /** Used only when nothing else fits, before falling back to scrolling. */
  compactMinTileHeight: number;
}

export interface LayoutPlan {
  /** Shape of the sign frame (width / height). */
  aspect: number;
  fit: TileFit;
  /** True only when even the shortest sign frame and compact tiles cannot fit: the screen then scrolls. */
  scrolls: boolean;
}

/**
 * One deterministic decision, with no measure-then-change loop. In order of preference:
 * the usual 4:3 sign frame with full-size tiles; a shorter sign frame (the clip is letterboxed
 * inside it, never cropped); smaller tiles; and only then a scrolling screen. The answers never
 * overlap the sign.
 */
export function planAnswerLayout(input: PlanInput): LayoutPlan {
  const base = {
    width: input.width,
    count: input.count,
    columns: input.columns,
    ratio: input.ratio,
    gap: input.gap,
  };
  const widest =
    STIMULUS_ASPECTS[STIMULUS_ASPECTS.length - 1] ?? STIMULUS_ASPECTS[0];

  if (input.outerHeight <= 0) {
    return {
      aspect: STIMULUS_ASPECTS[0],
      fit: fitTiles({ ...base, height: 0, minTileHeight: input.minTileHeight }),
      scrolls: false,
    };
  }

  const aspects =
    input.frameWidth > 0 ? STIMULUS_ASPECTS : [STIMULUS_ASPECTS[0]];
  // Clamped to at least 1: a zero or negative height would read as "not measured yet" in fitTiles,
  // and that would wrongly report that everything fits when the sign alone fills the screen.
  const available = (aspect: number) =>
    Math.max(
      1,
      input.outerHeight -
        input.fixedHeight -
        input.gap * input.gapCount -
        (input.frameWidth > 0 ? input.frameWidth / aspect : 0),
    );

  for (const aspect of aspects) {
    const fit = fitTiles({
      ...base,
      height: available(aspect),
      minTileHeight: input.minTileHeight,
    });
    if (fit.fits) {
      return { aspect, fit, scrolls: false };
    }
  }

  const aspect = input.frameWidth > 0 ? widest : STIMULUS_ASPECTS[0];
  const compact = fitTiles({
    ...base,
    height: available(aspect),
    minTileHeight: input.compactMinTileHeight,
  });
  if (compact.fits) {
    return { aspect, fit: compact, scrolls: false };
  }
  // Scrolling: there is room to scroll, so keep tiles at their normal minimum, not squeezed.
  return {
    aspect,
    fit: fitTiles({ ...base, height: 1, minTileHeight: input.minTileHeight }),
    scrolls: true,
  };
}
