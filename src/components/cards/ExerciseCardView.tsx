import { useEffect, useState } from 'react';
import type { ExerciseCard } from '@/types/lesson';
import { AnimationStage } from '@/components/animations/AnimationStage';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { KaTeX } from '@/components/math/KaTeX';
import { MathText } from '@/components/math/MathText';

interface ExerciseCardViewProps {
  card: ExerciseCard;
  onEvaluated: (isCorrect: boolean) => void;
}

const CATEGORY_LABEL: Record<ExerciseCard['category'], string> = {
  visual: 'Visueller Check',
  calculation: 'Rechen-Check · Term-Chips',
  'edge-case': 'Randfall & Tiefe',
};

export function ExerciseCardView({ card, onEvaluated }: ExerciseCardViewProps) {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedChips, setSelectedChips] = useState<number[]>([]);
  const [selectedProofSteps, setSelectedProofSteps] = useState<string[]>([]);
  const [proofErrorIdx, setProofErrorIdx] = useState<number | null>(null);
  const [proofErrorReason, setProofErrorReason] = useState<string | null>(null);
  const [sliderVal, setSliderVal] = useState<number>(
    card.interaction.kind === 'slider' ? card.interaction.initialValue : 0
  );
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [hasReported, setHasReported] = useState(false);

  useEffect(() => {
    setSelectedOption(null);
    setSelectedChips([]);
    setSelectedProofSteps([]);
    setProofErrorIdx(null);
    setProofErrorReason(null);
    setSliderVal(card.interaction.kind === 'slider' ? card.interaction.initialValue : 0);
    setStatus('idle');
    setHasReported(false);
  }, [card.id, card.interaction]);

  const checkAnswer = () => {
    let ok = false;
    const interaction = card.interaction;
    if (interaction.kind === 'multiple-choice') {
      ok = selectedOption === interaction.correctOptionId;
    } else if (interaction.kind === 'term-chips') {
      const built = selectedChips.map((idx) => interaction.chips[idx]);
      ok =
        built.length === interaction.correctSequence.length &&
        built.every((val, i) => val === interaction.correctSequence[i]);
    } else if (interaction.kind === 'slider') {
      ok =
        Math.abs(sliderVal - interaction.targetValue) <=
        interaction.tolerance;
    } else if (interaction.kind === 'proof-builder') {
      const expected = interaction.correctOrder;
      let firstWrong = -1;
      for (let i = 0; i < Math.max(selectedProofSteps.length, expected.length); i++) {
        if (selectedProofSteps[i] !== expected[i]) {
          firstWrong = i;
          break;
        }
      }
      if (firstWrong === -1) {
        ok = true;
        setProofErrorIdx(null);
        setProofErrorReason(null);
      } else {
        ok = false;
        setProofErrorIdx(firstWrong);
        const pickedId = selectedProofSteps[firstWrong];
        const pickedObj = interaction.steps.find((s) => s.id === pickedId);
        setProofErrorReason(
          pickedObj?.wrongReason ??
            `Schritt ${firstWrong + 1} passt logisch noch nicht an diese Stelle. Prüfe die Voraussetzungen!`
        );
      }
    }

    setStatus(ok ? 'correct' : 'wrong');
    if (!hasReported) {
      setHasReported(true);
      onEvaluated(ok);
    }
  };

  const canCheck =
    card.interaction.kind === 'multiple-choice'
      ? selectedOption !== null
      : card.interaction.kind === 'term-chips'
        ? selectedChips.length > 0
        : card.interaction.kind === 'proof-builder'
          ? selectedProofSteps.length === card.interaction.correctOrder.length
          : true;

  const externalValues =
    card.interaction.kind === 'slider' && card.animation?.controls?.[0]
      ? { [card.animation.controls[0].id]: sliderVal }
      : undefined;

  return (
    <div className="animate-card-enter flex h-full flex-col gap-3">
      {card.animation && (
        <AnimationStage config={card.animation} externalValues={externalValues} compact />
      )}

      <div className="ceramic-card flex-1 space-y-3 overflow-y-auto p-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA]" />
            <span>{CATEGORY_LABEL[card.category]}</span>
          </div>
          <h2 className="mt-1 text-base font-semibold text-[#18191C]">
            <MathText text={card.title} />
          </h2>
          <p className="mt-1 text-[14px] leading-relaxed text-slate-600">
            <MathText text={card.prompt} />
          </p>
        </div>

        {card.promptLatex && (
          <div className="rounded-2xl bg-[#F4F5F7] px-3 py-3">
            <FitKaTeX latex={card.promptLatex} />
          </div>
        )}

        {card.interaction.kind === 'multiple-choice' && (
          <div className="grid gap-2">
            {card.interaction.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={status === 'correct'}
                  onClick={() => {
                    setSelectedOption(opt.id);
                    if (status === 'wrong') setStatus('idle');
                  }}
                  className={`rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all active:scale-[0.99] ${
                    isSelected
                      ? 'bg-[#18191C] text-white shadow-sm'
                      : 'bg-[#F5F6F8] text-[#18191C] hover:bg-slate-200/70'
                  }`}
                >
                  {opt.latex ? <KaTeX latex={opt.latex} /> : <MathText text={opt.text ?? ''} />}
                </button>
              );
            })}
          </div>
        )}

        {card.interaction.kind === 'term-chips' && (
          <div className="space-y-3">
            <div className="flex min-h-[52px] flex-wrap items-center gap-1.5 rounded-2xl border border-dashed border-slate-300 bg-[#F5F6F8] p-2">
              {selectedChips.length === 0 ? (
                <span className="px-2 text-xs text-slate-400">
                  Bausteine unten antippen…
                </span>
              ) : (
                selectedChips.map((chipIdx, pos) => (
                  <button
                    key={`${chipIdx}-${pos}`}
                    type="button"
                    disabled={status === 'correct'}
                    onClick={() => {
                      setSelectedChips((prev) => prev.filter((_, i) => i !== pos));
                      if (status === 'wrong') setStatus('idle');
                    }}
                    className="animate-step-in rounded-full bg-[#4338CA] px-3.5 py-1.5 text-sm font-semibold text-white shadow-xs active:scale-95"
                  >
                    <KaTeX
                      latex={
                        card.interaction.kind === 'term-chips'
                          ? card.interaction.chips[chipIdx]
                          : ''
                      }
                    />
                  </button>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {card.interaction.chips.map((chip, idx) => {
                const used = selectedChips.includes(idx);
                return (
                  <button
                    key={`${chip}-${idx}`}
                    type="button"
                    disabled={used || status === 'correct'}
                    onClick={() => {
                      setSelectedChips((prev) => [...prev, idx]);
                      if (status === 'wrong') setStatus('idle');
                    }}
                    className={`rounded-full px-3.5 py-2 text-sm font-semibold transition-all active:scale-95 ${
                      used
                        ? 'bg-slate-100 text-slate-300'
                        : 'bg-white text-[#18191C] shadow-xs ring-1 ring-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <KaTeX latex={chip} />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {card.interaction.kind === 'proof-builder' && (
          <div className="space-y-3">
            <div className="rounded-2xl bg-[#F4F5F7] px-3 py-2.5">
              <div className="mb-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                Zu beweisen
              </div>
              <FitKaTeX latex={card.interaction.claimLatex} />
            </div>

            <div className="space-y-1.5">
              {card.interaction.correctOrder.map((_, slotIdx) => {
                const pickedId = selectedProofSteps[slotIdx];
                const stepObj = pickedId
                  ? card.interaction.kind === 'proof-builder'
                    ? card.interaction.steps.find((s) => s.id === pickedId)
                    : undefined
                  : undefined;
                const isErrSlot = status === 'wrong' && proofErrorIdx === slotIdx;
                const isOkSlot =
                  status === 'correct' ||
                  (status === 'wrong' && proofErrorIdx !== null && slotIdx < proofErrorIdx);

                return (
                  <button
                    key={slotIdx}
                    type="button"
                    disabled={!stepObj || status === 'correct'}
                    onClick={() => {
                      if (!stepObj) return;
                      setSelectedProofSteps((prev) => prev.filter((_, i) => i !== slotIdx));
                      setProofErrorIdx(null);
                      setProofErrorReason(null);
                      if (status === 'wrong') setStatus('idle');
                    }}
                    className={`flex w-full items-start gap-2.5 rounded-2xl border px-3 py-2.5 text-left transition-all ${
                      !stepObj
                        ? 'border-dashed border-slate-300 bg-[#FAFBFD] text-slate-400'
                        : isErrSlot
                          ? 'border-[#E11D48] bg-rose-50/70 text-[#18191C]'
                          : isOkSlot
                            ? 'border-[#0D9488] bg-teal-50/60 text-[#18191C]'
                            : 'border-[#18191C]/20 bg-white text-[#18191C] shadow-2xs'
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono-tech text-[10px] font-bold ${
                        isErrSlot
                          ? 'bg-[#E11D48] text-white'
                          : isOkSlot
                            ? 'bg-[#0D9488] text-white'
                            : stepObj
                              ? 'bg-[#18191C] text-white'
                              : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {slotIdx + 1}
                    </span>
                    <div className="min-w-0 flex-1 text-[13px] leading-snug">
                      {stepObj ? (
                        <>
                          <span className="mr-1.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                            {stepObj.label}
                          </span>
                          <MathText text={stepObj.content} />
                        </>
                      ) : (
                        <span className="text-xs">Schritt {slotIdx + 1} antippen…</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                Beweis-Bausteine (antippen zum Einsetzen)
              </div>
              <div className="grid gap-1.5">
                {card.interaction.steps.map((step) => {
                  const used = selectedProofSteps.includes(step.id);
                  const full =
                    card.interaction.kind === 'proof-builder' &&
                    selectedProofSteps.length >= card.interaction.correctOrder.length;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      disabled={used || full || status === 'correct'}
                      onClick={() => {
                        setSelectedProofSteps((prev) => [...prev, step.id]);
                        setProofErrorIdx(null);
                        setProofErrorReason(null);
                        if (status === 'wrong') setStatus('idle');
                      }}
                      className={`rounded-2xl px-3.5 py-2.5 text-left text-[13px] leading-snug transition-all active:scale-[0.99] ${
                        used
                          ? 'bg-slate-100 text-slate-300'
                          : 'bg-[#F5F6F8] text-[#18191C] ring-1 ring-slate-200/80 hover:bg-white'
                      }`}
                    >
                      <span className="mr-1.5 inline-block rounded bg-white px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500 ring-1 ring-slate-200/70">
                        {step.label}
                      </span>
                      <MathText text={step.content} />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {card.interaction.kind === 'slider' && (
          <div className="space-y-1.5">
            <div className="flex items-center justify-between px-0.5">
              <span className="text-xs font-medium text-slate-500">Wert einstellen</span>
              <span className="font-mono-tech text-xs font-bold text-[#F97316]">
                {sliderVal.toFixed(card.interaction.step < 1 ? 2 : 0)}
                {card.interaction.unit ? ` ${card.interaction.unit}` : ''}
              </span>
            </div>
            <div className="braun-slider-wrap">
              <div className="braun-slider-ticks" />
              <input
                type="range"
                min={card.interaction.min}
                max={card.interaction.max}
                step={card.interaction.step}
                value={sliderVal}
                disabled={status === 'correct'}
                onChange={(e) => {
                  setSliderVal(Number(e.target.value));
                  if (status === 'wrong') setStatus('idle');
                }}
                className="braun-slider"
              />
            </div>
          </div>
        )}

        {status !== 'correct' && (
          <button
            type="button"
            disabled={!canCheck}
            onClick={checkAnswer}
            className="ceramic-btn-primary w-full py-2.5 text-xs font-semibold disabled:opacity-35"
          >
            Antwort prüfen
          </button>
        )}

        {status === 'wrong' && (
          <div className="animate-step-in space-y-1.5 border-t border-slate-100 pt-3 text-[13px] leading-relaxed text-slate-600">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#E11D48]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#E11D48]" />
                <span>Nicht ganz richtig</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedOption(null);
                  setSelectedChips([]);
                  setSelectedProofSteps([]);
                  setProofErrorIdx(null);
                  setProofErrorReason(null);
                  setStatus('idle');
                }}
                className="text-[11px] font-semibold text-slate-500 hover:text-[#18191C]"
              >
                Neu probieren
              </button>
            </div>
            {proofErrorReason && (
              <p className="rounded-xl bg-rose-50 px-3 py-2 text-[12.5px] text-rose-800">
                <span className="font-semibold">
                  Problem in Schritt {(proofErrorIdx ?? 0) + 1}:{' '}
                </span>
                <MathText text={proofErrorReason} />
              </p>
            )}
            <p>
              <span className="font-semibold text-[#18191C]">Hinweis: </span>
              <MathText text={card.hint} />
            </p>
          </div>
        )}

        {status === 'correct' && (
          <div className="animate-step-in space-y-1 border-t border-slate-100 pt-3 text-[13px] leading-relaxed text-slate-600">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
              <span>Richtig gelöst</span>
            </div>
            <p>
              <MathText text={card.solutionExplanation} />
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
