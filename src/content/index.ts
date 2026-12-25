import type { Lesson, MatheSternBlock } from '@/types/lesson';
import { LESSON_P0_EULER_NUMBER } from './precalc/p0-01-euler-number';
import { MAE_SEQUENCES_LESSONS } from './mae/maeSequencesPack';
import { MAE_CONTINUITY_SPACES_LESSONS } from './mae/maeContinuitySpacesPack';
import { MAE_COMPLEX_LESSONS } from './mae/maeComplexPack';
import { CALC1_MATHE_STERN_WAVE1_LESSONS } from './calc1/matheSternWave1Pack';
import { CALC2_MATHE_STERN_WAVE2_LESSONS } from './calc2/matheSternWave2Pack';
import { LINALG_MATHE_STERN_WAVE2_LESSONS } from './linalg/matheSternWave2Pack';
import { STOCHASTIK_PART1_LESSONS } from './stochastik/stochastikPart1Pack';
import { STOCHASTIK_PART2_LESSONS } from './stochastik/stochastikPart2Pack';
import { LESSON_C1_SINX_OVER_X } from './calc1/c1-01-sinx-over-x';
import { LESSON_C1_DERIVATIVE_LIMIT } from './calc1/c1-02-derivative-limit';
import { LESSON_C1_RIEMANN_INTEGRAL } from './calc1/c1-03-riemann-integral';
import { LESSON_C1_PRODUCT_RULE } from './calc1/c1-04-product-rule';
import { LESSON_C1_MVT } from './calc1/c1-05-mean-value-theorem';
import { LESSON_C1_FTC } from './calc1/c1-06-fundamental-theorem';
import { CALC1_DERIVATIVES_LESSONS } from './calc1/derivativesPack';
import { CALC1_INTEGRALS_LESSONS } from './calc1/integralsPack';
import { LESSON_C2_TAYLOR } from './calc2/c2-01-taylor-polynomials';
import { LESSON_C2_GEOMETRIC_SERIES } from './calc2/c2-02-geometric-series';
import { CALC2_INTEGRALS_LESSONS } from './calc2/integralsTechniquesPack';
import { LESSON_C3_PARTIAL_DERIVATIVES } from './calc3/c3-01-partial-derivatives';
import { LESSON_C3_TANGENT_PLANE } from './calc3/c3-02-tangent-plane';
import { CALC3_MULTIPLE_INTEGRALS_LESSONS } from './calc3/multipleIntegralsPack';
import { LESSON_EX_VISUAL_QUARTER_SERIES } from './extra/ex-01-visual-quarter-series';
import { EXTRA_MASTER_INTEGRALS_LESSONS } from './extra/masterIntegralsPack';
import { TECHNIQUES_WAVE1A_LESSONS } from './techniques/techniquesWave1A';
import { TECHNIQUES_WAVE1B_LESSONS } from './techniques/techniquesWave1B';
import { TECHNIQUES_WAVE2A_LESSONS } from './techniques/techniquesWave2A';
import { TECHNIQUES_WAVE2B_LESSONS } from './techniques/techniquesWave2B';
import { TECHNIQUES_WAVE2C_LESSONS } from './techniques/techniquesWave2C';
import { TECHNIQUES_WAVE3_LESSONS } from './techniques/techniquesWave3Pack';
import { SUB_LESSONS_BY_PARENT_ID, subLessonToLesson } from './techniques/subLessonsPack';
import { LESSON_APPLICATIONS } from './applicationsMap';
import { GEOMETRY_WAVE1_LESSONS } from './geometry/geometryWave1Pack';
import { GEOMETRY_WAVE2_LESSONS } from './geometry/geometryWave2Pack';
import { GEOMETRY_WAVE3_LESSONS } from './geometry/geometryWave3Pack';
import { LINALG_WAVE1_LESSONS } from './linalg/linalgWave1Pack';
import { LINALG_WAVE2_LESSONS } from './linalg/linalgWave2Pack';
import { LINALG_WAVE3_LESSONS } from './linalg/linalgWave3Pack';

export { CURRICULUM } from './curriculum';
export { JOURNEY_STAGES } from './journey';
export { subLessonToLesson };

