import { driveFallbackUrl, driveStreamUrl, looksLikeVideo } from '@/features/library/driveUrl';

describe('driveStreamUrl', () => {
  it('builds the R2 CDN video URL from a Drive file id', () => {
    expect(driveStreamUrl('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP')).toBe(
      'https://pub-2c027c378b4d467aa8a64c5e836f1f9e.r2.dev/videos/1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP.mp4',
    );
    expect(driveFallbackUrl('1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP')).toBe(
      'https://drive.google.com/uc?export=download&id=1HlVKoZDl9S9HqAdOmXKfKAdhLl3jfbhP',
    );
  });

  it('refuses an id that could change the URL', () => {
    expect(() => driveStreamUrl('x&confirm=t&id=y')).toThrow();
    expect(() => driveFallbackUrl('x&confirm=t&id=y')).toThrow();
    expect(() => driveStreamUrl('')).toThrow();
  });
});

describe('looksLikeVideo', () => {
  const bytes = (...b: number[]) => Uint8Array.from(b);

  it('accepts an MP4 and an MPEG stream', () => {
    expect(looksLikeVideo(bytes(0, 0, 0, 0x20, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d))).toBe(true);
    expect(looksLikeVideo(bytes(0, 0, 1, 0xba, 0x44, 0, 0x04, 0, 0x04, 0x01))).toBe(true);
  });

  it('rejects the web page Drive sends when it is busy', () => {
    expect(looksLikeVideo(new TextEncoder().encode('<!DOCTYPE html><html>'))).toBe(false);
    expect(looksLikeVideo(bytes(1, 2, 3))).toBe(false);
  });
});
