import type { CourseId, ExerciseCategory } from '@/types/lesson';
import type { LessonProgress, UserStatsState } from '@/types/stats';

const STORAGE_KEY = 'integram_stats_v1';

function todayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function daysBetween(isoA: string, isoB: string): number {
  const a = new Date(isoA);
  const b = new Date(isoB);
  const ms = Math.abs(b.getTime() - a.getTime());
  return Math.floor(ms / (1000 * 60 * 60 * 24));
}

export function createInitialStats(): UserStatsState {
  return {
    streakDays: 0,
    lastActiveDate: null,
    totalMinutes: 0,
    totalXp: 0,
    lessons: {},
    byCategory: {
      visual: { correct: 0, total: 0 },
      calculation: { correct: 0, total: 0 },
      'edge-case': { correct: 0, total: 0 },
    },
    activityByDate: {},
  };
}

export function loadStats(): UserStatsState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialStats();
    const parsed = JSON.parse(raw) as UserStatsState;
    return {
      ...createInitialStats(),
      ...parsed,
      byCategory: {
        ...createInitialStats().byCategory,
        ...(parsed.byCategory ?? {}),
      },
      lessons: parsed.lessons ?? {},
      activityByDate: parsed.activityByDate ?? {},
    };
  } catch {
    return createInitialStats();
  }
}

export function saveStats(state: UserStatsState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Berechnet die aktuelle effektive Mastery (mit leichtem zeitlichem Abfall für Spaced Repetition)
 */
export function getEffectiveMastery(progress?: LessonProgress): number {
  if (!progress) return 0;
  const days = daysBetween(progress.lastStudiedIso, new Date().toISOString());
  if (days <= 2) return progress.mastery;
  const decay = Math.min(35, (days - 2) * 3);
  return Math.max(20, progress.mastery - decay);
}

export function recordExerciseResult(
  prev: UserStatsState,
  category: ExerciseCategory,
  isCorrect: boolean
): UserStatsState {
  const today = todayKey();
  const cat = prev.byCategory[category] ?? { correct: 0, total: 0 };
  const day = prev.activityByDate[today] ?? {
    date: today,
    lessonsCompleted: 0,
    exercisesSolved: 0,
    minutesSpent: 0,
  };

  let streakDays = prev.streakDays;
  if (prev.lastActiveDate !== today) {
    if (prev.lastActiveDate && daysBetween(prev.lastActiveDate, today) === 1) {
      streakDays = prev.streakDays + 1;
    } else if (!prev.lastActiveDate || daysBetween(prev.lastActiveDate, today) > 1) {
      streakDays = Math.max(1, prev.streakDays === 0 ? 1 : 1);
    }
  }

  const next: UserStatsState = {
    ...prev,
    streakDays,
    lastActiveDate: today,
    totalXp: prev.totalXp + (isCorrect ? 15 : 5),
    byCategory: {
      ...prev.byCategory,
      [category]: {
        correct: cat.correct + (isCorrect ? 1 : 0),
        total: cat.total + 1,
      },
    },
    activityByDate: {
      ...prev.activityByDate,
      [today]: {
        ...day,
        exercisesSolved: day.exercisesSolved + 1,
      },
    },
  };
  saveStats(next);
  return next;
}

export function recordLessonCompletion(
  prev: UserStatsState,
  lessonId: string,
  courseId: CourseId,
  accuracy: number,
  minutesSpent: number
): UserStatsState {
  const nowIso = new Date().toISOString();
  const today = todayKey();
  const existing = prev.lessons[lessonId];

  const roundedAccuracy = Math.round(Math.max(0, Math.min(100, accuracy)));
  const newMastery = Math.min(
    100,
    Math.round(existing ? existing.mastery * 0.35 + roundedAccuracy * 0.65 + 10 : Math.max(55, roundedAccuracy))
  );

  // Spaced Repetition Intervall (in Tagen) abhängig von Mastery
  const reviewDays = newMastery >= 90 ? 7 : newMastery >= 75 ? 4 : 2;
  const nextReview = new Date();
  nextReview.setDate(nextReview.getDate() + reviewDays);

  let streakDays = prev.streakDays;
  if (prev.lastActiveDate !== today) {
    if (prev.lastActiveDate && daysBetween(prev.lastActiveDate, today) === 1) {
      streakDays = prev.streakDays + 1;
    } else {
      streakDays = 1;
    }
  }

  const day = prev.activityByDate[today] ?? {
    date: today,
    lessonsCompleted: 0,
    exercisesSolved: 0,
    minutesSpent: 0,
  };

  const next: UserStatsState = {
    ...prev,
    streakDays,
    lastActiveDate: today,
    totalMinutes: prev.totalMinutes + Math.max(1, Math.round(minutesSpent)),
    totalXp: prev.totalXp + 50 + Math.round(roundedAccuracy * 0.5),
    lessons: {
      ...prev.lessons,
      [lessonId]: {
        lessonId,
        courseId,
        completed: true,
        mastery: newMastery,
        bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, roundedAccuracy),
        attempts: (existing?.attempts ?? 0) + 1,
        lastStudiedIso: nowIso,
        nextReviewIso: nextReview.toISOString(),
      },
    },
    activityByDate: {
      ...prev.activityByDate,
      [today]: {
        ...day,
        lessonsCompleted: day.lessonsCompleted + 1,
        minutesSpent: day.minutesSpent + Math.max(1, Math.round(minutesSpent)),
      },
    },
  };

  saveStats(next);
  return next;
}

export function resetAllStats(): UserStatsState {
  const fresh = createInitialStats();
  saveStats(fresh);
  return fresh;
}
