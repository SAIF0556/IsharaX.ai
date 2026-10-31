/** In-memory draft of a profile being created. Discarded if the flow is abandoned. */
import { create } from 'zustand';
import type { AdultConfirmation, AgeAnswer } from '@/features/consent/consentRules';
import type { AvatarId } from '@/design/icons/avatars';

/** Who is setting up the app: decides which steps follow (see features/onboarding). */
export type OnboardingRole = 'student' | 'parent' | 'teacher';

export interface ProfileDraft {
  role?: OnboardingRole;
  avatar?: AvatarId;
  ageAnswer?: AgeAnswer;
  adultConfirmation?: AdultConfirmation;
}

interface DraftStore {
  draft: ProfileDraft;
  update(patch: Partial<ProfileDraft>): void;
  reset(): void;
}

export const useProfileDraft = create<DraftStore>(set => ({
  draft: {},
  update: patch => set(state => ({ draft: { ...state.draft, ...patch } })),
  reset: () => set({ draft: {} }),
}));
