import { repos } from '@/data/repositories';
import { createPinService, type PinService } from '@/features/pin/pinService';
import { pbkdf2Sha256Hex, randomHex } from '@/lib/secure';

let service: PinService | undefined;

/** The app's PIN service, bound to learner.db and the native KDF. */
export function pinService(): PinService {
  service ??= createPinService({
    derive: pbkdf2Sha256Hex,
    randomHex,
    now: Date.now,
    loadRecord: id => repos().profiles.getPinRecord(id),
    saveAttempts: (id, failures, lockedUntil) => repos().profiles.setPinAttempts(id, failures, lockedUntil),
  });
  return service;
}
