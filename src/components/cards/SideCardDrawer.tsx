import { useRef, useState } from 'react';
import { ChevronRight, X } from 'lucide-react';
import type { SideCard } from '@/types/lesson';
import { AnimationStage } from '@/components/animations/AnimationStage';
import { KaTeX } from '@/components/math/KaTeX';

interface SideCardDrawerProps {
  sideCards?: SideCard[];
  children: React.ReactNode;
}

const KIND_LABEL: Record<SideCard['kind'], string> = {
  visual: 'Visualisierung',
  reminder: 'Hilfssatz',
  'deep-dive': 'Vertiefung',
};

export function SideCardDrawer({ sideCards, children }: SideCardDrawerProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const hasSideCards = Boolean(sideCards && sideCards.length > 0);
  const isOpen = openIndex !== null && hasSideCards;
  const activeSide = isOpen && sideCards ? sideCards[openIndex] : null;

  const handleTouchStart = (e: React.TouchEvent) => {
    if (!hasSideCards) return;
    // Do not hijack drags that start inside the interactive canvas!
    if ((e.target as HTMLElement)?.tagName === 'CANVAS') return;
    const t = e.touches[0];
    if (t.clientX < 20 || t.clientX > window.innerWidth - 20) return;
    touchStartX.current = t.clientX;
    touchStartY.current = t.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!hasSideCards || touchStartX.current === null || touchStartY.current === null) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartX.current;
    const dy = Math.abs(t.clientY - touchStartY.current);
    touchStartX.current = null;
    touchStartY.current = null;

    if (dy > 48) return;
    if (!isOpen && dx < -55) {
      setOpenIndex(0);
    } else if (isOpen && dx > 55) {
      setOpenIndex(null);
    }
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="h-full w-full transition-all duration-300"
        style={{
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          transform: isOpen ? 'scale(0.96) translateX(-8px)' : 'scale(1) translateX(0)',
          opacity: isOpen ? 0.45 : 1,
          pointerEvents: isOpen ? 'none' : 'auto',
        }}
      >
        {children}
      </div>

      {/* Frosted Glass Right-Edge Peek Tab */}
      {hasSideCards && !isOpen && sideCards && (
        <button
          type="button"
          onClick={() => setOpenIndex(0)}
          aria-label="Zusatzkarte öffnen"
          className="animate-peek-nudge absolute right-0 top-[44%] z-20 flex flex-col items-center justify-center rounded-l-2xl border border-r-0 border-white/90 bg-white/85 px-2 py-3.5 text-[#18191C] shadow-[-4px_6px_18px_rgba(15,23,42,0.1)] backdrop-blur-md transition-all hover:bg-white active:scale-95"
        >
          <span className="[writing-mode:vertical-rl] rotate-180 text-[11px] font-semibold tracking-wide text-slate-700">
            {sideCards[0].tabLabel}
            {sideCards.length > 1 ? ` · ${sideCards.length}` : ''}
          </span>
        </button>
      )}

      {isOpen && (
        <button
          type="button"
          aria-label="Zusatzkarte schließen"
          onClick={() => setOpenIndex(null)}
          className="absolute inset-0 z-20 bg-slate-900/15 transition-opacity"
        />
      )}

      {hasSideCards && sideCards && (
        <div
          className="absolute inset-y-2 right-0 z-30 flex w-[93%] flex-col rounded-l-[26px] border border-r-0 border-white/90 bg-[#F5F6F8]/95 shadow-[-12px_0_32px_rgba(15,23,42,0.14)] backdrop-blur-xl transition-transform duration-300"
          style={{
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            transform: isOpen ? 'translateX(0)' : 'translateX(106%)',
          }}
        >
          {activeSide && (
            <>
              <div className="flex items-center justify-between rounded-tl-[26px] border-b border-slate-200/70 bg-white/75 px-4 py-3">
                <span className="text-xs font-semibold text-[#F97316]">
                  {KIND_LABEL[activeSide.kind]}
                </span>
                <button
                  type="button"
                  onClick={() => setOpenIndex(null)}
                  className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-200"
                >
                  <span>Zurück</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              {sideCards.length > 1 && (
                <div className="flex gap-1.5 px-4 py-2">
                  {sideCards.map((sc, idx) => (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setOpenIndex(idx)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        idx === openIndex
                          ? 'bg-[#18191C] text-white'
                          : 'bg-white text-slate-600 shadow-xs'
                      }`}
                    >
                      {sc.tabLabel}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
                <h3 className="text-base font-semibold text-[#18191C]">
                  {activeSide.title}
                </h3>

                {activeSide.animation && (
                  <AnimationStage config={activeSide.animation} compact />
                )}

                {activeSide.formulaLatex && (
                  <div className="ceramic-card px-3 py-2.5 text-center">
                    <KaTeX latex={activeSide.formulaLatex} displayMode />
                  </div>
                )}

                <p className="text-sm leading-relaxed text-slate-600">{activeSide.body}</p>
              </div>

              <div className="px-4 py-2.5 text-center text-[11px] font-medium text-slate-400">
                <span className="inline-flex items-center gap-1">
                  Nach rechts wischen zum Schließen <ChevronRight className="h-3 w-3" />
                </span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
