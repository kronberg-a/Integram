import type { ExprNode } from './ast';
import { compileExpr1D, type CompiledFn1D } from './evaluate';
import { formatDecimalDE, integrateNumeric, matchExactHint } from './integrate';
import { astToLatex } from './latex';
import { dependsOn, differentiate, simplify, type SolveResult, type SolutionStep } from './solver';

// ── 1. Kurvendiskussion: Nullstellen, Extrema & Wendepunkte ────────────────

export type CriticalFeatureKind = 'root' | 'max' | 'min' | 'inflection';

export interface CriticalFeature {
  kind: CriticalFeatureKind;
  x: number;
  y: number;
  label: string;
}

function bisectZero(fn: CompiledFn1D, lo: number, hi: number, iterations = 26): number {
  let a = lo;
  let b = hi;
  let fa = fn(a);
  for (let i = 0; i < iterations; i++) {
    const m = (a + b) * 0.5;
    const fm = fn(m);
    if (!Number.isFinite(fm)) return m;
    if (Math.abs(fm) < 1e-11) return m;
    if (Math.sign(fa) === Math.sign(fm)) {
      a = m;
      fa = fm;
    } else {
      b = m;
    }
  }
  return (a + b) * 0.5;
}

export function findCriticalFeatures(
  fn: CompiledFn1D,
  derivFn: CompiledFn1D | null,
  xMin: number,
  xMax: number
): CriticalFeature[] {
  const span = xMax - xMin;
  if (!Number.isFinite(span) || span <= 1e-9) return [];

  const h = Math.max(1e-5, span * 1e-4);
  const f1: CompiledFn1D = (x) => {
    if (derivFn) {
      const d = derivFn(x);
      if (Number.isFinite(d)) return d;
    }
    return (fn(x + h) - fn(x - h)) / (2 * h);
  };
  const f2: CompiledFn1D = (x) => (f1(x + h) - f1(x - h)) / (2 * h);

  const features: CriticalFeature[] = [];
  const minSep = span * 0.018;
  const pushUnique = (feat: CriticalFeature) => {
    if (!Number.isFinite(feat.x) || !Number.isFinite(feat.y) || Math.abs(feat.y) > 1e5) return;
    const cleanX = Math.abs(feat.x) < 1e-6 ? 0 : feat.x;
    const cleanY = Math.abs(feat.y) < 1e-6 ? 0 : feat.y;
    if (
      features.some(
        (existing) => existing.kind === feat.kind && Math.abs(existing.x - cleanX) < minSep
      )
    ) {
      return;
    }
    features.push({ ...feat, x: cleanX, y: cleanY });
  };

  const samples = 220;
  const dx = span / samples;

  let prevX = xMin;
  let prevY = fn(prevX);
  let prevD1 = f1(prevX);
  let prevD2 = f2(prevX);

  for (let i = 1; i <= samples; i++) {
    const x = xMin + i * dx;
    const y = fn(x);
    const d1 = f1(x);
    const d2 = f2(x);

    // Roots: sign change in f(x) without pole jump
    if (Number.isFinite(prevY) && Number.isFinite(y) && Math.abs(y - prevY) < 40) {
      if (Math.abs(y) < 1e-6) {
        pushUnique({ kind: 'root', x, y: 0, label: 'Nullstelle' });
      } else if (prevY * y < 0) {
        const rx = bisectZero(fn, prevX, x);
        const ry = fn(rx);
        if (Number.isFinite(ry) && Math.abs(ry) < 1e-2) {
          pushUnique({ kind: 'root', x: rx, y: 0, label: 'Nullstelle' });
        }
      }
    }

    // Extrema: sign change in f'(x)
    if (Number.isFinite(prevD1) && Number.isFinite(d1) && Math.abs(d1 - prevD1) < 80) {
      if (prevD1 * d1 < 0) {
        const ex = bisectZero(f1, prevX, x);
        const ey = fn(ex);
        const checkDeriv = f1(ex);
        if (Number.isFinite(ey) && Number.isFinite(checkDeriv) && Math.abs(checkDeriv) < 0.05) {
          const kind: CriticalFeatureKind = prevD1 > 0 && d1 < 0 ? 'max' : 'min';
          pushUnique({
            kind,
            x: ex,
            y: ey,
            label: kind === 'max' ? 'Hochpunkt' : 'Tiefpunkt',
          });
          // Touching root (even multiplicity)
          if (Math.abs(ey) < 1e-3) {
            pushUnique({ kind: 'root', x: ex, y: 0, label: 'Nullstelle' });
          }
        }
      }
    }

    // Inflection points: sign change in f''(x)
    if (Number.isFinite(prevD2) && Number.isFinite(d2) && Math.abs(d2 - prevD2) < 120) {
      if (prevD2 * d2 < 0) {
        const wx = bisectZero(f2, prevX, x, 20);
        const wy = fn(wx);
        const checkD2 = f2(wx);
        if (Number.isFinite(wy) && Number.isFinite(checkD2) && Math.abs(checkD2) < 0.15) {
          pushUnique({
            kind: 'inflection',
            x: wx,
            y: wy,
            label: 'Wendepunkt',
          });
        }
      }
    }

    prevX = x;
    prevY = y;
    prevD1 = d1;
    prevD2 = d2;
  }

  return features.sort((a, b) => a.x - b.x).slice(0, 24);
}

