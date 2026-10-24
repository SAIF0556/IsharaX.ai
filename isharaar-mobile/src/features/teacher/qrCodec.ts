/**
 * Offline assignment QR codes (Frontend Tech Doc FE-3.6).
 *
 *   IA1|<pack_id>|<base36 word numbers, comma separated>|<crc32 base36>
 *   IA1|<pack_id>|<ids>|<part>of<total>|<crc32 base36>          (long lists, several codes)
 *
 * The payload is word IDs only. The grammar below is strict on purpose: anything that does
 * not match exactly is rejected, so a code can never smuggle a name or free text onto a
 * student's phone, and nothing needs the network.
 */
/* eslint-disable no-bitwise -- CRC-32 is bit arithmetic. */

export const QR_PREFIX = 'IA1';
/** Keep every code under this many characters so it scans quickly on cheap cameras. */
export const QR_MAX_CHARS = 300;
export const QR_MAX_WORDS = 200;

const PACK_ID = /^[a-z0-9][a-z0-9-]{1,47}$/;
const BASE36_LIST = /^[0-9a-z]{1,7}(,[0-9a-z]{1,7})*$/;
const CRC = /^[0-9a-z]{1,7}$/;
const PART = /^([1-9][0-9]?)of([2-9]|[1-9][0-9])$/;
const WORD_ID = /^w([0-9]{1,9})$/;

let crcTable: Uint32Array | undefined;

export function crc32(text: string): number {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n += 1) {
      let c = n;
      for (let k = 0; k < 8; k += 1) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (let i = 0; i < text.length; i += 1) {
    crc = (crcTable[(crc ^ text.charCodeAt(i)) & 0xff] as number) ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
/* eslint-enable no-bitwise */

export interface Assignment {
  packId: string;
  /** Word IDs such as "w123", ascending. */
  wordIds: string[];
}

export interface DecodedPart extends Assignment {
  part: number;
  total: number;
}

export type QrError = 'format' | 'prefix' | 'pack' | 'words' | 'part' | 'crc';

export class QrDecodeError extends Error {
  constructor(readonly code: QrError) {
    super(`invalid assignment code: ${code}`);
    this.name = 'QrDecodeError';
  }
}

function numberOf(wordId: string): number {
  const match = WORD_ID.exec(wordId);
  if (!match) {
    throw new Error(`not a word id: ${wordId}`);
  }
  return Number(match[1]);
}

function body(packId: string, ids: string, part?: string): string {
  return part ? `${QR_PREFIX}|${packId}|${ids}|${part}` : `${QR_PREFIX}|${packId}|${ids}`;
}

function seal(text: string): string {
  return `${text}|${crc32(text).toString(36)}`;
}

/** Encodes an assignment as one or more codes, each within {@link QR_MAX_CHARS}. */
export function encodeAssignment(assignment: Assignment): string[] {
  if (!PACK_ID.test(assignment.packId)) {
    throw new QrDecodeError('pack');
  }
  const numbers = [...new Set(assignment.wordIds.map(numberOf))].sort((a, b) => a - b);
  if (numbers.length === 0 || numbers.length > QR_MAX_WORDS) {
    throw new QrDecodeError('words');
  }
  const tokens = numbers.map(n => n.toString(36));

  // The CRC is 1 to 7 base36 characters, so budget for the longest and use the widest marker.
  const CRC_WORST = 1 + 7;
  const fits = (chunk: string[], part?: string) =>
    body(assignment.packId, chunk.join(','), part).length + CRC_WORST <= QR_MAX_CHARS;
  if (fits(tokens)) {
    return [seal(body(assignment.packId, tokens.join(',')))];
  }
  // Split greedily, leaving room for the "1of2" marker.
  const chunks: string[][] = [];
  let current: string[] = [];
  for (const token of tokens) {
    if (!fits([...current, token], '99of99')) {
      chunks.push(current);
      current = [];
    }
    current.push(token);
  }
  chunks.push(current);
  return chunks.map((chunk, i) => seal(body(assignment.packId, chunk.join(','), `${i + 1}of${chunks.length}`)));
}

export function decodeAssignment(code: string): DecodedPart {
  if (code.length > QR_MAX_CHARS) {
    throw new QrDecodeError('format');
  }
  const fields = code.split('|');
  if (fields.length !== 4 && fields.length !== 5) {
    throw new QrDecodeError('format');
  }
  const [prefix, packId, ids, ...rest] = fields as [string, string, string, ...string[]];
  const crc = rest[rest.length - 1] as string;
  const partField = rest.length === 2 ? (rest[0] as string) : undefined;

  if (prefix !== QR_PREFIX) {
    throw new QrDecodeError('prefix');
  }
  if (!PACK_ID.test(packId)) {
    throw new QrDecodeError('pack');
  }
  if (!BASE36_LIST.test(ids)) {
    throw new QrDecodeError('words');
  }
  if (!CRC.test(crc) || crc !== crc32(fields.slice(0, -1).join('|')).toString(36)) {
    throw new QrDecodeError('crc');
  }
  let part = 1;
  let total = 1;
  if (partField !== undefined) {
    const match = PART.exec(partField);
    if (!match || Number(match[1]) > Number(match[2])) {
      throw new QrDecodeError('part');
    }
    part = Number(match[1]);
    total = Number(match[2]);
  }
  const wordIds = ids.split(',').map(token => {
    const n = parseInt(token, 36);
    if (!Number.isSafeInteger(n) || n < 0 || n > 999_999_999) {
      throw new QrDecodeError('words');
    }
    return `w${n}`;
  });
  return { packId, wordIds, part, total };
}

/** Collects the parts of a multi-code assignment as the student scans them, in any order. */
export function createPartCollector() {
  const pending = new Map<string, Map<number, string[]>>();
  return {
    /** Returns the finished assignment once every part has been scanned, otherwise progress. */
    add(part: DecodedPart): { done: true; assignment: Assignment } | { done: false; have: number; total: number } {
      if (part.total === 1) {
        return { done: true, assignment: { packId: part.packId, wordIds: part.wordIds } };
      }
      const key = `${part.packId}:${part.total}`;
      const parts = pending.get(key) ?? new Map<number, string[]>();
      parts.set(part.part, part.wordIds);
      pending.set(key, parts);
      if (parts.size < part.total) {
        return { done: false, have: parts.size, total: part.total };
      }
      pending.delete(key);
      const wordIds = [...new Set([...parts.values()].flat())].sort((a, b) => numberOf(a) - numberOf(b));
      return { done: true, assignment: { packId: part.packId, wordIds } };
    },
    reset(): void {
      pending.clear();
    },
  };
}
