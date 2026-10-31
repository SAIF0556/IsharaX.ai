import type { TutorStatus } from '@/features/tutors/rbac';

export type TutorMode = 'online' | 'in_person' | 'both';
export type ContactMethod = 'none' | 'phone' | 'whatsapp';
export type Slot = 'morning' | 'afternoon' | 'evening';
export type RequestStatus = 'pending' | 'accepted' | 'declined' | 'withdrawn';

export const SLOTS: readonly Slot[] = ['morning', 'afternoon', 'evening'];
/** Monday first, as a week is read in India. 0 = Monday. */
export const DAYS = [0, 1, 2, 3, 4, 5, 6] as const;

export interface DayAvailability {
  day: number;
  slots: Slot[];
}

export interface TutorProfile {
  id: string;
  ownerProfileId: string | null;
  displayName: string;
  bio: string;
  subjects: string[];
  classes: number[];
  mode: TutorMode;
  city: string;
  monthlyFeeInr: number;
  experienceYears: number;
  availability: DayAvailability[];
  /** The teacher can take new students right now. */
  accepting: boolean;
  contactMethod: ContactMethod;
  contactValue: string;
  status: TutorStatus;
  isDemo: boolean;
  updatedAt: number;
}

/** What a parent may see: no contact details (released only after a request is accepted) and no internal owner id. */
export type PublicTutor = Omit<TutorProfile, 'contactValue' | 'contactMethod' | 'ownerProfileId'>;

export interface TutorRequest {
  id: string;
  tutorId: string;
  fromProfileId: string;
  childClass: number;
  message: string;
  status: RequestStatus;
  createdAt: number;
  respondedAt: number | null;
}

/** The fields a teacher edits. */
export interface TutorDraft {
  displayName: string;
  bio: string;
  subjects: string[];
  classes: number[];
  mode: TutorMode;
  city: string;
  monthlyFeeInr: number;
  experienceYears: number;
  availability: DayAvailability[];
  accepting: boolean;
  contactMethod: ContactMethod;
  contactValue: string;
}

export interface DirectoryFilter {
  classNumber?: number;
  mode?: TutorMode;
  maxFeeInr?: number;
  acceptingOnly?: boolean;
}