// ── 2. Taylor-Polynom T_n(x) ───────────────────────────────────────────────

export interface TaylorResult {
  evalFn: CompiledFn1D;
  coeffs: number[]; // c_k = f^(k)(x0) / k!
  x0: number;
  degree: number;
  latex: string;
}

function countAstNodes(node: ExprNode): number {
  switch (node.type) {
    case 'number':
    case 'constant':
    case 'variable':
      return 1;
    case 'unary':
    case 'deg':
      return 1 + countAstNodes(node.operand);
    case 'binary':
      return 1 + countAstNodes(node.left) + countAstNodes(node.right);
    case 'call':
      return 1 + countAstNodes(node.arg);
  }
}

/**
 * Numerische k-te Ableitung via symmetrischer Differenzen (Fallback, falls AST zu groß oder abs/log enthält).
 */
function numericNthDeriv(fn: CompiledFn1D, x0: number, k: number): number {
  if (k === 0) return fn(x0);
  // Step size scaled to balance truncation and floating-point cancellation
  const h = Math.pow(1e-13, 1 / (k + 2));
  let sum = 0;
  let binom = 1;
  for (let j = 0; j <= k; j++) {
    if (j > 0) binom = (binom * (k - j + 1)) / j;
    const sign = j % 2 === 0 ? 1 : -1;
    const x = x0 + (k * 0.5 - j) * h;
    const y = fn(x);
    if (!Number.isFinite(y)) return NaN;
    sum += sign * binom * y;
  }
  return sum / Math.pow(h, k);
}

function formatTaylorCoeff(absVal: number): string {
  // Check clean fraction p/q including factorials up to 10!
  const commonDenoms = [1, 2, 3, 4, 6, 8, 12, 24, 48, 120, 720, 5040, 40320, 362880, 3628800];
  for (const q of commonDenoms) {
    const p = Math.round(absVal * q);
    if (p > 0 && p <= 36 && Math.abs(absVal - p / q) <= Math.max(1e-9, (p / q) * 1e-5)) {
      if (q === 1) return String(p);
      return `\\dfrac{${p}}{${q}}`;
    }
  }
  if (absVal < 0.001) return absVal.toExponential(2).replace('.', '{,}');
  return formatDecimalDE(absVal, 3);
}

export function computeTaylorPoly(
  fn: CompiledFn1D,
  x0: number,
  degree: number,
  ast?: ExprNode | null,
  rawExpr?: string
): TaylorResult {
  const n = Math.max(0, Math.min(10, Math.round(degree)));
  const coeffs: number[] = [];

  const canSymbolic =
    !!ast &&
    (!rawExpr || (!rawExpr.includes('abs') && !rawExpr.includes('|') && !rawExpr.includes('log(')));

  let currentAst: ExprNode | null = canSymbolic ? ast : null;
  let fact = 1;

  for (let k = 0; k <= n; k++) {
    if (k > 1) fact *= k;
    let derivVal = NaN;

    if (k === 0) {
      derivVal = fn(x0);
    } else if (currentAst) {
      const nextAst = simplify(differentiate(currentAst, 'x'));
      if (countAstNodes(nextAst) <= 260) {
        currentAst = nextAst;
        derivVal = compileExpr1D(currentAst)(x0);
      } else {
        currentAst = null;
        derivVal = numericNthDeriv(fn, x0, k);
      }
    } else {
      derivVal = numericNthDeriv(fn, x0, k);
    }

    if (!Number.isFinite(derivVal)) {
      coeffs.push(0);
    } else {
      const c = derivVal / fact;
      coeffs.push(Math.abs(c) < 1e-11 ? 0 : c);
    }
  }

  const evalFn: CompiledFn1D = (x) => {
    const dx = x - x0;
    let acc = 0;
    let power = 1;
    for (let k = 0; k < coeffs.length; k++) {
      acc += coeffs[k] * power;
      power *= dx;
    }
    return acc;
  };

  // Build full LaTeX representation (all non-zero terms up to degree n)
  const terms: string[] = [];
  const x0Zero = Math.abs(x0) < 1e-6;
  const x0Str = formatDecimalDE(Math.abs(x0), 2);
  const dxLatex = x0Zero ? 'x' : x0 > 0 ? `(x - ${x0Str})` : `(x + ${x0Str})`;

  for (let k = 0; k < coeffs.length; k++) {
    const c = coeffs[k];
    if (Math.abs(c) < 1e-10) continue;

    const neg = c < 0;
    const absC = Math.abs(c);
    const signStr = terms.length === 0 ? (neg ? '-' : '') : neg ? ' - ' : ' + ';

    if (k === 0) {
      terms.push(`${signStr}${formatTaylorCoeff(absC)}`);
    } else {
      const varPart = k === 1 ? dxLatex : `${dxLatex}^{${k}}`;
      const isOne = Math.abs(absC - 1) < 1e-6;
      const coeffPart = isOne ? '' : `${formatTaylorCoeff(absC)}\\cdot `;
      terms.push(`${signStr}${coeffPart}${varPart}`);
    }
  }

  const body = terms.length === 0 ? '0' : terms.join('');
  const latex = `T_{${n}}(x) = ${body}`;

  return { evalFn, coeffs, x0, degree: n, latex };
}

