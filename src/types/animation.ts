export type AnimationSceneId =
  | 'secant-to-tangent'
  | 'limit-epsilon-delta'
  | 'riemann-sum'
  | 'taylor-polynomial'
  | 'partial-derivative-3d'
  | 'gradient-field-3d'
  | 'car-speedometer'
  | 'abs-value-corner'
  | 'euler-compound'
  | 'product-rule-area'
  | 'mean-value-theorem'
  | 'ftc-area-derivative'
  | 'geometric-series'
  | 'tangent-plane-3d'
  | 'visual-square-series'
  | 'chain-rule-gears'
  | 'antiderivative-family'
  | 'area-between-curves'
  | 'improper-integral-p'
  | 'solid-of-revolution'
  | 'polar-jacobian-patch'
  | 'mean-value-integral'
  | 'substitution-area-match'
  | 'trig-sub-semicircle'
  | 'gaussian-bell-integral'
  | 'double-integral-volume'
  | 'kings-symmetry'
  | 'nested-fubini-2d'
  | 'series-integrand'
  | 'laisant-inverse-area'
  | 'contour-semicircle'
  | 'unit-circle-squeeze'
  | 'geo-viviani-triangle'
  | 'geo-ceva-triangle'
  | 'geo-ptolemy-cyclic'
  | 'la-dot-projection'
  | 'la-matrix-grid'
  | 'la-determinant-area'
  | 'geo-menelaus-line'
  | 'geo-napoleon-triangles'
  | 'geo-power-of-point'
  | 'geo-euler-line'
  | 'la-cross-product-3d'
  | 'la-plane-distance'
  | 'la-matrix-compose'
  | 'la-inverse-kernel'
  | 'la-eigen-directions'
  | 'geo-stewart-cevian'
  | 'geo-simson-line'
  | 'geo-pick-lattice'
  | 'geo-morley-trisectors'
  | 'la-gram-schmidt'
  | 'la-spectral-ellipse'
  | 'la-svd-steps'
  | 'la-cayley-hamilton'
  | 'mae-induction-domino'
  | 'mae-epsilon-n-sequence'
  | 'mae-bolzano-bisection'
  | 'mae-interval-nesting-e'
  | 'mae-banach-cobweb'
  | 'mae-epsilon-delta-continuity'
  | 'mae-ivt-evt-compact'
  | 'mae-subspace-check'
  | 'mae-basis-span-2d'
  | 'mae-gauss-solution-space'
  | 'mae-inverse-tangent-mirror'
  | 'mae-family-locus-curve'
  | 'mae-dirichlet-antideriv-c'
  | 'mae-complex-multiply'
  | 'mae-moivre-roots'
  | 'c2-ln-integral-area'
  | 'c2-taylor-remainder'
  | 'la-affine-point-vector'
  | 'la-cauchy-schwarz-sphere'
  | 'la-rank-nullity-split'
  | 'la-markov-chain'
  | 'st-birthday-paradox'
  | 'st-bayes-area'
  | 'st-chebyshev-bound'
  | 'st-binomial-hist'
  | 'st-normal-ksigma'
  | 'st-lln-convergence'
  | 'st-hypothesis-errors'
  | 'st-confidence-interval';

export interface AnimationControl {
  id: string;
  label: string;
  min: number;
  max: number;
  step: number;
  defaultValue: number;
  unit?: string;
}

export interface AnimationConfig {
  scene: AnimationSceneId;
  /** Optional preset parameters passed to the vector/Canvas/WebGL renderer */
  params?: Record<string, number | string | boolean>;
  /** Interactive sliders/toggles available to the learner */
  controls?: AnimationControl[];
  /** Auto-play smooth animation loop or entrance transition */
  autoPlay?: boolean;
  /** Visual element ID highlighted when linked from a formula token */
  activeHighlight?: string;
}
