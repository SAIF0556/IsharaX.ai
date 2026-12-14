/**
 * Sends a teacher's own details to the account server when they save their profile. Best effort: it needs the
 * teacher role to be unlocked (the PIN entered recently), and otherwise does nothing; the local profile is
 * always saved first and never depends on this.
 */
import type { AccountService, TeacherInput } from '@/features/online/account/accountService';
import { normalisePhone } from '@/features/tutors/tutorRules';
import type { TutorDraft } from '@/features/tutors/tutorTypes';
import { errorField, log } from '@/lib/logger';

/** The server keeps the phone private, and only accepts a plain number, so anything else is left out. */
export function toServerTeacher(draft: TutorDraft): TeacherInput {
  const phone = draft.contactMethod !== 'none' ? normalisePhone(draft.contactValue) : null;
  const hasPhone = phone !== null;
  return {
    fullName: draft.displayName,
    bio: draft.bio,
    phone,
    city: draft.city || null,
    subjects: draft.subjects,
    classes: draft.classes,
    teachingMode: draft.mode,
    feeText: draft.monthlyFeeInr > 0 ? `₹${draft.monthlyFeeInr} per month` : '',
    yearsExperience: draft.experienceYears,
    takingStudents: draft.accepting,
    whatsappOptIn: draft.contactMethod === 'whatsapp' && hasPhone,
  };
}

export async function syncTeacherProfile(account: AccountService, draft: TutorDraft, options: { submit?: boolean } = {}): Promise<boolean> {
  if (!account.isConnected()) {
    return false;
  }
  try {
    await account.saveTeacher(toServerTeacher(draft));
    if (options.submit) {
      await account.submitTeacher();
    }
    return true;
  } catch (error) {
    log.info('account.teacher_sync_skipped', { error: errorField(error) });
    return false;
  }
}
