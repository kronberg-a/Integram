import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type {
  ConceptCard,
  DerivationCard,
  ProblemCard,
  ResolutionCard,
  SummaryCard,
} from '@/types/lesson';
import { AnimationStage } from '@/components/animations/AnimationStage';
import { InteractiveFormula } from '@/components/math/InteractiveFormula';
import { KaTeX } from '@/components/math/KaTeX';

export function ProblemCardView({ card }: { card: ProblemCard }) {
  return (
    <div className="animate-card-enter flex h-full flex-col gap-3">
      <AnimationStage config={card.animation} />

      <div className="ceramic-card flex-1 space-y-2.5 overflow-y-auto p-4">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#F97316]">
          <span className="h-2 w-2 rounded-full bg-[#F97316]" />
          {card.badge}
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-[#18191C]">
          {card.title}
        </h2>
        <p className="text-[14px] leading-relaxed text-slate-600">{card.story}</p>
        <div className="rounded-2xl bg-[#F5F6F8] px-3.5 py-2.5 text-sm font-medium text-[#18191C]">
          {card.question}
        </div>
      </div>
    </div>
  );
}

export function ConceptCardView({ card }: { card: ConceptCard }) {
  const [activeHighlight, setActiveHighlight] = useState<string | null>(null);

  return (
    <div className="animate-card-enter flex h-full flex-col gap-3">
      {card.animation && (
        <AnimationStage
          config={card.animation}
          activeHighlight={activeHighlight}
        />
      )}

      <div className="flex-1 space-y-3 overflow-y-auto pb-2">
        <div className="ceramic-card space-y-1.5 p-4">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4338CA]">
            <span className="h-2 w-2 rounded-full bg-[#4338CA]" />
            Konzept {card.conceptIndex} von 2
          </div>
          <h2 className="text-base font-semibold tracking-tight text-[#18191C]">
            {card.title}
          </h2>
          <p className="text-[14px] leading-relaxed text-slate-600">
            {card.explanation}
          </p>

          {card.prerequisites && card.prerequisites.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {card.prerequisites.map((pre) => (
                <span
                  key={pre}
                  className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-[11px] font-medium text-slate-600"
                >
                  {pre}
                </span>
              ))}
            </div>
          )}
        </div>

        <InteractiveFormula
          formulaLatex={card.formulaLatex}
          tokenLinks={card.tokenLinks}
          activeHighlight={activeHighlight}
          onSelectHighlight={setActiveHighlight}
        />
      </div>
    </div>
  );
}

interface DerivationCardViewProps {
  card: DerivationCard;
  revealedCount: number;
  onUnlockNext: () => void;
}

