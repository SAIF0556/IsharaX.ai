import { repos } from '@/data/repositories';
import { createPinService, type PinService } from '@/features/pin/pinService';
import { pbkdf2Sha256Hex, randomHex } from '@/lib/secure';

let service: PinService | undefined;

/** Teacher PIN checks reuse the profile PIN rules (KDF cost, back-off) over teacher_profile. */
export function teacherPinService(): PinService {
  service ??= createPinService({
    derive: pbkdf2Sha256Hex,
    randomHex,
    now: Date.now,
    loadRecord: id => repos().teacher.getPinRecord(id),
    saveAttempts: (id, failures, lockedUntil) => repos().teacher.setPinAttempts(id, failures, lockedUntil),
  });
  return service;
}
