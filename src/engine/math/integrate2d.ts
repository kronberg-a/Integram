import type { CompiledFn1D, CompiledFn2D } from './evaluate';
import { matchExactHint } from './integrate';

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

function gl8Subdivided1D(fn: (t: number) => number, a: number, b: number, panels = 4): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
  if (Math.abs(b - a) < 1e-12) return 0;
  const h = (b - a) / panels;
  let total = 0;
  for (let p = 0; p < panels; p++) {
    const p0 = a + p * h;
    const p1 = p0 + h;
    const half = (p1 - p0) * 0.5;
    const mid = (p0 + p1) * 0.5;
    let sum = 0;
    for (let i = 0; i < 8; i++) {
      const val = fn(mid + half * GL8_X[i]);
      if (!Number.isFinite(val)) return NaN;
      sum += GL8_W[i] * val;
    }
    total += half * sum;
  }
  return total;
}

export interface DoubleIntegralAnalysis {
  signedVolume: number | null;
  totalVolume: number | null;
  exactHintLatex: string | null;
  hasDiscontinuity: boolean;
  warningMessage: string | null;
}

/**
 * Computes \int_a^b \int_{c(x)}^{d(x)} f(x, y) dy dx and total volume \iint |f(x,y)| dA
 * using subdivided 8-point Gauss-Legendre tensor quadrature.
 */
export function integrateDoubleNumeric(
  fn: CompiledFn2D,
  a: number,
  b: number,
  yLoFn: CompiledFn1D,
  yHiFn: CompiledFn1D
): DoubleIntegralAnalysis {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return {
      signedVolume: null,
      totalVolume: null,
      exactHintLatex: null,
      hasDiscontinuity: false,
      warningMessage: 'Ungültige x-Grenzen',
    };
  }

  if (Math.abs(b - a) < 1e-12) {
    return {
      signedVolume: 0,
      totalVolume: 0,
      exactHintLatex: '0',
      hasDiscontinuity: false,
      warningMessage: null,
    };
  }

  const xPanels = 5;
  const yPanels = 5;

  const signed = gl8Subdivided1D(
    (x) => {
      const c = yLoFn(x);
      const d = yHiFn(x);
      if (!Number.isFinite(c) || !Number.isFinite(d)) return NaN;
      return gl8Subdivided1D((y) => fn(x, y), c, d, yPanels);
    },
    a,
    b,
    xPanels
  );

  const absVol = gl8Subdivided1D(
    (x) => {
      const c = yLoFn(x);
      const d = yHiFn(x);
      if (!Number.isFinite(c) || !Number.isFinite(d)) return NaN;
      const lo = Math.min(c, d);
      const hi = Math.max(c, d);
      return gl8Subdivided1D((y) => Math.abs(fn(x, y)), lo, hi, yPanels);
    },
    Math.min(a, b),
    Math.max(a, b),
    xPanels
  );

  if (!Number.isFinite(signed) || !Number.isFinite(absVol)) {
    return {
      signedVolume: null,
      totalVolume: null,
      exactHintLatex: null,
      hasDiscontinuity: true,
      warningMessage: 'Polstelle oder Definitionslücke im Integrationsgebiet R.',
    };
  }

  const cleanSigned = Math.abs(signed) < 1e-10 ? 0 : signed;
  const cleanAbs = Math.abs(absVol) < 1e-10 ? 0 : absVol;

  return {
    signedVolume: cleanSigned,
    totalVolume: cleanAbs,
    exactHintLatex: matchExactHint(cleanSigned),
    hasDiscontinuity: false,
    warningMessage: null,
  };
}

export interface FubiniSliceInfo {
  x0: number;
  yMin: number;
  yMax: number;
  sliceArea: number | null;
}

export function computeFubiniSlice(
  fn: CompiledFn2D,
  yLoFn: CompiledFn1D,
  yHiFn: CompiledFn1D,
  x0: number
): FubiniSliceInfo {
  const yMin = yLoFn(x0);
  const yMax = yHiFn(x0);
  if (!Number.isFinite(yMin) || !Number.isFinite(yMax)) {
    return { x0, yMin: NaN, yMax: NaN, sliceArea: null };
  }
  const area = gl8Subdivided1D((y) => fn(x0, y), yMin, yMax, 6);
  return {
    x0,
    yMin,
    yMax,
    sliceArea: Number.isFinite(area) ? (Math.abs(area) < 1e-10 ? 0 : area) : null,
  };
}

/**
 * Computes \int_{thetaMin}^{thetaMax} \int_{rMin}^{rMax} f(r cos t, r sin t) * r dr dt
 */
export function integratePolarNumeric(
  fn: CompiledFn2D,
  rMin: number,
  rMax: number,
  thetaMin: number,
  thetaMax: number
): DoubleIntegralAnalysis {
  if (!Number.isFinite(rMin) || !Number.isFinite(rMax) || !Number.isFinite(thetaMin) || !Number.isFinite(thetaMax)) {
    return {
      signedVolume: null,
      totalVolume: null,
      exactHintLatex: null,
      hasDiscontinuity: false,
      warningMessage: 'Ungültige Polargrenzen',
    };
  }
  const signed = gl8Subdivided1D(
    (theta) => {
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      return gl8Subdivided1D((r) => fn(r * c, r * s) * r, rMin, rMax, 5);
    },
    thetaMin,
    thetaMax,
    6
  );

  const absVol = gl8Subdivided1D(
    (theta) => {
      const c = Math.cos(theta);
      const s = Math.sin(theta);
      return gl8Subdivided1D((r) => Math.abs(fn(r * c, r * s)) * r, rMin, rMax, 5);
    },
    thetaMin,
    thetaMax,
    6
  );

  if (!Number.isFinite(signed) || !Number.isFinite(absVol)) {
    return {
      signedVolume: null,
      totalVolume: null,
      exactHintLatex: null,
      hasDiscontinuity: true,
      warningMessage: 'Polstelle oder Definitionslücke im Polargebiet.',
    };
  }

  const cleanSigned = Math.abs(signed) < 1e-10 ? 0 : signed;
  const cleanAbs = Math.abs(absVol) < 1e-10 ? 0 : absVol;
  return {
    signedVolume: cleanSigned,
    totalVolume: cleanAbs,
    exactHintLatex: matchExactHint(cleanSigned),
    hasDiscontinuity: false,
    warningMessage: null,
  };
}

export interface Gradient3DInfo {
  x0: number;
  y0: number;
  z0: number;
  fx: number;
  fy: number;
  norm: number;
}

export function computePartialAndGradient(
  fn: CompiledFn2D,
  x0: number,
  y0: number
): Gradient3DInfo | null {
  const z0 = fn(x0, y0);
  if (!Number.isFinite(z0)) return null;
  const h = 1e-4;
  const fx = (fn(x0 + h, y0) - fn(x0 - h, y0)) / (2 * h);
  const fy = (fn(x0, y0 + h) - fn(x0, y0 - h)) / (2 * h);
  if (!Number.isFinite(fx) || !Number.isFinite(fy)) return null;
  const cleanFx = Math.abs(fx) < 1e-7 ? 0 : fx;
  const cleanFy = Math.abs(fy) < 1e-7 ? 0 : fy;
  return {
    x0,
    y0,
    z0: Math.abs(z0) < 1e-7 ? 0 : z0,
    fx: cleanFx,
    fy: cleanFy,
    norm: Math.hypot(cleanFx, cleanFy),
  };
}
