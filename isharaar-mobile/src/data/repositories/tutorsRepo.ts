/**
 * Sign-language tutors: teacher profiles, the parent-facing directory and contact requests.
 *
 * Every call takes an `Actor` and checks the role first (src/features/tutors/rbac.ts), so a server-backed
 * version can keep the same interface and the same rules. Today it reads and writes the encrypted
 * learner.db on this phone; the sample teachers in the directory are demo data.
 */
import type { SqlDb, SqlRow } from '@/data/db/types';
import { assertCan, ForbiddenError, visibleStatuses, type Actor, type TutorStatus } from '@/features/tutors/rbac';
import { MAX_PENDING_PER_LEARNER, normalisePhone, validateDraft, validateRequest, type DraftProblem, type RequestProblem } from '@/features/tutors/tutorRules';
import type {
  ContactMethod,
  DayAvailability,
  DirectoryFilter,
  PublicTutor,
  RequestStatus,
  TutorDraft,
  TutorMode,
  TutorProfile,
  TutorRequest,
} from '@/features/tutors/tutorTypes';

export class InvalidInputError extends Error {
  constructor(readonly problems: ReadonlyArray<DraftProblem | RequestProblem | 'duplicate' | 'tooMany' | 'notAccepting' | 'notFound' | 'notPending'>) {
    super(`Invalid input: ${problems.join(', ')}`);
    this.name = 'InvalidInputError';
  }
}

function json<T>(value: unknown, fallback: T): T {
  try {
    return JSON.parse(String(value)) as T;
  } catch {
    return fallback;
  }
}

function toProfile(r: SqlRow): TutorProfile {
  return {
    id: String(r.id),
    ownerProfileId: r.owner_profile_id === null ? null : String(r.owner_profile_id),
    displayName: String(r.display_name),
    bio: String(r.bio),
    subjects: json<string[]>(r.subjects_json, []),
    classes: json<number[]>(r.classes_json, []),
    mode: String(r.mode) as TutorMode,
    city: String(r.city),
    monthlyFeeInr: Number(r.monthly_fee_inr),
    experienceYears: Number(r.experience_years),
    availability: json<DayAvailability[]>(r.availability_json, []),
    accepting: Number(r.accepting) === 1,
    contactMethod: String(r.contact_method) as ContactMethod,
    contactValue: String(r.contact_value),
    status: String(r.status) as TutorStatus,
    isDemo: Number(r.is_demo) === 1,
    updatedAt: Number(r.updated_at),
  };
}

function toRequest(r: SqlRow): TutorRequest {
  return {
    id: String(r.id),
    tutorId: String(r.tutor_id),
    fromProfileId: String(r.from_profile_id),
    childClass: Number(r.child_class),
    message: String(r.message),
    status: String(r.status) as RequestStatus,
    createdAt: Number(r.created_at),
    respondedAt: r.responded_at === null ? null : Number(r.responded_at),
  };
}

/** A profile as a parent may see it: contact details removed. */
export function publicView(p: TutorProfile): PublicTutor {
  // Listed field by field, so a field added to the profile later is not shown to parents by accident.
  return {
    id: p.id,
    displayName: p.displayName,
    bio: p.bio,
    subjects: p.subjects,
    classes: p.classes,
    mode: p.mode,
    city: p.city,
    monthlyFeeInr: p.monthlyFeeInr,
    experienceYears: p.experienceYears,
    availability: p.availability,
    accepting: p.accepting,
    status: p.status,
    isDemo: p.isDemo,
    updatedAt: p.updatedAt,
  };
}