// ── 3. Bogenlänge & Polygonzug-Approximation ───────────────────────────────

export interface ArcLengthAnalysis {
  exactLength: number | null;
  exactHintLatex: string | null;
  polyLength: number | null;
  points: Array<{ x: number; y: number }>;
  hasDiscontinuity: boolean;
  warningMessage: string | null;
}

export function computeArcLength(
  fn: CompiledFn1D,
  derivFn: CompiledFn1D | null,
  a: number,
  b: number,
  segments: number
): ArcLengthAnalysis {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return {
      exactLength: null,
      exactHintLatex: null,
      polyLength: null,
      points: [],
      hasDiscontinuity: false,
      warningMessage: 'Endliche Grenzen a, b für Bogenlänge erforderlich',
    };
  }

  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const n = Math.max(1, Math.min(120, Math.round(segments)));

  const h = 1e-5;
  const integrand: CompiledFn1D = (x) => {
    const d = derivFn ? derivFn(x) : (fn(x + h) - fn(x - h)) / (2 * h);
    if (!Number.isFinite(d)) return NaN;
    return Math.sqrt(1 + d * d);
  };

  const numRes = integrateNumeric(integrand, lo, hi);

  const points: Array<{ x: number; y: number }> = [];
  let polyLength = 0;
  let validPoly = true;

  for (let i = 0; i <= n; i++) {
    const x = lo + (i / n) * (hi - lo);
    const y = fn(x);
    points.push({ x, y });
    if (!Number.isFinite(y)) {
      validPoly = false;
    } else if (i > 0 && validPoly) {
      const prev = points[i - 1];
      polyLength += Math.hypot(x - prev.x, y - prev.y);
    }
  }

  return {
    exactLength: numRes.signedValue,
    exactHintLatex: numRes.exactHintLatex,
    polyLength: validPoly ? polyLength : null,
    points,
    hasDiscontinuity: numRes.hasDiscontinuity,
    warningMessage: numRes.warningMessage,
  };
}

// ── 4. Uneigentliche Integrale (±∞) ───────────────────────────────────────

export interface ImproperIntegralAnalysis {
  isImproper: boolean;
  lowerInf: boolean;
  upperInf: boolean;
  finiteA: number;
  finiteB: number;
  partialValue: number | null;
  limitStatus: 'convergent' | 'divergent' | 'oscillating' | 'unknown';
  limitValue: number | null;
  limitHintLatex: string | null;
  hasDiscontinuity: boolean;
  warningMessage: string | null;
}

/**
 * Integriert f(x) auf [a, +∞) über Substitution x = a + t/(1-t), t ∈ [0, 1).
 */
function integrateToPosInf(fn: CompiledFn1D, a: number): number | null {
  const transformed: CompiledFn1D = (t) => {
    if (t >= 1 - 1e-9) return 0;
    const denom = 1 - t;
    const x = a + t / denom;
    const y = fn(x);
    if (!Number.isFinite(y)) return NaN;
    return y / (denom * denom);
  };
  const res = integrateNumeric(transformed, 0, 1 - 1e-6);
  return res.hasDiscontinuity ? null : res.signedValue;
}

