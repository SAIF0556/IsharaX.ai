import { useCallback, useMemo } from 'react';
import { useCurrentProfile, useSession } from '@/app/session';
import { settings } from '@/data/kv/settings';
import { repos } from '@/data/repositories';
import { listSubjects, readStudyScope, scopeLabel, type StudyScope, type Subject } from '@/features/study/studyScope';
import { useTranslation } from '@/i18n';
import { useLocalQuery } from '@/lib/useLocalQuery';

export interface StudyScopeInfo {
  /** Null while the learner has no class. */
  scope: StudyScope | null;
  /** The class's subjects in the app language (empty until the class has topics in library.db). */
  subjects: Subject[];
  /** "Class 7 · Science", "Class 7", or null without a class. */
  label: string | null;
  /** Remembers the subject for this profile (null = all subjects). */
  setSubject: (subjectId: string | null) => void;
}

/** The learner's class, medium and remembered subject, refreshed whenever the screen gains focus. */
export function useStudyScope(): StudyScopeInfo {
  const { t } = useTranslation();
  const profile = useCurrentProfile();
  const language = useSession(s => s.language);
  const { data, reload } = useLocalQuery(async () => {
    const scope = readStudyScope(profile.id, language);
    const subjects = scope ? await listSubjects(repos().library, scope.klass, language) : [];
    return { scope, subjects };
  }, [profile.id, language]);

  const subjects = useMemo(() => data?.subjects ?? [], [data]);
  // A saved subject the class does not have is shown as "all subjects".
  const scope = useMemo(() => {
    const found = data?.scope ?? null;
    return found && found.subjectId && subjects.length > 0 && !subjects.some(s => s.id === found.subjectId) ? { ...found, subjectId: null } : found;
  }, [data, subjects]);

  const setSubject = useCallback(
    (subjectId: string | null) => {
      if (!scope) {
        return;
      }
      settings.setPlaySubject(profile.id, subjectId ? { klass: scope.klass, subjectId } : null);
      reload();
    },
    [scope, profile.id, reload],
  );

  return { scope, subjects, label: scope ? scopeLabel(scope, subjects, klass => t('library.classN', { n: klass })) : null, setSubject };
}
