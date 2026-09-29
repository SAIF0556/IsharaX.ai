/**
 * Device-tier probe (Frontend Tech Doc FE-1.11, risk register "Camera + OCR + video too heavy").
 *
 * A: 4 GB+ mid-range. B: 2.5–4 GB. C: under 2.5 GB, Android Go, slow or failing decoders;
 * tier C gets animated WebP instead of MP4 in the Chain Card. A parent can override the tier.
 */
import type { DeviceProfile } from '@/lib/secure';

export type DeviceTier = 'A' | 'B' | 'C';

const GB = 1024 * 1024 * 1024;

export interface TierSignals {
  profile: DeviceProfile;
  /** Measured tap → first frame in ms, if a measurement exists yet. */
  firstFrameMs?: number;
  /** True if the video decoder failed to initialise at least once. */
  decoderInitFailed?: boolean;
}

export function classifyDeviceTier({ profile, firstFrameMs, decoderInitFailed }: TierSignals): DeviceTier {
  const ramGb = profile.totalRamBytes / GB;
  if (
    decoderInitFailed === true ||
    ramGb < 2.5 ||
    profile.isLowRamDevice ||
    (firstFrameMs !== undefined && firstFrameMs > 300)
  ) {
    return 'C';
  }
  if (ramGb < 4) {
    return 'B';
  }
  return 'A';
}
