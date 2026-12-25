import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  ALL_LESSONS,
  CURRICULUM,
  JOURNEY_STAGES,
  getLessonById,
  subLessonToLesson,
} from '@/content';
import type { CourseId, Lesson, MatheSternBlock } from '@/types/lesson';
import type { JourneyTrack } from '@/content/journey';
import type { UserStatsState } from '@/types/stats';
import { getEffectiveMastery } from '@/store/progressStore';
import { MathText } from '@/components/math/MathText';
import { CapsuleBar } from '@/components/ui/CapsuleBar';

interface LearnPageProps {
  selectedCourse: CourseId;
  onSelectCourse: (courseId: CourseId) => void;
  stats: UserStatsState;
  onOpenLesson: (lesson: Lesson, mode?: 'cards' | 'cheatsheet') => void;
}

const MODE_STORAGE_KEY = 'integram_learn_mode_v1';
const FILTER_STORAGE_KEY = 'integram_topic_filter_v1';

type TopicFilter = 'all' | 'mathe-stern' | 'analysis' | 'techniques' | 'geo-linalg' | 'stochastik';

const MAIN_FILTERS: { id: TopicFilter; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'mathe-stern', label: 'Mathe* (HHG)' },
  { id: 'analysis', label: 'Analysis' },
  { id: 'techniques', label: 'Techniken' },
  { id: 'geo-linalg', label: 'Geo & LinAlg' },
  { id: 'stochastik', label: 'Stochastik*' },
];

const MATHE_STERN_BLOCKS: { id: 'all' | MatheSternBlock; label: string; title: string }[] = [
  { id: 'all', label: 'Alle MA*', title: 'Alle Mathe*-Blöcke' },
  { id: 'maE', label: 'maE', title: 'maE · Erweiterungskurs (1. Sem.)' },
  { id: 'MA-1+', label: 'MA-1+', title: 'MA-1+ · Analysis I (1. Sem.)' },
  { id: 'MA-2+', label: 'MA-2+', title: 'MA-2+ · Analysis II & Stochastik I (2. Sem.)' },
  { id: 'MA-3+', label: 'MA-3+', title: 'MA-3+ · LinAlg & Geometrie (3. Sem.)' },
  { id: 'MA-4+', label: 'MA-4+', title: 'MA-4+ · Stochastik II & Statistik (4. Sem.)' },
];

const ANALYSIS_SUBS: { id: 'all' | CourseId; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'mae', label: 'maE' },
  { id: 'precalc', label: 'Precalc' },
  { id: 'calc1', label: 'Calc 1' },
  { id: 'calc2', label: 'Calc 2' },
  { id: 'calc3', label: 'Calc 3' },
];

const TECH_SUBS: { id: 'all' | CourseId; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'tech1', label: 'Tech 1' },
  { id: 'tech2', label: 'Tech 2' },
  { id: 'tech3', label: 'Tech 3' },
];

const GEO_SUBS: { id: 'all' | CourseId; label: string }[] = [
  { id: 'all', label: 'Alle' },
  { id: 'geometry', label: 'Geometrie' },
  { id: 'linalg', label: 'Vektoren & Matrizen' },
];

function loadLearnMode(): 'journey' | 'courses' {
  try {
    const raw = localStorage.getItem(MODE_STORAGE_KEY);
    return raw === 'journey' ? 'journey' : 'courses';
  } catch {
    return 'courses';
  }
}

function loadTopicFilter(): TopicFilter {
  try {
    const raw = localStorage.getItem(FILTER_STORAGE_KEY);
    if (
      raw === 'all' ||
      raw === 'mathe-stern' ||
      raw === 'analysis' ||
      raw === 'techniques' ||
      raw === 'geo-linalg' ||
      raw === 'stochastik'
    ) {
      return raw;
    }
    return 'all';
  } catch {
    return 'all';
  }
}

interface TopicSection {
  id: string;
  title: string;
  lessons: Lesson[];
}

