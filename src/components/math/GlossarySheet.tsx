import type { GlossaryEntry } from '@/content/glossary';
import { FitKaTeX } from './FitKaTeX';
import { MathText } from './MathText';

interface GlossarySheetProps {
  entry: GlossaryEntry | null;
  onClose: () => void;
  onOpenRelatedLesson?: (lessonId: string) => void;
}

/**
 * Minimalistisches 1-Tap-Bottom-Sheet im Porzellan-Monolith-Stil (0 Deko-Icons).
 */
export function GlossarySheet({
  entry,
  onClose,
  onOpenRelatedLesson,
}: GlossarySheetProps) {
  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/35 backdrop-blur-[2px] animate-card-enter"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] space-y-3 rounded-t-[26px] border border-white/95 bg-white px-5 pb-7 pt-3 shadow-[0_-16px_44px_rgba(15,23,42,0.16)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto h-1 w-10 rounded-full bg-slate-200" />

        <div className="flex items-baseline justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA]" />
            <span>{entry.category} · 15-Sek.-Auffrischer</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-medium text-slate-400 hover:text-[#18191C]"
          >
            Schließen
          </button>
        </div>

        <h3 className="text-base font-semibold text-[#18191C]">{entry.title}</h3>

        <p className="text-[13.5px] leading-relaxed text-slate-600">
          <MathText text={entry.intuition} />
        </p>

        {/* Einheitliche #F4F5F7 Formel-Mulde */}
        <div className="rounded-2xl bg-[#F4F5F7] px-3 py-3">
          <FitKaTeX latex={entry.formulaLatex} />
        </div>

        <div className="border-t border-slate-100 pt-2.5 text-[13px] leading-relaxed text-slate-600">
          <span className="font-semibold text-[#18191C]">Beispiel: </span>
          <MathText text={entry.example} />
        </div>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="ceramic-btn-primary flex h-11 flex-1 items-center justify-center text-xs font-semibold"
          >
            Zurück zur Herleitung
          </button>
          {entry.relatedLessonId && onOpenRelatedLesson && (
            <button
              type="button"
              onClick={() => {
                const target = entry.relatedLessonId!;
                onClose();
                onOpenRelatedLesson(target);
              }}
              className="inline-flex h-11 shrink-0 items-center rounded-full bg-[#F4F5F7] px-4 text-xs font-semibold text-[#18191C] hover:bg-slate-200/80"
            >
              Lektion →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