/**
 * Integriert f(x) auf (-∞, b] über Substitution x = b - t/(1-t), t ∈ [0, 1).
 */
function integrateFromNegInf(fn: CompiledFn1D, b: number): number | null {
  const transformed: CompiledFn1D = (t) => {
    if (t >= 1 - 1e-9) return 0;
    const denom = 1 - t;
    const x = b - t / denom;
    const y = fn(x);
    if (!Number.isFinite(y)) return NaN;
    return y / (denom * denom);
  };
  const res = integrateNumeric(transformed, 0, 1 - 1e-6);
  return res.hasDiscontinuity ? null : res.signedValue;
}

export function evaluateImproperIntegral(
  fn: CompiledFn1D,
  a: number,
  b: number,
  cutoffR: number
): ImproperIntegralAnalysis {
  const lowerInf = a === -Infinity || a === Infinity;
  const upperInf = b === Infinity || b === -Infinity;
  const isImproper = lowerInf || upperInf;

  const R = Math.max(2, Math.min(200, cutoffR));

  let finiteA = a;
  let finiteB = b;
  if (a === -Infinity) finiteA = -R;
  else if (a === Infinity) finiteA = R;
  if (b === Infinity) finiteB = R;
  else if (b === -Infinity) finiteB = -R;

  const partial = integrateNumeric(fn, finiteA, finiteB);

  if (!isImproper) {
    return {
      isImproper: false,
      lowerInf: false,
      upperInf: false,
      finiteA,
      finiteB,
      partialValue: partial.signedValue,
      limitStatus: 'convergent',
      limitValue: partial.signedValue,
      limitHintLatex: partial.exactHintLatex,
      hasDiscontinuity: partial.hasDiscontinuity,
      warningMessage: partial.warningMessage,
    };
  }

  // Test tail behavior across increasing cutoffs
  const probeRs = [20, 100, 500];
  const probeVals: number[] = [];
  for (const pr of probeRs) {
    const pA = a === -Infinity ? -pr : a === Infinity ? pr : a;
    const pB = b === Infinity ? pr : b === -Infinity ? -pr : b;
    const r = integrateNumeric(fn, pA, pB);
    if (r.signedValue === null || !Number.isFinite(r.signedValue)) {
      return {
        isImproper: true,
        lowerInf,
        upperInf,
        finiteA,
        finiteB,
        partialValue: partial.signedValue,
        limitStatus: 'divergent',
        limitValue: null,
        limitHintLatex: null,
        hasDiscontinuity: partial.hasDiscontinuity,
        warningMessage: partial.warningMessage,
      };
    }
    probeVals.push(r.signedValue);
  }

  const d1 = Math.abs(probeVals[1] - probeVals[0]);
  const d2 = Math.abs(probeVals[2] - probeVals[1]);

  // Direct transformed quadrature for exact limit
  let transformedVal: number | null = null;
  if (!lowerInf && b === Infinity) {
    transformedVal = integrateToPosInf(fn, a);
  } else if (a === -Infinity && !upperInf) {
    transformedVal = integrateFromNegInf(fn, b);
  } else if (a === -Infinity && b === Infinity) {
    const left = integrateFromNegInf(fn, 0);
    const right = integrateToPosInf(fn, 0);
    if (left !== null && right !== null) transformedVal = left + right;
  }

  // Check if differences shrink clearly (geometric/power decay) and agree with transformed quadrature
  const clearlyShrinking = d2 < 0.05 && (d2 < d1 * 0.55 || d2 < 1e-4);
  if (
    clearlyShrinking &&
    transformedVal !== null &&
    Number.isFinite(transformedVal) &&
    Math.abs(transformedVal - probeVals[2]) < Math.max(0.15, d2 * 25)
  ) {
    return {
      isImproper: true,
      lowerInf,
      upperInf,
      finiteA,
      finiteB,
      partialValue: partial.signedValue,
      limitStatus: 'convergent',
      limitValue: transformedVal,
      limitHintLatex: matchExactHint(transformedVal),
      hasDiscontinuity: partial.hasDiscontinuity,
      warningMessage: partial.warningMessage,
    };
  }

  // Monotone growth (like 1/x or polynomials) -> divergent
  const sameDirection =
    (probeVals[1] - probeVals[0]) * (probeVals[2] - probeVals[1]) > 0 && d2 > 0.05;

  return {
    isImproper: true,
    lowerInf,
    upperInf,
    finiteA,
    finiteB,
    partialValue: partial.signedValue,
    limitStatus: sameDirection ? 'divergent' : 'oscillating',
    limitValue: null,
    limitHintLatex: null,
    hasDiscontinuity: partial.hasDiscontinuity,
    warningMessage: partial.warningMessage,
  };
}