export function DerivationCardView({
  card,
  revealedCount,
  onUnlockNext,
}: DerivationCardViewProps) {
  const [checkpointSolved, setCheckpointSolved] = useState<Record<string, boolean>>({});
  const [wrongOption, setWrongOption] = useState<Record<string, string>>({});

  const visibleSteps = card.steps.slice(0, revealedCount);
  const nextStep = card.steps[revealedCount];
  const pendingCheckpoint =
    nextStep?.checkpoint && !checkpointSolved[nextStep.id]
      ? { stepId: nextStep.id, cp: nextStep.checkpoint }
      : null;

  return (
    <div className="animate-card-enter flex h-full flex-col gap-2.5">
      <div className="ceramic-card px-4 py-3">
        <span className="text-[11px] font-semibold text-[#4338CA]">
          Herleitung · Schritt {revealedCount} von {card.steps.length}
        </span>
        <h2 className="mt-0.5 text-sm font-semibold text-[#18191C]">{card.title}</h2>
        <div className="mt-1 text-center text-sm">
          <KaTeX latex={card.goalLatex} displayMode />
        </div>
      </div>

      <div className="flex-1 space-y-2.5 overflow-y-auto pb-3">
        {visibleSteps.map((step, idx) => {
          const isLatest = idx === visibleSteps.length - 1;
          return (
            <div
              key={step.id}
              className={`animate-step-in ceramic-card p-3.5 transition-all duration-300 ${
                isLatest ? 'ring-1 ring-[#4338CA]/25' : 'opacity-70'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#18191C]">
                  {idx + 1}. {step.title}
                </span>
                <span className="shrink-0 rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                  {step.ruleTag}
                </span>
              </div>

              <div className="my-2 overflow-x-auto text-center text-[1.06rem] text-[#18191C]">
                <KaTeX latex={step.formulaLatex} displayMode />
              </div>

              <div className="rounded-xl bg-[#F5F6F8] px-3 py-2 text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-[#18191C]">Warum: </span>
                {step.whyDetail}
              </div>
            </div>
          );
        })}

        {pendingCheckpoint && (
          <div className="animate-step-in ceramic-card border border-[#F97316]/30 bg-orange-50/40 p-4">
            <div className="mb-1 text-[11px] font-semibold text-[#F97316]">
              Mini-Checkpoint
            </div>
            <p className="text-sm font-semibold text-[#18191C]">
              {pendingCheckpoint.cp.prompt}
            </p>
            <div className="mt-2.5 grid gap-2">
              {pendingCheckpoint.cp.options.map((opt) => {
                const isWrong = wrongOption[pendingCheckpoint.stepId] === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      if (opt.id === pendingCheckpoint.cp.correctOptionId) {
                        setCheckpointSolved((prev) => ({
                          ...prev,
                          [pendingCheckpoint.stepId]: true,
                        }));
                        onUnlockNext();
                      } else {
                        setWrongOption((prev) => ({
                          ...prev,
                          [pendingCheckpoint.stepId]: opt.id,
                        }));
                      }
                    }}
                    className={`rounded-2xl px-3.5 py-2.5 text-left text-xs font-semibold transition-all active:scale-[0.99] ${
                      isWrong
                        ? 'bg-rose-50 text-rose-700 ring-1 ring-rose-300'
                        : 'bg-white text-[#18191C] shadow-xs hover:bg-slate-50'
                    }`}
                  >
                    {opt.labelLatex ? <KaTeX latex={opt.labelLatex} /> : opt.labelText}
                  </button>
                );
              })}
            </div>
            {wrongOption[pendingCheckpoint.stepId] && (
              <p className="mt-2 text-xs font-medium text-rose-600">
                Noch nicht ganz – probiere eine andere Option.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export function ResolutionCardView({ card }: { card: ResolutionCard }) {
  return (
    <div className="animate-card-enter flex h-full flex-col gap-3">
      <AnimationStage config={card.animation} />

      <div className="ceramic-card flex-1 space-y-2.5 overflow-y-auto p-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D9488]">
          <CheckCircle2 className="h-4 w-4" />
          <span>Einstiegsproblem gelöst</span>
        </div>
        <h2 className="text-base font-semibold text-[#18191C]">{card.title}</h2>

        <div className="space-y-1 rounded-2xl bg-[#F5F6F8] p-3">
          {card.solutionStepsLatex.map((eq, i) => (
            <div key={i} className="text-center text-sm text-[#18191C]">
              <KaTeX latex={eq} displayMode />
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-[#0D9488]/10 px-3.5 py-2.5 text-xs font-semibold text-[#0F766E]">
          {card.finalAnswer}
        </div>
        <p className="text-xs leading-relaxed text-slate-600">{card.takeaway}</p>
      </div>
    </div>
  );
}

export function SummaryCardView({ card }: { card: SummaryCard }) {
  return (
    <div className="animate-card-enter flex h-full flex-col gap-3 overflow-y-auto pb-2">
      <div className="rounded-[22px] bg-[#1C1D20] p-5 text-white shadow-md">
        <div className="text-[11px] font-semibold text-[#F97316]">
          Lektion abgeschlossen
        </div>
        <h2 className="mt-1 text-lg font-semibold">{card.title}</h2>
      </div>

      <div className="ceramic-card space-y-2 p-4">
        <h3 className="text-[11px] font-semibold text-slate-400 uppercase">
          Kernformeln
        </h3>
        {card.keyFormulasLatex.map((item) => (
          <div key={item.label} className="rounded-2xl bg-[#F5F6F8] px-3 py-2">
            <div className="text-[11px] font-medium text-slate-500">{item.label}</div>
            <div className="mt-0.5 text-center">
              <KaTeX latex={item.latex} displayMode />
            </div>
          </div>
        ))}
      </div>

      <div className="ceramic-card space-y-2 p-4">
        <h3 className="text-[11px] font-semibold text-slate-400 uppercase">
          Merksätze
        </h3>
        <ul className="space-y-1.5 text-xs leading-relaxed text-[#18191C]">
          {card.keyTakeaways.map((t, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-bold text-[#0D9488]">→</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="ceramic-card bg-rose-50/50 p-4 text-xs leading-relaxed text-slate-700">
        <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-rose-600">
          <AlertTriangle className="h-3.5 w-3.5" />
          Stolperfalle
        </div>
        {card.pitfallWarning}
      </div>
    </div>
  );
}
