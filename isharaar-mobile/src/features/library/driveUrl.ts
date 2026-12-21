/**
 * Where a library video plays from. Clips are mirrored to Cloudflare R2 in 480p H.264 first,
 * falling back to Google Drive for any clip not yet in the R2 bucket. Both paths validate the
 * id shape so a corrupt row in library.db can never construct an unexpected URL.
 */
const DRIVE_ID = /^[A-Za-z0-9_-]{10,100}$/;

export const R2_MEDIA_BASE_URL = 'https://pub-2c027c378b4d467aa8a64c5e836f1f9e.r2.dev';

export function isValidDriveId(driveId: string): boolean {
  return DRIVE_ID.test(driveId);
}

function assertDriveId(driveId: string): void {
  if (!isValidDriveId(driveId)) {
    // An id from the index is always well-formed; this guards against a corrupt row.
    throw new Error('Invalid Drive file id');
  }
}

export function driveStreamUrl(driveId: string): string {
  assertDriveId(driveId);
  return `${R2_MEDIA_BASE_URL}/videos/${driveId}.mp4`;
}

export function driveFallbackUrl(driveId: string): string {
  assertDriveId(driveId);
  return `https://drive.google.com/uc?export=download&id=${driveId}`;
}

/**
 * Drive can answer with an HTML page ("too many downloads", virus-scan warning) instead of the
 * video. A real MP4/M4V has "ftyp" at bytes 4–8; MPEG program streams start 00 00 01. Anything
 * else must not be kept as an offline copy.
 */
export function looksLikeVideo(header: Uint8Array): boolean {
  if (header.length < 8) {
    return false;
  }
  const isMp4 = header[4] === 0x66 && header[5] === 0x74 && header[6] === 0x79 && header[7] === 0x70;
  const isMpeg = header[0] === 0 && header[1] === 0 && header[2] === 1;
  return isMp4 || isMpeg;
}
