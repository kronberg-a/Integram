import type { CompiledFn1D } from './evaluate';

// 8-point Gauss-Legendre nodes & weights on [-1, 1]
const GL8_X = [
  -0.9602898564975363,
  -0.7966664774136267,
  -0.525532409916329,
  -0.1834346424956498,
  0.1834346424956498,
  0.525532409916329,
  0.7966664774136267,
  0.9602898564975363,
];

const GL8_W = [
  0.10122853629037626,
  0.22238103445337447,
  0.31370664587788729,
  0.36268378337836198,
  0.36268378337836198,
  0.31370664587788729,
  0.22238103445337447,
  0.10122853629037626,
];

// 4-point Gauss-Legendre for fast cumulative F(x) stepping
const GL4_X = [
  -0.8611363115940526,
  -0.3399810435848563,
  0.3399810435848563,
  0.8611363115940526,
];

const GL4_W = [
  0.3478548451374538,
  0.6521451548625461,
  0.6521451548625461,
  0.3478548451374538,
];

function gl8(fn: CompiledFn1D, a: number, b: number): number {
  const half = (b - a) * 0.5;
  const mid = (a + b) * 0.5;
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    const y = fn(mid + half * GL8_X[i]);
    if (!Number.isFinite(y)) return NaN;
    sum += GL8_W[i] * y;
  }
  return half * sum;
}

function gl4(fn: CompiledFn1D, a: number, b: number): number {
  const half = (b - a) * 0.5;
  const mid = (a + b) * 0.5;
  let sum = 0;
  for (let i = 0; i < 4; i++) {
    const y = fn(mid + half * GL4_X[i]);
    if (!Number.isFinite(y)) return NaN;
    sum += GL4_W[i] * y;
  }
  return half * sum;
}

function adaptiveGL8(
  fn: CompiledFn1D,
  a: number,
  b: number,
  tol: number,
  whole: number,
  depth: number
): number {
  const mid = (a + b) * 0.5;
  const left = gl8(fn, a, mid);
  const right = gl8(fn, mid, b);
  if (!Number.isFinite(left) || !Number.isFinite(right)) return NaN;

  const combined = left + right;
  if (depth <= 0 || Math.abs(combined - whole) <= tol) {
    return combined;
  }

  return (
    adaptiveGL8(fn, a, mid, tol * 0.5, left, depth - 1) +
    adaptiveGL8(fn, mid, b, tol * 0.5, right, depth - 1)
  );
}

export interface IntegralAnalysis {
  signedValue: number | null;
  totalArea: number | null;
  reversed: boolean;
  hasDiscontinuity: boolean;
  discontinuityKind: 'none' | 'pole' | 'domain';
  discontinuityXs: number[];
  warningMessage: string | null;
  exactHintLatex: string | null;
}

export function detectDiscontinuities(
  fn: CompiledFn1D,
  lo: number,
  hi: number,
  samples = 360
): { kind: 'none' | 'pole' | 'domain'; xs: number[] } {
  if (hi - lo < 1e-12) return { kind: 'none', xs: [] };

  const poleXs: number[] = [];
  let hasDomainHole = false;
  const step = (hi - lo) / samples;
  let prevY: number | null = null;

  for (let i = 0; i <= samples; i++) {
    // Nudge endpoints slightly inside so removable/endpoint logs don't false-trigger unless truly undefined
    const x =
      i === 0
        ? lo + Math.min(1e-7, step * 0.1)
        : i === samples
        ? hi - Math.min(1e-7, step * 0.1)
        : lo + i * step;
    const y = fn(x);

    if (Number.isNaN(y)) {
      hasDomainHole = true;
      prevY = null;
      continue;
    }

    if (!Number.isFinite(y) || Math.abs(y) > 1e5) {
      if (poleXs.length === 0 || x - poleXs[poleXs.length - 1] > step * 3) {
        poleXs.push(x);
      }
      prevY = null;
      continue;
    }

    // Detect sign flip across a vertical asymptote (e.g., 1/x between -eps and +eps)
    if (prevY !== null && Math.sign(prevY) !== Math.sign(y)) {
      const midX = x - step * 0.5;
      const midY = fn(midX);
      const jump = Math.abs(y - prevY);
      if (
        !Number.isFinite(midY) ||
        Math.abs(midY) > Math.max(50, jump * 4) ||
        (Math.abs(prevY) > 15 && Math.abs(y) > 15 && Math.abs(midY) > 40)
      ) {
        // Refine pole location with a few bisection steps
        let a = x - step;
        let b = x;
        for (let k = 0; k < 12; k++) {
          const m = (a + b) * 0.5;
          const fm = fn(m);
          if (!Number.isFinite(fm)) {
            a = m;
            b = m;
            break;
          }
          if (Math.sign(fm) === Math.sign(prevY)) {
            a = m;
          } else {
            b = m;
          }
        }
        const refined = (a + b) * 0.5;
        const probe = fn(refined);
        if (!Number.isFinite(probe) || Math.abs(probe) > 200) {
          if (poleXs.length === 0 || refined - poleXs[poleXs.length - 1] > step * 3) {
            poleXs.push(refined);
          }
        }
      }
    }

    prevY = y;
  }

  if (poleXs.length > 0) return { kind: 'pole', xs: poleXs };
  if (hasDomainHole) return { kind: 'domain', xs: [] };
  return { kind: 'none', xs: [] };
}

