import { useEffect, useMemo, useRef, useState } from 'react';
import type { AnimationConfig } from '@/types/animation';
import type {
  ConceptCard,
  DerivationStep,
  ExerciseCard,
  ExerciseCategory,
  Lesson,
  ProblemCard,
  ResolutionCard,
  SummaryCard,
} from '@/types/lesson';
import {
  extractLessonGlossary,
  findGlossaryEntry,
  type GlossaryEntry,
} from '@/content/glossary';
import {
  resolveAlgebraSketch,
  type AlgebraSketchConfig,
} from '@/components/animations/AlgebraSketchStage';
import {
  StickyStage,
  type RoadmapSummary,
} from '@/components/lesson/StickyStage';
import { AnimationStage } from '@/components/animations/AnimationStage';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { KaTeX } from '@/components/math/KaTeX';
import { MathText } from '@/components/math/MathText';
import { GlossarySheet } from '@/components/math/GlossarySheet';
import { ExerciseCardView } from '@/components/cards/ExerciseCardView';
import { CheatSheetView } from '@/components/reference/CheatSheetView';
import { lessonToLabConfig, type LabLaunchConfig } from '@/engine/math/labBridge';

interface LessonPlayerPageProps {
  lesson: Lesson;
  initialMode?: 'cards' | 'cheatsheet';
  completedLessonIds?: string[];
  onOpenLessonById?: (lessonId: string) => void;
  onOpenInLab?: (config: LabLaunchConfig) => void;
  onClose: () => void;
  onExerciseResult: (category: ExerciseCategory, isCorrect: boolean) => void;
  onCompleteLesson: (accuracy: number, minutesSpent: number) => void;
}

type PreplyBlock =
  | { kind: 'problem'; id: string; card: ProblemCard }
  | { kind: 'concept'; id: string; card: ConceptCard; totalConcepts: number }
  | {
      kind: 'derivation-step';
      id: string;
      derivationTitle: string;
      goalLatex: string;
      intro: string;
      prevFormulaLatex: string | null;
      step: DerivationStep;
      stepIndex: number;
      totalSteps: number;
    }
  | { kind: 'resolution'; id: string; card: ResolutionCard }
  | { kind: 'exercise'; id: string; card: ExerciseCard }
  | { kind: 'summary'; id: string; card: SummaryCard };

const TOKEN_DOT_COLORS: Record<string, string> = {
  blue: 'bg-[#4338CA]',
  amber: 'bg-[#F97316]',
  emerald: 'bg-[#0D9488]',
  rose: 'bg-[#E11D48]',
  violet: 'bg-[#4338CA]',
};

