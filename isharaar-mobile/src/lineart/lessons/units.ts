import { type Bi } from '@/lineart/scene';
import { group } from '@/lineart/geometry';

const UNITS = {
  m: { en: 'm', hi: 'मी.' },
  cm: { en: 'cm', hi: 'सेमी' },
  ft: { en: 'ft', hi: 'फीट' },
  sqm: { en: 'sq m', hi: 'वर्ग मी.' },
  sqcm: { en: 'sq cm', hi: 'वर्ग सेमी' },
  sqft: { en: 'sq ft', hi: 'वर्ग फीट' },
  unit: { en: 'units', hi: 'इकाई' },
  squnit: { en: 'square units', hi: 'वर्ग इकाई' },
} as const;

export type UnitName = keyof typeof UNITS;

/** "12 cm" / "12 सेमी". Numbers above 999 get Indian digit grouping. */
export function q(n: number | string, unit: UnitName): Bi {
  const text = typeof n === 'number' ? group(n) : n;
  return { en: `${text} ${UNITS[unit].en}`, hi: `${text} ${UNITS[unit].hi}` };
}

/** Rupees: "₹40" in both languages. */
export const rupees = (n: number): string => `₹${group(n)}`;
