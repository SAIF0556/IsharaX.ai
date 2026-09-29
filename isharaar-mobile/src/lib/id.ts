import { randomHex } from '@/lib/secure';

/** RFC 4122 v4 UUID from the platform CSPRNG. Opaque: never derived from anything personal. */
export function newId(): string {
  const hex = randomHex(16).split('');
  hex[12] = '4';
  // eslint-disable-next-line no-bitwise -- RFC 4122 variant bits
  hex[16] = ((parseInt(hex[16] ?? '0', 16) & 0x3) | 0x8).toString(16);
  const s = hex.join('');
  return `${s.slice(0, 8)}-${s.slice(8, 12)}-${s.slice(12, 16)}-${s.slice(16, 20)}-${s.slice(20, 32)}`;
}