const RAW_LESSONS: Lesson[] = [
  // maE Erweiterungskurs (Welle 1 + Welle 2: 12 Lektionen)
  ...MAE_SEQUENCES_LESSONS,
  ...MAE_CONTINUITY_SPACES_LESSONS,
  ...MAE_COMPLEX_LESSONS,
  // Integrationstechniken (Welle 1 + Welle 2 + Welle 3 + Meister-Integrale)
  ...TECHNIQUES_WAVE1A_LESSONS,
  ...TECHNIQUES_WAVE1B_LESSONS,
  ...TECHNIQUES_WAVE2A_LESSONS,
  ...TECHNIQUES_WAVE2B_LESSONS,
  ...TECHNIQUES_WAVE2C_LESSONS,
  ...TECHNIQUES_WAVE3_LESSONS,
  ...EXTRA_MASTER_INTEGRALS_LESSONS,
  LESSON_P0_EULER_NUMBER,
  // Calculus 1 (18 Lektionen inkl. MA-1+ Vertiefung)
  LESSON_C1_SINX_OVER_X,
  LESSON_C1_DERIVATIVE_LIMIT,
  LESSON_C1_PRODUCT_RULE,
  LESSON_C1_MVT,
  LESSON_C1_RIEMANN_INTEGRAL,
  LESSON_C1_FTC,
  ...CALC1_DERIVATIVES_LESSONS,
  ...CALC1_INTEGRALS_LESSONS,
  ...CALC1_MATHE_STERN_WAVE1_LESSONS,
  // Calculus 2 (11 Lektionen inkl. visuelle Quadrat-Viertelung & MA-2+)
  ...CALC2_INTEGRALS_LESSONS,
  ...CALC2_MATHE_STERN_WAVE2_LESSONS,
  LESSON_C2_GEOMETRIC_SERIES,
  LESSON_EX_VISUAL_QUARTER_SERIES,
  LESSON_C2_TAYLOR,
  // Calculus 3 (7 Lektionen)
  LESSON_C3_PARTIAL_DERIVATIVES,
  LESSON_C3_TANGENT_PLANE,
  ...CALC3_MULTIPLE_INTEGRALS_LESSONS,
  // Geometrie – Komplexe Theoreme (Welle 1–3: 11 Lektionen)
  ...GEOMETRY_WAVE1_LESSONS,
  ...GEOMETRY_WAVE2_LESSONS,
  ...GEOMETRY_WAVE3_LESSONS,
  // Vektoren & Matrizen – Lineare Algebra (Welle 1–3 + MA-3+: 16 Lektionen)
  ...LINALG_WAVE1_LESSONS,
  ...LINALG_WAVE2_LESSONS,
  ...LINALG_WAVE3_LESSONS,
  ...LINALG_MATHE_STERN_WAVE2_LESSONS,
  // Stochastik* (MA-2+ & MA-4+: 8 Lektionen)
  ...STOCHASTIK_PART1_LESSONS,
  ...STOCHASTIK_PART2_LESSONS,
];

const MATHE_STERN_TAG_MAP: Record<string, MatheSternBlock[]> = {
  // MA-1+
  'c1-01-sinx-over-x': ['maE', 'MA-1+'],
  'c1-02-derivative-limit': ['MA-1+'],
  'c1-07-power-sum-rule': ['MA-1+'],
  'c1-04-product-rule': ['MA-1+'],
  'c1-08-quotient-rule': ['MA-1+'],
  'c1-09-chain-rule': ['MA-1+'],
  'c1-10-elementary-derivatives': ['MA-1+'],
  'c1-05-mean-value-theorem': ['MA-1+'],
  'c1-03-riemann-integral': ['MA-1+'],
  'c1-06-fundamental-theorem': ['MA-1+'],
  'c1-12-basic-integrals-c': ['MA-1+'],
  'c1-13-areas-between-curves': ['MA-1+'],
  'c1-14-mean-value-integral': ['MA-1+'],
  'c1-15-substitution-rule': ['MA-1+'],
  'c2-03-integration-by-parts': ['MA-1+'],
  'c2-07-solids-arclength': ['MA-1+'],
  // MA-2+
  'p0-01-euler-number': ['maE', 'MA-2+'],
  'c1-11-implicit-lhopital': ['MA-2+'],
  'c2-04-partial-fractions': ['MA-2+'],
  'c2-06-improper-integrals': ['MA-2+'],
  'c2-08-numerical-integration': ['MA-2+'],
  'c2-02-geometric-series': ['maE', 'MA-2+'],
  'c2-01-taylor-polynomials': ['MA-2+'],
  // MA-3+
  'la-01-dot-product': ['MA-3+'],
  'la-04-cross-product': ['MA-3+'],
  'la-05-lines-planes': ['MA-3+'],
  'la-02-matrix-transform': ['MA-3+'],
  'la-03-determinant': ['MA-3+'],
  'la-06-matrix-mult': ['MA-3+'],
  'la-07-inverse-kernel': ['MA-3+'],
};

/**
 * Zentrale Registry aller 93 Offline-Lektionen in Integram (inkl. eingebetteter Sub-Lektionen & Mathe*-Tags).
 */
export const ALL_LESSONS: Lesson[] = RAW_LESSONS.map((lesson) => {
  let enriched = SUB_LESSONS_BY_PARENT_ID[lesson.id]
    ? { ...lesson, subLessons: SUB_LESSONS_BY_PARENT_ID[lesson.id] }
    : lesson;

  if (!enriched.matheSternBlocks && MATHE_STERN_TAG_MAP[enriched.id]) {
    enriched = { ...enriched, matheSternBlocks: MATHE_STERN_TAG_MAP[enriched.id] };
  }

  const apps = LESSON_APPLICATIONS[enriched.id];
  if (apps && apps.length > 0) {
    enriched = {
      ...enriched,
      cards: enriched.cards.map((c) =>
        c.type === 'problem' && !c.applications
          ? { ...c, applications: apps }
          : c
      ),
    };
  }

  return enriched;
});

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((lesson) => lesson.id === id);
}