export function matchExactHint(value: number): string | null {
  if (!Number.isFinite(value)) return null;
  const eps = 1e-7;

  if (Math.abs(value) < eps) return '0';

  // Clean integer
  const nearestInt = Math.round(value);
  if (Math.abs(value - nearestInt) < eps && Math.abs(nearestInt) <= 1000) {
    return String(nearestInt);
  }

  // Clean small rational p/q
  for (let q = 2; q <= 8; q++) {
    const p = Math.round(value * q);
    if (p !== 0 && Math.abs(p) <= 24 && Math.abs(value - p / q) < eps) {
      const sign = p < 0 ? '-' : '';
      const absP = Math.abs(p);
      return `${sign}\\dfrac{${absP}}{${q}}`;
    }
  }

  // Clean multiples of pi: (p/q) * pi
  const piRatio = value / Math.PI;
  for (let q = 1; q <= 8; q++) {
    const p = Math.round(piRatio * q);
    if (p !== 0 && Math.abs(p) <= 12 && Math.abs(piRatio - p / q) < eps) {
      const sign = p < 0 ? '-' : '';
      const absP = Math.abs(p);
      if (q === 1) return absP === 1 ? `${sign}\\pi` : `${sign}${absP}\\pi`;
      return absP === 1
        ? `${sign}\\dfrac{\\pi}{${q}}`
        : `${sign}\\dfrac{${absP}\\pi}{${q}}`;
    }
  }

  // Clean multiples of e
  const eRatio = value / Math.E;
  if (Math.abs(eRatio - Math.round(eRatio)) < eps && Math.abs(Math.round(eRatio)) <= 6) {
    const k = Math.round(eRatio);
    if (k === 1) return 'e';
    if (k === -1) return '-e';
    return `${k}e`;
  }

  return null;
}

