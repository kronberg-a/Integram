import { useState } from 'react';
import { getLessonById } from '@/content';
import type { Lesson, MatheSternBlock } from '@/types/lesson';
import { MathText } from '@/components/math/MathText';
import { CapsuleBar } from '@/components/ui/CapsuleBar';

interface TheoremNode {
  id: string;
  track: 'analysis' | 'linalg' | 'stochastik';
  tier: number; // 1 = Fundament/Axiom, 2 = Kernsatz, 3 = Folgerung, 4 = Krone
  block: MatheSternBlock;
  title: string;
  formula: string;
  requires: string[];
  lessonId: string;
}

const THEOREM_NODES: TheoremNode[] = [
  // ANALYSIS I & II (maE + MA-1+ + MA-2+)
  {
    id: 'induktion',
    track: 'analysis',
    tier: 1,
    block: 'maE',
    title: 'Vollständige Induktion & Bernoulli',
    formula: '$(1+x)^n \\ge 1 + n\\cdot x$',
    requires: [],
    lessonId: 'mae-01-induction',
  },
  {
    id: 'vollstaendigkeit',
    track: 'analysis',
    tier: 1,
    block: 'maE',
    title: 'Vollständigkeit von ℝ (Intervallschachtelung)',
    formula: '$\\bigcap [a_n, b_n] = \\{c\\}$',
    requires: [],
    lessonId: 'mae-04-completeness-monotone',
  },
  {
    id: 'monotonie',
    track: 'analysis',
    tier: 2,
    block: 'maE',
    title: 'Monotoniekriterium & e = lim(1+1/n)ⁿ',
    formula: 'monoton + beschränkt $\\Rightarrow$ konvergent',
    requires: ['induktion', 'vollstaendigkeit'],
    lessonId: 'mae-04-completeness-monotone',
  },
  {
    id: 'bolzano',
    track: 'analysis',
    tier: 2,
    block: 'maE',
    title: 'Satz von Bolzano-Weierstraß',
    formula: 'beschränkte Folge $\\Rightarrow$ konv. Teilfolge',
    requires: ['vollstaendigkeit'],
    lessonId: 'mae-03-bolzano-weierstrass',
  },
  {
    id: 'cauchy-banach',
    track: 'analysis',
    tier: 2,
    block: 'maE',
    title: 'Cauchy-Kriterium & Banachscher Fixpunktsatz',
    formula: '$|g(x)-g(y)| \\le q|x-y| \\Rightarrow \\exists!\\,x^*$',
    requires: ['bolzano'],
    lessonId: 'mae-05-cauchy-banach',
  },
  {
    id: 'ivt-evt',
    track: 'analysis',
    tier: 3,
    block: 'maE',
    title: 'Zwischenwert- & Extremwertsatz (Weierstraß)',
    formula: 'stetig auf $[a,b] \\Rightarrow \\max, \\min$ existieren',
    requires: ['bolzano', 'vollstaendigkeit'],
    lessonId: 'mae-07-ivt-evt',
  },
  {
    id: 'rolle-mws',
    track: 'analysis',
    tier: 3,
    block: 'MA-1+',
    title: 'Satz von Rolle & Mittelwertsatz (MWS)',
    formula: '$f\'(\\xi) = \\dfrac{f(b)-f(a)}{b-a}$',
    requires: ['ivt-evt'],
    lessonId: 'c1-05-mean-value-theorem',
  },
  {
    id: 'hdi-plus-c',
    track: 'analysis',
    tier: 4,
    block: 'MA-1+',
    title: 'Hauptsatz (HDI) & +C-Satz auf Intervallen',
    formula: '$F_1\' = F_2\' \\text{ auf } I \\Rightarrow F_1 - F_2 = C$',
    requires: ['rolle-mws'],
    lessonId: 'c1-18-riemann-rigor-antideriv',
  },
  {
    id: 'ln-exp-taylor',
    track: 'analysis',
    tier: 4,
    block: 'MA-2+',
    title: 'ln(x) := ∫₁ˣ dt/t, eˣ & Taylor-Restglied',
    formula: '$\\ln(ab)=\\ln a+\\ln b, \\; (e^x)\'=e^x$',
    requires: ['hdi-plus-c', 'rolle-mws'],
    lessonId: 'c2-09-ln-integral-exp',
  },

  // LINEARE ALGEBRA I (maE + MA-3+)
  {
    id: 'vr-axiome',
    track: 'linalg',
    tier: 1,
    block: 'maE',
    title: 'Vektorraum-Axiome & Unterraumkriterium',
    formula: '$\\vec{0}\\in U \\;\\land\\; \\lambda\\vec{u}+\\mu\\vec{v}\\in U$',
    requires: [],
    lessonId: 'mae-08-abstract-vectorspaces',
  },
  {
    id: 'basis-dim',
    track: 'linalg',
    tier: 2,
    block: 'maE',
    title: 'Basis, Austauschsatz & eindeutige Koordinaten',
    formula: 'lin. unabh. + EZS $\\iff$ Basis',
    requires: ['vr-axiome'],
    lessonId: 'mae-09-basis-dimension',
  },
  {
    id: 'gauss-struktur',
    track: 'linalg',
    tier: 2,
    block: 'maE',
    title: 'Gauß-LGS & Lösungsraum x_p + ker(A)',
    formula: '$\\mathcal{L}(A,\\vec{b}) = \\vec{x}_p + \\ker(A)$',
    requires: ['vr-axiome', 'basis-dim'],
    lessonId: 'mae-10-gauss-lgs',
  },
  {
    id: 'cauchy-schwarz',
    track: 'linalg',
    tier: 3,
    block: 'MA-3+',
    title: 'Cauchy-Schwarzsche Ungleichung & Metrik',
    formula: '$|\\langle\\vec{u},\\vec{v}\\rangle| \\le \\|\\vec{u}\\|\\|\\vec{v}\\|$',
    requires: ['vr-axiome'],
    lessonId: 'la-14-cauchy-schwarz-spheres',
  },
  {
    id: 'dimensionssatz',
    track: 'linalg',
    tier: 3,
    block: 'MA-3+',
    title: 'Dimensionssatz (Rang-Nullitäts-Satz)',
    formula: '$\\dim V = \\dim\\ker f + \\dim\\operatorname{im} f$',
    requires: ['basis-dim', 'gauss-struktur'],
    lessonId: 'la-15-linear-maps-rank-nullity',
  },
  {
    id: 'markov-eigen',
    track: 'linalg',
    tier: 4,
    block: 'MA-3+',
    title: 'Eigenwerte, Inverse & Markov-Fixvektoren',
    formula: '$(A - I)\\vec{v}^* = \\vec{0}$',
    requires: ['dimensionssatz'],
    lessonId: 'la-16-markov-processes',
  },

  // STOCHASTIK (MA-2+ + MA-4+)
  {
    id: 'kolmogorow',
    track: 'stochastik',
    tier: 1,
    block: 'MA-2+',
    title: 'Kolmogorow-Axiome & Additionsregel',
    formula: '$P(A\\cup B)=P(A)+P(B)-P(A\\cap B)$',
    requires: [],
    lessonId: 'st-01-probability-axioms',
  },
  {
    id: 'bayes',
    track: 'stochastik',
    tier: 2,
    block: 'MA-2+',
    title: 'Unabhängigkeit & Satz von Bayes',
    formula: '$P(A\\mid B) = \\dfrac{P(B\\mid A)P(A)}{P(B)}$',
    requires: ['kolmogorow'],
    lessonId: 'st-02-bayes-independence',
  },
  {
    id: 'tschebyschew',
    track: 'stochastik',
    tier: 2,
    block: 'MA-4+',
    title: 'Varianz & Ungleichung von Tschebyschew',
    formula: '$P(|X-\\mu|\\ge c) \\le \\dfrac{\\operatorname{Var}(X)}{c^2}$',
    requires: ['kolmogorow'],
    lessonId: 'st-03-random-variables-chebyshev',
  },
  {
    id: 'binomial',
    track: 'stochastik',
    tier: 3,
    block: 'MA-4+',
    title: 'Binomialverteilung B(n, p) & μ, σ²',
    formula: '$\\mu = np, \\; \\sigma = \\sqrt{np(1-p)}$',
    requires: ['bayes'],
    lessonId: 'st-04-binomial-bernoulli',
  },
  {
    id: 'gdgz-zgs',
    track: 'stochastik',
    tier: 4,
    block: 'MA-4+',
    title: 'Gesetz der großen Zahlen & ZGS',
    formula: '$P(|H_n - p| \\ge \\varepsilon) \\le \\dfrac{1}{4n\\varepsilon^2} \\to 0$',
    requires: ['tschebyschew', 'binomial'],
    lessonId: 'st-06-lln-clt',
  },
  {
    id: 'hypo-ki',
    track: 'stochastik',
    tier: 4,
    block: 'MA-4+',
    title: 'Hypothesentests (α/β) & Konfidenzintervalle',
    formula: '$n \\ge \\dfrac{z^2}{4e^2}$',
    requires: ['binomial', 'gdgz-zgs'],
    lessonId: 'st-08-confidence-intervals',
  },
];

