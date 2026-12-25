import { useMemo, useState } from 'react';
import { ALL_LESSONS, getLessonById } from '@/content';
import { TECHNIQUE_RADAR_POOL } from '@/content/techniques/radarPool';
import { PROOF_CHECK_POOL } from '@/content/mae/proofCheckPool';
import type { ExerciseCard, ExerciseCategory, Lesson } from '@/types/lesson';
import { TECHNIQUE_LABELS, type TechniqueId } from '@/types/radar';
import type { UserStatsState } from '@/types/stats';
import { getEffectiveMastery } from '@/store/progressStore';
import { ExerciseCardView } from '@/components/cards/ExerciseCardView';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { KaTeX } from '@/components/math/KaTeX';
import { MathText } from '@/components/math/MathText';
import { radarItemToLabConfig, type LabLaunchConfig } from '@/engine/math/labBridge';

interface PracticePageProps {
  stats: UserStatsState;
  onExerciseResult: (category: ExerciseCategory, isCorrect: boolean) => void;
  onOpenLesson: (lesson: Lesson, mode?: 'cards' | 'cheatsheet') => void;
  onOpenInLab?: (config: LabLaunchConfig) => void;
}

export function PracticePage({
  stats,
  onExerciseResult,
  onOpenLesson,
  onOpenInLab,
}: PracticePageProps) {
  const [mode, setMode] = useState<'radar' | 'proof-check' | 'classic'>('radar');

  // Proof-Check state
  const [pcIndex, setPcIndex] = useState(0);
  const [pcSelectedLine, setPcSelectedLine] = useState<string | null>(null);
  const [pcSelectedReason, setPcSelectedReason] = useState<string | null>(null);
  const [pcStreak, setPcStreak] = useState(0);

  const currentPc = PROOF_CHECK_POOL[pcIndex % PROOF_CHECK_POOL.length];
  const pcLineCorrect = pcSelectedLine === currentPc.flawLineId;
  const pcReasonCorrect = pcSelectedReason === currentPc.correctReasonId;
  const pcRelatedLesson = getLessonById(currentPc.relatedLessonId);

  const handleSelectPcLine = (lineId: string) => {
    if (pcLineCorrect) return;
    setPcSelectedLine(lineId);
    if (lineId === currentPc.flawLineId) {
      onExerciseResult('edge-case', true);
    } else {
      setPcStreak(0);
      onExerciseResult('edge-case', false);
    }
  };

  const handleSelectPcReason = (reasonId: string) => {
    if (pcReasonCorrect) return;
    setPcSelectedReason(reasonId);
    if (reasonId === currentPc.correctReasonId) {
      setPcStreak((s) => s + 1);
      onExerciseResult('edge-case', true);
    } else {
      setPcStreak(0);
      onExerciseResult('edge-case', false);
    }
  };

  const handleNextPc = () => {
    setPcIndex((i) => (i + 1) % PROOF_CHECK_POOL.length);
    setPcSelectedLine(null);
    setPcSelectedReason(null);
  };

  const pool = useMemo(() => {
    const items: { lessonTitle: string; mastery: number; card: ExerciseCard }[] = [];
    for (const lesson of ALL_LESSONS) {
      const mastery = getEffectiveMastery(stats.lessons[lesson.id]);
      for (const c of lesson.cards) {
        if (c.type === 'exercise') {
          items.push({ lessonTitle: lesson.title, mastery, card: c });
        }
      }
    }
    return items.sort((a, b) => a.mastery - b.mastery);
  }, [stats.lessons]);

  const [classicIndex, setClassicIndex] = useState(0);
  const currentClassic = pool[classicIndex % pool.length];

  const [radarIndex, setRadarIndex] = useState(0);
  const [selectedTech, setSelectedTech] = useState<TechniqueId | null>(null);
  const [selectedStepId, setSelectedStepId] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [radarStreak, setRadarStreak] = useState(0);

  const currentRadar = TECHNIQUE_RADAR_POOL[radarIndex % TECHNIQUE_RADAR_POOL.length];

  const techChoices = useMemo<TechniqueId[]>(() => {
    const all: TechniqueId[] = [
      currentRadar.correctTechnique,
      ...currentRadar.distractorTechniques,
    ];
    return all.sort((a, b) => {
      const hash = (s: string) =>
        (s.charCodeAt(0) * 31 + s.charCodeAt(s.length - 1) * 17 + radarIndex * 13) % 97;
      return hash(a) - hash(b);
    });
  }, [currentRadar, radarIndex]);

  const techCorrect = selectedTech === currentRadar.correctTechnique;
  const stepCorrect = selectedStepId === currentRadar.correctFirstStepId;
  const relatedLesson = getLessonById(currentRadar.relatedLessonId);

  const handleSelectTech = (tech: TechniqueId) => {
    if (techCorrect) return;
    setSelectedTech(tech);
    if (tech !== currentRadar.correctTechnique) {
      setRadarStreak(0);
      onExerciseResult('visual', false);
    } else {
      onExerciseResult('visual', true);
    }
  };

  const handleSelectFirstStep = (optId: string) => {
    if (stepCorrect) return;
    setSelectedStepId(optId);
    if (optId === currentRadar.correctFirstStepId) {
      setRadarStreak((s) => s + 1);
      onExerciseResult('calculation', true);
    } else {
      setRadarStreak(0);
      onExerciseResult('calculation', false);
    }
  };

  const handleNextRadar = () => {
    setRadarIndex((i) => (i + 1) % TECHNIQUE_RADAR_POOL.length);
    setSelectedTech(null);
    setSelectedStepId(null);
    setShowSolution(false);
  };

  return (
    <div className="flex h-full flex-col bg-[#F5F6F8]">
      <header className="sticky top-0 z-10 bg-[#F5F6F8]/95 px-5 pb-3 pt-5 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-[21px] font-bold tracking-tight text-[#18191C]">
            Training
          </h1>
          <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setMode('radar')}
              className={`rounded-full px-2.5 py-1 transition-all ${
                mode === 'radar'
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Radar
            </button>
            <button
              type="button"
              onClick={() => setMode('proof-check')}
              className={`rounded-full px-2.5 py-1 transition-all ${
                mode === 'proof-check'
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Beweis-Check
            </button>
            <button
              type="button"
              onClick={() => setMode('classic')}
              className={`rounded-full px-2.5 py-1 transition-all ${
                mode === 'classic'
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Klassisch
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-32 pt-2">
        {mode === 'radar' ? (
          <div className="space-y-4">
            {/* Eine ruhige Porzellan-Monolith-Karte für das Integral + Schritt 1 */}
            <div className="ceramic-card space-y-3.5 p-4">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  <span>
                    Integral {String((radarIndex % TECHNIQUE_RADAR_POOL.length) + 1).padStart(2, '0')}/
                    {TECHNIQUE_RADAR_POOL.length}
                  </span>
                </span>
                <div className="flex items-center gap-3 font-mono-tech text-[11px] text-slate-400">
                  <span>Stufe {currentRadar.difficulty}</span>
                  <span>Serie {radarStreak}</span>
                  <button
                    type="button"
                    onClick={handleNextRadar}
                    className="font-sans font-semibold text-[#18191C] hover:underline"
                  >
                    Überspringen
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F4F5F7] px-3 py-4">
                <FitKaTeX latex={currentRadar.integralLatex} />
              </div>

              <div className="space-y-2.5 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between text-[13.5px] font-semibold text-[#18191C]">
                  <span>1. Welches Werkzeug passt?</span>
                  {techCorrect && (
                    <span className="text-[11px] font-semibold text-[#0D9488]">
                      Richtig
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {techChoices.map((tech) => {
                    const isPicked = selectedTech === tech;
                    const isRight = tech === currentRadar.correctTechnique;
                    let style =
                      'bg-[#F4F5F7] text-[#18191C] hover:bg-slate-200/75';
                    if (techCorrect && isRight) {
                      style = 'bg-[#0D9488] text-white';
                    } else if (isPicked && !isRight) {
                      style = 'bg-rose-50 text-rose-700 ring-1 ring-rose-300';
                    }
                    return (
                      <button
                        key={tech}
                        type="button"
                        onClick={() => handleSelectTech(tech)}
                        className={`rounded-2xl px-3 py-2.5 text-left text-xs font-semibold transition-all active:scale-[0.98] ${style}`}
                      >
                        {TECHNIQUE_LABELS[tech]}
                      </button>
                    );
                  })}
                </div>
                {selectedTech && !techCorrect && (
                  <p className="text-xs font-medium text-[#E11D48]">
                    Noch nicht das schnellste Werkzeug – prüfe die Struktur noch einmal.
                  </p>
                )}
              </div>

              {/* Schritt 2 direkt per Haarlinie in derselben Karte */}
              {techCorrect && (
                <div className="animate-step-in space-y-2.5 border-t border-slate-100 pt-3">
                  <div className="flex items-center justify-between text-[13.5px] font-semibold text-[#18191C]">
                    <span>
                      2. <MathText text={currentRadar.firstStepPrompt} />
                    </span>
                    {stepCorrect && (
                      <span className="text-[11px] font-semibold text-[#0D9488]">
                        Richtig
                      </span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    {currentRadar.firstStepOptions.map((opt) => {
                      const isPicked = selectedStepId === opt.id;
                      const isRight = opt.id === currentRadar.correctFirstStepId;
                      let style =
                        'bg-[#F4F5F7] text-[#18191C] hover:bg-slate-200/75';
                      if (stepCorrect && isRight) {
                        style = 'bg-[#0D9488] text-white';
                      } else if (isPicked && !isRight) {
                        style = 'bg-rose-50 text-rose-700 ring-1 ring-rose-300';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectFirstStep(opt.id)}
                          className={`w-full overflow-x-auto rounded-2xl px-3.5 py-2.5 text-left text-xs transition-all active:scale-[0.99] ${style}`}
                        >
                          <KaTeX latex={opt.latex} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Aufklappbare Kurzrechnung */}
              {stepCorrect && (
                <div className="animate-step-in space-y-2.5 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowSolution((s) => !s)}
                    className="flex w-full items-center justify-between text-xs font-semibold text-slate-600 hover:text-[#18191C]"
                  >
                    <span>Kurzrechnung</span>
                    <span className="text-slate-400">
                      {showSolution ? 'Ausblenden' : 'Anzeigen'}
                    </span>
                  </button>
                  {showSolution && (
                    <div className="space-y-2 rounded-2xl bg-[#F4F5F7] px-3 py-3">
                      {currentRadar.shortSolutionLatex.map((line) => (
                        <FitKaTeX key={line} latex={line} />
                      ))}
                    </div>
                  )}
                </div>
              )}

              {onOpenInLab && (
                <div className="border-t border-slate-100 pt-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenInLab(radarItemToLabConfig(currentRadar))}
                    className="text-xs font-semibold text-[#4338CA] transition hover:underline"
                  >
                    Im Labor öffnen &amp; visualisieren →
                  </button>
                </div>
              )}
            </div>

            {stepCorrect && (
              <div className="flex gap-2">
                {relatedLesson && (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(relatedLesson, 'cards')}
                    className="ceramic-card flex-1 rounded-full px-4 py-3 text-xs font-semibold text-[#18191C]"
                  >
                    Lektion vertiefen
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNextRadar}
                  className="ceramic-btn-primary flex-1 px-4 py-3 text-xs font-semibold"
                >
                  Nächstes Integral
                </button>
              </div>
            )}
          </div>
        ) : mode === 'proof-check' ? (
          <div className="space-y-4">
            <div className="ceramic-card space-y-3.5 p-4">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA]" />
                  <span>
                    Beweis {String((pcIndex % PROOF_CHECK_POOL.length) + 1).padStart(2, '0')}/
                    {PROOF_CHECK_POOL.length} · {currentPc.block}
                  </span>
                </span>
                <div className="flex items-center gap-3 font-mono-tech text-[11px] text-slate-400">
                  <span>Serie {pcStreak}</span>
                  <button
                    type="button"
                    onClick={handleNextPc}
                    className="font-sans font-semibold text-[#18191C] hover:underline"
                  >
                    Überspringen
                  </button>
                </div>
              </div>

              <div>
                <h2 className="text-[15px] font-bold tracking-tight text-[#18191C]">
                  <MathText text={currentPc.title} />
                </h2>
                <div className="mt-1.5 rounded-2xl bg-[#F4F5F7] px-3 py-2.5 text-[13px] leading-relaxed text-[#18191C]">
                  <MathText text={currentPc.claim} />
                </div>
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3">
                <div className="flex items-center justify-between text-[13px] font-semibold text-[#18191C]">
                  <span>1. Finde die fehlerhafte Zeile (oder prüfe auf Korrektheit)</span>
                </div>

                <div className="space-y-1.5">
                  {currentPc.lines.map((line) => {
                    const isPicked = pcSelectedLine === line.id;
                    const isCorrectPick = isPicked && pcLineCorrect;
                    const isWrongPick = isPicked && !pcLineCorrect;
                    return (
                      <button
                        key={line.id}
                        type="button"
                        onClick={() => handleSelectPcLine(line.id)}
                        className={`flex w-full items-start gap-2.5 rounded-2xl border px-3 py-2.5 text-left text-[13px] leading-snug transition-all active:scale-[0.99] ${
                          isCorrectPick
                            ? 'border-[#0D9488] bg-teal-50/70 text-[#18191C]'
                            : isWrongPick
                              ? 'border-[#E11D48] bg-rose-50/70 text-[#18191C]'
                              : 'border-slate-200/80 bg-[#F5F6F8] text-[#18191C] hover:bg-white'
                        }`}
                      >
                        <span
                          className={`mt-0.5 shrink-0 rounded-full px-1.5 py-0.5 font-mono-tech text-[10px] font-bold ${
                            isCorrectPick
                              ? 'bg-[#0D9488] text-white'
                              : isWrongPick
                                ? 'bg-[#E11D48] text-white'
                                : 'bg-white text-slate-500 ring-1 ring-slate-200'
                          }`}
                        >
                          {line.stepLabel}
                        </span>
                        <span className="min-w-0 flex-1">
                          <MathText text={line.text} />
                        </span>
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => handleSelectPcLine('valid')}
                    className={`w-full rounded-2xl border px-3.5 py-2.5 text-center text-[12.5px] font-semibold transition-all active:scale-[0.99] ${
                      pcSelectedLine === 'valid' && pcLineCorrect
                        ? 'border-[#0D9488] bg-[#0D9488] text-white'
                        : pcSelectedLine === 'valid' && !pcLineCorrect
                          ? 'border-[#E11D48] bg-rose-50 text-[#E11D48]'
                          : 'border-dashed border-slate-300 bg-white text-[#18191C] hover:bg-slate-50'
                    }`}
                  >
                    Beweis ist lückenlos korrekt ✓
                  </button>
                </div>

                {pcSelectedLine && !pcLineCorrect && (
                  <p className="text-[12.5px] font-medium text-[#E11D48]">
                    {pcSelectedLine === 'valid'
                      ? 'Achtung — in diesem Beweis steckt tatsächlich ein versteckter Fehlschluss oder eine fehlende Voraussetzung! Schau die Zeilen nochmal genau an.'
                      : 'Diese Zeile ist noch nicht der eigentliche Knackpunkt. Prüfe jede Voraussetzung und jeden logischen Übergang!'}
                  </p>
                )}
              </div>

              {pcLineCorrect && (
                <div className="animate-step-in space-y-2.5 border-t border-slate-100 pt-3">
                  <div className="text-[13px] font-semibold text-[#18191C]">
                    2. <MathText text={currentPc.reasonPrompt} />
                  </div>
                  <div className="grid gap-1.5">
                    {currentPc.reasonOptions.map((opt) => {
                      const picked = pcSelectedReason === opt.id;
                      const isOk = picked && pcReasonCorrect;
                      const isBad = picked && !pcReasonCorrect;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectPcReason(opt.id)}
                          className={`rounded-2xl border px-3.5 py-2.5 text-left text-[13px] leading-snug transition-all ${
                            isOk
                              ? 'border-[#0D9488] bg-teal-50/70 font-medium text-[#18191C]'
                              : isBad
                                ? 'border-[#E11D48] bg-rose-50/70 text-[#18191C]'
                                : 'border-slate-200/80 bg-[#F5F6F8] text-[#18191C] hover:bg-white'
                          }`}
                        >
                          <MathText text={opt.text} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {pcReasonCorrect && (
                <div className="animate-step-in space-y-2 rounded-2xl bg-teal-50/60 p-3.5 text-[13px] leading-relaxed text-slate-700 ring-1 ring-teal-200/70">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                    <span>Perfekt erkannt!</span>
                  </div>
                  <p>
                    <MathText text={currentPc.fixExplanation} />
                  </p>
                </div>
              )}
            </div>

            {pcReasonCorrect && (
              <div className="flex gap-2">
                {pcRelatedLesson && (
                  <button
                    type="button"
                    onClick={() => onOpenLesson(pcRelatedLesson, 'cards')}
                    className="ceramic-card flex-1 rounded-full px-4 py-3 text-xs font-semibold text-[#18191C]"
                  >
                    Lektion öffnen
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleNextPc}
                  className="ceramic-btn-primary flex-1 px-4 py-3 text-xs font-semibold"
                >
                  Nächster Beweis
                </button>
              </div>
            )}
          </div>
        ) : (
          currentClassic && (
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1 text-xs">
                <span className="font-semibold text-[#18191C]">
                  <MathText text={currentClassic.lessonTitle} />
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono-tech text-slate-500">
                    Mastery {currentClassic.mastery}%
                  </span>
                  <button
                    type="button"
                    onClick={() => setClassicIndex((i) => (i + 1) % pool.length)}
                    className="font-semibold text-[#18191C] hover:underline"
                  >
                    Nächste
                  </button>
                </div>
              </div>

              <ExerciseCardView
                card={currentClassic.card}
                onEvaluated={(ok) => onExerciseResult(currentClassic.card.category, ok)}
              />
            </div>
          )
        )}
      </div>
    </div>
  );
}
