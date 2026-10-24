/** Shared look of answer options. Named constants keep conditional styles lint-clean. */
export const BORDER = 1.5;
export const BORDER_STRONG = 4;
export const OPACITY_WRONG = 0.4;
export const OPACITY_REMOVED = 0.15;

export function optionOpacity(wrong: boolean, removed: boolean): number {
  return removed ? OPACITY_REMOVED : wrong ? OPACITY_WRONG : 1;
}

export function optionBorder(strong: boolean): number {
  return strong ? BORDER_STRONG : BORDER;
}
