import { useState } from 'react';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { KaTeX } from '@/components/math/KaTeX';

export type AlgebraSketchMode =
  | 'di-table'
  | 'coverup'
  | 'cancel'
  | 'substitution'
  | 'flow';

export interface AlgebraSketchConfig {
  mode: AlgebraSketchMode;
  stepIndex: number;
  totalSteps: number;
  ruleTag: string;
  stepTitle: string;
  prevFormulaLatex?: string | null;
  currFormulaLatex: string;
}

/**
 * Entscheidet anhand von Lektion & Schritt, ob eine spezialisierte Algebra-Skizze
 * statt einer generischen/unpassenden Funktionskurve in der Schritt-Bühne gezeigt wird.
 */
export function resolveAlgebraSketch(
  lessonId: string,
  stepIndex: number,
  totalSteps: number,
  stepTitle: string,
  ruleTag: string,
  prevFormulaLatex: string | null,
  currFormulaLatex: string
): AlgebraSketchConfig | null {
  const tagLow = ruleTag.toLowerCase();

  if (lessonId === 'tech-di-method') {
    return {
      mode: 'di-table',
      stepIndex,
      totalSteps,
      ruleTag,
      stepTitle,
      prevFormulaLatex,
      currFormulaLatex,
    };
  }
  if (lessonId === 'tech-heaviside-coverup' || lessonId === 'c2-04-partial-fractions') {
    return {
      mode: 'coverup',
      stepIndex,
      totalSteps,
      ruleTag,
      stepTitle,
      prevFormulaLatex,
      currFormulaLatex,
    };
  }
  if (
    tagLow.includes('kürzen') ||
    tagLow.includes('teleskop') ||
    tagLow.includes('binomischer lehrsatz') ||
    tagLow.includes('1. binomische')
  ) {
    return {
      mode: 'cancel',
      stepIndex,
      totalSteps,
      ruleTag,
      stepTitle,
      prevFormulaLatex,
      currFormulaLatex,
    };
  }
  if (
    lessonId === 'tech-reciprocal-sub' ||
    lessonId === 'tech-chebyshev-binomial' ||
    (lessonId === 'tech-weierstrass' && stepIndex < 3) ||
    tagLow.includes('substitution')
  ) {
    return {
      mode: 'substitution',
      stepIndex,
      totalSteps,
      ruleTag,
      stepTitle,
      prevFormulaLatex,
      currFormulaLatex,
    };
  }
  return null;
}

const DI_ROWS = [
  { sign: '+', d: 'x^3', i: 'e^{2x}' },
  { sign: '-', d: '3x^2', i: '\\tfrac{1}{2}e^{2x}' },
  { sign: '+', d: '6x', i: '\\tfrac{1}{4}e^{2x}' },
  { sign: '-', d: '6', i: '\\tfrac{1}{8}e^{2x}' },
  { sign: '+', d: '0', i: '\\tfrac{1}{16}e^{2x}' },
];

const COVERUP_FACTORS = [
  { label: 'x - 1', root: '1', coeff: 'A = -1', calc: '\\dfrac{5(1)+1}{(1+2)(1-3)} = -1' },
  { label: 'x + 2', root: '-2', coeff: 'B = -\\tfrac{3}{5}', calc: '\\dfrac{5(-2)+1}{(-3)(-5)} = -\\tfrac{3}{5}' },
  { label: 'x - 3', root: '3', coeff: 'C = \\tfrac{8}{5}', calc: '\\dfrac{5(3)+1}{(2)(5)} = \\tfrac{8}{5}' },
];