export function integrateNumeric(
  fn: CompiledFn1D,
  a: number,
  b: number
): IntegralAnalysis {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return {
      signedValue: null,
      totalArea: null,
      reversed: false,
      hasDiscontinuity: false,
      discontinuityKind: 'none',
      discontinuityXs: [],
      warningMessage: 'Ungültige Integrationsgrenzen',
      exactHintLatex: null,
    };
  }

  if (Math.abs(b - a) < 1e-12) {
    return {
      signedValue: 0,
      totalArea: 0,
      reversed: false,
      hasDiscontinuity: false,
      discontinuityKind: 'none',
      discontinuityXs: [],
      warningMessage: null,
      exactHintLatex: '0',
    };
  }

  const reversed = a > b;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);

  const disc = detectDiscontinuities(fn, lo, hi);
  if (disc.kind !== 'none') {
    return {
      signedValue: null,
      totalArea: null,
      reversed,
      hasDiscontinuity: true,
      discontinuityKind: disc.kind,
      discontinuityXs: disc.xs,
      warningMessage:
        disc.kind === 'pole'
          ? 'Polstelle / vertikale Asymptote im Intervall — uneigentliches Integral!'
          : 'Definitionslücke im Intervall — Funktion hier nicht reell definiert.',
      exactHintLatex: null,
    };
  }

  // Split into 8 initial panels to catch oscillations reliably
  const panels = 8;
  const panelWidth = (hi - lo) / panels;
  let signedSum = 0;
  let absSum = 0;
  const absFn: CompiledFn1D = (x) => Math.abs(fn(x));

  for (let i = 0; i < panels; i++) {
    const p0 = lo + i * panelWidth;
    const p1 = p0 + panelWidth;
    const wSigned = gl8(fn, p0, p1);
    const wAbs = gl8(absFn, p0, p1);
    if (!Number.isFinite(wSigned) || !Number.isFinite(wAbs)) {
      return {
        signedValue: null,
        totalArea: null,
        reversed,
        hasDiscontinuity: true,
        discontinuityKind: 'domain',
        discontinuityXs: [],
        warningMessage: 'Numerische Auswertung nicht endlich im Intervall.',
        exactHintLatex: null,
      };
    }
    signedSum += adaptiveGL8(fn, p0, p1, 1e-9, wSigned, 10);
    absSum += adaptiveGL8(absFn, p0, p1, 1e-8, wAbs, 10);
  }

  if (!Number.isFinite(signedSum) || !Number.isFinite(absSum)) {
    return {
      signedValue: null,
      totalArea: null,
      reversed,
      hasDiscontinuity: true,
      discontinuityKind: 'pole',
      discontinuityXs: [],
      warningMessage: 'Integral divergiert oder hat eine Singularität im Intervall.',
      exactHintLatex: null,
    };
  }

  const finalSigned = reversed ? -signedSum : signedSum;
  // Clean tiny floating-point noise near 0
  const cleanSigned = Math.abs(finalSigned) < 1e-10 ? 0 : finalSigned;
  const cleanAbs = Math.abs(absSum) < 1e-10 ? 0 : absSum;

  return {
    signedValue: cleanSigned,
    totalArea: cleanAbs,
    reversed,
    hasDiscontinuity: false,
    discontinuityKind: 'none',
    discontinuityXs: [],
    warningMessage: null,
    exactHintLatex: matchExactHint(cleanSigned),
  };
}

export type RiemannMethod = 'left' | 'midpoint' | 'right' | 'trapezoid';

export interface RiemannSlice {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  sampleX: number;
  sampleY: number;
}

export interface RiemannResult {
  sum: number | null;
  slices: RiemannSlice[];
}

export function computeRiemann(
  fn: CompiledFn1D,
  a: number,
  b: number,
  n: number,
  method: RiemannMethod
): RiemannResult {
  const count = Math.max(1, Math.min(200, Math.round(n)));
  const dx = (b - a) / count;
  const slices: RiemannSlice[] = [];
  let sum = 0;
  let valid = true;

  for (let i = 0; i < count; i++) {
    const x0 = a + i * dx;
    const x1 = a + (i + 1) * dx;
    if (method === 'trapezoid') {
      const y0 = fn(x0);
      const y1 = fn(x1);
      if (!Number.isFinite(y0) || !Number.isFinite(y1)) {
        valid = false;
      } else {
        sum += 0.5 * (y0 + y1) * dx;
      }
      slices.push({ x0, x1, y0, y1, sampleX: (x0 + x1) * 0.5, sampleY: 0.5 * (y0 + y1) });
    } else {
      const sampleX =
        method === 'left' ? x0 : method === 'right' ? x1 : (x0 + x1) * 0.5;
      const sampleY = fn(sampleX);
      if (!Number.isFinite(sampleY)) {
        valid = false;
      } else {
        sum += sampleY * dx;
      }
      slices.push({ x0, x1, y0: sampleY, y1: sampleY, sampleX, sampleY });
    }
  }

  return {
    sum: valid && Number.isFinite(sum) ? sum : null,
    slices,
  };
}

export interface CumulativePoint {
  x: number;
  F: number;
}

/**
 * Samples F(x) = \int_a^x f(t) dt across [xMin, xMax] incrementally from x = a.
 */
