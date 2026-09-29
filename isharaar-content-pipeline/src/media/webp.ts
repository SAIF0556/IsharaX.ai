import { open } from 'node:fs/promises';

export interface WebpInfo {
  width: number;
  height: number;
  animated: boolean;
}

/** Parse just enough of a RIFF/WebP header for QC: canvas size and whether it is animated. */
export function parseWebpHeader(buf: Buffer): WebpInfo {
  if (
    buf.length < 30 ||
    buf.toString('latin1', 0, 4) !== 'RIFF' ||
    buf.toString('latin1', 8, 12) !== 'WEBP'
  ) {
    throw new Error('not a WebP file');
  }
  const chunk = buf.toString('latin1', 12, 16);
  if (chunk === 'VP8X') {
    const flags = buf.readUInt8(20);
    return {
      animated: (flags & 0x02) !== 0,
      width: 1 + buf.readUIntLE(24, 3),
      height: 1 + buf.readUIntLE(27, 3),
    };
  }
  if (chunk === 'VP8 ') {
    // Lossy key frame: 3-byte frame tag, 3-byte start code 9d 01 2a, then 14-bit width/height.
    if (buf.readUInt8(23) !== 0x9d || buf.readUInt8(24) !== 0x01 || buf.readUInt8(25) !== 0x2a) {
      throw new Error('bad VP8 start code');
    }
    return { animated: false, width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    if (buf.readUInt8(20) !== 0x2f) throw new Error('bad VP8L signature');
    const bits = buf.readUInt32LE(21);
    return { animated: false, width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  throw new Error(`unsupported WebP chunk "${chunk}"`);
}

export async function webpInfo(file: string): Promise<WebpInfo> {
  const handle = await open(file, 'r');
  try {
    const buf = Buffer.alloc(32);
    await handle.read(buf, 0, 32, 0);
    return parseWebpHeader(buf);
  } finally {
    await handle.close();
  }
}
