import { useMemo } from 'react';
import { useCurrentProfile } from '@/app/session';
import type { Actor, Role } from '@/features/tutors/rbac';

/** The person acting on this phone, in the capacity of `role`. Every tutor call is checked against it. */
export function useActor(role: Role): Actor {
  const profile = useCurrentProfile();
  return useMemo(() => ({ role, profileId: profile.id, ageBand: profile.ageBand }), [role, profile.id, profile.ageBand]);
}