export const DEMO_TUTORS: ReadonlyArray<Omit<TutorDraft, 'availability'> & { id: string; availability: DayAvailability[] }> = [
  {
    id: 'demo-tutor-1',
    displayName: 'Sample Teacher A',
    bio: 'Demo profile. Teaches Indian Sign Language to school children with pictures, games and patient practice.',
    subjects: ['Indian Sign Language', 'Fingerspelling'],
    classes: [6, 7, 8],
    mode: 'online',
    city: 'Delhi',
    monthlyFeeInr: 1200,
    experienceYears: 8,
    availability: [{ day: 0, slots: ['evening'] }, { day: 2, slots: ['evening'] }, { day: 5, slots: ['morning', 'afternoon'] }],
    accepting: true,
    contactMethod: 'none',
    contactValue: '',
  },
  {
    id: 'demo-tutor-2',
    displayName: 'Sample Teacher B',
    bio: 'Demo profile. Helps learners follow school textbooks in sign language, Maths and Science.',
    subjects: ['Indian Sign Language', 'Maths', 'Science'],
    classes: [6, 7],
    mode: 'both',
    city: 'Pune',
    monthlyFeeInr: 1800,
    experienceYears: 12,
    availability: [{ day: 1, slots: ['afternoon', 'evening'] }, { day: 3, slots: ['afternoon', 'evening'] }, { day: 6, slots: ['morning'] }],
    accepting: true,
    contactMethod: 'none',
    contactValue: '',
  },
  {
    id: 'demo-tutor-3',
    displayName: 'Sample Teacher C',
    bio: 'Demo profile. Small groups, in person. No new places at the moment.',
    subjects: ['Indian Sign Language'],
    classes: [6],
    mode: 'in_person',
    city: 'Chennai',
    monthlyFeeInr: 600,
    experienceYears: 3,
    availability: [{ day: 4, slots: ['evening'] }],
    accepting: false,
    contactMethod: 'none',
    contactValue: '',
  },
];