export function LessonPlayerPage({
  lesson,
  initialMode = 'cards',
  completedLessonIds = [],
  onOpenLessonById,
  onOpenInLab,
  onClose,
  onExerciseResult,
  onCompleteLesson,
}: LessonPlayerPageProps) {
  const [viewMode, setViewMode] = useState<'flow' | 'cheatsheet'>(
    initialMode === 'cheatsheet' ? 'cheatsheet' : 'flow'
  );
  const [unlockedCount, setUnlockedCount] = useState(1);
  const [highlightsByConcept, setHighlightsByConcept] = useState<
    Record<string, string | null>
  >({});
  const [checkpointAnswers, setCheckpointAnswers] = useState<
    Record<string, string>
  >({});
  const [revealedCheckpoints, setRevealedCheckpoints] = useState<
    Record<string, boolean>
  >({});
  const [solvedExercises, setSolvedExercises] = useState<Record<string, boolean>>(
    {}
  );
  const [exerciseCorrectCount, setExerciseCorrectCount] = useState(0);
  const [exerciseTotalCount, setExerciseTotalCount] = useState(0);
  const [activeGlossaryEntry, setActiveGlossaryEntry] =
    useState<GlossaryEntry | null>(null);

  const blockRefs = useRef<Record<string, HTMLElement | null>>({});
  const startedAtRef = useRef<number>(Date.now());

  const completedSet = useMemo(
    () => new Set(completedLessonIds),
    [completedLessonIds]
  );

  // Werkzeugkiste für die Flow-Bühne oben
  const lessonToolbox = useMemo(() => extractLessonGlossary(lesson), [lesson]);

  // Sequenzielle Preply-Blöcke
  const blocks = useMemo<PreplyBlock[]>(() => {
    const out: PreplyBlock[] = [];
    const totalConcepts = lesson.cards.filter((c) => c.type === 'concept').length;

    for (const c of lesson.cards) {
      if (c.type === 'problem') {
        out.push({ kind: 'problem', id: c.id, card: c });
      } else if (c.type === 'concept') {
        out.push({ kind: 'concept', id: c.id, card: c, totalConcepts });
      } else if (c.type === 'derivation') {
        c.steps.forEach((step, idx) => {
          out.push({
            kind: 'derivation-step',
            id: `${c.id}-${step.id}`,
            derivationTitle: c.title,
            goalLatex: c.goalLatex,
            intro: c.intro,
            prevFormulaLatex: idx > 0 ? c.steps[idx - 1].formulaLatex : null,
            step,
            stepIndex: idx,
            totalSteps: c.steps.length,
          });
        });
      } else if (c.type === 'resolution') {
        out.push({ kind: 'resolution', id: c.id, card: c });
      } else if (c.type === 'exercise') {
        out.push({ kind: 'exercise', id: c.id, card: c });
      } else if (c.type === 'summary') {
        out.push({ kind: 'summary', id: c.id, card: c });
      }
    }
    return out;
  }, [lesson]);

  useEffect(() => {
    setUnlockedCount(1);
    setCheckpointAnswers({});
    setRevealedCheckpoints({});
    setSolvedExercises({});
    setHighlightsByConcept({});
    setActiveGlossaryEntry(null);
    startedAtRef.current = Date.now();
  }, [lesson.id]);

  useEffect(() => {
    if (unlockedCount <= 1) return;
    const newest = blocks[unlockedCount - 1];
    if (!newest) return;
    const timer = window.setTimeout(() => {
      const el = blockRefs.current[newest.id];
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [unlockedCount, blocks]);

  const visibleBlocks = blocks.slice(0, unlockedCount);
  const lastBlock = visibleBlocks[visibleBlocks.length - 1];
  const isInDerivation = lastBlock?.kind === 'derivation-step';

  // Fahrplan-Daten für die Flow-Bühne oben
  const roadmap = useMemo<RoadmapSummary | null>(() => {
    const deriv = lesson.cards.find((c) => c.type === 'derivation');
    if (!deriv || deriv.type !== 'derivation') return null;
    const activeStepIndex =
      lastBlock?.kind === 'derivation-step' ? lastBlock.stepIndex : -1;
    return {
      title: deriv.title,
      goalLatex: deriv.goalLatex,
      intro: deriv.intro,
      stepTitles: deriv.steps.map((s) => s.title),
      activeStepIndex,
    };
  }, [lesson, lastBlock]);

  // Synchronisierte Canvas-Skizze (Option A)
  const latestAnimation = useMemo<AnimationConfig | null>(() => {
    let base: AnimationConfig | null = null;
    for (let i = visibleBlocks.length - 1; i >= 0; i--) {
      const b = visibleBlocks[i];
      if (b.kind === 'derivation-step' && b.step.animation) {
        base = b.step.animation;
        break;
      }
      if (b.kind === 'resolution' && b.card.animation) {
        base = b.card.animation;
        break;
      }
      if (b.kind === 'concept' && b.card.animation) {
        base = b.card.animation;
        break;
      }
      if (b.kind === 'problem' && b.card.animation) {
        base = b.card.animation;
        break;
      }
    }
    if (!base) return null;
    if (lastBlock?.kind === 'derivation-step') {
      return {
        ...base,
        params: {
          ...(base.params ?? {}),
          stage: lastBlock.stepIndex,
          totalSteps: lastBlock.totalSteps,
        },
      };
    }
    return base;
  }, [visibleBlocks, lastBlock]);

  // Synchronisierte Algebra-Skizze (Option A)
  const activeAlgebraSketch = useMemo<AlgebraSketchConfig | null>(() => {
    if (lastBlock?.kind !== 'derivation-step') return null;
    if (lastBlock.step.animation) return null;
    return resolveAlgebraSketch(
      lesson.id,
      lastBlock.stepIndex,
      lastBlock.totalSteps,
      lastBlock.step.title,
      lastBlock.step.ruleTag,
      lastBlock.prevFormulaLatex,
      lastBlock.step.formulaLatex
    );
  }, [lesson.id, lastBlock]);

  const progressPct = (unlockedCount / Math.max(1, blocks.length)) * 100;
  const hasMoreBlocks = unlockedCount < blocks.length;
  const lastBlockNeedsExercise =
    lastBlock?.kind === 'exercise' && !solvedExercises[lastBlock.id];

  const handleUnlockNext = () => {
    if (hasMoreBlocks) {
      setUnlockedCount((c) => Math.min(blocks.length, c + 1));
    }
  };

  const handleFinishLesson = () => {
    const elapsedMin = Math.max(1, (Date.now() - startedAtRef.current) / 60000);
    const accuracy =
      exerciseTotalCount > 0
        ? (exerciseCorrectCount / exerciseTotalCount) * 100
        : 100;
    onCompleteLesson(accuracy, elapsedMin);
    onClose();
  };

  return (
    <div className="flex h-full flex-col bg-[#F5F6F8]">
      {/* Minimalistische Top-Bar (0 Icons) */}
      <header className="shrink-0 bg-[#F5F6F8] px-4 pb-1.5 pt-3">
        <div className="mb-2.5 h-[3px] w-full overflow-hidden rounded-full bg-slate-200/90">
          <div
            className="h-full rounded-full bg-[#18191C] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-slate-500 hover:text-[#18191C]"
          >
            ← Zurück
          </button>

          <div className="truncate text-xs font-semibold text-[#18191C]">
            {lesson.title}
          </div>

          <button
            type="button"
            onClick={() =>
              setViewMode((m) => (m === 'flow' ? 'cheatsheet' : 'flow'))
            }
            className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
              viewMode === 'cheatsheet'
                ? 'bg-[#18191C] text-white'
                : 'bg-white text-slate-600 shadow-2xs'
            }`}
          >
            {viewMode === 'cheatsheet' ? 'Lektion' : 'Spickzettel'}
          </button>
          {onOpenInLab && (
            <button
              type="button"
              onClick={() => onOpenInLab(lessonToLabConfig(lesson))}
              className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#4338CA] shadow-2xs transition-colors hover:bg-indigo-50"
            >
              Labor
            </button>
          )}
        </div>
      </header>

      {viewMode === 'cheatsheet' ? (
        <div className="flex-1 overflow-y-auto p-4">
          <CheatSheetView
            lesson={lesson}
            onStartInteractive={() => setViewMode('flow')}
          />
        </div>
      ) : (
        <>
          {/* Ein-Zeilen-Bühne: Skizze | Werkzeuge | Fahrplan */}
          <StickyStage
            animation={latestAnimation}
            algebraSketch={activeAlgebraSketch}
            activeHighlight={null}
            toolbox={lessonToolbox}
            completedLessonIds={completedSet}
            roadmap={roadmap}
            defaultCollapsed
            autoExpand={isInDerivation}
            onSelectGlossary={setActiveGlossaryEntry}
          />

          {/* Einheitlicher Porzellan-Monolith Feed */}
          <div className="flex-1 overflow-y-auto px-4 pb-24 pt-4">
            <div className="space-y-5">
              {visibleBlocks.map((block, bIdx) => {
                const isLatest = bIdx === visibleBlocks.length - 1;

                return (
                  <article
                    key={block.id}
                    ref={(el) => {
                      blockRefs.current[block.id] = el;
                    }}
                    className="animate-card-enter scroll-mt-3 space-y-3"
                  >
                    {/* BLOCK: Einstiegsproblem */}
                    {block.kind === 'problem' && (
                      <>
                        <AnimationStage config={block.card.animation} />
                        <div className="ceramic-card space-y-3 p-4">
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                            <span>{block.card.badge}</span>
                          </div>
                          <h2 className="text-[17px] font-semibold leading-snug tracking-tight text-[#18191C]">
                            <MathText text={block.card.title} />
                          </h2>
                          {block.card.applications && block.card.applications.length > 0 && (
                            <div className="space-y-2.5 border-t border-slate-100 pt-3">
                              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                                <span>Wozu braucht man das?</span>
                              </div>
                              <div className="space-y-2">
                                {block.card.applications.map((app, i) => (
                                  <div key={i} className="space-y-0.5">
                                    <div className="text-[13px] font-semibold text-[#18191C]">
                                      {app.domain}
                                    </div>
                                    <p className="text-[14px] leading-relaxed text-slate-600">
                                      <MathText text={app.concreteUse} />
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                          <p className="border-t border-slate-100 pt-3 text-[14px] leading-relaxed text-slate-600">
                            <MathText text={block.card.story} />
                          </p>
                          <div className="border-t border-slate-100 pt-3 text-[14px] font-medium leading-relaxed text-[#18191C]">
                            <MathText text={block.card.question} />
                          </div>
                        </div>
                      </>
                    )}

                    {/* BLOCK: Konzept (1 ruhige weiße Karte inkl. Formel-Mulde & optionaler Signatur) */}
                    {block.kind === 'concept' && (() => {
                      const hl = highlightsByConcept[block.id] ?? null;
                      const activeToken = block.card.tokenLinks?.find(
                        (t) => t.highlightKey === hl
                      );
                      return (
                        <>
                          {block.card.animation && (
                            <AnimationStage
                              config={block.card.animation}
                              activeHighlight={hl}
                            />
                          )}
                          <div className="ceramic-card space-y-3 p-4">
                            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA]" />
                              <span>
                                Konzept {block.card.conceptIndex} von{' '}
                                {block.totalConcepts}
                              </span>
                            </div>

                            <h3 className="text-base font-semibold text-[#18191C]">
                              <MathText text={block.card.title} />
                            </h3>

                            <p className="text-[14px] leading-relaxed text-slate-600">
                              <MathText text={block.card.explanation} />
                            </p>

                            {/* Einheitliche #F4F5F7 Formel-Mulde */}
                            <div className="rounded-2xl bg-[#F4F5F7] px-3 py-3">
                              <FitKaTeX latex={block.card.formulaLatex} />
                            </div>

                            {/* Interaktive Symbol-Chips (schlicht, direkt auf Weiß) */}
                            {block.card.tokenLinks &&
                              block.card.tokenLinks.length > 0 && (
                                <div className="space-y-2">
                                  <div className="flex flex-wrap gap-1.5">
                                    {block.card.tokenLinks.map((token) => {
                                      const isSelected = hl === token.highlightKey;
                                      return (
                                        <button
                                          key={token.id}
                                          type="button"
                                          onClick={() =>
                                            setHighlightsByConcept((prev) => ({
                                              ...prev,
                                              [block.id]: isSelected
                                                ? null
                                                : token.highlightKey,
                                            }))
                                          }
                                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all active:scale-95 ${
                                            isSelected
                                              ? 'bg-[#18191C] text-white'
                                              : 'bg-[#F4F5F7] text-[#18191C] hover:bg-slate-200/80'
                                          }`}
                                        >
                                          <span
                                            className={`h-1.5 w-1.5 rounded-full ${
                                              isSelected
                                                ? 'bg-[#F97316]'
                                                : TOKEN_DOT_COLORS[token.color] ??
                                                  'bg-[#4338CA]'
                                            }`}
                                          />
                                          <KaTeX latex={token.latex} />
                                        </button>
                                      );
                                    })}
                                  </div>
                                  {activeToken && (
                                    <p className="animate-step-in text-[13px] leading-relaxed text-slate-600">
                                      <MathText text={activeToken.meaning} />
                                    </p>
                                  )}
                                </div>
                              )}

                            {/* Voraussetzungen: antippbare Glossar-Begriffe als ruhige Porzellan-Kapsel */}
                            {block.card.prerequisites &&
                              block.card.prerequisites.length > 0 && (
                                <div className="flex flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2.5 text-[11.5px] text-slate-500">
                                  <span className="mr-1 font-medium text-slate-400">
                                    Voraussetzung:
                                  </span>
                                  {block.card.prerequisites.map((pre) => {
                                    const glossaryHit = findGlossaryEntry(pre);
                                    if (glossaryHit) {
                                      return (
                                        <button
                                          key={pre}
                                          type="button"
                                          onClick={() =>
                                            setActiveGlossaryEntry(glossaryHit)
                                          }
                                          className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F7] px-2.5 py-0.5 font-medium text-[#18191C] transition-colors hover:bg-slate-200/80 active:scale-95"
                                        >
                                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                                          <MathText text={pre} />
                                        </button>
                                      );
                                    }
                                    return (
                                      <span key={pre} className="px-1">
                                        <MathText text={pre} />
                                      </span>
                                    );
                                  })}
                                </div>
                              )}

                            {/* Optionale Erkennungs-Signatur sauber per Haarlinie integriert */}
                            {block.card.patternSignature && (
                              <div className="space-y-2.5 border-t border-slate-100 pt-3">
                                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                                  <span>Wann dieses Werkzeug?</span>
                                </div>
                                <ul className="space-y-1 text-[13.5px] leading-relaxed text-slate-600">
                                  {block.card.patternSignature.clues.map(
                                    (clue) => (
                                      <li key={clue}>
                                        · <MathText text={clue} />
                                      </li>
                                    )
                                  )}
                                </ul>
                                <div className="rounded-2xl bg-[#F4F5F7] px-3 py-2.5">
                                  <FitKaTeX
                                    latex={
                                      block.card.patternSignature.firstMoveLatex
                                    }
                                  />
                                </div>
                                <p className="text-[12.5px] leading-relaxed text-slate-500">
                                  <span className="font-semibold text-[#E11D48]">
                                    Achtung:{' '}
                                  </span>
                                  <MathText
                                    text={block.card.patternSignature.warning}
                                  />
                                </p>
                              </div>
                            )}
                          </div>
                        </>
                      );
                    })()}

                    {/* BLOCK: Einheitlicher Porzellan-Herleitungsschritt */}
                    {block.kind === 'derivation-step' && (() => {
                      const chosenOpt = checkpointAnswers[block.id];
                      const cpCorrect =
                        block.step.checkpoint &&
                        chosenOpt === block.step.checkpoint.correctOptionId;
                      const isStepRevealed =
                        !block.step.checkpoint ||
                        Boolean(cpCorrect) ||
                        Boolean(revealedCheckpoints[block.id]);
                      const tagGlossary = findGlossaryEntry(block.step.ruleTag);

                      return (
                        <div className="space-y-3">
                          {/* Pre-Reveal Checkpoint (dieselbe weiße Porzellan-Karte!) */}
                          {block.step.checkpoint && (
                            <div className="ceramic-card space-y-3 p-4">
                              <div className="flex items-center justify-between gap-2 text-[11px]">
                                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-500">
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                                  <span>
                                    Denk-Check · Schritt {block.stepIndex + 1}
                                  </span>
                                </span>
                                {!isStepRevealed && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRevealedCheckpoints((prev) => ({
                                        ...prev,
                                        [block.id]: true,
                                      }))
                                    }
                                    className="font-medium text-slate-400 hover:text-[#18191C]"
                                  >
                                    Direkt zeigen
                                  </button>
                                )}
                              </div>
                              <p className="text-[14px] font-medium leading-relaxed text-[#18191C]">
                                <MathText text={block.step.checkpoint.prompt} />
                              </p>
                              <div className="grid gap-1.5">
                                {block.step.checkpoint.options.map((opt) => {
                                  const selected = chosenOpt === opt.id;
                                  const isRight =
                                    opt.id ===
                                    block.step.checkpoint?.correctOptionId;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() =>
                                        setCheckpointAnswers((prev) => ({
                                          ...prev,
                                          [block.id]: opt.id,
                                        }))
                                      }
                                      className={`rounded-2xl px-3.5 py-2.5 text-left text-[13.5px] font-medium transition-all ${
                                        selected
                                          ? isRight
                                            ? 'bg-[#0D9488] text-white'
                                            : 'bg-rose-50 text-rose-700 ring-1 ring-rose-300'
                                          : 'bg-[#F4F5F7] text-[#18191C] hover:bg-slate-200/75'
                                      }`}
                                    >
                                      {opt.labelLatex ? (
                                        <KaTeX latex={opt.labelLatex} />
                                      ) : (
                                        <MathText text={opt.labelText ?? ''} />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                              {cpCorrect && (
                                <p className="text-[13px] font-medium text-[#0D9488]">
                                  <MathText
                                    text={block.step.checkpoint.explanation}
                                  />
                                </p>
                              )}
                            </div>
                          )}

                          {/* Haupt-Herleitungskarte: 1 weiße Fläche + 1 #F4F5F7 Formel-Mulde + Text auf Weiß */}
                          {isStepRevealed && (
                            <div className="animate-step-in ceramic-card space-y-3 p-4">
                              {/* Ruhige Kopfzeile (0 Icons) */}
                              <div className="flex items-baseline justify-between gap-3">
                                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#4338CA]" />
                                  <span>
                                    {String(block.stepIndex + 1).padStart(
                                      2,
                                      '0'
                                    )}
                                    /{String(block.totalSteps).padStart(2, '0')}
                                  </span>
                                </span>

                                {tagGlossary ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setActiveGlossaryEntry(tagGlossary)
                                    }
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F7] px-2.5 py-0.5 text-[11px] font-medium text-[#18191C] transition-colors hover:bg-slate-200/80 active:scale-95"
                                  >
                                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#F97316]" />
                                    <MathText text={block.step.ruleTag} />
                                  </button>
                                ) : (
                                  <span className="text-right text-[11px] font-medium text-slate-400">
                                    <MathText text={block.step.ruleTag} />
                                  </span>
                                )}
                              </div>

                              <h3 className="text-[15px] font-semibold leading-snug text-[#18191C]">
                                <MathText text={block.step.title} />
                              </h3>

                              {/* Einheitliche #F4F5F7 Formel-Mulde (Vorher → Haarlinie → Neu) */}
                              <div className="space-y-2 rounded-2xl bg-[#F4F5F7] px-3 py-3">
                                {block.prevFormulaLatex && (
                                  <>
                                    <div className="opacity-55">
                                      <FitKaTeX latex={block.prevFormulaLatex} />
                                    </div>
                                    <div className="border-t border-slate-200/90" />
                                  </>
                                )}
                                <FitKaTeX latex={block.step.formulaLatex} />
                              </div>

                              {/* Erklärung direkt auf Weiß (keine graue Box-in-Box!) */}
                              <p className="text-[13.5px] leading-relaxed text-slate-600">
                                <MathText text={block.step.whyDetail} />
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })()}

                    {/* BLOCK: Auflösung (1 weiße Karte + 1 #F4F5F7 Mulde) */}
                    {block.kind === 'resolution' && (
                      <>
                        <AnimationStage config={block.card.animation} />
                        <div className="ceramic-card space-y-3 p-4">
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                            <span>Einstiegsproblem gelöst</span>
                          </div>
                          <h2 className="text-base font-semibold text-[#18191C]">
                            <MathText text={block.card.title} />
                          </h2>
                          <div className="space-y-2 rounded-2xl bg-[#F4F5F7] px-3 py-3">
                            {block.card.solutionStepsLatex.map((eq, i) => (
                              <FitKaTeX key={i} latex={eq} />
                            ))}
                          </div>
                          <p className="text-[14px] font-medium leading-relaxed text-[#18191C]">
                            <MathText text={block.card.finalAnswer} />
                          </p>
                          <p className="border-t border-slate-100 pt-2.5 text-[13.5px] leading-relaxed text-slate-600">
                            <MathText text={block.card.takeaway} />
                          </p>
                        </div>
                      </>
                    )}

                    {/* BLOCK: Übung */}
                    {block.kind === 'exercise' && (
                      <ExerciseCardView
                        card={block.card}
                        onEvaluated={(ok) => {
                          setExerciseTotalCount((t) => t + 1);
                          if (ok) setExerciseCorrectCount((c) => c + 1);
                          setSolvedExercises((prev) => ({
                            ...prev,
                            [block.id]: true,
                          }));
                          onExerciseResult(block.card.category, ok);
                        }}
                      />
                    )}

                    {/* BLOCK: Abschluss (1 reine weiße Karte, Haarlinie statt rosa Box) */}
                    {block.kind === 'summary' && (
                      <div className="ceramic-card space-y-3 p-4">
                        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                          <span>Merksätze</span>
                        </div>
                        <ul className="space-y-2 text-[14px] leading-relaxed text-[#18191C]">
                          {block.card.keyTakeaways.map((t, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-slate-400">·</span>
                              <span>
                                <MathText text={t} />
                              </span>
                            </li>
                          ))}
                        </ul>

                        <div className="space-y-1.5 border-t border-slate-100 pt-3">
                          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                            <span>Stolperfalle</span>
                          </div>
                          <p className="text-[13.5px] leading-relaxed text-slate-600">
                            <MathText text={block.card.pitfallWarning} />
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Weiter-Button */}
                    {isLatest && (
                      <div className="pt-1">
                        {hasMoreBlocks ? (
                          <button
                            type="button"
                            disabled={lastBlockNeedsExercise}
                            onClick={handleUnlockNext}
                            className="ceramic-btn-primary flex h-[48px] w-full items-center justify-center text-sm font-semibold disabled:opacity-35"
                          >
                            {lastBlockNeedsExercise
                              ? 'Löse zuerst die Aufgabe oben'
                              : 'Weiter'}
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={handleFinishLesson}
                            className="ceramic-btn-primary flex h-[50px] w-full items-center justify-center text-sm font-semibold"
                          >
                            Lektion abschließen
                          </button>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* 1-Tap Glossar Bottom-Sheet */}
      <GlossarySheet
        entry={activeGlossaryEntry}
        onClose={() => setActiveGlossaryEntry(null)}
        onOpenRelatedLesson={onOpenLessonById}
      />
    </div>
  );
}
