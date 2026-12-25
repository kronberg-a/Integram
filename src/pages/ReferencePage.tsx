import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ALL_LESSONS, getLessonById } from '@/content';
import { GLOSSARY_ENTRIES } from '@/content/glossary';
import { INTEGRATION_TECHNIQUES_TABLE } from '@/content/techniques/techniquesTableData';
import type { CourseId, Lesson } from '@/types/lesson';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { MathText } from '@/components/math/MathText';
import { TheoremTreeView } from '@/components/reference/TheoremTreeView';
import { CapsuleBar } from '@/components/ui/CapsuleBar';

interface ReferencePageProps {
  onOpenLesson: (lesson: Lesson, mode?: 'cards' | 'cheatsheet') => void;
}

interface UnifiedFormulaEntry {
  lesson: Lesson;
  num: number;
  signature: string;
  keyFormulaLatex: string | null;
  exampleLatex: string | null;
  exampleText: string | null;
}

const COURSE_LABELS: Record<'all' | CourseId, string> = {
  all: 'Alle',
  mae: 'maE (Mathe*)',
  stochastik: 'Stochastik*',
  precalc: 'Precalc',
  calc1: 'Calc 1',
  calc2: 'Calc 2',
  calc3: 'Calc 3',
  geometry: 'Geometrie',
  linalg: 'Vektoren & Matrizen',
  tech1: 'Tech 1',
  tech2: 'Tech 2',
  tech3: 'Tech 3',
};

const COURSE_ORDER: ('all' | CourseId)[] = [
  'all',
  'mae',
  'precalc',
  'calc1',
  'calc2',
  'calc3',
  'geometry',
  'linalg',
  'tech1',
  'tech2',
  'tech3',
  'stochastik',
];

function buildUnifiedReferenceList(): UnifiedFormulaEntry[] {
  const techMap = new Map(
    INTEGRATION_TECHNIQUES_TABLE.map((row) => [row.lessonId, row])
  );

  return ALL_LESSONS.map((lesson, idx) => {
    const techRow = techMap.get(lesson.id);
    if (techRow) {
      return {
        lesson,
        num: idx + 1,
        signature: techRow.signature,
        keyFormulaLatex: techRow.keyFormulaLatex,
        exampleLatex: techRow.exampleLatex,
        exampleText: null,
      };
    }

    const summaryCard = lesson.cards.find((c) => c.type === 'summary');
    const conceptCard = lesson.cards.find((c) => c.type === 'concept');
    const derivationCard = lesson.cards.find((c) => c.type === 'derivation');
    const resolutionCard = lesson.cards.find((c) => c.type === 'resolution');

    const keyFormulaLatex =
      (summaryCard?.type === 'summary' &&
        summaryCard.keyFormulasLatex[0]?.latex) ||
      (conceptCard?.type === 'concept' && conceptCard.formulaLatex) ||
      (derivationCard?.type === 'derivation' && derivationCard.goalLatex) ||
      null;

    const resSteps =
      resolutionCard?.type === 'resolution'
        ? resolutionCard.solutionStepsLatex
        : [];
    const exampleLatex =
      resSteps.length > 0 ? resSteps[resSteps.length - 1] : null;
    const exampleText =
      !exampleLatex && resolutionCard?.type === 'resolution'
        ? resolutionCard.finalAnswer
        : null;

    return {
      lesson,
      num: idx + 1,
      signature: lesson.subtitle || lesson.concepts[0] || '',
      keyFormulaLatex,
      exampleLatex,
      exampleText,
    };
  });
}