export function createTutorsRepo(db: SqlDb, newId: () => string, now: () => number) {
  async function row(id: string): Promise<TutorProfile | null> {
    const { rows } = await db.execute('SELECT * FROM tutor_profiles WHERE id = ?', [id]);
    return rows[0] ? toProfile(rows[0]) : null;
  }

  async function ownProfile(actor: Actor): Promise<TutorProfile | null> {
    const { rows } = await db.execute('SELECT * FROM tutor_profiles WHERE owner_profile_id = ?', [actor.profileId]);
    return rows[0] ? toProfile(rows[0]) : null;
  }

  async function request(id: string): Promise<TutorRequest | null> {
    const { rows } = await db.execute('SELECT * FROM tutor_requests WHERE id = ?', [id]);
    return rows[0] ? toRequest(rows[0]) : null;
  }

  return {
    /** Adds the three sample teachers once (idempotent). They are clearly marked as demo data in the UI. */
    async seedDemo(): Promise<void> {
      for (const d of DEMO_TUTORS) {
        await db.execute(
          `INSERT OR IGNORE INTO tutor_profiles(id, owner_profile_id, display_name, bio, subjects_json, classes_json, mode, city,
             monthly_fee_inr, experience_years, availability_json, accepting, contact_method, contact_value, status, is_demo, updated_at)
           VALUES (?, NULL, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'none', '', 'verified', 1, ?)`,
          [d.id, d.displayName, d.bio, JSON.stringify(d.subjects), JSON.stringify(d.classes), d.mode, d.city, d.monthlyFeeInr, d.experienceYears, JSON.stringify(d.availability), d.accepting ? 1 : 0, now()],
        );
      }
    },

    /** The directory: verified teachers only (every role but admin), taking students first, cheapest first. */
    async listDirectory(actor: Actor, filter: DirectoryFilter = {}): Promise<PublicTutor[]> {
      assertCan(actor, 'tutors.browse');
      const statuses = visibleStatuses(actor);
      const { rows } = await db.execute(
        `SELECT * FROM tutor_profiles WHERE status IN (${statuses.map(() => '?').join(',')}) ORDER BY accepting DESC, monthly_fee_inr ASC, display_name ASC`,
        [...statuses],
      );
      return rows
        .map(toProfile)
        .filter(p => filter.classNumber === undefined || p.classes.includes(filter.classNumber))
        .filter(p => filter.mode === undefined || p.mode === filter.mode || p.mode === 'both')
        .filter(p => filter.maxFeeInr === undefined || p.monthlyFeeInr <= filter.maxFeeInr)
        .filter(p => !filter.acceptingOnly || p.accepting)
        .map(publicView);
    },

    async getPublic(actor: Actor, id: string): Promise<PublicTutor | null> {
      assertCan(actor, 'tutors.browse');
      const p = await row(id);
      return p && visibleStatuses(actor).includes(p.status) ? publicView(p) : null;
    },

    /** The teacher's own profile (with contact details), or null before they create one. */
    async myProfile(actor: Actor): Promise<TutorProfile | null> {
      assertCan(actor, 'tutors.manageOwnProfile');
      return ownProfile(actor);
    },

    /**
     * Saves the teacher's profile. A new profile starts as a draft. Changing a verified profile sends it back
     * for review, because what parents were shown has changed. A suspended profile cannot be edited.
     */
    async saveMyProfile(actor: Actor, draft: TutorDraft): Promise<TutorProfile> {
      assertCan(actor, 'tutors.manageOwnProfile');
      const problems = validateDraft(draft);
      if (problems.length > 0) {
        throw new InvalidInputError(problems);
      }
      const phone = draft.contactMethod === 'none' ? '' : (normalisePhone(draft.contactValue) as string);
      const existing = await ownProfile(actor);
      const values = [
        draft.displayName.trim(),
        draft.bio.trim(),
        JSON.stringify(draft.subjects.map(s => s.trim())),
        JSON.stringify([...new Set(draft.classes)].sort((a, b) => a - b)),
        draft.mode,
        draft.city.trim(),
        draft.monthlyFeeInr,
        draft.experienceYears,
        JSON.stringify(draft.availability.filter(d => d.slots.length > 0)),
        draft.accepting ? 1 : 0,
        draft.contactMethod,
        phone,
        now(),
      ];
      if (!existing) {
        const id = newId();
        await db.execute(
          `INSERT INTO tutor_profiles(display_name, bio, subjects_json, classes_json, mode, city, monthly_fee_inr, experience_years,
             availability_json, accepting, contact_method, contact_value, updated_at, id, owner_profile_id, status, is_demo)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'draft', 0)`,
          [...values, id, actor.profileId],
        );
        return (await row(id)) as TutorProfile;
      }
      if (existing.status === 'suspended') {
        throw new ForbiddenError('tutors.manageOwnProfile', actor.role);
      }
      // Taking students or not is a switch, not a change to what parents were shown.
      const material =
        existing.displayName !== values[0] || existing.bio !== values[1] || existing.monthlyFeeInr !== values[6] ||
        JSON.stringify(existing.subjects) !== values[2] || JSON.stringify(existing.classes) !== values[3] ||
        existing.mode !== values[4] || existing.city !== values[5] || existing.experienceYears !== values[7] ||
        JSON.stringify(existing.availability) !== values[8];
      const status: TutorStatus = existing.status === 'verified' && material ? 'pending' : existing.status;
      await db.execute(
        `UPDATE tutor_profiles SET display_name = ?, bio = ?, subjects_json = ?, classes_json = ?, mode = ?, city = ?, monthly_fee_inr = ?,
           experience_years = ?, availability_json = ?, accepting = ?, contact_method = ?, contact_value = ?, updated_at = ?, status = ?
         WHERE id = ?`,
        [...values, status, existing.id],
      );
      return (await row(existing.id)) as TutorProfile;
    },

    /** Draft -> pending: the teacher asks for the profile to be reviewed. */
    async submitForReview(actor: Actor): Promise<TutorProfile> {
      assertCan(actor, 'tutors.manageOwnProfile');
      const mine = await ownProfile(actor);
      if (!mine) {
        throw new InvalidInputError(['notFound']);
      }
      if (mine.status !== 'draft') {
        throw new InvalidInputError(['notPending']);
      }
      await db.execute("UPDATE tutor_profiles SET status = 'pending', updated_at = ? WHERE id = ?", [now(), mine.id]);
      return (await row(mine.id)) as TutorProfile;
    },

    /** Admin only: verify, suspend or send a profile back. Nothing in the app grants the admin role today. */
    async setStatus(actor: Actor, id: string, status: TutorStatus): Promise<void> {
      assertCan(actor, 'tutors.reviewProfiles');
      await db.execute('UPDATE tutor_profiles SET status = ?, updated_at = ? WHERE id = ?', [status, now(), id]);
    },

    /** A parent asks to contact a teacher about one learner. Only verified teachers who are taking students. */
    async createRequest(actor: Actor, input: { tutorId: string; childClass: number; message: string }): Promise<TutorRequest> {
      assertCan(actor, 'tutors.requestContact');
      const problems = validateRequest(input.childClass, input.message);
      if (problems.length > 0) {
        throw new InvalidInputError(problems);
      }
      const tutor = await row(input.tutorId);
      if (!tutor || tutor.status !== 'verified') {
        throw new InvalidInputError(['notFound']);
      }
      if (!tutor.accepting) {
        throw new InvalidInputError(['notAccepting']);
      }
      if (tutor.classes.length > 0 && !tutor.classes.includes(input.childClass)) {
        throw new InvalidInputError(['class']);
      }
      const { rows: open } = await db.execute(
        "SELECT tutor_id FROM tutor_requests WHERE from_profile_id = ? AND status IN ('pending','accepted')",
        [actor.profileId],
      );
      if (open.some(r => String(r.tutor_id) === tutor.id)) {
        throw new InvalidInputError(['duplicate']);
      }
      if (open.length >= MAX_PENDING_PER_LEARNER) {
        throw new InvalidInputError(['tooMany']);
      }
      const id = newId();
      await db.execute(
        "INSERT INTO tutor_requests(id, tutor_id, from_profile_id, child_class, message, status, created_at) VALUES (?, ?, ?, ?, ?, 'pending', ?)",
        [id, tutor.id, actor.profileId, input.childClass, input.message.trim(), now()],
      );
      return (await request(id)) as TutorRequest;
    },

    /** The parent's own requests, newest first. */
    async listMyRequests(actor: Actor): Promise<TutorRequest[]> {
      assertCan(actor, 'tutors.viewOwnRequests');
      const { rows } = await db.execute('SELECT * FROM tutor_requests WHERE from_profile_id = ? ORDER BY created_at DESC', [actor.profileId]);
      return rows.map(toRequest);
    },

    async withdrawRequest(actor: Actor, requestId: string): Promise<void> {
      assertCan(actor, 'tutors.viewOwnRequests');
      const r = await request(requestId);
      if (!r || r.fromProfileId !== actor.profileId || (r.status !== 'pending' && r.status !== 'accepted')) {
        throw new InvalidInputError(['notFound']);
      }
      await db.execute("UPDATE tutor_requests SET status = 'withdrawn', responded_at = ? WHERE id = ?", [now(), requestId]);
    },

    /** Requests sent to the teacher's own profile, pending first. */
    async listRequestsForMe(actor: Actor): Promise<TutorRequest[]> {
      assertCan(actor, 'tutors.respondToRequests');
      const mine = await ownProfile(actor);
      if (!mine) {
        return [];
      }
      const { rows } = await db.execute(
        "SELECT * FROM tutor_requests WHERE tutor_id = ? AND status != 'withdrawn' ORDER BY (status = 'pending') DESC, created_at DESC",
        [mine.id],
      );
      return rows.map(toRequest);
    },

    async respond(actor: Actor, requestId: string, answer: 'accepted' | 'declined'): Promise<void> {
      assertCan(actor, 'tutors.respondToRequests');
      const mine = await ownProfile(actor);
      const r = await request(requestId);
      if (!mine || !r || r.tutorId !== mine.id) {
        throw new InvalidInputError(['notFound']);
      }
      if (r.status !== 'pending') {
        throw new InvalidInputError(['notPending']);
      }
      await db.execute('UPDATE tutor_requests SET status = ?, responded_at = ? WHERE id = ?', [answer, now(), requestId]);
    },

    /** The teacher's contact details, only to the parent whose request they accepted. */
    async contactFor(actor: Actor, requestId: string): Promise<{ method: ContactMethod; value: string } | null> {
      assertCan(actor, 'tutors.viewOwnRequests');
      const r = await request(requestId);
      if (!r || r.fromProfileId !== actor.profileId || r.status !== 'accepted') {
        return null;
      }
      const tutor = await row(r.tutorId);
      if (!tutor || tutor.status !== 'verified' || tutor.contactMethod === 'none') {
        return null;
      }
      return { method: tutor.contactMethod, value: tutor.contactValue };
    },
  };
}

export type TutorsRepo = ReturnType<typeof createTutorsRepo>;
