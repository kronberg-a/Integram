export type TechniqueId =
  | 'u-sub'
  | 'ibp-di'
  | 'complexify'
  | 'partial-fractions'
  | 'heaviside'
  | 'laisant-inverse'
  | 'trig-sub'
  | 'hyperbolic-sub'
  | 'weierstrass'
  | 'reciprocal-sub'
  | 'even-odd-exp'
  | 'kings-property'
  | 'queens-lobachevsky'
  | 'glasser-master'
  | 'nested-fubini'
  | 'gaussian-polar'
  | 'schwinger'
  | 'feynman'
  | 'frullani'
  | 'series-expansion'
  | 'gamma-beta'
  | 'laplace'
  | 'piecewise-floor'
  | 'chebyshev'
  | 'ode-integral'
  | 'fourier-parseval'
  | 'ramanujan-master'
  | 'contour-residue';

export const TECHNIQUE_LABELS: Record<TechniqueId, string> = {
  'u-sub': 'u-Substitution',
  'ibp-di': 'Partiell / DI-Methode',
  complexify: 'Komplexifizierung (eⁱˣ)',
  'partial-fractions': 'Partialbruchzerlegung',
  heaviside: 'Heaviside Cover-Up',
  'laisant-inverse': 'Laisant-Umkehrfunktion',
  'trig-sub': 'Trig. Substitution',
  'hyperbolic-sub': 'Hyperbolische Sub',
  weierstrass: 'Weierstraß (tan x/2)',
  'reciprocal-sub': 'Kehrwert / x ± 1/x',
  'even-odd-exp': 'Exp-Symmetrie (1+eˣ)',
  'kings-property': 'King’s Property',
  'queens-lobachevsky': 'Queen / Lobachevsky',
  'glasser-master': 'Glasser’s Master',
  'nested-fubini': 'Nested Integral / Fubini',
  'gaussian-polar': 'Gauß-Quadrat & Polar',
  schwinger: 'Schwinger-Parameter',
  feynman: 'Feynman-Technik',
  frullani: 'Frullani-Integral',
  'series-expansion': 'Reihe im Integranden',
  'gamma-beta': 'Gamma- & Beta-Funktion',
  laplace: 'Laplace-Trick',
  'piecewise-floor': 'Betrag / Gaußklammer ⌊x⌋',
  chebyshev: 'Chebyshev-Binomial',
  'ode-integral': 'DGL-Methode I\'(t)',
  'fourier-parseval': 'Fourier / Parseval',
  'ramanujan-master': 'Ramanujan’s Master',
  'contour-residue': 'Kontur & Residuensatz',
};

export interface TechniqueRadarItem {
  id: string;
  integralLatex: string;
  difficulty: 1 | 2 | 3;
  correctTechnique: TechniqueId;
  distractorTechniques: [TechniqueId, TechniqueId, TechniqueId];
  firstStepPrompt: string;
  firstStepOptions: { id: string; latex: string }[];
  correctFirstStepId: string;
  shortSolutionLatex: string[];
  relatedLessonId: string;
}
