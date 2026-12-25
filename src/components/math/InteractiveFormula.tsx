import type { FormulaTokenLink } from '@/types/lesson';
import { FitKaTeX } from './FitKaTeX';
import { KaTeX } from './KaTeX';
import { MathText } from './MathText';

interface InteractiveFormulaProps {
  formulaLatex: string;
  tokenLinks?: FormulaTokenLink[];
  activeHighlight: string | null;
  onSelectHighlight: (highlightKey: string | null) => void;
}

const DOT_COLORS: Record<FormulaTokenLink['color'], string> = {
  blue: 'bg-[#4338CA]',
  amber: 'bg-[#F97316]',
  emerald: 'bg-[#0D9488]',
  rose: 'bg-[#E11D48]',
  violet: 'bg-[#4338CA]',
};

export function InteractiveFormula({
  formulaLatex,
  tokenLinks = [],
  activeHighlight,
  onSelectHighlight,
}: InteractiveFormulaProps) {
  const activeToken = tokenLinks.find((t) => t.highlightKey === activeHighlight);

  return (
    <div className="ceramic-card px-4 py-3.5">
      <div className="flex items-center justify-center py-1 text-[1.1rem] text-[#18191C]">
        <FitKaTeX latex={formulaLatex} />
      </div>

      {tokenLinks.length > 0 && (
        <div className="mt-2.5 border-t border-slate-100 pt-2.5">
          <div className="mb-2 text-[11px] font-medium text-slate-400">
            Symbol antippen → Grafik markieren
          </div>
          <div className="flex flex-wrap gap-1.5">
            {tokenLinks.map((token) => {
              const isSelected = activeHighlight === token.highlightKey;
              return (
                <button
                  key={token.id}
                  type="button"
                  onClick={() =>
                    onSelectHighlight(isSelected ? null : token.highlightKey)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-[#18191C] text-white shadow-xs'
                      : 'bg-[#F3F4F6] text-[#18191C] hover:bg-slate-200/80'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected ? 'bg-[#F97316]' : DOT_COLORS[token.color]
                    }`}
                  />
                  <KaTeX latex={token.latex} />
                </button>
              );
            })}
          </div>

          {activeToken && (
            <div className="animate-step-in mt-2.5 rounded-2xl bg-[#F5F6F8] px-3 py-2 text-xs leading-relaxed text-slate-600">
              <span className="font-semibold text-[#F97316]">Info: </span>
              <MathText text={activeToken.meaning} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}
