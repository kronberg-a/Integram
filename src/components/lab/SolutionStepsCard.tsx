import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { MathText } from '@/components/math/MathText';
import type { SolveResult } from '@/engine/math';

interface SolutionStepsCardProps {
  solution: SolveResult | null;
  resetKey: string;
}

export function SolutionStepsCard({ solution, resetKey }: SolutionStepsCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [revealedCount, setRevealedCount] = useState(1);

  useEffect(() => {
    setRevealedCount(1);
  }, [resetKey]);

  if (!solution || solution.steps.length === 0) return null;

  const totalSteps = solution.steps.length;
  const visibleSteps = solution.steps.slice(0, revealedCount);
  const hasMore = revealedCount < totalSteps;

  const badgeTone =
    solution.status === 'symbolic'
      ? 'bg-teal-50 text-[#0D9488]'
      : solution.status === 'non-elementary'
      ? 'bg-amber-50 text-amber-700'
      : 'bg-slate-100 text-slate-600';

  return (
    <div className="ceramic-card mt-3 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left transition-colors hover:bg-slate-50/70"
      >
        <div className="flex min-w-0 items-center gap-2">
          <span className="text-[13px] font-bold tracking-tight text-[#18191C]">
            Lösungsweg
          </span>
          <span
            className={`truncate rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold ${badgeTone}`}
          >
            {solution.techniqueLabel}
          </span>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
            expanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {expanded && (
        <div className="animate-step-in border-t border-slate-100 px-4 pt-3 pb-3.5">
          <div className="space-y-3">
            {visibleSteps.map((step, idx) => (
              <div
                key={`${resetKey}-${idx}`}
                className="animate-step-in rounded-2xl bg-[#F5F6F8] px-3 py-2.5"
              >
                <div className="mb-1 flex items-center gap-2">
                  <span className="font-mono-tech flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-bold text-[#18191C] shadow-2xs">
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-[#18191C]">
                    {step.title}
                  </span>
                </div>

                {step.explanation && (
                  <p className="mb-1.5 pl-7 text-[11px] leading-relaxed text-slate-600">
                    <MathText text={step.explanation} />
                  </p>
                )}

                <div className="rounded-xl bg-white px-2.5 py-2 shadow-2xs">
                  <FitKaTeX latex={step.latex} minScale={0.55} />
                </div>
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setRevealedCount((c) => Math.min(totalSteps, c + 1))}
                className="ceramic-btn-primary flex items-center gap-1 px-4 py-2 text-xs font-semibold"
              >
                Nächster Schritt ({revealedCount}/{totalSteps})
                <ChevronRight className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setRevealedCount(totalSteps)}
                className="px-2 py-1 text-[11px] font-semibold text-slate-500 transition hover:text-[#18191C]"
              >
                Alle zeigen
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