const TIER_LABELS: Record<number, string> = {
  1: 'Ebene 1 · Axiome & Fundament',
  2: 'Ebene 2 · Kernsätze',
  3: 'Ebene 3 · Hauptsätze',
  4: 'Ebene 4 · Krönung & Anwendungen',
};

interface TheoremTreeViewProps {
  onOpenLesson: (lesson: Lesson, mode?: 'cards' | 'cheatsheet') => void;
}

export function TheoremTreeView({ onOpenLesson }: TheoremTreeViewProps) {
  const [track, setTrack] = useState<'analysis' | 'linalg' | 'stochastik'>('analysis');
  const [selectedId, setSelectedId] = useState<string>('rolle-mws');

  const trackNodes = THEOREM_NODES.filter((n) => n.track === track);
  const selected = trackNodes.find((n) => n.id === selectedId) ?? trackNodes[0];

  const reqSet = new Set(selected?.requires ?? []);
  const enablesSet = new Set(
    trackNodes.filter((n) => n.requires.includes(selected?.id ?? '')).map((n) => n.id)
  );

  const tiers = [1, 2, 3, 4].filter((t) => trackNodes.some((n) => n.tier === t));

  return (
    <div className="space-y-4">
      <CapsuleBar
        layout="equal"
        size="md"
        options={[
          { id: 'analysis', label: 'Analysis I–II' },
          { id: 'linalg', label: 'LinAlg I' },
          { id: 'stochastik', label: 'Stochastik*' },
        ]}
        value={track}
        onChange={(tab) => {
          setTrack(tab);
          const first = THEOREM_NODES.find((n) => n.track === tab);
          if (first) setSelectedId(first.id);
        }}
      />

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-3 px-1 text-[10.5px] font-semibold text-slate-500">
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#18191C]" /> Gewählt
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#2563EB]" /> Voraussetzung (braucht)
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2 w-2 rounded-full bg-[#0D9488]" /> Folgerung (ermöglicht)
        </span>
      </div>

      {/* Selected Theorem Detail Card */}
      {selected && (
        <div className="ceramic-card space-y-2.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 font-mono-tech text-[10px] font-bold text-[#4338CA]">
              {selected.block}
            </span>
            <button
              type="button"
              onClick={() => {
                const l = getLessonById(selected.lessonId);
                if (l) onOpenLesson(l, 'cards');
              }}
              className="rounded-full bg-[#18191C] px-3 py-1 text-[11px] font-semibold text-white active:scale-95"
            >
              Lektion öffnen →
            </button>
          </div>
          <div className="text-[15px] font-bold tracking-tight text-[#18191C]">
            {selected.title}
          </div>
          <div className="rounded-xl bg-[#F4F5F7] px-3 py-2 text-[13px] text-[#18191C]">
            <MathText text={selected.formula} />
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-slate-500">
            <span>
              <strong className="text-[#2563EB]">Nutzt:</strong>{' '}
              {selected.requires.length === 0
                ? 'Direkt aus Axiomen'
                : selected.requires
                    .map((id) => THEOREM_NODES.find((n) => n.id === id)?.title.split(' ')[0])
                    .join(', ')}
            </span>
            <span>
              <strong className="text-[#0D9488]">Ermöglicht:</strong>{' '}
              {enablesSet.size === 0
                ? 'Endpunkt / Anwendung'
                : Array.from(enablesSet)
                    .map((id) => THEOREM_NODES.find((n) => n.id === id)?.title.split(' ')[0])
                    .join(', ')}
            </span>
          </div>
        </div>
      )}

      {/* Tiered Dependency Graph */}
      <div className="space-y-4">
        {tiers.map((tier) => {
          const nodes = trackNodes.filter((n) => n.tier === tier);
          return (
            <div key={tier} className="space-y-1.5">
              <div className="px-1 text-[10.5px] font-semibold uppercase tracking-[0.06em] text-slate-400">
                {TIER_LABELS[tier]}
              </div>
              <div className="grid gap-2">
                {nodes.map((node) => {
                  const isSel = node.id === selected?.id;
                  const isReq = reqSet.has(node.id);
                  const isEn = enablesSet.has(node.id);
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                        isSel
                          ? 'border-[#18191C] bg-[#18191C] text-white shadow-sm'
                          : isReq
                            ? 'border-[#2563EB] bg-blue-50/70 text-[#18191C]'
                            : isEn
                              ? 'border-[#0D9488] bg-teal-50/70 text-[#18191C]'
                              : 'border-slate-200/80 bg-white text-[#18191C] hover:bg-slate-50'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[13px] font-semibold leading-snug">
                          {node.title}
                        </div>
                        <div
                          className={`mt-0.5 text-[11.5px] ${
                            isSel ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          <MathText text={node.formula} />
                        </div>
                      </div>
                      <span
                        className={`shrink-0 rounded-full px-2 py-0.5 font-mono-tech text-[9.5px] font-bold ${
                          isSel
                            ? 'bg-white/15 text-white'
                            : isReq
                              ? 'bg-[#2563EB] text-white'
                              : isEn
                                ? 'bg-[#0D9488] text-white'
                                : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isReq ? 'Voraus.' : isEn ? 'Folgt' : node.block}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
