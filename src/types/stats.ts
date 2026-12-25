import type { CourseId, ExerciseCategory } from './lesson';

export interface LessonProgress {
  lessonId: string;
  courseId: CourseId;
  completed: boolean;
  /** 0 bis 100 – sinkt über Zeit leicht (Spaced Repetition) */
  mastery: number;
  bestAccuracy: number;
  attempts: number;
  lastStudiedIso: string;
  nextReviewIso: string;
}

export interface CategoryStats {
  correct: number;
  total: number;
}

export interface DailyActivity {
  /** YYYY-MM-DD */
  date: string;
  lessonsCompleted: number;
  exercisesSolved: number;
  minutesSpent: number;
}

export interface UserStatsState {
  streakDays: number;
  lastActiveDate: string | null;
  totalMinutes: number;
  totalXp: number;
  lessons: Record<string, LessonProgress>;
  /** Schwächen-Radar nach Aufgabentyp */
  byCategory: Record<ExerciseCategory, CategoryStats>;
  /** Aktivitäts-Heatmap nach Datum */
  activityByDate: Record<string, DailyActivity>;
}
