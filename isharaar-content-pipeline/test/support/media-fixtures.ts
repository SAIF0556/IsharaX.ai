// Tiny synthetic media containers for tests: just enough structure for our header parsers.

function box(type: string, payload: Buffer = Buffer.alloc(8)): Buffer {
  const header = Buffer.alloc(8);
  header.writeUInt32BE(8 + payload.length, 0);
  header.write(type, 4, 'latin1');
  return Buffer.concat([header, payload]);
}

export function fakeMp4(
  order: ('ftyp' | 'moov' | 'mdat' | 'free')[] = ['ftyp', 'moov', 'mdat'],
  salt = '',
): Buffer {
  return Buffer.concat(order.map((t) => box(t, Buffer.from(`${t}${salt}`.padEnd(16, '.')))));
}

export function fakeWebp(width: number, height: number, animated: boolean): Buffer {
  const vp8x = Buffer.alloc(18);
  vp8x.write('VP8X', 0, 'latin1');
  vp8x.writeUInt32LE(10, 4);
  vp8x.writeUInt8(animated ? 0x02 : 0x00, 8);
  vp8x.writeUIntLE(width - 1, 12, 3);
  vp8x.writeUIntLE(height - 1, 15, 3);
  const body = Buffer.concat([Buffer.from('WEBP', 'latin1'), vp8x, Buffer.alloc(16)]);
  const riff = Buffer.alloc(8);
  riff.write('RIFF', 0, 'latin1');
  riff.writeUInt32LE(body.length, 4);
  return Buffer.concat([riff, body]);
}

export function ffprobeJson(opts: {
  width: number;
  height: number;
  fps?: string;
  durationS?: number;
  codec?: string;
  profile?: string;
  pixFmt?: string;
  audio?: boolean;
  rotation?: number;
  bitRate?: number;
}): string {
  const streams: object[] = [
    {
      codec_type: 'video',
      codec_name: opts.codec ?? 'h264',
      profile: opts.profile ?? 'Main',
      pix_fmt: opts.pixFmt ?? 'yuv420p',
      width: opts.width,
      height: opts.height,
      avg_frame_rate: opts.fps ?? '30/1',
      r_frame_rate: opts.fps ?? '30/1',
      side_data_list:
        opts.rotation !== undefined
          ? [{ side_data_type: 'Display Matrix', rotation: opts.rotation }]
          : undefined,
    },
  ];
  if (opts.audio) streams.push({ codec_type: 'audio', codec_name: 'aac' });
  return JSON.stringify({
    streams,
    format: {
      format_name: 'mov,mp4,m4a,3gp,3g2,mj2',
      duration: String(opts.durationS ?? 3),
      bit_rate: String(opts.bitRate ?? 550_000),
    },
  });
}