export function LearnPage({
  onSelectCourse,
  stats,
  onOpenLesson,
}: LearnPageProps) {
  const [learnMode, setLearnMode] = useState<'journey' | 'courses'>(loadLearnMode);
  const [topicFilter, setTopicFilter] = useState<TopicFilter>(loadTopicFilter);
  const [subFilter, setSubFilter] = useState<string>('all');
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [journeyTrack, setJourneyTrack] = useState<JourneyTrack>('mathe-stern');
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);

  const switchLearnMode = (mode: 'journey' | 'courses') => {
    setLearnMode(mode);
    try {
      localStorage.setItem(MODE_STORAGE_KEY, mode);
    } catch {
      // Ignore storage errors
    }
  };

  const switchTopicFilter = (next: TopicFilter) => {
    setTopicFilter(next);
    setSubFilter('all');
    try {
      localStorage.setItem(FILTER_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
    if (next === 'mathe-stern') onSelectCourse('mae');
    else if (next === 'analysis') onSelectCourse('calc1');
    else if (next === 'techniques') onSelectCourse('tech1');
    else if (next === 'geo-linalg') onSelectCourse('linalg');
    else if (next === 'stochastik') onSelectCourse('stochastik');
  };

  const handleTileClick = (lesson: Lesson) => {
    if (lesson.subLessons && lesson.subLessons.length > 0) {
      setExpandedLessonId((cur) => (cur === lesson.id ? null : lesson.id));
    } else {
      onOpenLesson(lesson, 'cards');
    }
  };

  const launchNextForLesson = (lesson: Lesson) => {
    if (lesson.subLessons && lesson.subLessons.length > 0) {
      const nextSub =
        lesson.subLessons.find((s) => !stats.lessons[s.id]?.completed) ??
        lesson.subLessons[0];
      onOpenLesson(subLessonToLesson(lesson, nextSub), 'cards');
    } else {
      onOpenLesson(lesson, 'cards');
    }
  };

  const renderSubLessonsList = (lesson: Lesson) => {
    if (!lesson.subLessons || expandedLessonId !== lesson.id) return null;
    const nextSubId =
      lesson.subLessons.find((s) => !stats.lessons[s.id]?.completed)?.id ??
      lesson.subLessons[0].id;

    return (
      <div className="border-t border-slate-100 bg-[#FAFBFD] px-4 py-1">
        <div className="divide-y divide-slate-100">
          {lesson.subLessons.map((sub) => {
            const subDone = Boolean(stats.lessons[sub.id]?.completed);
            const isNextSub = sub.id === nextSubId && !subDone;
            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => onOpenLesson(subLessonToLesson(lesson, sub), 'cards')}
                className="flex w-full items-center gap-3 py-2.5 text-left transition-opacity active:opacity-60"
              >
                <span
                  className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                    subDone
                      ? 'bg-[#0D9488]'
                      : isNextSub
                        ? 'bg-[#F97316]'
                        : 'bg-slate-300'
                  }`}
                />
                <span
                  className={`min-w-0 flex-1 truncate text-[13px] ${
                    isNextSub
                      ? 'font-semibold text-[#18191C]'
                      : 'font-medium text-slate-600'
                  }`}
                >
                  <MathText text={sub.title} />
                </span>
                <span className="shrink-0 font-mono-tech text-[10px] text-slate-400">
                  {sub.estimatedMinutes}m
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  // Build filtered sections from the single unified topic pool
  const filteredSections = useMemo<TopicSection[]>(() => {
    const q = searchQuery.trim().toLowerCase();
    const filterList = (list: Lesson[]) =>
      list.filter((l) => {
        if (onlyOpen && stats.lessons[l.id]?.completed) return false;
        if (!q) return true;
        return (
          l.title.toLowerCase().includes(q) ||
          l.subtitle.toLowerCase().includes(q) ||
          l.concepts.some((c) => c.toLowerCase().includes(q)) ||
          l.keywords.some((k) => k.toLowerCase().includes(q))
        );
      });

    if (topicFilter === 'mathe-stern') {
      const blocksToShow: MatheSternBlock[] =
        subFilter === 'all'
          ? ['maE', 'MA-1+', 'MA-2+', 'MA-3+', 'MA-4+']
          : [subFilter as MatheSternBlock];

      return blocksToShow
        .map((block) => {
          const meta = MATHE_STERN_BLOCKS.find((b) => b.id === block);
          const stage = JOURNEY_STAGES.find(
            (s) => s.track === 'mathe-stern' && s.title.startsWith(block)
          );
          let lessons: Lesson[];
          if (stage) {
            lessons = stage.lessonIds
              .map((id) => getLessonById(id))
              .filter((l): l is Lesson => Boolean(l));
          } else {
            lessons = ALL_LESSONS.filter((l) =>
              l.matheSternBlocks?.includes(block)
            );
          }
          return {
            id: `ms-${block}`,
            title: meta?.title ?? block,
            lessons: filterList(lessons),
          };
        })
        .filter((sec) => sec.lessons.length > 0);
    }

    const allowedCourses: CourseId[] =
      topicFilter === 'all'
        ? ['mae', 'precalc', 'calc1', 'calc2', 'calc3', 'geometry', 'linalg', 'stochastik', 'tech1', 'tech2', 'tech3']
        : topicFilter === 'analysis'
          ? subFilter === 'all'
            ? ['mae', 'precalc', 'calc1', 'calc2', 'calc3']
            : [subFilter as CourseId]
          : topicFilter === 'techniques'
            ? subFilter === 'all'
              ? ['tech1', 'tech2', 'tech3']
              : [subFilter as CourseId]
            : topicFilter === 'stochastik'
              ? ['stochastik']
              : subFilter === 'all'
                ? ['geometry', 'linalg']
                : [subFilter as CourseId];

    const sections: TopicSection[] = [];
    for (const cid of allowedCourses) {
      const course = CURRICULUM.find((c) => c.id === cid);
      if (!course) continue;
      for (const mod of course.modules) {
        const lessons = filterList(
          mod.lessonIds
            .map((id) => getLessonById(id))
            .filter((l): l is Lesson => Boolean(l))
        );
        if (lessons.length > 0) {
          sections.push({
            id: mod.id,
            title:
              allowedCourses.length > 1
                ? `${course.shortTitle} · ${mod.title}`
                : mod.title,
            lessons,
          });
        }
      }
    }
    return sections;
  }, [topicFilter, subFilter, onlyOpen, searchQuery, stats.lessons]);

  const flatFilteredLessons = useMemo(
    () => filteredSections.flatMap((s) => s.lessons),
    [filteredSections]
  );

  const recommendedLessonId =
    flatFilteredLessons.find((l) => !stats.lessons[l.id]?.completed)?.id ??
    flatFilteredLessons[0]?.id;

  // Journey mode data
  const visibleJourneyStages = useMemo(
    () =>
      JOURNEY_STAGES.filter(
        (stage) => (stage.track ?? 'analysis') === journeyTrack
      ),
    [journeyTrack]
  );

  const journeyFlat = useMemo(() => {
    const list: { stationNum: number; stageOrder: number; lesson: Lesson }[] = [];
    let counter = 1;
    for (const stage of visibleJourneyStages) {
      for (const id of stage.lessonIds) {
        const lesson = getLessonById(id);
        if (lesson) {
          list.push({ stationNum: counter, stageOrder: stage.order, lesson });
          counter += 1;
        }
      }
    }
    return list;
  }, [visibleJourneyStages]);

  const journeyCompletedCount = journeyFlat.filter(
    (item) => Boolean(stats.lessons[item.lesson.id]?.completed)
  ).length;
  const journeyTotal = journeyFlat.length;
  const journeyPercent =
    journeyTotal === 0 ? 0 : Math.round((journeyCompletedCount / journeyTotal) * 100);

  const nextJourneyItem =
    journeyFlat.find((item) => !stats.lessons[item.lesson.id]?.completed) ??
    journeyFlat[0];

  const activeSubChips =
    topicFilter === 'mathe-stern'
      ? MATHE_STERN_BLOCKS
      : topicFilter === 'analysis'
        ? ANALYSIS_SUBS
        : topicFilter === 'techniques'
          ? TECH_SUBS
          : topicFilter === 'geo-linalg'
            ? GEO_SUBS
            : null;

  return (
    <div className="flex h-full flex-col bg-[#F5F6F8]">
      {/* Ruhiger Monochrom-Header */}
      <header className="sticky top-0 z-10 bg-[#F5F6F8]/95 px-5 pb-3 pt-5 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h1 className="text-[21px] font-bold tracking-tight text-[#18191C]">
              Integram
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {learnMode === 'courses' && (
              <button
                type="button"
                aria-label="Themen suchen"
                onClick={() => {
                  setSearchOpen((v) => !v);
                  if (searchOpen) setSearchQuery('');
                }}
                className={`flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                  searchOpen || searchQuery
                    ? 'bg-[#18191C] text-white'
                    : 'bg-[#E8EAEE] text-slate-600 hover:text-[#18191C]'
                }`}
              >
                {searchOpen ? <X className="h-3.5 w-3.5" /> : <Search className="h-3.5 w-3.5" />}
              </button>
            )}
            <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => switchLearnMode('courses')}
                className={`rounded-full px-3 py-1 transition-all ${
                  learnMode === 'courses'
                    ? 'bg-white text-[#18191C] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Themen
              </button>
              <button
                type="button"
                onClick={() => switchLearnMode('journey')}
                className={`rounded-full px-3 py-1 transition-all ${
                  learnMode === 'journey'
                    ? 'bg-white text-[#18191C] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Reise
              </button>
            </div>
          </div>
        </div>

        {learnMode === 'courses' && searchOpen && (
          <div className="mt-2.5 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-2xs ring-1 ring-slate-200/80">
            <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Suche z. B. Bolzano, Cauchy, Bayes, Gauß…"
              className="w-full bg-transparent text-xs text-[#18191C] placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {learnMode === 'courses' ? (
          <div className="mt-3 space-y-2">
            <CapsuleBar
              options={MAIN_FILTERS}
              value={topicFilter}
              onChange={switchTopicFilter}
              size="md"
            />

            {activeSubChips ? (
              <CapsuleBar
                options={activeSubChips}
                value={subFilter}
                onChange={setSubFilter}
                size="sm"
              />
            ) : (
              <div className="flex items-center justify-between px-1 text-[11px] text-slate-500">
                <span className="font-mono-tech">
                  {flatFilteredLessons.length} Themen verfügbar
                </span>
                <button
                  type="button"
                  onClick={() => setOnlyOpen((v) => !v)}
                  className={`rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold transition-all ${
                    onlyOpen
                      ? 'bg-[#18191C] text-white'
                      : 'bg-white text-slate-500 ring-1 ring-slate-200/80'
                  }`}
                >
                  {onlyOpen ? 'Nur offene ✓' : 'Nur offene'}
                </button>
              </div>
            )}
          </div>
        ) : (
          <CapsuleBar
            className="mt-3"
            layout="equal"
            size="md"
            options={[
              { id: 'mathe-stern', label: 'Mathe* (HHG)' },
              { id: 'analysis', label: 'Analysis' },
              { id: 'geo-linalg', label: 'Geo & LinAlg' },
            ]}
            value={journeyTrack}
            onChange={(v) => setJourneyTrack(v as JourneyTrack)}
          />
        )}
      </header>

      <div className="relative flex-1 overflow-y-auto px-5 pb-28 pt-2">
        {learnMode === 'journey' ? (
          <div className="space-y-6">
            {nextJourneyItem && (
              <div className="ceramic-card space-y-3 p-4">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="inline-flex items-center gap-1.5 text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                    <span>
                      Reise · {journeyCompletedCount} von {journeyTotal}
                    </span>
                  </span>
                  <span className="font-mono-tech text-[#18191C]">
                    {journeyPercent}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#EAECEF]">
                  <div
                    className="h-full rounded-full bg-[#18191C] transition-all duration-500"
                    style={{ width: `${Math.max(journeyPercent, 2)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between gap-3 pt-0.5">
                  <div className="min-w-0 flex-1 truncate text-sm font-semibold text-[#18191C]">
                    <MathText text={nextJourneyItem.lesson.title} />
                  </div>
                  <button
                    type="button"
                    onClick={() => launchNextForLesson(nextJourneyItem.lesson)}
                    className="ceramic-btn-primary shrink-0 px-4 py-2 text-xs font-semibold"
                  >
                    Weiter
                  </button>
                </div>
              </div>
            )}

            {visibleJourneyStages.map((stage) => {
              const stageItems = journeyFlat.filter(
                (item) => item.stageOrder === stage.order
              );
              const stageDone = stageItems.filter((item) =>
                Boolean(stats.lessons[item.lesson.id]?.completed)
              ).length;

              return (
                <section key={stage.id}>
                  <div className="mb-2 flex items-baseline justify-between px-1">
                    <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                      {String(stage.order).padStart(2, '0')} · {stage.title}
                    </h2>
                    <span className="font-mono-tech text-[10px] text-slate-400">
                      {stageDone}/{stageItems.length}
                    </span>
                  </div>

                  <div className="ceramic-card divide-y divide-slate-100 overflow-hidden">
                    {stageItems.map(({ stationNum, lesson }) => {
                      const prog = stats.lessons[lesson.id];
                      const mastery = getEffectiveMastery(prog);
                      const isCompleted = Boolean(prog?.completed);
                      const isCurrent = nextJourneyItem?.lesson.id === lesson.id;
                      const num = String(stationNum).padStart(2, '0');
                      const hasSubs = Boolean(
                        lesson.subLessons && lesson.subLessons.length > 0
                      );
                      const subsDone = hasSubs
                        ? lesson.subLessons!.filter((s) =>
                            Boolean(stats.lessons[s.id]?.completed)
                          ).length
                        : 0;
                      const isExpanded = expandedLessonId === lesson.id;

                      return (
                        <div key={lesson.id}>
                          <button
                            type="button"
                            onClick={() => handleTileClick(lesson)}
                            className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-50/60 active:bg-slate-100/60"
                          >
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                isCompleted
                                  ? 'bg-[#0D9488]'
                                  : isCurrent
                                    ? 'bg-[#F97316]'
                                    : 'bg-slate-300'
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="text-[14.5px] font-semibold tracking-tight text-[#18191C]">
                                <MathText text={lesson.title} />
                              </div>
                              <div className="mt-0.5 truncate text-xs text-slate-500">
                                {num} · <MathText text={lesson.concepts[0]} />
                              </div>
                            </div>
                            <span className="shrink-0 font-mono-tech text-[11px] font-medium text-slate-400">
                              {hasSubs
                                ? `${subsDone}/${lesson.subLessons!.length} ${isExpanded ? '−' : '+'}`
                                : isCompleted
                                  ? `${mastery}%`
                                  : isCurrent
                                    ? 'Jetzt'
                                    : `${lesson.estimatedMinutes}m`}
                            </span>
                          </button>
                          {renderSubLessonsList(lesson)}
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          /* Einheitliche Themenmenge mit aktivem Filter */
          <div className="space-y-6">
            {filteredSections.map((sec, secIdx) => (
              <section key={sec.id}>
                <div className="mb-2 flex items-baseline justify-between px-1">
                  <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-slate-500">
                    {String(secIdx + 1).padStart(2, '0')} · {sec.title}
                  </h2>
                  <span className="font-mono-tech text-[10px] text-slate-400">
                    {sec.lessons.length}
                  </span>
                </div>

                <div className="ceramic-card divide-y divide-slate-100 overflow-hidden">
                  {sec.lessons.map((lesson) => {
                    const globalIdx = flatFilteredLessons.findIndex(
                      (l) => l.id === lesson.id
                    );
                    const prog = stats.lessons[lesson.id];
                    const mastery = getEffectiveMastery(prog);
                    const isCompleted = Boolean(prog?.completed);
                    const isRecommended = lesson.id === recommendedLessonId;
                    const num = String(globalIdx + 1).padStart(2, '0');
                    const hasSubs = Boolean(
                      lesson.subLessons && lesson.subLessons.length > 0
                    );
                    const subsDone = hasSubs
                      ? lesson.subLessons!.filter((s) =>
                          Boolean(stats.lessons[s.id]?.completed)
                        ).length
                      : 0;
                    const isExpanded = expandedLessonId === lesson.id;

                    return (
                      <div key={`${sec.id}-${lesson.id}`}>
                        <button
                          type="button"
                          onClick={() => handleTileClick(lesson)}
                          className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-50/60 active:bg-slate-100/60"
                        >
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isCompleted
                                ? 'bg-[#0D9488]'
                                : isRecommended
                                  ? 'bg-[#F97316]'
                                  : 'bg-slate-300'
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-[14.5px] font-semibold tracking-tight text-[#18191C]">
                              <MathText text={lesson.title} />
                            </div>
                            <div className="mt-0.5 truncate text-xs text-slate-500">
                              {num} · <MathText text={lesson.concepts[0]} />
                            </div>
                          </div>
                          <span
                            className={`shrink-0 font-mono-tech text-[11px] font-medium ${
                              isRecommended && !isCompleted && !hasSubs
                                ? 'font-semibold text-[#F97316]'
                                : isCompleted
                                  ? 'text-[#0D9488]'
                                  : 'text-slate-400'
                            }`}
                          >
                            {hasSubs
                              ? `${subsDone}/${lesson.subLessons!.length} ${isExpanded ? '−' : '+'}`
                              : isCompleted
                                ? `${mastery}%`
                                : isRecommended
                                  ? 'Start'
                                  : `${lesson.estimatedMinutes}m`}
                          </span>
                        </button>
                        {renderSubLessonsList(lesson)}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
