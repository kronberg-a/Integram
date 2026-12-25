import { lazy, Suspense, useState } from 'react';
import { BarChart3, BookOpen, Dumbbell, Home, Sigma } from 'lucide-react';
import type { CourseId, ExerciseCategory, Lesson } from '@/types/lesson';
import { ALL_LESSONS } from '@/content';
import {
  loadStats,
  recordExerciseResult,
  recordLessonCompletion,
  resetAllStats,
} from '@/store/progressStore';
import { LearnPage } from '@/pages/LearnPage';
import { LessonPlayerPage } from '@/pages/LessonPlayerPage';
import { ReferencePage } from '@/pages/ReferencePage';
import { PracticePage } from '@/pages/PracticePage';
import { StatsPage } from '@/pages/StatsPage';
import type { LabLaunchConfig } from '@/engine/math/labBridge';

const IntegralLabPage = lazy(() =>
  import('@/pages/IntegralLabPage').then((m) => ({ default: m.IntegralLabPage }))
);

type TabId = 'learn' | 'reference' | 'lab' | 'practice' | 'stats';

export function App() {
  const [activeTab, setActiveTab] = useState<TabId>('learn');
  const [selectedCourse, setSelectedCourse] = useState<CourseId>('calc1');
  const [stats, setStats] = useState(loadStats);
  const [labLaunchConfig, setLabLaunchConfig] = useState<LabLaunchConfig | null>(null);
  const [activeLesson, setActiveLesson] = useState<{
    lesson: Lesson;
    mode: 'cards' | 'cheatsheet';
  } | null>(null);

  const handleOpenInLab = (config: LabLaunchConfig) => {
    setActiveLesson(null);
    setLabLaunchConfig(config);
    setActiveTab('lab');
  };

  const handleOpenLesson = (lesson: Lesson, mode: 'cards' | 'cheatsheet' = 'cards') => {
    setActiveLesson({ lesson, mode });
  };

  const handleExerciseResult = (category: ExerciseCategory, isCorrect: boolean) => {
    setStats((prev) => recordExerciseResult(prev, category, isCorrect));
  };

  const handleCompleteLesson = (accuracy: number, minutesSpent: number) => {
    if (!activeLesson) return;
    setStats((prev) => {
      let next = recordLessonCompletion(
        prev,
        activeLesson.lesson.id,
        activeLesson.lesson.courseId,
        accuracy,
        minutesSpent
      );
      // If a sub-lesson finished, check whether all sub-lessons of its parent are now completed
      const parent = ALL_LESSONS.find((l) =>
        l.subLessons?.some((s) => s.id === activeLesson.lesson.id)
      );
      if (parent?.subLessons) {
        const allSubsDone = parent.subLessons.every(
          (s) => Boolean(next.lessons[s.id]?.completed)
        );
        if (allSubsDone) {
          const avgAcc = Math.round(
            parent.subLessons.reduce(
              (acc, s) => acc + (next.lessons[s.id]?.bestAccuracy ?? accuracy),
              0
            ) / parent.subLessons.length
          );
          next = recordLessonCompletion(
            next,
            parent.id,
            parent.courseId,
            avgAcc,
            1
          );
        }
      }
      return next;
    });
  };

  return (
    <div className="flex h-[100dvh] w-full justify-center bg-[#E6E8EC]">
      {/* Pure Ceramic & Braun Android Portrait Shell */}
      <div className="relative flex h-full w-full max-w-[440px] flex-col overflow-hidden bg-[#F5F6F8] sm:my-2 sm:h-[calc(100dvh-16px)] sm:rounded-[32px] sm:shadow-[0_24px_60px_rgba(15,23,42,0.14)] sm:ring-1 sm:ring-white/90">
        {activeLesson ? (
          <LessonPlayerPage
            lesson={activeLesson.lesson}
            initialMode={activeLesson.mode}
            completedLessonIds={Object.keys(stats.lessons).filter(
              (id) => stats.lessons[id]?.completed
            )}
            onOpenLessonById={(lessonId) => {
              const target = ALL_LESSONS.find((l) => l.id === lessonId);
              if (target) setActiveLesson({ lesson: target, mode: 'cards' });
            }}
            onOpenInLab={handleOpenInLab}
            onClose={() => setActiveLesson(null)}
            onExerciseResult={handleExerciseResult}
            onCompleteLesson={handleCompleteLesson}
          />
        ) : (
          <>
            <div className="flex-1 overflow-hidden">
              {activeTab === 'learn' && (
                <LearnPage
                  selectedCourse={selectedCourse}
                  onSelectCourse={setSelectedCourse}
                  stats={stats}
                  onOpenLesson={handleOpenLesson}
                />
              )}
              {activeTab === 'reference' && (
                <ReferencePage onOpenLesson={handleOpenLesson} />
              )}
              {activeTab === 'lab' && (
                <Suspense
                  fallback={
                    <div className="flex h-full items-center justify-center bg-[#F5F6F8] text-xs font-medium text-slate-400">
                      Labor wird geladen…
                    </div>
                  }
                >
                  <IntegralLabPage initialConfig={labLaunchConfig} />
                </Suspense>
              )}
              {activeTab === 'practice' && (
                <PracticePage
                  stats={stats}
                  onExerciseResult={handleExerciseResult}
                  onOpenLesson={handleOpenLesson}
                  onOpenInLab={handleOpenInLab}
                />
              )}
              {activeTab === 'stats' && (
                <StatsPage
                  stats={stats}
                  onResetStats={() => setStats(resetAllStats())}
                />
              )}
            </div>

            {/* Floating Frosted Glass Pill Navigation */}
            <div className="pointer-events-none absolute inset-x-0 bottom-4 z-20 flex justify-center px-4">
              <nav className="ceramic-pill-nav pointer-events-auto grid w-full max-w-[340px] grid-cols-5 rounded-full px-2.5 py-2">
                {(
                  [
                    { id: 'learn', label: 'Lernen', icon: Home },
                    { id: 'reference', label: 'Index', icon: BookOpen },
                    { id: 'lab', label: 'Lab', icon: Sigma },
                    { id: 'practice', label: 'Üben', icon: Dumbbell },
                    { id: 'stats', label: 'Stats', icon: BarChart3 },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      aria-label={tab.label}
                      className={`flex flex-col items-center justify-center gap-0.5 rounded-full py-1.5 transition-all ${
                        active
                          ? 'text-[#18191C]'
                          : 'text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Icon className={`h-5 w-5 ${active ? 'stroke-[2.2]' : 'stroke-[1.7]'}`} />
                      <span
                        className={`h-1 w-1 rounded-full transition-opacity ${
                          active ? 'bg-[#F97316] opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export default App;
