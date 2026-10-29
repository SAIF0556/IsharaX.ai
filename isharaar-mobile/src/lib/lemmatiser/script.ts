/** Script of a printed token, so Hindi and English words take their own lookup path. */
const DEVANAGARI = /[ऀ-ॿ]/;

export type ScanScript = 'latin' | 'devanagari';

export function hasDevanagari(text: string): boolean {
  return DEVANAGARI.test(text);
}
