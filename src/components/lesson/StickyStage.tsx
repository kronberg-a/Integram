import { useEffect, useState } from 'react';
import type { AnimationConfig } from '@/types/animation';
import type { GlossaryEntry } from '@/content/glossary';
import { AnimationStage } from '@/components/animations/AnimationStage';
import {
  AlgebraSketchStage,
  type AlgebraSketchConfig,
} from '@/components/animations/AlgebraSketchStage';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { MathText } from '@/components/math/MathText';

export type StageTab = 'sketch' | 'tools' | 'roadmap';

export interface RoadmapSummary {
  title: string;
  goalLatex: string;
  intro: string;
  stepTitles: string[];
  activeStepIndex: number;
}

interface StickyStageProps {
  animation: AnimationConfig | null;
  algebraSketch?: AlgebraSketchConfig | null;
  activeHighlight: string | null;
  toolbox: GlossaryEntry[];
  completedLessonIds: Set<string>;
  roadmap: RoadmapSummary | null;
  defaultCollapsed?: boolean;
  autoExpand?: boolean;
  onSelectGlossary: (entry: GlossaryEntry) => void;
}

/**
 * Minimalistische Ein-Zeilen-Flow-Bühne (Dieter-Rams-/Braun-Prinzip):
 * [ Skizze | Werkzeuge · N | Fahrplan ]   Ein-/Ausblenden
 * Keine Deko-Icons, keine überlappenden Laschen – 100 % Funktionalität an einem Ort.
 */
export function StickyStage({
  animation,
  algebraSketch = null,
  activeHighlight,
  toolbox,
  completedLessonIds,
  roadmap,
  defaultCollapsed = true,
  autoExpand = false,
  onSelectGlossary,
}: StickyStageProps) {
  const [tab, setTab] = useState<StageTab>('sketch');
  const [collapsed, setCollapsed] = useState(defaultCollapsed);
  const [userToggled, setUserToggled] = useState(false);

  useEffect(() => {
    if (autoExpand && !userToggled) {
      setTab('sketch');
      setCollapsed(false);
    }
  }, [autoExpand, userToggled]);

  const hasSketch = Boolean(algebraSketch || animation);
  const hasTools = toolbox.length > 0;
  const hasRoadmap = Boolean(roadmap);

  const selectTab = (next: StageTab) => {
    setTab(next);
    setCollapsed(false);
  };

  return (
    <div className="shrink-0 border-b border-slate-200/70 bg-[#F5F6F8] px-4 pb-2.5 pt-1.5">
      {/* Einzige, ruhige Steuerleiste (0 Icons) */}
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[11px] font-semibold">
          {hasSketch && (
            <button
              type="button"
              onClick={() => selectTab('sketch')}
              className={`rounded-full px-2.5 py-0.5 transition-all ${
                !collapsed && tab === 'sketch'
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Skizze
            </button>
          )}
          {hasTools && (
            <button
              type="button"
              onClick={() => selectTab('tools')}
              className={`rounded-full px-2.5 py-0.5 transition-all ${
                !collapsed && tab === 'tools'
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Werkzeuge · {toolbox.length}
            </button>
          )}
          {hasRoadmap && (
            <button
              type="button"
              onClick={() => selectTab('roadmap')}
              className={`rounded-full px-2.5 py-0.5 transition-all ${
                !collapsed && tab === 'roadmap'
                  ? 'bg-white text-[#18191C] shadow-2xs'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Fahrplan
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            setUserToggled(true);
            setCollapsed((c) => !c);
          }}
          className="text-[11px] font-medium text-slate-500 hover:text-[#18191C]"
        >
          {collapsed ? 'Öffnen' : 'Schließen'}
        </button>
      </div>

      {/* Bühnen-Inhalt */}
      {!collapsed && (
        <div className="mt-2 animate-step-in">
          {tab === 'sketch' && (
            <>
              {algebraSketch ? (
                <AlgebraSketchStage config={algebraSketch} />
              ) : animation ? (
                <AnimationStage
                  config={animation}
                  activeHighlight={activeHighlight}
                  compact
                />
              ) : null}
            </>
          )}

          {tab === 'tools' && hasTools && (
            <div className="ceramic-card space-y-2.5 p-3.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#18191C]">
                  Benötigte Sätze & Regeln
                </span>
                <span className="text-slate-400">Antippen für 15-Sek.-Info</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {toolbox.map((entry) => {
                  const isKnown =
                    entry.relatedLessonId &&
                    completedLessonIds.has(entry.relatedLessonId);
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => onSelectGlossary(entry)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F5F7] px-3 py-1 text-[11.5px] font-medium text-[#18191C] transition-colors hover:bg-slate-200/80 active:scale-95"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isKnown ? 'bg-[#0D9488]' : 'bg-[#F97316]'
                        }`}
                      />
                      <span>{entry.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tab === 'roadmap' && roadmap && (
            <div className="ceramic-card max-h-[240px] space-y-2.5 overflow-y-auto p-3.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-semibold text-[#18191C]">
                  <MathText text={roadmap.title} />
                </span>
                <span className="text-slate-400">
                  {Math.max(1, roadmap.activeStepIndex + 1)}/{roadmap.stepTitles.length}
                </span>
              </div>

              <div className="rounded-xl bg-[#F4F5F7] px-3 py-2">
                <FitKaTeX latex={roadmap.goalLatex} minScale={0.62} />
              </div>

              {roadmap.intro && (
                <p className="text-xs leading-relaxed text-slate-600">
                  <MathText text={roadmap.intro} />
                </p>
              )}

              <ol className="space-y-1 border-t border-slate-100 pt-2">
                {roadmap.stepTitles.map((st, idx) => {
                  const isCurrent = idx === roadmap.activeStepIndex;
                  const isDone = idx < roadmap.activeStepIndex;
                  return (
                    <li
                      key={idx}
                      className={`flex items-baseline gap-2 text-xs ${
                        isCurrent
                          ? 'font-semibold text-[#18191C]'
                          : isDone
                            ? 'text-slate-500'
                            : 'text-slate-400'
                      }`}
                    >
                      <span className="font-mono-tech text-[10px]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>
                        <MathText text={st} />
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
