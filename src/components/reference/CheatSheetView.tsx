import { AlertTriangle, CheckCircle2, Layers } from 'lucide-react';
import type {
  ConceptCard,
  DerivationCard,
  Lesson,
  ProblemCard,
  ResolutionCard,
  SummaryCard,
} from '@/types/lesson';
import { KaTeX } from '@/components/math/KaTeX';
import { MathText } from '@/components/math/MathText';

interface CheatSheetViewProps {
  lesson: Lesson;
  onStartInteractive?: () => void;
}

export function CheatSheetView({ lesson, onStartInteractive }: CheatSheetViewProps) {
  const problem = lesson.cards.find((c): c is ProblemCard => c.type === 'problem');
  const concepts = lesson.cards.filter((c): c is ConceptCard => c.type === 'concept');
  const derivations = lesson.cards.filter((c): c is DerivationCard => c.type === 'derivation');
  const resolution = lesson.cards.find((c): c is ResolutionCard => c.type === 'resolution');
  const summary = lesson.cards.find((c): c is SummaryCard => c.type === 'summary');

  return (
    <div className="animate-card-enter space-y-4 pb-8">
      <div className="ceramic-card p-4">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-[#F97316]">
            Spickzettel · Kompaktansicht
          </span>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold uppercase text-slate-600">
            {lesson.courseId}
          </span>
        </div>
        <h1 className="mt-2 text-lg font-semibold text-[#18191C]">{lesson.title}</h1>
        <p className="mt-1 text-xs text-slate-500">{lesson.subtitle}</p>

        {onStartInteractive && (
          <button
            type="button"
            onClick={onStartInteractive}
            className="ceramic-btn-primary mt-3 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
          >
            <Layers className="h-3.5 w-3.5" />
            Interaktiv lernen
          </button>
        )}
      </div>

      {problem && (
        <section className="ceramic-card p-4">
          <h2 className="text-[11px] font-semibold text-[#F97316] uppercase">
            1. Leitproblem
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
            <MathText text={problem.story} />{' '}
            <span className="font-semibold text-[#18191C]">
              <MathText text={problem.question} />
            </span>
          </p>
        </section>
      )}

      {concepts.length > 0 && (
        <section className="ceramic-card space-y-2.5 p-4">
          <h2 className="text-[11px] font-semibold text-[#4338CA] uppercase">
            2. Kernkonzepte
          </h2>
          {concepts.map((c) => (
            <div key={c.id} className="rounded-2xl bg-[#F5F6F8] p-3">
              <div className="text-sm font-semibold text-[#18191C]">{c.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                <MathText text={c.explanation} />
              </p>
              <div className="mt-2 rounded-xl bg-white px-3 py-2 text-center shadow-2xs">
                <KaTeX latex={c.formulaLatex} displayMode />
              </div>
            </div>
          ))}
        </section>
      )}

      {derivations.map((d) => (
        <section key={d.id} className="ceramic-card space-y-2.5 p-4">
          <h2 className="text-[11px] font-semibold text-[#18191C] uppercase">
            3. Herleitung: {d.title}
          </h2>
          <div className="space-y-2">
            {d.steps.map((step, idx) => (
              <div key={step.id} className="rounded-2xl bg-[#F5F6F8] p-3">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#18191C]">
                  <span>
                    {idx + 1}. {step.title}
                  </span>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] text-slate-500">
                    {step.ruleTag}
                  </span>
                </div>
                <div className="my-1.5 text-center">
                  <KaTeX latex={step.formulaLatex} displayMode />
                </div>
                <p className="text-xs leading-relaxed text-slate-600">
                  <MathText text={step.whyDetail} />
                </p>
              </div>
            ))}
          </div>
        </section>
      ))}

      {resolution && (
        <section className="ceramic-card bg-teal-50/50 p-4">
          <h2 className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488] uppercase">
            <CheckCircle2 className="h-3.5 w-3.5" />
            4. Auflösung
          </h2>
          <div className="mt-2 space-y-1 text-center">
            {resolution.solutionStepsLatex.map((eq, i) => (
              <KaTeX key={i} latex={eq} displayMode />
            ))}
          </div>
          <p className="mt-2 text-xs font-semibold text-[#18191C]">
            <MathText text={resolution.finalAnswer} />
          </p>
        </section>
      )}

      {summary && (
        <section className="ceramic-card bg-rose-50/50 p-4 text-xs text-slate-700">
          <div className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-rose-600">
            <AlertTriangle className="h-3.5 w-3.5" />
            Stolperfalle
          </div>
          <MathText text={summary.pitfallWarning} />
        </section>
      )}
    </div>
  );
}
