import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Pause, Play, Plus, Star, X } from 'lucide-react';
import { KaTeX } from '@/components/math/KaTeX';
import {
  IntegralCanvas2D,
  type Viewport2D,
  type VisualMode,
} from '@/components/lab/IntegralCanvas2D';
import {
  IntegralCanvas3D,
  type CoordSystem3D,
  type VisualMode3D,
} from '@/components/lab/IntegralCanvas3D';
import {
  IntegralCanvasRevolve3D,
  type RevolveAxis,
} from '@/components/lab/IntegralCanvasRevolve3D';
import { MatrixLabView } from '@/components/lab/MatrixLabView';
import { StochastikLabView } from '@/components/lab/StochastikLabView';
import { MaeLabView } from '@/components/lab/MaeLabView';
import { ComplexLabView } from '@/components/lab/ComplexLabView';
import { OdeLabView } from '@/components/lab/OdeLabView';
import { LabTogglePill } from '@/components/lab/LabTogglePill';
import { LabSlider } from '@/components/lab/LabSlider';
import { CapsuleBar } from '@/components/ui/CapsuleBar';
import { MathKeypad, type ActiveSlot } from '@/components/lab/MathKeypad';
import { SolutionStepsCard } from '@/components/lab/SolutionStepsCard';
import type { LabDimension, LabLaunchConfig } from '@/engine/math/labBridge';
import {
  astToLatex,
  compileExpr1D,
  compileExpr2D,
  computeArcLength,
  computeFubiniSlice,
  computePartialAndGradient,
  computeRiemann,
  computeTaylorPoly,
  differentiate,
  evaluateExpr,
  evaluateImproperIntegral,
  findCriticalFeatures,
  findIntersections,
  findLikelyDegreeAngle,
  formatDecimalDE,
  integrateDoubleNumeric,
  integrateNumeric,
  integratePolarNumeric,
  parseExpression,
  simplify,
  solveDerivative1D,
  solveDoubleIntegral,
  solveIntegral1D,
  usesTrigOrPi,
  type CompiledFn1D,
  type CriticalFeature,
  type ExprNode,
  type RiemannMethod,
} from '@/engine/math';

interface LabPreset2D {
  id: string;
  label: string;
  integrand: string;
  lower: string;
  upper: string;
}

interface LabPreset3D {
  id: string;
  label: string;
  integrand: string;
  xLower: string;
  xUpper: string;
  yLower: string;
  yUpper: string;
}

interface LabPresetRevolve {
  id: string;
  label: string;
  integrand: string;
  secondFn?: string;
  lower: string;
  upper: string;
  axis: RevolveAxis;
}

const PRESETS_2D: LabPreset2D[] = [
  { id: 'xsinx', label: 'x·sin(x)', integrand: 'x*sin(x)', lower: '0', upper: 'pi' },
  { id: 'x2m1', label: 'x² − 1', integrand: 'x^2 - 1', lower: '-2', upper: '2' },
  { id: 'sin2pi', label: 'sin(x)', integrand: 'sin(x)', lower: '0', upper: '2*pi' },
  { id: 'gauss', label: 'e^(−x²)', integrand: 'e^(-x^2)', lower: '-2', upper: '2' },
  { id: 'arctan', label: '1/(1+x²)', integrand: '1/(1+x^2)', lower: '-1', upper: '1' },
  { id: 'inf-conv', label: '1/x² [1,∞]', integrand: '1/x^2', lower: '1', upper: 'inf' },
  { id: 'inf-div', label: '1/x [1,∞]', integrand: '1/x', lower: '1', upper: 'inf' },
  { id: 'pole', label: '1/x [−1,2]', integrand: '1/x', lower: '-1', upper: '2' },
];

const PRESETS_REVOLVE: LabPresetRevolve[] = [
  { id: 'paraboloid-r', label: '√x (Paraboloid)', integrand: 'sqrt(x)', lower: '0', upper: '4', axis: 'x' },
  { id: 'washer', label: 'Hohlkörper', integrand: 'sqrt(x)', secondFn: '0.5*x', lower: '0', upper: '4', axis: 'x' },
  { id: 'shell-sin', label: 'Schale sin(x)', integrand: 'sin(x)', lower: '0', upper: 'pi', axis: 'y' },
  { id: 'gabriel', label: 'Gabriels Horn', integrand: '1/x', lower: '1', upper: '15', axis: 'x' },
  { id: 'vase', label: 'Sinus-Vase', integrand: 'sin(x) + 1.5', lower: '0', upper: '2*pi', axis: 'x' },
];

const PRESETS_3D: LabPreset3D[] = [
  {
    id: 'paraboloid',
    label: '4 − x² − y²',
    integrand: '4 - x^2 - y^2',
    xLower: '0',
    xUpper: '1',
    yLower: '0',
    yUpper: '1',
  },
  {
    id: 'wave',
    label: 'sin(x)·cos(y)',
    integrand: 'sin(x)*cos(y)',
    xLower: '0',
    xUpper: 'pi',
    yLower: '0',
    yUpper: 'pi/2',
  },
  {
    id: 'triangle',
    label: 'x·y (Dreieck)',
    integrand: 'x*y',
    xLower: '0',
    xUpper: '2',
    yLower: '0',
    yUpper: 'x',
  },
  {
    id: 'saddle',
    label: 'x² − y²',
    integrand: 'x^2 - y^2',
    xLower: '-1',
    xUpper: '1',
    yLower: '-1',
    yUpper: '1',
  },
  {
    id: 'gauss2d',
    label: 'e^(−x²−y²)',
    integrand: 'e^(-(x^2 + y^2))',
    xLower: '-1.5',
    xUpper: '1.5',
    yLower: '-1.5',
    yUpper: '1.5',
  },
];

function computeAutoViewport(fn: CompiledFn1D | null, a: number, b: number): Viewport2D {
  const safeA = Number.isFinite(a) ? a : -2;
  const safeB = Number.isFinite(b) ? b : 2;
  const lo = Math.min(safeA, safeB);
  const hi = Math.max(safeA, safeB);
  const span = Math.max(2, hi - lo);
  const padX = span * 0.35;
  const xMin = lo - padX;
  const xMax = hi + padX;

  let yMin = -1;
  let yMax = 2;

  if (fn) {
    const vals: number[] = [];
    const samples = 140;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (i / samples) * (xMax - xMin);
      const y = fn(x);
      if (Number.isFinite(y) && Math.abs(y) < 40) {
        vals.push(y);
      }
    }
    if (vals.length > 0) {
      vals.sort((u, v) => u - v);
      const pLo = vals[Math.floor(vals.length * 0.03)];
      const pHi = vals[Math.floor(vals.length * 0.97)];
      yMin = Math.min(0, pLo);
      yMax = Math.max(0, pHi);
      const ySpan = Math.max(1.5, yMax - yMin);
      yMin -= ySpan * 0.22;
      yMax += ySpan * 0.22;
    }
  }

  return { xMin, xMax, yMin, yMax };
}

interface IntegralLabPageProps {
  initialConfig?: LabLaunchConfig | null;
}