// ── 5. Didaktischer Schritt-für-Schritt-Ableitungslöser (für Graph-Modus) ──

function detectDerivativeRule(node: ExprNode): {
  label: string;
  explanation: string;
  formulaLatex: string;
} {
  if (!dependsOn(node, 'x')) {
    return {
      label: 'Konstantenregel',
      explanation: 'Eine Konstante hat überall die Steigung 0.',
      formulaLatex: '\\dfrac{d}{dx}(c) = 0',
    };
  }
  if (node.type === 'binary') {
    if (node.op === '+' || node.op === '-') {
      return {
        label: 'Summenregel',
        explanation: 'Jeder Summand wird einzeln abgeleitet.',
        formulaLatex: '(u \\pm v)\' = u\' \\pm v\'',
      };
    }
    if (node.op === '*') {
      if (dependsOn(node.left, 'x') && dependsOn(node.right, 'x')) {
        return {
          label: 'Produktregel',
          explanation: 'Beide Faktoren hängen von x ab: erst links ableiten, dann rechts.',
          formulaLatex: '(u \\cdot v)\' = u\'\\cdot v + u \\cdot v\'',
        };
      }
      return {
        label: 'Faktorregel',
        explanation: 'Konstante Faktoren bleiben beim Ableiten unverändert stehen.',
        formulaLatex: '(c \\cdot u)\' = c \\cdot u\'',
      };
    }
    if (node.op === '/') {
      return {
        label: 'Quotientenregel',
        explanation: 'Zähler und Nenner nach der Quotientenregel ableiten.',
        formulaLatex: '\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}',
      };
    }
    if (node.op === '^') {
      if (node.left.type === 'constant' && node.left.name === 'e') {
        return {
          label: 'Exponential- & Kettenregel',
          explanation: 'Die e-Funktion reproduziert sich selbst; mit innerer Ableitung multiplizieren.',
          formulaLatex: '\\left(e^{u(x)}\\right)\' = e^{u(x)} \\cdot u\'(x)',
        };
      }
      return {
        label: 'Potenz- & Kettenregel',
        explanation: 'Exponent nach vorne ziehen, Exponent um 1 verringern, ggf. nachdifferenzieren.',
        formulaLatex: '\\left(u^n\\right)\' = n \\cdot u^{n-1} \\cdot u\'',
      };
    }
  }
  if (node.type === 'call') {
    const isChain = node.arg.type !== 'variable';
    return {
      label: isChain ? 'Kettenregel' : 'Elementare Ableitung',
      explanation: isChain
        ? 'Äußere Funktion ableiten und mit der inneren Ableitung u′(x) multiplizieren.'
        : 'Direkte Standard-Ableitungsregel anwenden.',
      formulaLatex: isChain ? '\\left(f(u(x))\\right)\' = f\'(u(x)) \\cdot u\'(x)' : 'f\'(x)',
    };
  }
  return {
    label: 'Potenzregel',
    explanation: 'Direkte Anwendung der Grundregeln.',
    formulaLatex: '(x^n)\' = n\\cdot x^{n-1}',
  };
}

export function solveDerivative1D(ast: ExprNode, rawExpr?: string): SolveResult | null {
  if (rawExpr && (rawExpr.includes('abs') || rawExpr.includes('|') || rawExpr.includes('log('))) {
    return null;
  }
  const cleanAst = simplify(ast);
  const rawDeriv = differentiate(cleanAst, 'x');
  const cleanDeriv = simplify(rawDeriv);
  const rule = detectDerivativeRule(cleanAst);

  const steps: SolutionStep[] = [
    {
      title: `1. Regel erkennen: ${rule.label}`,
      explanation: rule.explanation,
      latex: rule.formulaLatex,
    },
    {
      title: '2. Ableitungsregel anwenden',
      explanation: 'Term direkt nach x differenzieren:',
      latex: `\\dfrac{d}{dx}\\!\\left(${astToLatex(cleanAst)}\\right) = ${astToLatex(rawDeriv)}`,
    },
    {
      title: '3. Vereinfachen',
      explanation: 'Faktoren ordnen und zusammenfassen:',
      latex: `f\'(x) = ${astToLatex(cleanDeriv)}`,
    },
  ];

  return {
    status: 'symbolic',
    techniqueLabel: `Ableitung · ${rule.label}`,
    antiderivative: cleanDeriv,
    antiderivativeLatex: astToLatex(cleanDeriv),
    steps,
  };
}
