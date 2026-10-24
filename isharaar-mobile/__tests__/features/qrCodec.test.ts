import {
  createPartCollector,
  crc32,
  decodeAssignment,
  encodeAssignment,
  QR_MAX_CHARS,
  QrDecodeError,
} from '@/features/teacher/qrCodec';

const ids = (n: number, start = 1) => Array.from({ length: n }, (_, i) => `w${start + i * 37}`);

function codeOf(fn: () => unknown): string | undefined {
  try {
    fn();
  } catch (error) {
    return error instanceof QrDecodeError ? error.code : 'other';
  }
  return undefined;
}

describe('assignment QR codec (FE-3.6)', () => {
  it('matches the reference CRC-32', () => {
    expect(crc32('123456789')).toBe(0xcbf43926);
  });

  it('round-trips a 40-word assignment in one code under 300 characters', () => {
    const words = ids(40, 1000);
    const codes = encodeAssignment({ packId: 'sci-6-ch1', wordIds: words });
    expect(codes).toHaveLength(1);
    expect(codes[0]!.length).toBeLessThanOrEqual(QR_MAX_CHARS);
    expect(codes[0]!.startsWith('IA1|sci-6-ch1|')).toBe(true);
    const decoded = decodeAssignment(codes[0]!);
    expect(decoded.wordIds).toEqual([...words].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1))));
    expect(decoded).toMatchObject({ part: 1, total: 1, packId: 'sci-6-ch1' });
  });

  it('splits a long list into numbered codes that reassemble in any scan order', () => {
    const words = ids(160, 100_000);
    const codes = encodeAssignment({ packId: 'math-6-ch2', wordIds: words });
    expect(codes.length).toBeGreaterThan(1);
    codes.forEach((c, i) => {
      expect(c.length).toBeLessThanOrEqual(QR_MAX_CHARS);
      expect(c).toContain(`|${i + 1}of${codes.length}|`);
    });
    const collector = createPartCollector();
    let last: ReturnType<typeof collector.add> | undefined;
    for (const code of [...codes].reverse()) {
      last = collector.add(decodeAssignment(code));
    }
    expect(last).toMatchObject({ done: true });
    expect(last && last.done && last.assignment.wordIds).toHaveLength(160);
  });

  it('reports progress until every part is scanned, and ignores a repeated scan', () => {
    const codes = encodeAssignment({ packId: 'math-6-ch2', wordIds: ids(160, 100_000) });
    const collector = createPartCollector();
    const first = collector.add(decodeAssignment(codes[0]!));
    expect(first).toEqual({ done: false, have: 1, total: codes.length });
    expect(collector.add(decodeAssignment(codes[0]!))).toEqual({ done: false, have: 1, total: codes.length });
  });

  it('rejects a corrupted code (wrong CRC) and a flipped character', () => {
    const [code] = encodeAssignment({ packId: 'sci-6-ch1', wordIds: ids(5) });
    const flipped = code!.replace(/\|([0-9a-z])/, (_m, c: string) => `|${c === 'a' ? 'b' : 'a'}`);
    expect(codeOf(() => decodeAssignment(flipped))).toBeDefined();
    expect(codeOf(() => decodeAssignment(code!.slice(0, -1) + (code!.endsWith('z') ? 'y' : 'z')))).toBe('crc');
  });

  it('accepts only the exact grammar: no names, no free text, wrong prefix', () => {
    const forged = (payload: string) => `${payload}|${crc32(payload).toString(36)}`;
    expect(codeOf(() => decodeAssignment('hello world'))).toBe('format');
    expect(codeOf(() => decodeAssignment(forged('IA2|sci-6-ch1|1,2')))).toBe('prefix');
    expect(codeOf(() => decodeAssignment(forged('IA1|Sci Class|1,2')))).toBe('pack');
    expect(codeOf(() => decodeAssignment(forged('IA1|sci-6-ch1|Meera,Asha')))).toBe('words');
    expect(codeOf(() => decodeAssignment(forged('IA1|sci-6-ch1|1,2|3of2')))).toBe('part');
    expect(codeOf(() => decodeAssignment('IA1|sci-6-ch1|1,2|' + 'x'.repeat(400)))).toBe('format');
  });

  it('refuses to encode an empty, oversized or malformed assignment', () => {
    expect(codeOf(() => encodeAssignment({ packId: 'sci-6-ch1', wordIds: [] }))).toBe('words');
    expect(codeOf(() => encodeAssignment({ packId: 'Bad Pack', wordIds: ['w1'] }))).toBe('pack');
    expect(codeOf(() => encodeAssignment({ packId: 'sci-6-ch1', wordIds: ids(201) }))).toBe('words');
  });

  it('removes duplicates', () => {
    const [code] = encodeAssignment({ packId: 'sci-6-ch1', wordIds: ['w5', 'w5', 'w9'] });
    expect(decodeAssignment(code!).wordIds).toEqual(['w5', 'w9']);
  });

  it('encodes and decodes a 40-word assignment well inside the 3 s transfer budget', () => {
    const start = Date.now();
    decodeAssignment(encodeAssignment({ packId: 'sci-6-ch1', wordIds: ids(40) })[0]!);
    expect(Date.now() - start).toBeLessThan(50);
  });
});