export function IntegralLabPage({ initialConfig }: IntegralLabPageProps = {}) {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [dimension, setDimension] = useState<LabDimension>('2d');
  const [savedFavs2D, setSavedFavs2D] = useState<LabPreset2D[]>(() => {
    try {
      const raw = window.localStorage.getItem('calculus-stern-lab-favs');
      return raw ? (JSON.parse(raw) as LabPreset2D[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0 });
  }, [dimension]);
  const [showRadInfo, setShowRadInfo] = useState(false);
  const [activeSlot, setActiveSlot] = useState<ActiveSlot | null>(null);
  const [revolveDiskT, setRevolveDiskT] = useState(0.5);
  const [showRevolveDisk, setShowRevolveDisk] = useState(true);
  const [revolveAxis, setRevolveAxis] = useState<RevolveAxis>('x');
  const [activePresetRevolve, setActivePresetRevolve] = useState<string | null>(null);

  // ── 2D State ────────────────────────────────────────────────────────
  const [integrandExpr, setIntegrandExpr] = useState('x*sin(x)');
  const [hasSecondFn, setHasSecondFn] = useState(false);
  const [secondFnExpr, setSecondFnExpr] = useState('0.5*x');
  const [lowerExpr, setLowerExpr] = useState('0');
  const [upperExpr, setUpperExpr] = useState('pi');
  const [activePreset2D, setActivePreset2D] = useState<string | null>('xsinx');
  const [visualMode, setVisualMode] = useState<VisualMode>('area');
  const [riemannN, setRiemannN] = useState(12);
  const [riemannMethod, setRiemannMethod] = useState<RiemannMethod>('midpoint');
  const [arcSegments, setArcSegments] = useState(10);
  const [inspectX, setInspectX] = useState(1);
  const [showTangent, setShowTangent] = useState(true);
  const [showDerivativeCurve, setShowDerivativeCurve] = useState(false);
  const [showCriticalPoints, setShowCriticalPoints] = useState(true);
  const [selectedFeature, setSelectedFeature] = useState<CriticalFeature | null>(null);
  const [showTaylor, setShowTaylor] = useState(false);
  const [taylorDegree, setTaylorDegree] = useState(3);
  const [improperCutoffR, setImproperCutoffR] = useState(12);
  const [improperPlaying, setImproperPlaying] = useState(false);

  // ── 3D State ────────────────────────────────────────────────────────
  const [integrand3DExpr, setIntegrand3DExpr] = useState('4 - x^2 - y^2');
  const [xLowerExpr, setXLowerExpr] = useState('0');
  const [xUpperExpr, setXUpperExpr] = useState('1');
  const [yLowerExpr, setYLowerExpr] = useState('0');
  const [yUpperExpr, setYUpperExpr] = useState('1');
  const [activePreset3D, setActivePreset3D] = useState<string | null>('paraboloid');
  const [visualMode3D, setVisualMode3D] = useState<VisualMode3D>('volume');
  const [fubiniT, setFubiniT] = useState(0.5);
  const [coordSystem3D, setCoordSystem3D] = useState<CoordSystem3D>('cartesian');
  const [polarRMax, setPolarRMax] = useState(1.5);
  const [polarThetaMax, setPolarThetaMax] = useState(Math.PI * 2);
  const [gradTx, setGradTx] = useState(0.65);
  const [gradTy, setGradTy] = useState(0.55);
  const [showTangentPlane, setShowTangentPlane] = useState(true);
  const [showPartialCurves, setShowPartialCurves] = useState(true);

  // Apply external "Im Labor öffnen" launch config
  useEffect(() => {
    if (!initialConfig) return;
    setDimension(initialConfig.dimension);
    setActiveSlot(null);
    if (
      initialConfig.dimension === 'matrix' ||
      initialConfig.dimension === 'stochastik' ||
      initialConfig.dimension === 'mae' ||
      initialConfig.dimension === 'complex' ||
      initialConfig.dimension === 'ode'
    ) {
      return;
    }
    if (initialConfig.dimension === '3d') {
      setIntegrand3DExpr(initialConfig.integrand);
      if (initialConfig.lower) setXLowerExpr(initialConfig.lower);
      if (initialConfig.upper) setXUpperExpr(initialConfig.upper);
      if (initialConfig.yLower) setYLowerExpr(initialConfig.yLower);
      if (initialConfig.yUpper) setYUpperExpr(initialConfig.yUpper);
      setActivePreset3D(null);
    } else {
      setIntegrandExpr(initialConfig.integrand);
      setHasSecondFn(false);
      if (initialConfig.lower) setLowerExpr(initialConfig.lower);
      if (initialConfig.upper) setUpperExpr(initialConfig.upper);
      if (initialConfig.mode) setVisualMode(initialConfig.mode);
      setActivePreset2D(null);

      const pFn = parseExpression(initialConfig.integrand);
      const pLo = parseExpression(initialConfig.lower ?? '0');
      const pHi = parseExpression(initialConfig.upper ?? 'pi');
      const nextFn = pFn.ok ? compileExpr1D(pFn.ast) : null;
      const nextA = pLo.ok ? evaluateExpr(pLo.ast) : -2;
      const nextB = pHi.ok ? evaluateExpr(pHi.ast) : 2;
      setViewport(computeAutoViewport(nextFn, nextA, nextB));
    }
  }, [initialConfig]);

  // ── 2D Parsing & Evaluation ─────────────────────────────────────────
  const parsedIntegrand = useMemo(() => parseExpression(integrandExpr), [integrandExpr]);
  const parsedSecondFn = useMemo(
    () => (hasSecondFn ? parseExpression(secondFnExpr) : null),
    [hasSecondFn, secondFnExpr]
  );
  const parsedLower = useMemo(() => parseExpression(lowerExpr), [lowerExpr]);
  const parsedUpper = useMemo(() => parseExpression(upperExpr), [upperExpr]);

  const compiledFn = useMemo(
    () => (parsedIntegrand.ok ? compileExpr1D(parsedIntegrand.ast) : null),
    [parsedIntegrand]
  );
  const compiledSecondFn = useMemo(
    () => (parsedSecondFn && parsedSecondFn.ok ? compileExpr1D(parsedSecondFn.ast) : null),
    [parsedSecondFn]
  );
  const activeDiffFn = useMemo<CompiledFn1D | null>(() => {
    if (!compiledFn) return null;
    if (compiledSecondFn) return (x) => compiledFn(x) - compiledSecondFn(x);
    return compiledFn;
  }, [compiledFn, compiledSecondFn]);
  const symbolicDerivAst = useMemo(
    () => (parsedIntegrand.ok ? simplify(differentiate(parsedIntegrand.ast, 'x')) : null),
    [parsedIntegrand]
  );
  const compiledDerivFn = useMemo(() => {
    if (!compiledFn) return null;
    // Use central numerical derivative fallback when AST contains abs/log10 where symbolic diff returns 0
    if (
      parsedIntegrand.ok &&
      !integrandExpr.includes('abs') &&
      !integrandExpr.includes('|') &&
      !integrandExpr.includes('log(') &&
      symbolicDerivAst
    ) {
      return compileExpr1D(symbolicDerivAst);
    }
    return (x: number) => {
      const h = 1e-5;
      return (compiledFn(x + h) - compiledFn(x - h)) / (2 * h);
    };
  }, [compiledFn, parsedIntegrand, integrandExpr, symbolicDerivAst]);

  const inspectReadout = useMemo(() => {
    if (!compiledFn) return null;
    const y = compiledFn(inspectX);
    const slope = compiledDerivFn ? compiledDerivFn(inspectX) : NaN;
    return {
      x: inspectX,
      y: Number.isFinite(y) ? y : null,
      slope: Number.isFinite(slope) ? slope : null,
    };
  }, [compiledFn, compiledDerivFn, inspectX]);
  const boundA = useMemo(
    () => (parsedLower.ok ? evaluateExpr(parsedLower.ast) : NaN),
    [parsedLower]
  );
  const boundB = useMemo(
    () => (parsedUpper.ok ? evaluateExpr(parsedUpper.ast) : NaN),
    [parsedUpper]
  );
  const isImproperBounds =
    boundA === Infinity || boundA === -Infinity || boundB === Infinity || boundB === -Infinity;

  const effectiveBoundA = useMemo(() => {
    if (boundA === -Infinity) return -improperCutoffR;
    if (boundA === Infinity) return improperCutoffR;
    return boundA;
  }, [boundA, improperCutoffR]);

  const effectiveBoundB = useMemo(() => {
    if (boundB === Infinity) return improperCutoffR;
    if (boundB === -Infinity) return -improperCutoffR;
    return boundB;
  }, [boundB, improperCutoffR]);

  // Animate improper cutoff R -> 100 when Play is active
  useEffect(() => {
    if (!improperPlaying || !isImproperBounds) {
      if (improperPlaying && !isImproperBounds) setImproperPlaying(false);
      return;
    }
    const id = window.setInterval(() => {
      setImproperCutoffR((prev) => {
        if (prev >= 100) {
          setImproperPlaying(false);
          return 100;
        }
        return Math.min(100, Number((prev + (prev < 20 ? 1 : 2.5)).toFixed(1)));
      });
    }, 90);
    return () => window.clearInterval(id);
  }, [improperPlaying, isImproperBounds]);

  const preferPiScale = useMemo(() => {
    return (
      (parsedIntegrand.ok && usesTrigOrPi(parsedIntegrand.ast)) ||
      (parsedLower.ok && usesTrigOrPi(parsedLower.ast)) ||
      (parsedUpper.ok && usesTrigOrPi(parsedUpper.ast))
    );
  }, [parsedIntegrand, parsedLower, parsedUpper]);

  const [viewport, setViewport] = useState<Viewport2D>(() =>
    computeAutoViewport(compiledFn, effectiveBoundA, effectiveBoundB)
  );

  const handleAutoFit = useCallback(() => {
    setViewport(computeAutoViewport(compiledFn, effectiveBoundA, effectiveBoundB));
  }, [compiledFn, effectiveBoundA, effectiveBoundB]);

  const improperAnalysis = useMemo(() => {
    if (!activeDiffFn || !isImproperBounds) return null;
    return evaluateImproperIntegral(activeDiffFn, boundA, boundB, improperCutoffR);
  }, [activeDiffFn, isImproperBounds, boundA, boundB, improperCutoffR]);

  const analysis2D = useMemo(() => {
    if (!activeDiffFn || !Number.isFinite(effectiveBoundA) || !Number.isFinite(effectiveBoundB)) {
      return null;
    }
    return integrateNumeric(activeDiffFn, effectiveBoundA, effectiveBoundB);
  }, [activeDiffFn, effectiveBoundA, effectiveBoundB]);

  const criticalFeatures2D = useMemo(() => {
    if (dimension !== '2d' || visualMode !== 'graph' || !showCriticalPoints || !compiledFn) {
      return [];
    }
    return findCriticalFeatures(compiledFn, compiledDerivFn, viewport.xMin, viewport.xMax);
  }, [dimension, visualMode, showCriticalPoints, compiledFn, compiledDerivFn, viewport.xMin, viewport.xMax]);

  const taylorResult = useMemo(() => {
    if (dimension !== '2d' || visualMode !== 'graph' || !showTaylor || !compiledFn) {
      return null;
    }
    return computeTaylorPoly(
      compiledFn,
      inspectX,
      taylorDegree,
      parsedIntegrand.ok ? parsedIntegrand.ast : null,
      integrandExpr
    );
  }, [dimension, visualMode, showTaylor, compiledFn, inspectX, taylorDegree, parsedIntegrand, integrandExpr]);

  const arcLengthStats = useMemo(() => {
    if (
      dimension !== '2d' ||
      visualMode !== 'arclength' ||
      !compiledFn ||
      !Number.isFinite(effectiveBoundA) ||
      !Number.isFinite(effectiveBoundB)
    ) {
      return null;
    }
    return computeArcLength(compiledFn, compiledDerivFn, effectiveBoundA, effectiveBoundB, arcSegments);
  }, [dimension, visualMode, compiledFn, compiledDerivFn, effectiveBoundA, effectiveBoundB, arcSegments]);

  // Rotation solid volume: x-axis Washer/Disk or y-axis Cylindrical Shell
  const analysisRevolve = useMemo(() => {
    if (
      dimension !== 'revolve' ||
      !compiledFn ||
      !Number.isFinite(effectiveBoundA) ||
      !Number.isFinite(effectiveBoundB)
    ) {
      return null;
    }
    const volFn: CompiledFn1D =
      revolveAxis === 'x'
        ? (x) => {
            const y1 = compiledFn(x);
            const y2 = compiledSecondFn ? compiledSecondFn(x) : 0;
            return Math.PI * Math.abs(y1 * y1 - y2 * y2);
          }
        : (x) => {
            const y1 = compiledFn(x);
            const y2 = compiledSecondFn ? compiledSecondFn(x) : 0;
            return 2 * Math.PI * Math.abs(x) * Math.abs(y1 - y2);
          };
    return integrateNumeric(volFn, effectiveBoundA, effectiveBoundB);
  }, [dimension, revolveAxis, compiledFn, compiledSecondFn, effectiveBoundA, effectiveBoundB]);

  // Surface area of revolution around x-axis: O = 2*pi * \int |f(x)| sqrt(1 + f'(x)^2) dx
  const analysisRevolveSurface = useMemo(() => {
    if (
      dimension !== 'revolve' ||
      revolveAxis !== 'x' ||
      hasSecondFn ||
      !compiledFn ||
      !Number.isFinite(effectiveBoundA) ||
      !Number.isFinite(effectiveBoundB)
    ) {
      return null;
    }
    const surfFn: CompiledFn1D = (x) => {
      const y = compiledFn(x);
      const d = compiledDerivFn ? compiledDerivFn(x) : 0;
      if (!Number.isFinite(y) || !Number.isFinite(d)) return NaN;
      return 2 * Math.PI * Math.abs(y) * Math.sqrt(1 + d * d);
    };
    return integrateNumeric(surfFn, effectiveBoundA, effectiveBoundB);
  }, [dimension, revolveAxis, hasSecondFn, compiledFn, compiledDerivFn, effectiveBoundA, effectiveBoundB]);

  const revolveSliceX0 = useMemo(() => {
    if (!Number.isFinite(effectiveBoundA) || !Number.isFinite(effectiveBoundB)) return 0;
    return effectiveBoundA + revolveDiskT * (effectiveBoundB - effectiveBoundA);
  }, [effectiveBoundA, effectiveBoundB, revolveDiskT]);

  const revolveSliceMeasure = useMemo(() => {
    if (!compiledFn || !Number.isFinite(revolveSliceX0)) return null;
    const y1 = compiledFn(revolveSliceX0);
    const y2 = compiledSecondFn ? compiledSecondFn(revolveSliceX0) : 0;
    if (!Number.isFinite(y1) || !Number.isFinite(y2)) return null;
    if (revolveAxis === 'x') {
      return Math.PI * Math.abs(y1 * y1 - y2 * y2);
    }
    return 2 * Math.PI * Math.abs(revolveSliceX0) * Math.abs(y1 - y2);
  }, [compiledFn, compiledSecondFn, revolveAxis, revolveSliceX0]);

  const intersections2D = useMemo(() => {
    if (!compiledFn || !compiledSecondFn) return [];
    return findIntersections(compiledFn, compiledSecondFn, viewport.xMin, viewport.xMax);
  }, [compiledFn, compiledSecondFn, viewport.xMin, viewport.xMax]);

  const riemannStats = useMemo(() => {
    if (
      visualMode !== 'riemann' ||
      !activeDiffFn ||
      !Number.isFinite(effectiveBoundA) ||
      !Number.isFinite(effectiveBoundB)
    ) {
      return null;
    }
    return computeRiemann(activeDiffFn, effectiveBoundA, effectiveBoundB, riemannN, riemannMethod);
  }, [visualMode, activeDiffFn, effectiveBoundA, effectiveBoundB, riemannN, riemannMethod]);

  // ── 3D Parsing & Evaluation ─────────────────────────────────────────
  const parsedIntegrand3D = useMemo(() => parseExpression(integrand3DExpr), [integrand3DExpr]);
  const parsedXLower = useMemo(() => parseExpression(xLowerExpr), [xLowerExpr]);
  const parsedXUpper = useMemo(() => parseExpression(xUpperExpr), [xUpperExpr]);
  const parsedYLower = useMemo(() => parseExpression(yLowerExpr), [yLowerExpr]);
  const parsedYUpper = useMemo(() => parseExpression(yUpperExpr), [yUpperExpr]);

  const compiledFn2D = useMemo(
    () => (parsedIntegrand3D.ok ? compileExpr2D(parsedIntegrand3D.ast) : null),
    [parsedIntegrand3D]
  );
  const boundXLo = useMemo(
    () => (parsedXLower.ok ? evaluateExpr(parsedXLower.ast) : NaN),
    [parsedXLower]
  );
  const boundXHi = useMemo(
    () => (parsedXUpper.ok ? evaluateExpr(parsedXUpper.ast) : NaN),
    [parsedXUpper]
  );
  const compiledYLo = useMemo(
    () => (parsedYLower.ok ? compileExpr1D(parsedYLower.ast) : null),
    [parsedYLower]
  );
  const compiledYHi = useMemo(
    () => (parsedYUpper.ok ? compileExpr1D(parsedYUpper.ast) : null),
    [parsedYUpper]
  );

  const analysis3D = useMemo(() => {
    if (dimension !== '3d' || !compiledFn2D) return null;
    if (coordSystem3D === 'polar') {
      return integratePolarNumeric(compiledFn2D, 0, polarRMax, 0, polarThetaMax);
    }
    if (
      !compiledYLo ||
      !compiledYHi ||
      !Number.isFinite(boundXLo) ||
      !Number.isFinite(boundXHi)
    ) {
      return null;
    }
    return integrateDoubleNumeric(compiledFn2D, boundXLo, boundXHi, compiledYLo, compiledYHi);
  }, [dimension, coordSystem3D, polarRMax, polarThetaMax, compiledFn2D, compiledYLo, compiledYHi, boundXLo, boundXHi]);

  const gradPoint3D = useMemo(() => {
    if (coordSystem3D === 'polar') {
      const r = polarRMax * 0.55 * (0.2 + 0.8 * gradTx);
      const th = gradTy * polarThetaMax;
      return { x0: r * Math.cos(th), y0: r * Math.sin(th) };
    }
    const xLo = Number.isFinite(boundXLo) ? boundXLo : -1;
    const xHi = Number.isFinite(boundXHi) ? boundXHi : 1;
    const x0 = xLo + gradTx * (xHi - xLo);
    const yLo = compiledYLo ? compiledYLo(x0) : -1;
    const yHi = compiledYHi ? compiledYHi(x0) : 1;
    const safeYLo = Number.isFinite(yLo) ? yLo : -1;
    const safeYHi = Number.isFinite(yHi) ? yHi : 1;
    const y0 = safeYLo + gradTy * (safeYHi - safeYLo);
    return { x0, y0 };
  }, [coordSystem3D, polarRMax, polarThetaMax, boundXLo, boundXHi, compiledYLo, compiledYHi, gradTx, gradTy]);

  const gradInfo3D = useMemo(() => {
    if (dimension !== '3d' || visualMode3D !== 'gradient' || !compiledFn2D) return null;
    return computePartialAndGradient(compiledFn2D, gradPoint3D.x0, gradPoint3D.y0);
  }, [dimension, visualMode3D, compiledFn2D, gradPoint3D]);

  const fubiniX0 = useMemo(() => {
    if (!Number.isFinite(boundXLo) || !Number.isFinite(boundXHi)) return 0;
    return boundXLo + fubiniT * (boundXHi - boundXLo);
  }, [boundXLo, boundXHi, fubiniT]);

  const fubiniSlice = useMemo(() => {
    if (
      dimension !== '3d' ||
      visualMode3D !== 'fubini' ||
      !compiledFn2D ||
      !compiledYLo ||
      !compiledYHi ||
      !Number.isFinite(fubiniX0)
    ) {
      return null;
    }
    return computeFubiniSlice(compiledFn2D, compiledYLo, compiledYHi, fubiniX0);
  }, [dimension, visualMode3D, compiledFn2D, compiledYLo, compiledYHi, fubiniX0]);

  const activeSolution = useMemo(() => {
    if (dimension === '2d') {
      if (visualMode === 'graph') {
        if (!parsedIntegrand.ok) return null;
        return solveDerivative1D(parsedIntegrand.ast, integrandExpr);
      }
      if (
        visualMode === 'arclength' ||
        isImproperBounds ||
        !parsedIntegrand.ok ||
        (hasSecondFn && (!parsedSecondFn || !parsedSecondFn.ok)) ||
        !parsedLower.ok ||
        !parsedUpper.ok ||
        !analysis2D
      ) {
        return null;
      }
      const targetAst: ExprNode =
        hasSecondFn && parsedSecondFn?.ok
          ? simplify({
              type: 'binary',
              op: '-',
              left: parsedIntegrand.ast,
              right: parsedSecondFn.ast,
            })
          : parsedIntegrand.ast;
      return solveIntegral1D(
        targetAst,
        parsedLower.ast,
        parsedUpper.ast,
        boundA,
        boundB,
        analysis2D.signedValue,
        analysis2D.hasDiscontinuity
      );
    }

    if (dimension === 'revolve') {
      if (
        isImproperBounds ||
        hasSecondFn ||
        revolveAxis !== 'x' ||
        !parsedIntegrand.ok ||
        !parsedLower.ok ||
        !parsedUpper.ok ||
        !analysisRevolve
      ) {
        return null;
      }
      const piF2: ExprNode = simplify({
        type: 'binary',
        op: '*',
        left: { type: 'constant', name: 'pi' },
        right: {
          type: 'binary',
          op: '^',
          left: parsedIntegrand.ast,
          right: { type: 'number', value: 2 },
        },
      });
      return solveIntegral1D(
        piF2,
        parsedLower.ast,
        parsedUpper.ast,
        boundA,
        boundB,
        analysisRevolve.signedValue,
        analysisRevolve.hasDiscontinuity
      );
    }

    if (
      visualMode3D === 'surface' ||
      visualMode3D === 'gradient' ||
      coordSystem3D === 'polar' ||
      !parsedIntegrand3D.ok ||
      !parsedXLower.ok ||
      !parsedXUpper.ok ||
      !parsedYLower.ok ||
      !parsedYUpper.ok ||
      !analysis3D
    ) {
      return null;
    }
    return solveDoubleIntegral(
      parsedIntegrand3D.ast,
      parsedXLower.ast,
      parsedXUpper.ast,
      parsedYLower.ast,
      parsedYUpper.ast,
      boundXLo,
      boundXHi,
      analysis3D.signedVolume,
      analysis3D.hasDiscontinuity
    );
  }, [
    dimension,
    visualMode,
    visualMode3D,
    coordSystem3D,
    isImproperBounds,
    revolveAxis,
    parsedIntegrand,
    hasSecondFn,
    parsedSecondFn,
    parsedLower,
    parsedUpper,
    boundA,
    boundB,
    analysis2D,
    analysisRevolve,
    parsedIntegrand3D,
    parsedXLower,
    parsedXUpper,
    parsedYLower,
    parsedYUpper,
    boundXLo,
    boundXHi,
    analysis3D,
  ]);

  // ── Shared Error & Degree Hint Helpers ──────────────────────────────
  const firstParseError =
    dimension !== '3d'
      ? !parsedIntegrand.ok
        ? `f(x): ${parsedIntegrand.error}`
        : dimension === '2d' && hasSecondFn && parsedSecondFn && !parsedSecondFn.ok
        ? `g(x): ${parsedSecondFn.error}`
        : (dimension === 'revolve' || visualMode !== 'graph') && !parsedLower.ok
        ? `a: ${parsedLower.error}`
        : (dimension === 'revolve' || visualMode !== 'graph') && !parsedUpper.ok
        ? `b: ${parsedUpper.error}`
        : null
      : !parsedIntegrand3D.ok
      ? `f(x,y): ${parsedIntegrand3D.error}`
      : !parsedXLower.ok
      ? `x₁: ${parsedXLower.error}`
      : !parsedXUpper.ok
      ? `x₂: ${parsedXUpper.error}`
      : !parsedYLower.ok
      ? `y₁: ${parsedYLower.error}`
      : !parsedYUpper.ok
      ? `y₂: ${parsedYUpper.error}`
      : null;

  const likelyDegreeHint = useMemo(() => {
    const check = (slot: ActiveSlot, parsed: ReturnType<typeof parseExpression>) => {
      if (!parsed.ok) return null;
      const angle = findLikelyDegreeAngle(parsed.ast);
      return angle !== null ? { slot, angle } : null;
    };
    if (dimension === '2d') {
      return (
        check('integrand', parsedIntegrand) ??
        check('upper', parsedUpper) ??
        check('lower', parsedLower)
      );
    }
    return (
      check('integrand3d', parsedIntegrand3D) ??
      check('xUpper', parsedXUpper) ??
      check('xLower', parsedXLower) ??
      check('yUpper', parsedYUpper) ??
      check('yLower', parsedYLower)
    );
  }, [
    dimension,
    parsedUpper,
    parsedLower,
    parsedIntegrand,
    parsedXUpper,
    parsedXLower,
    parsedYUpper,
    parsedYLower,
    parsedIntegrand3D,
  ]);

  const handleApplyDegreeFix = () => {
    if (!likelyDegreeHint) return;
    const { slot, angle } = likelyDegreeHint;
    const escaped = String(angle).replace('-', '\\-');
    const regex = new RegExp(`(sin|cos|tan)\\(\\s*(${escaped})\\s*\\)`, 'gi');
    const patch = (s: string) => s.replace(regex, '$1($2°)');
    if (slot === 'upper') setUpperExpr(patch);
    else if (slot === 'lower') setLowerExpr(patch);
    else if (slot === 'integrand') setIntegrandExpr(patch);
    else if (slot === 'xUpper') setXUpperExpr(patch);
    else if (slot === 'xLower') setXLowerExpr(patch);
    else if (slot === 'yUpper') setYUpperExpr(patch);
    else if (slot === 'yLower') setYLowerExpr(patch);
    else if (slot === 'integrand3d') setIntegrand3DExpr(patch);
  };

  // ── Handlers ────────────────────────────────────────────────────────
  const isCurrentFav2D = useMemo(
    () =>
      savedFavs2D.some(
        (f) => f.integrand === integrandExpr && f.lower === lowerExpr && f.upper === upperExpr
      ),
    [savedFavs2D, integrandExpr, lowerExpr, upperExpr]
  );

  const toggleCurrentFav2D = () => {
    setSavedFavs2D((prev) => {
      const exists = prev.some(
        (f) => f.integrand === integrandExpr && f.lower === lowerExpr && f.upper === upperExpr
      );
      const next = exists
        ? prev.filter(
            (f) => !(f.integrand === integrandExpr && f.lower === lowerExpr && f.upper === upperExpr)
          )
        : [
            {
              id: `fav-${Date.now()}`,
              label: `★ ${integrandExpr.slice(0, 14)}`,
              integrand: integrandExpr,
              lower: lowerExpr,
              upper: upperExpr,
            },
            ...prev,
          ].slice(0, 8);
      try {
        window.localStorage.setItem('calculus-stern-lab-favs', JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const allPresets2D = useMemo(() => [...savedFavs2D, ...PRESETS_2D], [savedFavs2D]);

  const handleSelectPreset2D = (preset: LabPreset2D) => {
    setIntegrandExpr(preset.integrand);
    setLowerExpr(preset.lower);
    setUpperExpr(preset.upper);
    setHasSecondFn(false);
    setActivePreset2D(preset.id);
    setSelectedFeature(null);
    setImproperPlaying(false);
    setActiveSlot(null);

    const pFn = parseExpression(preset.integrand);
    const pLo = parseExpression(preset.lower);
    const pHi = parseExpression(preset.upper);
    const nextFn = pFn.ok ? compileExpr1D(pFn.ast) : null;
    const rawA = pLo.ok ? evaluateExpr(pLo.ast) : -2;
    const rawB = pHi.ok ? evaluateExpr(pHi.ast) : 2;
    const nextA = rawA === -Infinity ? -12 : rawA === Infinity ? 12 : rawA;
    const nextB = rawB === Infinity ? 12 : rawB === -Infinity ? -12 : rawB;
    if (rawA === -Infinity || rawB === Infinity) {
      setImproperCutoffR(12);
      if (visualMode === 'graph' || visualMode === 'arclength') setVisualMode('area');
    }
    setViewport(computeAutoViewport(nextFn, nextA, nextB));
  };

  const handleSelectPresetRevolve = (preset: LabPresetRevolve) => {
    setIntegrandExpr(preset.integrand);
    setLowerExpr(preset.lower);
    setUpperExpr(preset.upper);
    setRevolveAxis(preset.axis);
    if (preset.secondFn) {
      setHasSecondFn(true);
      setSecondFnExpr(preset.secondFn);
    } else {
      setHasSecondFn(false);
    }
    setActivePresetRevolve(preset.id);
    setActivePreset2D(null);
    setActiveSlot(null);
  };

  const handleSelectPreset3D = (preset: LabPreset3D) => {
    setIntegrand3DExpr(preset.integrand);
    setXLowerExpr(preset.xLower);
    setXUpperExpr(preset.xUpper);
    setYLowerExpr(preset.yLower);
    setYUpperExpr(preset.yUpper);
    setActivePreset3D(preset.id);
    setActiveSlot(null);
  };

  const handleDragBound = useCallback(
    (which: 'a' | 'b', _value: number, snappedExpr: string) => {
      setActivePreset2D(null);
      if (which === 'a') setLowerExpr(snappedExpr);
      else setUpperExpr(snappedExpr);
    },
    []
  );

  const activeSlotValue =
    activeSlot === 'integrand'
      ? integrandExpr
      : activeSlot === 'secondFn'
      ? secondFnExpr
      : activeSlot === 'lower'
      ? lowerExpr
      : activeSlot === 'upper'
      ? upperExpr
      : activeSlot === 'integrand3d'
      ? integrand3DExpr
      : activeSlot === 'xLower'
      ? xLowerExpr
      : activeSlot === 'xUpper'
      ? xUpperExpr
      : activeSlot === 'yLower'
      ? yLowerExpr
      : activeSlot === 'yUpper'
      ? yUpperExpr
      : '';

  const handleSlotChange = (next: string) => {
    if (dimension === '2d') setActivePreset2D(null);
    else setActivePreset3D(null);

    if (activeSlot === 'integrand') setIntegrandExpr(next);
    else if (activeSlot === 'secondFn') setSecondFnExpr(next);
    else if (activeSlot === 'lower') setLowerExpr(next);
    else if (activeSlot === 'upper') setUpperExpr(next);
    else if (activeSlot === 'integrand3d') setIntegrand3DExpr(next);
    else if (activeSlot === 'xLower') setXLowerExpr(next);
    else if (activeSlot === 'xUpper') setXUpperExpr(next);
    else if (activeSlot === 'yLower') setYLowerExpr(next);
    else if (activeSlot === 'yUpper') setYUpperExpr(next);
  };

  const renderSlotLatex = (
    parsed: ReturnType<typeof parseExpression>,
    raw: string,
    fallback: string,
    large = false
  ) =>
    parsed.ok ? (
      <KaTeX latex={astToLatex(parsed.ast)} className={large ? 'text-[15px] text-[#18191C]' : 'text-xs text-[#18191C]'} />
    ) : (
      <span className={`font-mono-tech text-slate-600 ${large ? 'text-sm' : 'text-[11px]'}`}>
        {raw || fallback}
      </span>
    );

  return (
    <div className="relative flex h-full flex-col bg-[#F5F6F8]">
      {/* Ruhiger Monochrom-Header — volle Breite für die 7 Labor-Tabs */}
      <header className="sticky top-0 z-10 bg-[#F5F6F8]/95 px-5 pt-4 pb-2.5 backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2">
          <h1 className="text-[21px] font-bold tracking-tight text-[#18191C]">
            Labor
          </h1>
          {(dimension === '2d' || dimension === 'revolve' || dimension === '3d') && (
            <button
              type="button"
              onClick={() => setShowRadInfo((prev) => !prev)}
              title="Winkelmaß: Bogenmaß (RAD)"
              className={`font-mono-tech rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider transition ${
                showRadInfo
                  ? 'bg-[#18191C] text-white'
                  : 'bg-[#E8EAEE] text-slate-600 hover:text-[#18191C]'
              }`}
            >
              RAD
            </button>
          )}
        </div>

        <CapsuleBar
          className="mt-2.5"
          layout="scroll"
          options={[
            { id: '2d', label: '2D' },
            { id: 'revolve', label: 'Rot' },
            { id: '3d', label: '3D' },
            { id: 'ode', label: 'DGL' },
            { id: 'matrix', label: 'Matrix' },
            { id: 'stochastik', label: 'Stoch.' },
            { id: 'mae', label: 'maE' },
            { id: 'complex', label: 'ℂ' },
          ]}
          value={dimension}
          onChange={(d) => {
            setDimension(d as LabDimension);
            setActiveSlot(null);
          }}
        />

        {/* Einheitliche Preset-Kapsel (Konzept B, nur für Integral-Modi) */}
        {(dimension === '2d' || dimension === 'revolve' || dimension === '3d') && (
          <CapsuleBar
            className="mt-2"
            size="sm"
            options={
              dimension === '2d'
                ? allPresets2D.map((p) => ({ id: p.id, label: p.label }))
                : dimension === 'revolve'
                ? PRESETS_REVOLVE.map((p) => ({ id: p.id, label: p.label }))
                : PRESETS_3D.map((p) => ({ id: p.id, label: p.label }))
            }
            value={
              dimension === '2d'
                ? activePreset2D
                : dimension === 'revolve'
                ? activePresetRevolve
                : activePreset3D
            }
            onChange={(id) => {
              if (dimension === '2d') {
                const hit = allPresets2D.find((p) => p.id === id);
                if (hit) handleSelectPreset2D(hit);
              } else if (dimension === 'revolve') {
                const hit = PRESETS_REVOLVE.find((p) => p.id === id);
                if (hit) handleSelectPresetRevolve(hit);
              } else {
                const hit = PRESETS_3D.find((p) => p.id === id);
                if (hit) handleSelectPreset3D(hit);
              }
            }}
          />
        )}
      </header>

      {/* Scrollable Content — alle 7 Module bleiben gemountet (State-Erhalt!) */}
      <div
        ref={scrollContainerRef}
        className={`flex-1 overflow-y-auto px-5 pt-1 ${
          activeSlot ? 'pb-4' : 'pb-28'
        }`}
      >
        <div className={dimension === 'ode' ? 'block' : 'hidden'}>
          <OdeLabView initialExpr={initialConfig?.odeExpr} />
        </div>
        <div className={dimension === 'matrix' ? 'block' : 'hidden'}>
          <MatrixLabView />
        </div>
        <div className={dimension === 'stochastik' ? 'block' : 'hidden'}>
          <StochastikLabView />
        </div>
        <div className={dimension === 'mae' ? 'block' : 'hidden'}>
          <MaeLabView initialSubMode={initialConfig?.maeSubMode} />
        </div>
        <div className={dimension === 'complex' ? 'block' : 'hidden'}>
          <ComplexLabView initialSubMode={initialConfig?.complexSubMode} />
        </div>
        {(dimension === '2d' || dimension === 'revolve' || dimension === '3d') && (
          <>
        {/* ── Karte 1: Function-First Eingabe-Karte ─────────────────── */}
        <div className="ceramic-card mb-3 px-3.5 py-3">
          {/* Hauptzeile: f(x) = ... oder f(x, y) = ... */}
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-sm font-semibold text-[#4338CA]">
              <KaTeX latex={dimension === '3d' ? 'f(x,y) =' : 'f(x) ='} />
            </span>

            <button
              type="button"
              onClick={() =>
                setActiveSlot(dimension === '3d' ? 'integrand3d' : 'integrand')
              }
              className={`min-h-[38px] min-w-0 flex-1 overflow-x-auto rounded-xl px-3 py-1.5 text-left transition ${
                activeSlot === 'integrand' || activeSlot === 'integrand3d'
                  ? 'bg-orange-50/70 ring-2 ring-[#F97316]'
                  : (dimension === '3d' ? !parsedIntegrand3D.ok : !parsedIntegrand.ok)
                  ? 'bg-rose-50/80 ring-1 ring-[#E11D48]'
                  : 'bg-[#F5F6F8] hover:bg-slate-200/60'
              }`}
            >
              {dimension === '3d'
                ? renderSlotLatex(parsedIntegrand3D, integrand3DExpr, 'Funktion eingeben', true)
                : renderSlotLatex(parsedIntegrand, integrandExpr, 'Funktion eingeben', true)}
            </button>

            {dimension === '2d' && (
              <button
                type="button"
                onClick={toggleCurrentFav2D}
                aria-label={isCurrentFav2D ? 'Aus Merkliste entfernen' : 'In Merkliste speichern'}
                title={isCurrentFav2D ? 'Gespeichert (antippen zum Entfernen)' : 'Funktion merken'}
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition active:scale-95 ${
                  isCurrentFav2D
                    ? 'bg-orange-50 text-[#F97316] ring-1 ring-orange-200/80'
                    : 'bg-[#F5F6F8] text-slate-400 hover:text-slate-600'
                }`}
              >
                <Star className={`h-4 w-4 ${isCurrentFav2D ? 'fill-[#F97316]' : ''}`} />
              </button>
            )}
          </div>

          {showRadInfo && (
            <div className="animate-step-in mt-2 rounded-xl bg-[#F5F6F8] px-3 py-1.5 text-[11px] text-slate-600">
              <span className="font-semibold text-[#18191C]">Bogenmaß aktiv.</span>{' '}
              Für Gradzahlen einfach <span className="font-mono-tech font-bold">°</span> tippen (z.&nbsp;B.{' '}
              <span className="font-mono-tech">cos(120°)</span>).
            </div>
          )}

          {/* Optionale 2. Funktion g(x) in 2D & Rotation (Washer / Schale) */}
          {(dimension === '2d' || dimension === 'revolve') && hasSecondFn && (
            <div className="animate-step-in mt-2 flex items-center gap-2">
              <span className="shrink-0 text-sm font-semibold text-[#0D9488]">
                <KaTeX latex="g(x) =" />
              </span>
              <button
                type="button"
                onClick={() => setActiveSlot('secondFn')}
                className={`min-h-[36px] min-w-0 flex-1 overflow-x-auto rounded-xl px-3 py-1 text-left transition ${
                  activeSlot === 'secondFn'
                    ? 'bg-orange-50/70 ring-2 ring-[#F97316]'
                    : parsedSecondFn && !parsedSecondFn.ok
                    ? 'bg-rose-50/80 ring-1 ring-[#E11D48]'
                    : 'bg-[#F5F6F8] hover:bg-slate-200/60'
                }`}
              >
                {parsedSecondFn
                  ? renderSlotLatex(parsedSecondFn, secondFnExpr, 'g(x) eingeben', true)
                  : null}
              </button>
              <button
                type="button"
                onClick={() => {
                  setHasSecondFn(false);
                  if (activeSlot === 'secondFn') setActiveSlot(null);
                }}
                aria-label="g(x) entfernen"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F5F6F8] text-slate-400 transition hover:bg-rose-50 hover:text-[#E11D48]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Sekundäre Bereichs-Zeile (2D & Rotation) */}
          {dimension !== '3d' && (
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-xs">
              {dimension === 'revolve' || visualMode !== 'graph' ? (
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-medium text-slate-500">
                    <KaTeX latex="[a, b]" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveSlot('lower')}
                    className={`min-w-[40px] rounded-lg px-2 py-0.5 text-center transition ${
                      activeSlot === 'lower'
                        ? 'bg-orange-50 ring-2 ring-[#F97316]'
                        : !parsedLower.ok
                        ? 'bg-rose-50 ring-1 ring-[#E11D48]'
                        : 'bg-[#F5F6F8] hover:bg-slate-200/70'
                    }`}
                  >
                    {renderSlotLatex(parsedLower, lowerExpr, 'a')}
                  </button>
                  <span className="text-[11px] text-slate-400">bis</span>
                  <button
                    type="button"
                    onClick={() => setActiveSlot('upper')}
                    className={`min-w-[40px] rounded-lg px-2 py-0.5 text-center transition ${
                      activeSlot === 'upper'
                        ? 'bg-orange-50 ring-2 ring-[#F97316]'
                        : !parsedUpper.ok
                        ? 'bg-rose-50 ring-1 ring-[#E11D48]'
                        : 'bg-[#F5F6F8] hover:bg-slate-200/70'
                    }`}
                  >
                    {renderSlotLatex(parsedUpper, upperExpr, 'b')}
                  </button>
                </div>
              ) : (
                <span className="text-[11px] font-medium text-slate-400">
                  {hasSecondFn
                    ? `${intersections2D.length} Schnittpunkt${intersections2D.length === 1 ? '' : 'e'} sichtbar`
                    : 'Zweite Kurve vergleichen'}
                </span>
              )}

              {dimension === 'revolve' ? (
                <div className="flex items-center gap-1.5">
                  <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[10.5px] font-semibold">
                    {(
                      [
                        { id: 'x', label: 'x-Achse' },
                        { id: 'y', label: 'y-Achse' },
                      ] as const
                    ).map((ax) => (
                      <button
                        key={ax.id}
                        type="button"
                        onClick={() => setRevolveAxis(ax.id)}
                        className={`rounded-full px-2 py-0.5 transition ${
                          revolveAxis === ax.id
                            ? 'bg-white text-[#18191C] shadow-2xs'
                            : 'text-slate-500'
                        }`}
                      >
                        {ax.label}
                      </button>
                    ))}
                  </div>
                  {!hasSecondFn && (
                    <button
                      type="button"
                      onClick={() => {
                        setHasSecondFn(true);
                        setActiveSlot('secondFn');
                      }}
                      className="inline-flex items-center gap-0.5 rounded-full bg-[#F5F6F8] px-2 py-1 text-[10.5px] font-semibold text-[#0D9488] transition hover:bg-teal-50 active:scale-95"
                    >
                      <Plus className="h-3 w-3" />
                      g(x)
                    </button>
                  )}
                </div>
              ) : !hasSecondFn ? (
                <button
                  type="button"
                  onClick={() => {
                    setHasSecondFn(true);
                    setActiveSlot('secondFn');
                  }}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F5F6F8] px-2.5 py-1 text-[11px] font-semibold text-[#0D9488] transition hover:bg-teal-50 active:scale-95"
                >
                  <Plus className="h-3 w-3" />
                  g(x)
                </button>
              ) : intersections2D.length >= 2 && visualMode !== 'graph' ? (
                <button
                  type="button"
                  onClick={() => {
                    const p1 = Number(intersections2D[0].x.toFixed(4));
                    const p2 = Number(intersections2D[1].x.toFixed(4));
                    setLowerExpr(String(p1));
                    setUpperExpr(String(p2));
                  }}
                  className="rounded-full bg-teal-50 px-2.5 py-1 text-[10.5px] font-semibold text-[#0D9488] transition hover:bg-teal-100 active:scale-95"
                >
                  Schnittpunkte als Grenzen
                </button>
              ) : null}
            </div>
          )}

          {dimension === '3d' && (
            <div className="mt-2.5 space-y-2 border-t border-slate-100 pt-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-400">
                  {coordSystem3D === 'polar' ? 'Polargebiet (Jacobi r)' : 'Integrationsgebiet R'}
                </span>
                <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[10.5px] font-semibold">
                  {(
                    [
                      { id: 'cartesian', label: 'Kartesisch' },
                      { id: 'polar', label: 'Polar' },
                    ] as const
                  ).map((cs) => (
                    <button
                      key={cs.id}
                      type="button"
                      onClick={() => {
                        setCoordSystem3D(cs.id);
                        if (cs.id === 'polar' && visualMode3D === 'fubini') {
                          setVisualMode3D('volume');
                        }
                      }}
                      className={`rounded-full px-2.5 py-0.5 transition ${
                        coordSystem3D === cs.id
                          ? 'bg-white text-[#18191C] shadow-2xs'
                          : 'text-slate-500'
                      }`}
                    >
                      {cs.label}
                    </button>
                  ))}
                </div>
              </div>

              {coordSystem3D === 'cartesian' ? (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-medium text-slate-500">
                      <KaTeX latex="x \in" />
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSlot('xLower')}
                      className={`min-w-[34px] rounded-lg px-2 py-0.5 text-center transition ${
                        activeSlot === 'xLower'
                          ? 'bg-orange-50 ring-2 ring-[#F97316]'
                          : !parsedXLower.ok
                          ? 'bg-rose-50 ring-1 ring-[#E11D48]'
                          : 'bg-[#F5F6F8] hover:bg-slate-200/70'
                      }`}
                    >
                      {renderSlotLatex(parsedXLower, xLowerExpr, 'a')}
                    </button>
                    <span className="text-slate-400">..</span>
                    <button
                      type="button"
                      onClick={() => setActiveSlot('xUpper')}
                      className={`min-w-[34px] rounded-lg px-2 py-0.5 text-center transition ${
                        activeSlot === 'xUpper'
                          ? 'bg-orange-50 ring-2 ring-[#F97316]'
                          : !parsedXUpper.ok
                          ? 'bg-rose-50 ring-1 ring-[#E11D48]'
                          : 'bg-[#F5F6F8] hover:bg-slate-200/70'
                      }`}
                    >
                      {renderSlotLatex(parsedXUpper, xUpperExpr, 'b')}
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-medium text-[#0D9488]">
                      <KaTeX latex="y \in" />
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveSlot('yLower')}
                      className={`min-w-[34px] rounded-lg px-2 py-0.5 text-center transition ${
                        activeSlot === 'yLower'
                          ? 'bg-orange-50 ring-2 ring-[#F97316]'
                          : !parsedYLower.ok
                          ? 'bg-rose-50 ring-1 ring-[#E11D48]'
                          : 'bg-[#F5F6F8] hover:bg-slate-200/70'
                      }`}
                    >
                      {renderSlotLatex(parsedYLower, yLowerExpr, 'c')}
                    </button>
                    <span className="text-slate-400">..</span>
                    <button
                      type="button"
                      onClick={() => setActiveSlot('yUpper')}
                      className={`min-w-[34px] rounded-lg px-2 py-0.5 text-center transition ${
                        activeSlot === 'yUpper'
                          ? 'bg-orange-50 ring-2 ring-[#F97316]'
                          : !parsedYUpper.ok
                          ? 'bg-rose-50 ring-1 ring-[#E11D48]'
                          : 'bg-[#F5F6F8] hover:bg-slate-200/70'
                      }`}
                    >
                      {renderSlotLatex(parsedYUpper, yUpperExpr, 'd')}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex min-w-[130px] flex-1 items-center gap-2">
                    <span className="shrink-0 text-[11px] font-semibold text-slate-600">
                      R = {formatDecimalDE(polarRMax, 1)}
                    </span>
                    <input
                      type="range"
                      min={0.5}
                      max={3}
                      step={0.1}
                      value={polarRMax}
                      onChange={(e) => setPolarRMax(Number(e.target.value))}
                      className="braun-slider w-full"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[11px] font-medium text-[#0D9488]">φ:</span>
                    {(
                      [
                        { label: 'π/2', val: Math.PI / 2 },
                        { label: 'π', val: Math.PI },
                        { label: '2π', val: Math.PI * 2 },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setPolarThetaMax(opt.val)}
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold transition ${
                          Math.abs(polarThetaMax - opt.val) < 1e-3
                            ? 'bg-[#18191C] text-white'
                            : 'bg-[#F5F6F8] text-slate-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Fehler- oder Grad-Hinweis */}
          {firstParseError && (
            <div className="mt-2 flex items-center gap-1.5 rounded-xl bg-rose-50 px-2.5 py-1.5 text-[11px] font-medium text-[#E11D48]">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              <span>{firstParseError}</span>
            </div>
          )}

          {!firstParseError && likelyDegreeHint && (
            <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-amber-50/90 px-2.5 py-1.5 text-[11px] text-slate-700 ring-1 ring-amber-200/80">
              <span>
                <span className="font-semibold text-[#18191C]">RAD aktiv:</span> Meintest du{' '}
                <span className="font-mono-tech font-bold">{likelyDegreeHint.angle}°</span>?
              </span>
              <button
                type="button"
                onClick={handleApplyDegreeFix}
                className="shrink-0 rounded-full bg-[#F97316] px-2.5 py-0.5 text-[10px] font-bold text-white transition active:scale-95"
              >
                In {likelyDegreeHint.angle}° ändern
              </button>
            </div>
          )}
        </div>

        {/* ── Karte 2: Vereinte Grafik- & Messzeilen-Karte ─────────── */}
        <div className="ceramic-card p-2.5">
          {dimension === '2d' ? (
            <IntegralCanvas2D
              fn={compiledFn}
              secondFn={compiledSecondFn}
              intersections={intersections2D}
              derivFn={compiledDerivFn}
              a={effectiveBoundA}
              b={effectiveBoundB}
              onDragBound={handleDragBound}
              visualMode={visualMode}
              riemannN={riemannN}
              riemannMethod={riemannMethod}
              analysis={analysis2D}
              preferPiScale={preferPiScale}
              viewport={viewport}
              onViewportChange={setViewport}
              onAutoFit={handleAutoFit}
              inspectX={inspectX}
              onInspectXChange={(x) => {
                setInspectX(x);
                setSelectedFeature(null);
              }}
              showTangent={showTangent}
              showDerivativeCurve={showDerivativeCurve}
              showCriticalPoints={showCriticalPoints}
              criticalFeatures={criticalFeatures2D}
              onSelectFeature={(feat) => setSelectedFeature(feat)}
              showTaylor={showTaylor}
              taylorFn={taylorResult?.evalFn ?? null}
              taylorDegree={taylorDegree}
              arcPolyPoints={arcLengthStats?.points ?? []}
              improperInfo={
                isImproperBounds
                  ? {
                      lowerInf: boundA === -Infinity || boundA === Infinity,
                      upperInf: boundB === Infinity || boundB === -Infinity,
                      cutoffR: improperCutoffR,
                    }
                  : null
              }
            />
          ) : dimension === 'revolve' ? (
            <IntegralCanvasRevolve3D
              fn={compiledFn}
              secondFn={compiledSecondFn}
              axis={revolveAxis}
              a={effectiveBoundA}
              b={effectiveBoundB}
              sliceX0={revolveSliceX0}
              showDisk={showRevolveDisk}
            />
          ) : (
            <IntegralCanvas3D
              fn={compiledFn2D}
              a={boundXLo}
              b={boundXHi}
              yLoFn={compiledYLo}
              yHiFn={compiledYHi}
              visualMode3D={visualMode3D}
              fubiniX0={fubiniX0}
              coordSystem={coordSystem3D}
              polarRMax={polarRMax}
              polarThetaMax={polarThetaMax}
              gradPoint={gradPoint3D}
              gradInfo={gradInfo3D}
              showTangentPlane={showTangentPlane}
              showPartialCurves={showPartialCurves}
            />
          )}

          {/* Kompakte integrierte Braun-Messzeile direkt unter dem Canvas */}
          <div className="mt-2.5 rounded-2xl bg-[#F5F6F8] px-3.5 py-2.5">
            {dimension === '2d' ? (
              visualMode === 'graph' ? (
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-slate-500">
                        <span className="uppercase">Punkt</span> <KaTeX latex="(x_0,\; f(x_0))" />
                        {selectedFeature && (
                          <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#4338CA] shadow-2xs">
                            {selectedFeature.label}
                          </span>
                        )}
                      </div>
                      <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#18191C]">
                        ({formatDecimalDE(inspectX, 2)} ;{' '}
                        {inspectReadout?.y !== null && inspectReadout
                          ? formatDecimalDE(inspectReadout.y, 3)
                          : '—'})
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                        <span className="uppercase">Steigung</span> <KaTeX latex="f'(x_0)" />
                      </div>
                      <div className="font-mono-tech mt-0.5 text-base font-bold text-[#F97316]">
                        {inspectReadout?.slope !== null && inspectReadout
                          ? formatDecimalDE(inspectReadout.slope, 3)
                          : '—'}
                      </div>
                    </div>
                  </div>
                  {showCriticalPoints && criticalFeatures2D.length > 0 && (
                    <div className="flex flex-wrap gap-1 border-t border-slate-200/70 pt-1.5">
                      {criticalFeatures2D.slice(0, 6).map((feat, idx) => (
                        <button
                          key={`${feat.kind}-${idx}`}
                          type="button"
                          onClick={() => {
                            setInspectX(feat.x);
                            setSelectedFeature(feat);
                          }}
                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold transition ${
                            selectedFeature &&
                            selectedFeature.kind === feat.kind &&
                            Math.abs(selectedFeature.x - feat.x) < 1e-3
                              ? 'bg-[#18191C] text-white'
                              : 'bg-white text-slate-600 shadow-2xs hover:bg-slate-100'
                          }`}
                        >
                          {feat.kind === 'root'
                            ? 'N'
                            : feat.kind === 'max'
                            ? 'H'
                            : feat.kind === 'min'
                            ? 'T'
                            : 'W'}
                          ({formatDecimalDE(feat.x, 2)})
                        </button>
                      ))}
                    </div>
                  )}
                  {showDerivativeCurve &&
                    symbolicDerivAst &&
                    !integrandExpr.includes('abs') &&
                    !integrandExpr.includes('|') && (
                      <div className="overflow-x-auto border-t border-slate-200/70 pt-1.5 text-xs text-[#0D9488]">
                        <KaTeX latex={`f'(x) = ${astToLatex(symbolicDerivAst)}`} />
                      </div>
                    )}
                </div>
              ) : visualMode === 'arclength' ? (
                arcLengthStats?.hasDiscontinuity || arcLengthStats?.warningMessage ? (
                  <div className="flex items-center gap-2 text-xs text-[#E11D48]">
                    <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                    <span className="font-medium">
                      {arcLengthStats.warningMessage ?? 'Bogenlänge nicht berechenbar'}
                    </span>
                  </div>
                ) : arcLengthStats && arcLengthStats.exactLength !== null ? (
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                        <span className="uppercase">Bogenlänge</span>{' '}
                        <KaTeX latex="\int_a^b \sqrt{1+(f')^2}\,dx" />
                      </div>
                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="font-mono-tech text-lg font-bold text-[#18191C]">
                          {formatDecimalDE(arcLengthStats.exactLength, 4)}
                        </span>
                        {arcLengthStats.exactHintLatex && (
                          <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0D9488] shadow-2xs">
                            <KaTeX latex={`\\approx ${arcLengthStats.exactHintLatex}`} />
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-semibold text-slate-500">
                        Polygonzug <KaTeX latex={`L_{${arcSegments}}`} />
                      </div>
                      <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F97316]">
                        {arcLengthStats.polyLength !== null
                          ? formatDecimalDE(arcLengthStats.polyLength, 4)
                          : '—'}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-xs text-slate-400">
                    Endliche Grenzen a, b eingeben
                  </div>
                )
              ) : isImproperBounds && improperAnalysis ? (
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                      <span className="uppercase">Uneigentlich</span>{' '}
                      <KaTeX
                        latex={`\\lim_{R\\to\\infty} \\int_{${
                          improperAnalysis.lowerInf ? '-R' : astToLatex(parsedLower.ok ? parsedLower.ast : { type: 'number', value: 0 })
                        }}^{${
                          improperAnalysis.upperInf ? 'R' : astToLatex(parsedUpper.ok ? parsedUpper.ast : { type: 'number', value: 0 })
                        }} f\\,dx`}
                      />
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      {improperAnalysis.limitStatus === 'convergent' &&
                      improperAnalysis.limitValue !== null ? (
                        <>
                          <span className="font-mono-tech text-lg font-bold text-[#0D9488]">
                            {formatDecimalDE(improperAnalysis.limitValue, 4)}
                          </span>
                          {improperAnalysis.limitHintLatex && (
                            <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0D9488] shadow-2xs">
                              <KaTeX latex={`\\approx ${improperAnalysis.limitHintLatex}`} />
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-sm font-bold text-[#E11D48]">
                          {improperAnalysis.limitStatus === 'divergent'
                            ? 'Divergiert (→ ∞)'
                            : 'Kein Grenzwert'}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] font-semibold text-slate-500">
                      Teilwert{' '}
                      <KaTeX
                        latex={`I(${
                          Number.isInteger(improperCutoffR)
                            ? String(improperCutoffR)
                            : formatDecimalDE(improperCutoffR, 1)
                        })`}
                      />
                    </div>
                    <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F97316]">
                      {improperAnalysis.partialValue !== null
                        ? formatDecimalDE(improperAnalysis.partialValue, 4)
                        : '—'}
                    </div>
                  </div>
                </div>
              ) : analysis2D?.hasDiscontinuity ? (
                <div className="flex items-center gap-2 text-xs text-[#E11D48]">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-medium">{analysis2D.warningMessage}</span>
                </div>
              ) : analysis2D && analysis2D.signedValue !== null ? (
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                      {hasSecondFn ? (
                        <><span className="uppercase">Differenz</span> <KaTeX latex="\int_a^b (f-g)\,dx" /></>
                      ) : (
                        <><span className="uppercase">Integral</span> <KaTeX latex="\int_a^b f(x)\,dx" /></>
                      )}
                    </div>
                    <div className="mt-0.5 flex items-baseline gap-1.5">
                      <span className="font-mono-tech text-lg font-bold text-[#18191C]">
                        {formatDecimalDE(analysis2D.signedValue, 5)}
                      </span>
                      {analysis2D.exactHintLatex && (
                        <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0D9488] shadow-2xs">
                          <KaTeX latex={`\\approx ${analysis2D.exactHintLatex}`} />
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    {visualMode === 'riemann' && riemannStats?.sum !== null && riemannStats ? (
                      <>
                        <div className="text-[10px] font-semibold text-slate-500">
                          Riemann <KaTeX latex={`S_{${riemannN}}`} />
                        </div>
                        <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F97316]">
                          {formatDecimalDE(riemannStats.sum, 4)}
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-[10px] font-semibold text-slate-500">
                          {hasSecondFn ? (
                            <>Fläche <KaTeX latex="\int |f-g|\,dx" /></>
                          ) : (
                            <>Fläche <KaTeX latex="\int |f|\,dx" /></>
                          )}
                        </div>
                        <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#0D9488]">
                          {analysis2D.totalArea !== null
                            ? formatDecimalDE(analysis2D.totalArea, 4)
                            : '—'}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-center text-xs text-slate-400">
                  Gültige Funktion eingeben
                </div>
              )
            ) : dimension === 'revolve' ? (
              analysisRevolve?.hasDiscontinuity ? (
                <div className="flex items-center gap-2 text-xs text-[#E11D48]">
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                  <span className="font-medium">{analysisRevolve.warningMessage}</span>
                </div>
              ) : analysisRevolve && analysisRevolve.signedValue !== null ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                        <span className="uppercase">Volumen</span>{' '}
                        <KaTeX
                          latex={
                            revolveAxis === 'y'
                              ? hasSecondFn
                                ? '2\\pi\\int |x|\\,|f-g|\\,dx'
                                : '2\\pi\\int |x|\\,|f(x)|\\,dx'
                              : hasSecondFn
                              ? '\\pi\\int |f^2-g^2|\\,dx'
                              : '\\pi\\int f(x)^2\\,dx'
                          }
                        />
                      </div>
                      <div className="mt-0.5 flex items-baseline gap-1.5">
                        <span className="font-mono-tech text-lg font-bold text-[#18191C]">
                          {formatDecimalDE(analysisRevolve.signedValue, 4)}
                        </span>
                        {analysisRevolve.exactHintLatex && (
                          <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0D9488] shadow-2xs">
                            <KaTeX latex={`\\approx ${analysisRevolve.exactHintLatex}`} />
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-semibold text-slate-500">
                        {revolveAxis === 'y' ? (
                          <>Schale <KaTeX latex="2\pi |x_0| h" /></>
                        ) : hasSecondFn ? (
                          <>Ring <KaTeX latex="\pi|f^2-g^2|" /></>
                        ) : (
                          <>Scheibe <KaTeX latex="\pi f(x_0)^2" /></>
                        )}
                      </div>
                      <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F97316]">
                        {revolveSliceMeasure !== null
                          ? formatDecimalDE(revolveSliceMeasure, 3)
                          : '—'}
                      </div>
                    </div>
                  </div>
                  {revolveAxis === 'x' &&
                    !hasSecondFn &&
                    analysisRevolveSurface &&
                    analysisRevolveSurface.signedValue !== null && (
                      <div className="flex items-center justify-between border-t border-slate-200/70 pt-1.5 text-[11px]">
                        <span className="font-medium text-slate-500">
                          Oberfläche <KaTeX latex="O = 2\pi\int |f|\sqrt{1+(f')^2}\,dx" />
                        </span>
                        <span className="font-mono-tech font-bold text-[#0D9488]">
                          {formatDecimalDE(analysisRevolveSurface.signedValue, 3)}
                        </span>
                      </div>
                    )}
                </div>
              ) : (
                <div className="text-center text-xs text-slate-400">
                  Gültige Funktion eingeben
                </div>
              )
            ) : visualMode3D === 'gradient' ? (
              gradInfo3D ? (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                        <span className="uppercase">Gradient</span>{' '}
                        <KaTeX latex="\nabla f(x_0, y_0)" />
                      </div>
                      <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#E11D48]">
                        ({formatDecimalDE(gradInfo3D.fx, 2)} ; {formatDecimalDE(gradInfo3D.fy, 2)})
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                        Steilster Anstieg <KaTeX latex="\|\nabla f\|" />
                      </div>
                      <div className="font-mono-tech mt-0.5 text-base font-bold text-[#F97316]">
                        {formatDecimalDE(gradInfo3D.norm, 3)}
                      </div>
                    </div>
                  </div>
                  <div className="overflow-x-auto border-t border-slate-200/70 pt-1.5 text-[11px] text-[#18191C]">
                    <KaTeX
                      latex={`T(x,y) = ${formatDecimalDE(gradInfo3D.z0, 2).replace(',', '{,}')} ${
                        gradInfo3D.fx >= 0 ? '+' : '-'
                      } ${formatDecimalDE(Math.abs(gradInfo3D.fx), 2).replace(',', '{,}')}(x ${
                        gradInfo3D.x0 >= 0 ? '-' : '+'
                      } ${formatDecimalDE(Math.abs(gradInfo3D.x0), 2).replace(',', '{,}')}) ${
                        gradInfo3D.fy >= 0 ? '+' : '-'
                      } ${formatDecimalDE(Math.abs(gradInfo3D.fy), 2).replace(',', '{,}')}(y ${
                        gradInfo3D.y0 >= 0 ? '-' : '+'
                      } ${formatDecimalDE(Math.abs(gradInfo3D.y0), 2).replace(',', '{,}')})`}
                    />
                  </div>
                </div>
              ) : (
                <div className="text-center text-xs text-slate-400">
                  Punkt (x₀, y₀) nicht definiert
                </div>
              )
            ) : visualMode3D === 'surface' ? (
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-500">3D-Oberfläche z = f(x, y)</span>
                <button
                  type="button"
                  onClick={() => setVisualMode3D('volume')}
                  className="font-semibold text-[#4338CA] hover:underline"
                >
                  Volumen anzeigen →
                </button>
              </div>
            ) : analysis3D?.hasDiscontinuity ? (
              <div className="flex items-center gap-2 text-xs text-[#E11D48]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                <span className="font-medium">{analysis3D.warningMessage}</span>
              </div>
            ) : analysis3D && analysis3D.signedVolume !== null ? (
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-[10px] font-semibold tracking-wide text-slate-500">
                    <span className="uppercase">Volumen</span>{' '}
                    <KaTeX
                      latex={
                        coordSystem3D === 'polar'
                          ? '\\iint_D f\\cdot r\\,dr\\,d\\varphi'
                          : '\\iint_R f\\,dA'
                      }
                    />
                  </div>
                  <div className="mt-0.5 flex items-baseline gap-1.5">
                    <span className="font-mono-tech text-lg font-bold text-[#18191C]">
                      {formatDecimalDE(analysis3D.signedVolume, 5)}
                    </span>
                    {analysis3D.exactHintLatex && (
                      <span className="rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0D9488] shadow-2xs">
                        <KaTeX latex={`\\approx ${analysis3D.exactHintLatex}`} />
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-right">
                  {visualMode3D === 'fubini' && fubiniSlice?.sliceArea !== null && fubiniSlice ? (
                    <>
                      <div className="text-[10px] font-semibold text-slate-500">
                        Schnitt <KaTeX latex="A(x_0)" />
                      </div>
                      <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#F97316]">
                        {formatDecimalDE(fubiniSlice.sliceArea, 4)}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-[10px] font-semibold text-slate-500">
                        Gesamt <KaTeX latex="\iint |f|\,dA" />
                      </div>
                      <div className="font-mono-tech mt-0.5 text-sm font-bold text-[#0D9488]">
                        {analysis3D.totalVolume !== null
                          ? formatDecimalDE(analysis3D.totalVolume, 4)
                          : '—'}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center text-xs text-slate-400">
                Gültige Funktion f(x, y) eingeben
              </div>
            )}
          </div>

          {/* Einheitlicher #E8EAEE Modus-Switch */}
          {dimension === '2d' ? (
            <>
              <CapsuleBar
                className="mt-2.5"
                layout="scroll"
                options={[
                  { id: 'graph', label: 'Graph' },
                  { id: 'area', label: 'Fläche' },
                  { id: 'riemann', label: 'Riemann' },
                  { id: 'arclength', label: 'Länge' },
                  { id: 'antiderivative', label: 'F(x)' },
                ]}
                value={visualMode}
                onChange={(m) => setVisualMode(m as VisualMode)}
              />

              {visualMode !== 'graph' && visualMode !== 'arclength' && isImproperBounds && (
                <div className="animate-step-in mt-2.5 border-t border-slate-100 pt-2">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (!improperPlaying && improperCutoffR >= 100) setImproperCutoffR(4);
                          setImproperPlaying((p) => !p);
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-[#18191C] px-2.5 py-0.5 text-[10.5px] font-semibold text-white transition active:scale-95"
                      >
                        {improperPlaying ? (
                          <>
                            <Pause className="h-3 w-3" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3 w-3" /> R → ∞
                          </>
                        )}
                      </button>
                      <span className="font-semibold text-slate-600">Grenz-Cut-off</span>
                    </div>
                    <span className="font-mono-tech rounded-md bg-orange-50 px-2 py-0.5 font-bold text-[#F97316]">
                      R = {formatDecimalDE(improperCutoffR, 1)}
                    </span>
                  </div>
                  <div className="braun-slider-wrap">
                    <div className="braun-slider-ticks" />
                    <input
                      type="range"
                      min={2}
                      max={100}
                      step={0.5}
                      value={improperCutoffR}
                      onChange={(e) => {
                        setImproperPlaying(false);
                        setImproperCutoffR(Number(e.target.value));
                      }}
                      className="braun-slider"
                    />
                  </div>
                </div>
              )}

              {visualMode === 'graph' && (
                <div className="animate-step-in mt-2.5 space-y-2 border-t border-slate-100 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <LabTogglePill
                  label="Tangente"
                  active={showTangent}
                  onClick={() => setShowTangent((v) => !v)}
                  role="accent"
                />
                <LabTogglePill
                  label="f′(x)"
                  active={showDerivativeCurve}
                  onClick={() => setShowDerivativeCurve((v) => !v)}
                  role="secondary"
                />
                <LabTogglePill
                  label="Punkte"
                  active={showCriticalPoints}
                  onClick={() => setShowCriticalPoints((v) => !v)}
                  role="primary"
                />
                <LabTogglePill
                  label="Taylor"
                  active={showTaylor}
                  onClick={() => setShowTaylor((v) => !v)}
                  role="danger"
                />
              </div>
              <span className="font-mono-tech text-[11px] font-semibold text-slate-500">
                x₀ = {formatDecimalDE(inspectX, 2)}
              </span>
            </div>
                  <div className="braun-slider-wrap">
                    <div className="braun-slider-ticks" />
                    <input
                      type="range"
                      min={viewport.xMin}
                      max={viewport.xMax}
                      step={(viewport.xMax - viewport.xMin) / 160}
                      value={Math.max(viewport.xMin, Math.min(viewport.xMax, inspectX))}
                      onChange={(e) => {
                        setInspectX(Number(e.target.value));
                        setSelectedFeature(null);
                      }}
                      className="braun-slider"
                    />
                  </div>
                  {showTaylor && (
                    <div className="space-y-2 border-t border-slate-100 pt-2">
                      {taylorResult && (
                        <div className="rounded-xl bg-rose-50/75 px-3 py-2 ring-1 ring-rose-200/70">
                          <div className="mb-1 flex items-center justify-between text-[10px] font-semibold text-[#E11D48]">
                            <span className="inline-flex items-center gap-1.5 uppercase tracking-wide">
                              <span className="h-2 w-2 rounded-full bg-[#E11D48]" />
                              Näherungsfunktion
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setInspectX(0);
                                setSelectedFeature(null);
                              }}
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold transition ${
                                Math.abs(inspectX) < 1e-4
                                  ? 'bg-[#E11D48] text-white'
                                  : 'bg-white text-[#E11D48] shadow-2xs hover:bg-rose-100'
                              }`}
                            >
                              x₀ = 0
                            </button>
                          </div>
                          <div className="overflow-x-auto py-0.5 text-xs text-[#18191C]">
                            <KaTeX latex={taylorResult.latex} />
                          </div>
                        </div>
                      )}
                      <div>
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-600">
                            Taylor-Grad <KaTeX latex="n" /> um <KaTeX latex="x_0" />
                          </span>
                          <span className="font-mono-tech rounded-md bg-rose-50 px-2 py-0.5 font-bold text-[#E11D48]">
                            n = {taylorDegree}
                          </span>
                        </div>
                        <div className="braun-slider-wrap">
                          <div className="braun-slider-ticks" />
                          <input
                            type="range"
                            min={0}
                            max={10}
                            step={1}
                            value={taylorDegree}
                            onChange={(e) => setTaylorDegree(Number(e.target.value))}
                            className="braun-slider"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {visualMode === 'arclength' && (
                <div className="animate-step-in mt-2.5 border-t border-slate-100 pt-2">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600">
                      Polygonzug-Sehnen <KaTeX latex="n" />
                    </span>
                    <span className="font-mono-tech rounded-md bg-orange-50 px-2 py-0.5 font-bold text-[#F97316]">
                      n = {arcSegments}
                    </span>
                  </div>
                  <div className="braun-slider-wrap">
                    <div className="braun-slider-ticks" />
                    <input
                      type="range"
                      min={2}
                      max={60}
                      step={1}
                      value={arcSegments}
                      onChange={(e) => setArcSegments(Number(e.target.value))}
                      className="braun-slider"
                    />
                  </div>
                </div>
              )}

              {visualMode === 'riemann' && (
                <div className="animate-step-in mt-2.5 border-t border-slate-100 pt-2">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600">
                      Streifen <KaTeX latex="n" />
                    </span>
                    <span className="font-mono-tech rounded-md bg-orange-50 px-2 py-0.5 font-bold text-[#F97316]">
                      n = {riemannN}
                    </span>
                  </div>
                  <div className="braun-slider-wrap">
                    <div className="braun-slider-ticks" />
                    <input
                      type="range"
                      min={2}
                      max={100}
                      step={1}
                      value={riemannN}
                      onChange={(e) => setRiemannN(Number(e.target.value))}
                      className="braun-slider"
                    />
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-1">
                    {(
                      [
                        { id: 'left', label: 'Links' },
                        { id: 'midpoint', label: 'Mitte' },
                        { id: 'right', label: 'Rechts' },
                        { id: 'trapezoid', label: 'Trapez' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setRiemannMethod(m.id)}
                        className={`rounded-lg py-1 text-[11px] font-semibold transition ${
                          riemannMethod === m.id
                            ? 'bg-[#18191C] text-white'
                            : 'bg-[#F5F6F8] text-slate-600 hover:bg-slate-200/70'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : dimension === 'revolve' ? (
            <div className="animate-step-in mt-2.5 border-t border-slate-100 pt-2">
              <div className="mb-1 flex items-center justify-between text-xs">
                <LabTogglePill
                  label={
                    revolveAxis === 'y'
                      ? 'Schalen-Slicer'
                      : hasSecondFn
                      ? 'Ring-Slicer'
                      : 'Scheiben-Slicer'
                  }
                  active={showRevolveDisk}
                  onClick={() => setShowRevolveDisk((v) => !v)}
                  role="accent"
                />
                <span className="font-mono-tech text-[11px] font-bold text-[#F97316]">
                  x₀ = {formatDecimalDE(revolveSliceX0, 2)}
                </span>
              </div>
              {showRevolveDisk && (
                <div className="braun-slider-wrap">
                  <div className="braun-slider-ticks" />
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.01}
                    value={revolveDiskT}
                    onChange={(e) => setRevolveDiskT(Number(e.target.value))}
                    className="braun-slider"
                  />
                </div>
              )}
            </div>
          ) : (
            <>
              <CapsuleBar
                className="mt-2.5"
                layout="equal"
                options={
                  coordSystem3D === 'polar'
                    ? [
                        { id: 'surface', label: 'Fläche' },
                        { id: 'gradient', label: 'Gradient' },
                        { id: 'volume', label: 'Volumen' },
                      ]
                    : [
                        { id: 'surface', label: 'Fläche' },
                        { id: 'gradient', label: 'Gradient' },
                        { id: 'volume', label: 'Volumen' },
                        { id: 'fubini', label: 'Fubini' },
                      ]
                }
                value={visualMode3D}
                onChange={(m) => setVisualMode3D(m as VisualMode3D)}
              />

              {visualMode3D === 'gradient' && (
                <div className="animate-step-in mt-2.5 space-y-2 border-t border-slate-100 pt-2">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <LabTogglePill
                        label="Tangentialebene"
                        active={showTangentPlane}
                        onClick={() => setShowTangentPlane((v) => !v)}
                        role="accent"
                      />
                      <LabTogglePill
                        label="Schnittkurven"
                        active={showPartialCurves}
                        onClick={() => setShowPartialCurves((v) => !v)}
                        role="primary"
                      />
                    </div>
                    <span className="font-mono-tech text-[10.5px] font-semibold text-slate-500">
                      ({formatDecimalDE(gradPoint3D.x0, 2)} ; {formatDecimalDE(gradPoint3D.y0, 2)})
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <LabSlider
                      label={coordSystem3D === 'polar' ? 'Radius r₀' : 'x₀'}
                      valueLabel={formatDecimalDE(gradPoint3D.x0, 2)}
                      min={0.05}
                      max={0.95}
                      step={0.02}
                      value={gradTx}
                      onChange={setGradTx}
                      role="primary"
                    />
                    <LabSlider
                      label={coordSystem3D === 'polar' ? 'Winkel φ₀' : 'y₀'}
                      valueLabel={formatDecimalDE(gradPoint3D.y0, 2)}
                      min={0.05}
                      max={0.95}
                      step={0.02}
                      value={gradTy}
                      onChange={setGradTy}
                      role="secondary"
                    />
                  </div>
                </div>
              )}

              {visualMode3D === 'fubini' && (
                <div className="animate-step-in mt-2.5 border-t border-slate-100 pt-2">
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-600">
                      Schnittposition <KaTeX latex="x_0" />
                    </span>
                    <span className="font-mono-tech rounded-md bg-orange-50 px-2 py-0.5 font-bold text-[#F97316]">
                      x₀ = {formatDecimalDE(fubiniX0, 2)}
                    </span>
                  </div>
                  <div className="braun-slider-wrap">
                    <div className="braun-slider-ticks" />
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={fubiniT}
                      onChange={(e) => setFubiniT(Number(e.target.value))}
                      className="braun-slider"
                    />
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* ── Phase 3: Schritt-für-Schritt-Lösungsweg (aufklappbar) ── */}
        <SolutionStepsCard
          solution={activeSolution}
          resetKey={
            dimension === '2d'
              ? `2d:${integrandExpr}:${hasSecondFn ? secondFnExpr : ''}:${lowerExpr}:${upperExpr}`
              : `3d:${integrand3DExpr}:${xLowerExpr}:${xUpperExpr}:${yLowerExpr}:${yUpperExpr}`
          }
        />
          </>
        )}
      </div>

      {/* Slide-up Komfort-Keypad mit Slot-Tabs & Cursor */}
      {activeSlot && (
        <div className="z-30 shrink-0">
          <MathKeypad
            activeSlot={activeSlot}
            dimension={dimension === '3d' ? '3d' : '2d'}
            hasSecondFn={(dimension === '2d' || dimension === 'revolve') && hasSecondFn}
            value={activeSlotValue}
            onChange={handleSlotChange}
            onSelectSlot={setActiveSlot}
            onDone={() => {
              setActiveSlot(null);
              if (dimension === '2d') handleAutoFit();
            }}
          />
        </div>
      )}
    </div>
  );
}