export function AlgebraSketchStage({ config }: { config: AlgebraSketchConfig }) {
  const [activeDiRow, setActiveDiRow] = useState<number>(0);
  const [maskedIdx, setMaskedIdx] = useState<number>(
    Math.min(2, Math.max(0, config.stepIndex - 1))
  );
  const [cancelled, setCancelled] = useState(false);

  // 1. Interaktive DI-Tabellen-Skizze
  if (config.mode === 'di-table') {
    const showAllRows = config.stepIndex >= 1;
    const showDiagonals = config.stepIndex >= 2;
    const visibleRows = showAllRows ? DI_ROWS : DI_ROWS.slice(0, 1);

    return (
      <div className="ceramic-card space-y-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            <span>DI-Skizze · {config.stepIndex + 1}/{config.totalSteps}</span>
          </div>
          {showDiagonals && (
            <span className="text-[10px] font-medium text-slate-400">
              Zeile antippen
            </span>
          )}
        </div>

        <div className="grid grid-cols-[26px_1fr_24px_1fr] items-center gap-y-1 rounded-xl bg-[#F5F6F8] px-2.5 py-2 text-xs">
          <div className="text-[10px] font-bold text-slate-400">±</div>
          <div className="text-center text-[10px] font-bold text-[#4338CA]">D (ableiten)</div>
          <div />
          <div className="text-center text-[10px] font-bold text-[#0D9488]">I (integrieren)</div>

          {visibleRows.map((row, idx) => {
            const isActiveDiag = showDiagonals && idx === activeDiRow && idx < 4;
            const isTargetI = showDiagonals && idx === activeDiRow + 1;
            const isDimmed = showDiagonals && !isActiveDiag && !isTargetI;
            return (
              <div
                key={idx}
                onClick={() => idx < 4 && setActiveDiRow(idx)}
                className={`col-span-4 grid cursor-pointer grid-cols-[26px_1fr_24px_1fr] items-center rounded-lg px-1 py-0.5 transition-all ${
                  isActiveDiag
                    ? 'bg-orange-100/80'
                    : isDimmed
                      ? 'opacity-35 grayscale'
                      : 'hover:bg-white/70'
                }`}
              >
                <span
                  className={`text-center font-mono-tech text-xs font-bold ${
                    row.sign === '+' ? 'text-[#0D9488]' : 'text-[#E11D48]'
                  }`}
                >
                  {row.sign}
                </span>
                <span
                  className={`text-center ${
                    isActiveDiag ? 'font-bold text-[#EA580C]' : 'text-[#18191C]'
                  }`}
                >
                  <KaTeX latex={row.d} />
                </span>
                <span className="text-center text-[11px] font-bold text-[#F97316]">
                  {showDiagonals && idx < 4 ? '↘' : ''}
                </span>
                <span
                  className={`text-center ${
                    isTargetI
                      ? 'rounded-md bg-teal-100/90 font-bold text-[#0F766E]'
                      : 'text-[#18191C]'
                  }`}
                >
                  <KaTeX latex={row.i} />
                </span>
              </div>
            );
          })}
        </div>

        {showDiagonals && activeDiRow < 4 && (
          <div className="flex items-center justify-between rounded-xl bg-orange-50/75 px-3 py-1.5 text-[11px] font-medium text-orange-950">
            <span>Diagonale {activeDiRow + 1}:</span>
            <KaTeX
              latex={`${DI_ROWS[activeDiRow].sign}\\,(${DI_ROWS[activeDiRow].d})\\cdot(${DI_ROWS[activeDiRow + 1].i})`}
            />
          </div>
        )}
      </div>
    );
  }

  // 2. Interaktive Heaviside Cover-Up-Skizze
  if (config.mode === 'coverup') {
    const active = COVERUP_FACTORS[maskedIdx] ?? COVERUP_FACTORS[0];
    return (
      <div className="ceramic-card space-y-2 p-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
            <span>Zuhalte-Skizze (Cover-Up)</span>
          </div>
          <span className="text-[10px] font-medium text-slate-400">Faktor antippen</span>
        </div>

        <div className="flex flex-col items-center rounded-xl bg-[#F5F6F8] px-3 py-2.5">
          <div className="text-sm font-medium text-[#18191C]">
            <KaTeX latex="5x + 1" />
          </div>
          <div className="my-1.5 h-[1.5px] w-48 bg-[#18191C]" />
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {COVERUP_FACTORS.map((f, idx) => {
              const isMasked = idx === maskedIdx;
              return (
                <button
                  key={f.label}
                  type="button"
                  onClick={() => setMaskedIdx(idx)}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold transition-all ${
                    isMasked
                      ? 'bg-[#18191C] text-white/35 line-through ring-2 ring-[#F97316]'
                      : 'bg-white text-[#18191C] shadow-2xs hover:bg-orange-50'
                  }`}
                >
                  (<KaTeX latex={f.label} />)
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-xl bg-teal-50/75 px-3 py-1.5 text-[11px] text-teal-950">
          <span>
            Einsetzen <KaTeX latex={`x = ${active.root}`} />:
          </span>
          <KaTeX latex={active.calc} />
        </div>
      </div>
    );
  }

  // 3. Interaktive Kürzungs- / Aufhebungs-Skizze
  if (config.mode === 'cancel') {
    return (
      <div className="ceramic-card space-y-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA]" />
            <span>Kürzungs-Skizze · {config.ruleTag}</span>
          </div>
          <button
            type="button"
            onClick={() => setCancelled((c) => !c)}
            className="rounded-full bg-[#18191C] px-2.5 py-0.5 text-[10px] font-semibold text-white active:scale-95"
          >
            {cancelled ? 'Vorher zeigen' : 'Kürzung prüfen'}
          </button>
        </div>

        <div className="space-y-1.5 rounded-xl bg-[#F5F6F8] px-3 py-2">
          {config.prevFormulaLatex && !cancelled && (
            <div className="opacity-70">
              <div className="text-[10px] font-semibold text-slate-400">Vorher:</div>
              <FitKaTeX latex={config.prevFormulaLatex} minScale={0.68} />
            </div>
          )}
          <div className="text-center text-[10px] font-semibold text-[#F97316]">
            ↓ {config.ruleTag}
          </div>
          <div className="rounded-lg bg-white px-2 py-1 ring-1 ring-teal-500/25">
            <FitKaTeX latex={config.currFormulaLatex} minScale={0.68} />
          </div>
        </div>
      </div>
    );
  }

  // 4. Substitutions-Mapping & allgemeiner Strukturfluss
  return (
    <div className="ceramic-card space-y-2 p-3">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
          <span>
            {config.mode === 'substitution' ? 'Substitutions-Fluss' : 'Umformungs-Skizze'} ·{' '}
            {config.stepIndex + 1}/{config.totalSteps}
          </span>
        </div>
        <span className="text-[10.5px] font-medium text-slate-400">
          {config.ruleTag}
        </span>
      </div>

      <div className="flex flex-col gap-1.5 rounded-xl bg-[#F4F5F7] px-3 py-2">
        {config.prevFormulaLatex && (
          <div className="opacity-60">
            <FitKaTeX latex={config.prevFormulaLatex} minScale={0.62} />
          </div>
        )}
        <div className="text-center text-[10px] font-semibold text-[#4338CA]">
          → {config.stepTitle}
        </div>
        <div className="border-t border-slate-200/80 pt-1.5">
          <FitKaTeX latex={config.currFormulaLatex} minScale={0.62} />
        </div>
      </div>
    </div>
  );
}
