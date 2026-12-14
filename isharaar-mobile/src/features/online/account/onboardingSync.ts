/**
 * What goes to the account server when onboarding finishes (the consent notice has just been agreed to).
 *
 * - A parent: the learner (as a "student" on the server, with a placeholder nickname; class and medium follow
 *   from the "make it yours" step), plus the terms and the child-data consent.
 * - A teacher: the terms consent. Their teacher profile is sent when they save it (see `teacherSync.ts`).
 *
 * It never throws and never waits long: a missing network or server must not hold up the offline core.
 * Nothing is queued; if it fails, the phone simply carries on and the server learns nothing yet.
 */
import type { AccountService } from '@/features/online/account/accountService';
import { CONSENT_NOTICE_VERSION } from '@/features/consent/consentRules';
import type { Settings } from '@/data/kv/settings';
import { errorField, log } from '@/lib/logger';

export type SyncOutcome = 'synced' | 'skipped' | 'failed';

export const DEFAULT_NICKNAME = 'Learner';

type SyncSettings = Pick<
  Settings,
  'getServerStudentId' | 'setServerStudentId' | 'removeServerStudentId' | 'getStudyClass' | 'getStudyMedium'
>;

export async function syncAfterConsent(
  deps: { account: AccountService; settings: SyncSettings; timeoutMs?: number },
  args: { role: 'student' | 'parent' | 'teacher' | undefined; profile: { id: string; ageBand: 'u18' | '18plus'; avatar: string } },
): Promise<SyncOutcome> {
  const { account, settings } = deps;
  const { role, profile } = args;
  if ((role !== 'parent' && role !== 'teacher') || !account.isConnected()) {
    return 'skipped';
  }

  const work = async (): Promise<SyncOutcome> => {
    try {
      await account.recordConsent(role, { type: 'terms', version: CONSENT_NOTICE_VERSION, accepted: true });
      if (role === 'parent') {
        let serverId = settings.getServerStudentId(profile.id);
        const createdHere = !serverId;
        if (!serverId) {
          serverId = await account.createStudent({
            nickname: DEFAULT_NICKNAME,
            ageBand: profile.ageBand === '18plus' ? '18_plus' : 'under_18',
            avatarId: profile.avatar,
            studyClass: settings.getStudyClass(),
            medium: settings.getStudyMedium(),
          });
          settings.setServerStudentId(profile.id, serverId);
        }
        try {
          await account.recordConsent('parent', { type: 'child_data', version: CONSENT_NOTICE_VERSION, accepted: true, studentId: serverId });
        } catch (error) {
          if (createdHere) {
            await account.deleteStudent(serverId).catch(() => {});
            settings.removeServerStudentId(profile.id);
          }
          throw error;
        }
      }
      return 'synced';
    } catch (error) {
      log.warn('account.sync_failed', { error: errorField(error) });
      return 'failed';
    }
  };

  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<SyncOutcome>(resolve => {
    timer = setTimeout(() => resolve('failed'), deps.timeoutMs ?? 10_000);
  });
  try {
    return await Promise.race([work(), timeout]);
  } finally {
    clearTimeout(timer);
  }
}
