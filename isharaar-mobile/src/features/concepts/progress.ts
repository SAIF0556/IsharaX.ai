import { useFocusEffect } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { useCurrentProfile } from '@/app/session';
import { settings } from '@/data/kv/settings';
import type { Chapter } from '@/lineart/lessons';

/** `done` plus `id`, without repeats and in the order first finished. */
export const withLesson = (done: readonly string[], id: string): string[] => (done.includes(id) ? [...done] : [...done, id]);

export interface ChapterProgress {
  done: number;
  total: number;
  /** 0 to 1. */
  fraction: number;
  /** The first lesson of the chapter this learner has not finished, or undefined when all are done. */
  next: string | undefined;
}

export function chapterProgress(chapter: Chapter, done: readonly string[]): ChapterProgress {
  const finished = new Set(done);
  const count = chapter.lessons.filter(l => finished.has(l.id)).length;
  return {
    done: count,
    total: chapter.lessons.length,
    fraction: chapter.lessons.length === 0 ? 0 : count / chapter.lessons.length,
    next: chapter.lessons.find(l => !finished.has(l.id))?.id,
  };
}

/** The lessons the current learner has finished, refreshed whenever the screen comes back into view. */
export function useLessonsDone(): { done: string[]; markDone: (id: string) => void } {
  const profile = useCurrentProfile();
  const [done, setDone] = useState<string[]>(() => settings.getLessonsDone(profile.id));
  useFocusEffect(
    useCallback(() => {
      setDone(settings.getLessonsDone(profile.id));
    }, [profile.id]),
  );
  const markDone = useCallback(
    (id: string) => {
      const next = withLesson(settings.getLessonsDone(profile.id), id);
      settings.setLessonsDone(profile.id, next);
      setDone(next);
    },
    [profile.id],
  );
  return { done, markDone };
}
