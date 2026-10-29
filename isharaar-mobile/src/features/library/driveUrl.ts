/**
 * Where a library video plays from. The videos stay in the shared Google Drive folder; the app
 * keeps only their file ids. Drive answers `uc?export=download` with a redirect to the file and
 * supports byte ranges for anyone with the link, which is what the video player needs.
 */
const DRIVE_ID = /^[A-Za-z0-9_-]{10,100}$/;

export function driveStreamUrl(driveId: string): string {
  if (!DRIVE_ID.test(driveId)) {
    // An id from the index is always well-formed; this guards against a corrupt row.
    throw new Error('Invalid Drive file id');
  }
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
