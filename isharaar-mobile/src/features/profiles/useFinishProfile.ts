import { CommonActions, useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { useSession } from '@/app/session';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { ProfileLimitError } from '@/data/repositories/profilesRepo';
import { account, ACCOUNT_API_CONFIGURED } from '@/features/online/account';
import { syncAfterConsent } from '@/features/online/account/onboardingSync';
import { createProfileFromDraft } from '@/features/profiles/createProfile';
import { useProfileDraft } from '@/features/profiles/draft';
import { useTranslation } from '@/i18n';
import { newId } from '@/lib/id';
import { errorField, log } from '@/lib/logger';

/**
 * The last step of profile creation, run when the consent notice is agreed to (there is no PIN step):
 * stores the profile, makes it the current one, tells the account server (if it is on), and moves on. A teacher goes on to write their teacher
 * profile; everyone else to the "make it yours" questions.
 */
export function useFinishProfile(): { finish: () => Promise<void>; busy: boolean; message: string | null } {
  const { t } = useTranslation();
  const navigation = useNavigation();
  const draft = useProfileDraft(s => s.draft);
  const resetDraft = useProfileDraft(s => s.reset);
  const setProfile = useSession(s => s.setProfile);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const finish = async () => {
    if (busy) {
      return;
    }
    setBusy(true);
    setMessage(null);
    try {
      const profile = await createProfileFromDraft(draft, null, { repo: repos().profiles, now: Date.now, newId });
      const teacher = draft.role === 'teacher';
      // With the account server on, tell it about the learner and the consent. Never fatal, never long.
      if (ACCOUNT_API_CONFIGURED) {
        const outcome = await syncAfterConsent({ account: account(), settings }, { role: draft.role, profile });
        log.info('account.sync_after_consent', { outcome });
        if (teacher) {
          account().forgetPin();
        }
      }
      resetDraft();
      setProfile(profile);
      log.info('profile.created', { ageBand: profile.ageBand, role: draft.role ?? 'student' });
      navigation.dispatch(
        CommonActions.reset(
          teacher
            ? { index: 1, routes: [{ name: 'Home' }, { name: 'TutorProfile' }] }
            : { index: 0, routes: [{ name: 'Personalise' }] },
        ),
      );
    } catch (error) {
      log.error('profile.create_failed', { error: errorField(error) });
      setBusy(false);
      setMessage(error instanceof ProfileLimitError ? t('profiles.limitReached') : t('boot.fatal'));
    }
  };

  return { finish, busy, message };
}
