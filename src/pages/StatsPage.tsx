import { ALL_LESSONS, CURRICULUM } from '@/content';
import type { ExerciseCategory } from '@/types/lesson';
import type { UserStatsState } from '@/types/stats';
import { getEffectiveMastery } from '@/store/progressStore';

interface StatsPageProps {
  stats: UserStatsState;
  onResetStats: () => void;
}

const CATEGORY_META: { key: ExerciseCategory; label: string }[] = [
  { key: 'visual', label: 'Visuelles Verständnis' },
  { key: 'calculation', label: 'Rechensicherheit' },
  { key: 'edge-case', label: 'Randfälle & Tiefe' },
];

export function StatsPage({ stats, onResetStats }: StatsPageProps) {
  const completedCount = Object.values(stats.lessons).filter((l) => l.completed).length;

  const last14Days = Array.from({ length: 14 }, (_, idx) => {
    const d = new Date();
    d.setDate(d.getDate() - (13 - idx));
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate()
    ).padStart(2, '0')}`;
    const act = stats.activityByDate[key];
    const score = (act?.lessonsCompleted ?? 0) * 3 + (act?.exercisesSolved ?? 0);
    return { key, label: String(d.getDate()).padStart(2, '0'), score };
  });

  return (
    <div className="flex h-full flex-col bg-[#F5F6F8]">
      <header className="sticky top-0 z-10 bg-[#F5F6F8]/95 px-5 pb-3 pt-5 backdrop-blur-sm">
        <div className="flex items-baseline justify-between">
          <div>
            <h1 className="text-[21px] font-bold tracking-tight text-[#18191C]">
              Statistik
            </h1>
            <p className="text-xs text-slate-500">
              Mastery · Lernzeit · Aktivität
            </p>
          </div>
          <button
            type="button"
            onClick={onResetStats}
            className="text-xs font-medium text-slate-400 hover:text-[#18191C]"
          >
            Zurücksetzen
          </button>
        </div>
      </header>

      <div className="flex-1 space-y-4 overflow-y-auto px-5 pb-28 pt-2">
        {/* Einheitliche KPI-Leiste in 1 weißen Monolith-Karte */}
        <div className="ceramic-card grid grid-cols-3 divide-x divide-slate-100 py-3.5 text-center">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-tech text-lg font-bold text-[#18191C]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
              <span>{String(stats.streakDays).padStart(2, '0')}</span>
            </div>
            <div className="mt-0.5 text-[10.5px] font-medium text-slate-500">
              Tage Streak
            </div>
          </div>
          <div>
            <div className="font-mono-tech text-lg font-bold text-[#18191C]">
              {completedCount}/{ALL_LESSONS.length}
            </div>
            <div className="mt-0.5 text-[10.5px] font-medium text-slate-500">
              Lektionen
            </div>
          </div>
          <div>
            <div className="font-mono-tech text-lg font-bold text-[#18191C]">
              {stats.totalMinutes}m
            </div>
            <div className="mt-0.5 text-[10.5px] font-medium text-slate-500">
              Lernzeit
            </div>
          </div>
        </div>

        {/* Kurs-Mastery: ruhige Graphit-Balken */}
        <section className="ceramic-card space-y-3 p-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
            Kurs-Mastery
          </h2>
          {CURRICULUM.map((course) => {
            const lessonIds = Array.from(
              new Set(course.modules.flatMap((m) => m.lessonIds))
            );
            const lessons = lessonIds
              .map((id) => ALL_LESSONS.find((l) => l.id === id))
              .filter((l): l is NonNullable<typeof l> => Boolean(l));
            const avg =
              lessons.length === 0
                ? 0
                : Math.round(
                    lessons.reduce(
                      (acc, l) => acc + getEffectiveMastery(stats.lessons[l.id]),
                      0
                    ) / lessons.length
                  );
            return (
              <div key={course.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#18191C]">{course.shortTitle}</span>
                  <span className="font-mono-tech text-[11px] text-slate-500">{avg}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAECEF]">
                  <div
                    className="h-full rounded-full bg-[#18191C] transition-all duration-500"
                    style={{ width: `${avg}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* Schwächen-Radar: ebenfalls ruhig einheitlich in Graphit */}
        <section className="ceramic-card space-y-3 p-4">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
            Kompetenzen
          </h2>
          {CATEGORY_META.map((cat) => {
            const data = stats.byCategory[cat.key];
            const pct =
              data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
            return (
              <div key={cat.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#18191C]">{cat.label}</span>
                  <span className="font-mono-tech text-[11px] text-slate-500">
                    {data.total > 0 ? `${pct}% (${data.correct}/${data.total})` : 'Offen'}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAECEF]">
                  <div
                    className="h-full rounded-full bg-[#18191C] transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>

        {/* 14-Tage-Aktivität */}
        <section className="ceramic-card p-4">
          <h2 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-400">
            Letzte 14 Tage
          </h2>
          <div className="grid grid-cols-7 gap-1.5">
            {last14Days.map((day) => {
              const cls =
                day.score === 0
                  ? 'bg-[#F4F5F7] text-slate-400'
                  : day.score < 3
                    ? 'bg-slate-300 text-[#18191C]'
                    : 'bg-[#18191C] text-white';
              return (
                <div
                  key={day.key}
                  className={`flex h-9 items-center justify-center rounded-xl font-mono-tech text-[11px] font-semibold ${cls}`}
                >
                  {day.label}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