export function sampleCumulativeAntiderivative(
  fn: CompiledFn1D,
  a: number,
  xMin: number,
  xMax: number,
  totalSteps = 220
): CumulativePoint[] {
  if (!Number.isFinite(a) || xMax <= xMin) return [];

  const dx = (xMax - xMin) / totalSteps;
  const clampedA = Math.max(xMin, Math.min(xMax, a));
  const anchorIdx = Math.round((clampedA - xMin) / dx);
  const anchorX = xMin + anchorIdx * dx;

  // Compute offset from exact a to anchorX
  let anchorVal = 0;
  if (Math.abs(anchorX - a) > 1e-9) {
    // If a is outside viewport, integrate in substeps
    const dist = Math.abs(anchorX - a);
    const subSteps = Math.max(4, Math.min(80, Math.ceil(dist / Math.max(dx, 0.05))));
    const h = (anchorX - a) / subSteps;
    for (let i = 0; i < subSteps; i++) {
      const seg = gl4(fn, a + i * h, a + (i + 1) * h);
      if (!Number.isFinite(seg)) {
        anchorVal = NaN;
        break;
      }
      anchorVal += seg;
    }
  }

  const pts: CumulativePoint[] = new Array(totalSteps + 1);
  pts[anchorIdx] = { x: anchorX, F: anchorVal };

  // March right from anchorIdx
  let accRight = anchorVal;
  for (let i = anchorIdx + 1; i <= totalSteps; i++) {
    const xPrev = xMin + (i - 1) * dx;
    const xCurr = xMin + i * dx;
    const seg = gl4(fn, xPrev, xCurr);
    if (!Number.isFinite(seg) || Math.abs(seg) > 1e4) {
      accRight = NaN;
    } else if (Number.isFinite(accRight)) {
      accRight += seg;
    }
    pts[i] = { x: xCurr, F: accRight };
  }

  // March left from anchorIdx
  let accLeft = anchorVal;
  for (let i = anchorIdx - 1; i >= 0; i--) {
    const xPrev = xMin + (i + 1) * dx;
    const xCurr = xMin + i * dx;
    const seg = gl4(fn, xPrev, xCurr); // note xCurr < xPrev so sign is automatic
    if (!Number.isFinite(seg) || Math.abs(seg) > 1e4) {
      accLeft = NaN;
    } else if (Number.isFinite(accLeft)) {
      accLeft += seg;
    }
    pts[i] = { x: xCurr, F: accLeft };
  }

  return pts;
}

export function formatDecimalDE(value: number, digits = 4): string {
  if (!Number.isFinite(value)) return '—';
  const rounded = Math.abs(value) < 1e-10 ? 0 : value;
  const fixed = rounded.toFixed(digits).replace(/\.?0+$/, '');
  return fixed.replace('.', ',');
}

export interface IntersectionPoint {
  x: number;
  y: number;
}

/**
 * Finds intersection points of f(x) and g(x) on [xMin, xMax] via sign-change scan + bisection.
 */
export function findIntersections(
  f: CompiledFn1D,
  g: CompiledFn1D,
  xMin: number,
  xMax: number,
  samples = 240
): IntersectionPoint[] {
  if (!Number.isFinite(xMin) || !Number.isFinite(xMax) || xMax <= xMin) return [];
  const step = (xMax - xMin) / samples;
  const roots: IntersectionPoint[] = [];

  const diff = (x: number) => f(x) - g(x);

  let prevX = xMin;
  let prevD = diff(prevX);

  for (let i = 1; i <= samples; i++) {
    const currX = xMin + i * step;
    const currD = diff(currX);

    if (Number.isFinite(prevD) && Number.isFinite(currD)) {
      if (Math.abs(currD) < 1e-7) {
        const y = f(currX);
        if (Number.isFinite(y) && (roots.length === 0 || currX - roots[roots.length - 1].x > step * 0.5)) {
          roots.push({ x: currX, y });
        }
      } else if (prevD * currD < 0) {
        // Bisection refinement
        let lo = prevX;
        let hi = currX;
        let dLo = prevD;
        for (let iter = 0; iter < 26; iter++) {
          const mid = 0.5 * (lo + hi);
          const dMid = diff(mid);
          if (!Number.isFinite(dMid)) break;
          if (Math.abs(dMid) < 1e-9) {
            lo = mid;
            hi = mid;
            break;
          }
          if (dLo * dMid <= 0) {
            hi = mid;
          } else {
            lo = mid;
            dLo = dMid;
          }
        }
        const rx = 0.5 * (lo + hi);
        const ry = f(rx);
        const verify = Math.abs(diff(rx));
        if (
          Number.isFinite(ry) &&
          verify < 1e-3 &&
          (roots.length === 0 || rx - roots[roots.length - 1].x > step * 0.5)
        ) {
          roots.push({ x: rx, y: ry });
        }
      }
    }

    prevX = currX;
    prevD = currD;
  }

  return roots.slice(0, 10);
}