export function ReferencePage({ onOpenLesson }: ReferencePageProps) {
  const [viewMode, setViewMode] = useState<'formulas' | 'tree' | 'glossary'>('formulas');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState<'all' | CourseId>('all');

  const unifiedEntries = useMemo(() => buildUnifiedReferenceList(), []);

  const filteredFormulas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return unifiedEntries.filter((entry) => {
      if (courseFilter !== 'all' && entry.lesson.courseId !== courseFilter) {
        return false;
      }
      if (!q) return true;
      return (
        entry.lesson.title.toLowerCase().includes(q) ||
        entry.signature.toLowerCase().includes(q) ||
        entry.lesson.concepts.some((c) => c.toLowerCase().includes(q)) ||
        entry.lesson.keywords.some((k) => k.toLowerCase().includes(q)) ||
        (entry.keyFormulaLatex?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [unifiedEntries, query, courseFilter]);

  const filteredGlossary = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.intuition.toLowerCase().includes(q) ||
        g.example.toLowerCase().includes(q) ||
        g.keywords.some((k) => k.includes(q))
    );
  }, [query]);

  return (
    <div className="flex h-full flex-col bg-[#F5F6F8]">
      <header className="sticky top-0 z-10 bg-[#F5F6F8]/95 px-5 pb-3 pt-5 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-[21px] font-bold tracking-tight text-[#18191C]">
            Nachschlagen
          </h1>
          <div className="flex items-center gap-1.5">
            {viewMode !== 'tree' && (
              <button
                type="button"
                aria-label="Nachschlagen durchsuchen"
                onClick={() => {
                  setSearchOpen((v) => !v);
                  if (searchOpen) setQuery('');
                }}
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                  searchOpen || query
                    ? 'bg-[#18191C] text-white'
                    : 'bg-[#E8EAEE] text-slate-600 hover:text-[#18191C]'
                }`}
              >
                {searchOpen ? <X className="h-3.5 w-3.5" /> : <Search className="h-3.5 w-3.5" />}
              </button>
            )}
            <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setViewMode('formulas')}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  viewMode === 'formulas'
                    ? 'bg-white text-[#18191C] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Formeln
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('tree');
                  setSearchOpen(false);
                  setQuery('');
                }}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  viewMode === 'tree'
                    ? 'bg-white text-[#18191C] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Stammbaum
              </button>
              <button
                type="button"
                onClick={() => setViewMode('glossary')}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  viewMode === 'glossary'
                    ? 'bg-white text-[#18191C] shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Glossar
              </button>
            </div>
          </div>
        </div>

        {viewMode !== 'tree' && searchOpen && (
          <div className="mt-2.5 flex items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-2xs ring-1 ring-slate-200/80">
            <Search className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                viewMode === 'formulas'
                  ? 'Suchen: Produktregel, Taylor, Cauchy, Bayes…'
                  : 'Suchen: Satz von Rolle, Binom, LIATE, Stetigkeit…'
              }
              className="w-full bg-transparent text-xs text-[#18191C] placeholder:text-slate-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-slate-400 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        )}

        {viewMode === 'formulas' && (
          <CapsuleBar
            className="mt-2.5"
            size="sm"
            options={COURSE_ORDER.map((c) => ({ id: c, label: COURSE_LABELS[c] }))}
            value={courseFilter}
            onChange={(c) => setCourseFilter(c)}
          />
        )}
      </header>

      <div className="flex-1 overflow-y-auto px-5 pb-32 pt-2">
        {viewMode === 'tree' ? (
          <TheoremTreeView onOpenLesson={onOpenLesson} />
        ) : viewMode === 'formulas' ? (
          filteredFormulas.length === 0 ? (
            <div className="ceramic-card p-6 text-center text-xs text-slate-500">
              Kein Eintrag für „{query}“ gefunden
            </div>
          ) : (
            <div className="ceramic-card divide-y divide-slate-100 overflow-hidden">
              {filteredFormulas.map((entry) => (
                <div
                  key={entry.lesson.id}
                  onClick={() => onOpenLesson(entry.lesson, 'cheatsheet')}
                  className="cursor-pointer space-y-2.5 px-4 py-4 transition-colors hover:bg-slate-50/50 active:bg-slate-100/50"
                >
                  {/* Kopfzeile */}
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="min-w-0 flex-1 text-[14.5px] font-semibold text-[#18191C]">
                      <MathText text={entry.lesson.title} />
                    </div>
                    <span className="shrink-0 font-mono-tech text-[10px] font-medium uppercase text-slate-400">
                      {COURSE_LABELS[entry.lesson.courseId]}
                    </span>
                  </div>

                  {/* Wann / Signatur */}
                  <p className="text-[12.5px] leading-relaxed text-slate-500">
                    <MathText text={entry.signature} />
                  </p>

                  {/* Einheitliche #F4F5F7 Formel-Mulde (Kern-Formel + optional Beispiel) */}
                  {(entry.keyFormulaLatex || entry.exampleLatex) && (
                    <div className="space-y-2 rounded-2xl bg-[#F4F5F7] px-3 py-2.5">
                      {entry.keyFormulaLatex && (
                        <FitKaTeX latex={entry.keyFormulaLatex} minScale={0.58} />
                      )}
                      {entry.exampleLatex &&
                        entry.exampleLatex !== entry.keyFormulaLatex && (
                          <div className="border-t border-slate-200/80 pt-2">
                            <div className="mb-1 text-[10px] font-medium text-slate-400">
                              Beispiel
                            </div>
                            <FitKaTeX latex={entry.exampleLatex} minScale={0.58} />
                          </div>
                        )}
                    </div>
                  )}

                  {entry.exampleText && (
                    <p className="text-[12px] leading-relaxed text-slate-600">
                      <span className="font-semibold text-[#18191C]">Beispiel: </span>
                      <MathText text={entry.exampleText} />
                    </p>
                  )}

                  {/* Dezente Aktionen */}
                  <div className="flex items-center justify-end gap-4 pt-0.5 text-[11px] font-semibold">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLesson(entry.lesson, 'cheatsheet');
                      }}
                      className="text-slate-400 hover:text-[#18191C]"
                    >
                      Spickzettel
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenLesson(entry.lesson, 'cards');
                      }}
                      className="text-[#18191C] hover:underline"
                    >
                      Lektion →
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : filteredGlossary.length === 0 ? (
          <div className="ceramic-card p-6 text-center text-xs text-slate-500">
            Kein Glossar-Eintrag für „{query}“ gefunden
          </div>
        ) : (
          <div className="ceramic-card divide-y divide-slate-100 overflow-hidden">
            {filteredGlossary.map((g) => {
              const linked = g.relatedLessonId
                ? getLessonById(g.relatedLessonId)
                : undefined;
              return (
                <div key={g.id} className="space-y-2.5 px-4 py-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-[14.5px] font-semibold text-[#18191C]">
                      {g.title}
                    </h3>
                    <span className="shrink-0 text-[10px] font-medium uppercase text-slate-400">
                      {g.category}
                    </span>
                  </div>
                  <p className="text-[13px] leading-relaxed text-slate-600">
                    <MathText text={g.intuition} />
                  </p>
                  <div className="rounded-2xl bg-[#F4F5F7] px-3 py-2.5">
                    <FitKaTeX latex={g.formulaLatex} minScale={0.58} />
                  </div>
                  <div className="flex items-baseline justify-between gap-3 text-[12px] leading-relaxed text-slate-500">
                    <span>
                      <span className="font-semibold text-[#18191C]">Beispiel: </span>
                      <MathText text={g.example} />
                    </span>
                    {linked && (
                      <button
                        type="button"
                        onClick={() => onOpenLesson(linked, 'cards')}
                        className="shrink-0 font-semibold text-[#18191C] hover:underline"
                      >
                        Lektion →
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
