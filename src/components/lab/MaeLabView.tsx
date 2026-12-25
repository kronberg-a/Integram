import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { drawBadge, drawCompactAxes } from '@/components/animations/canvasHelpers';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { CapsuleBar } from '@/components/ui/CapsuleBar';
import { astToLatex, compileExpr1D, parseExpression } from '@/engine/math';
import { LAB_COLORS } from './labTheme';
import { LabSlider } from './LabSlider';

export type MaeSubMode = 'seq' | 'cont' | 'cobweb';

interface SeqPreset {
  id: string;
  label: string;
  expr: string;
  latex: string;
  fn: (n: number) => number;
  limit: number | null; // null = divergent
  yRange: [number, number];
}

const SEQ_PRESETS: SeqPreset[] = [
  {
    id: 'rat',
    label: '(2n+1)/(n+3)',
    expr: '(2*n+1)/(n+3)',
    latex: 'a_n = \\dfrac{2n+1}{n+3} \\to 2',
    fn: (n) => (2 * n + 1) / (n + 3),
    limit: 2,
    yRange: [0.4, 2.5],
  },
  {
    id: 'alt',
    label: '(−1)ⁿ / n',
    expr: '(-1)^n / n',
    latex: 'a_n = \\dfrac{(-1)^n}{n} \\to 0',
    fn: (n) => (n % 2 === 0 ? 1 : -1) / n,
    limit: 0,
    yRange: [-1.15, 1.15],
  },
  {
    id: 'sinroot',
    label: '1 + sin(n)/√n',
    expr: '1 + sin(n)/sqrt(n)',
    latex: 'a_n = 1 + \\dfrac{\\sin(n)}{\\sqrt{n}} \\to 1',
    fn: (n) => 1 + Math.sin(n) / Math.sqrt(n),
    limit: 1,
    yRange: [0.1, 2.0],
  },
  {
    id: 'div',
    label: '(−1)ⁿ (div.)',
    expr: '(-1)^n',
    latex: 'a_n = (-1)^n \\;(\\text{divergent})',
    fn: (n) => (n % 2 === 0 ? 1 : -1),
    limit: null,
    yRange: [-1.4, 1.4],
  },
];

interface ContPreset {
  id: string;
  label: string;
  expr: string;
  latex: string;
  fn: (x: number) => number;
  x0: number;
  xRange: [number, number];
  yRange: [number, number];
  continuous: boolean;
  optimalDelta: (eps: number) => number | null;
}

const CONT_PRESETS: ContPreset[] = [
  {
    id: 'x2',
    label: 'x² (stetig)',
    expr: 'x^2',
    latex: 'f(x) = x^2 \\text{ an } x_0 = 1',
    fn: (x) => x * x,
    x0: 1,
    xRange: [-0.2, 2.2],
    yRange: [-0.2, 3.2],
    continuous: true,
    optimalDelta: (eps) => Math.max(0.02, Math.sqrt(1 + eps) - 1),
  },
  {
    id: 'sqrt',
    label: '√x (stetig)',
    expr: 'sqrt(x)',
    latex: 'f(x) = \\sqrt{x} \\text{ an } x_0 = 1',
    fn: (x) => (x >= 0 ? Math.sqrt(x) : NaN),
    x0: 1,
    xRange: [0, 2.4],
    yRange: [0, 2.0],
    continuous: true,
    optimalDelta: (eps) => Math.max(0.02, Math.min(0.8, 2 * eps - eps * eps)),
  },
  {
    id: 'jump',
    label: 'Sprung (unstetig)',
    expr: 'Sprungfunktion',
    latex: 'f(x) = \\mathbf{1}_{x \\ge 0} \\text{ an } x_0 = 0',
    fn: (x) => (x >= 0 ? 1 : 0),
    x0: 0,
    xRange: [-1.2, 1.2],
    yRange: [-0.4, 1.6],
    continuous: false,
    optimalDelta: () => null,
  },
  {
    id: 'sin1x',
    label: 'sin(1/x) (unstetig)',
    expr: 'sin(1/x)',
    latex: 'f(x) = \\sin\\!\\left(\\dfrac{1}{x}\\right) \\text{ an } x_0 = 0',
    fn: (x) => (Math.abs(x) < 1e-6 ? 0 : Math.sin(1 / x)),
    x0: 0,
    xRange: [-1.0, 1.0],
    yRange: [-1.35, 1.35],
    continuous: false,
    optimalDelta: () => null,
  },
];

interface CobwebPreset {
  id: string;
  label: string;
  expr: string;
  latex: string;
  g: (x: number) => number;
  dg: (x: number) => number;
  defaultX0: number;
  range: [number, number];
  fixedPoint: number;
  contractive: boolean;
}

const COBWEB_PRESETS: CobwebPreset[] = [
  {
    id: 'cos',
    label: 'cos(x)',
    expr: 'cos(x)',
    latex: 'x_{n+1} = \\cos(x_n) \\to x^* \\approx 0{,}739',
    g: (x) => Math.cos(x),
    dg: (x) => -Math.sin(x),
    defaultX0: 0.1,
    range: [-0.2, 1.5],
    fixedPoint: 0.739085,
    contractive: true,
  },
  {
    id: 'lin',
    label: '0,5x + 1',
    expr: '0.5*x + 1',
    latex: 'x_{n+1} = 0{,}5\\,x_n + 1 \\to x^* = 2',
    g: (x) => 0.5 * x + 1,
    dg: () => 0.5,
    defaultX0: 0.2,
    range: [0, 3.0],
    fixedPoint: 2,
    contractive: true,
  },
  {
    id: 'phi',
    label: '√(x+1) (φ)',
    expr: 'sqrt(x + 1)',
    latex: 'x_{n+1} = \\sqrt{x_n + 1} \\to \\varphi \\approx 1{,}618',
    g: (x) => Math.sqrt(Math.max(0, x + 1)),
    dg: (x) => 0.5 / Math.sqrt(Math.max(1e-4, x + 1)),
    defaultX0: 0.2,
    range: [0, 2.5],
    fixedPoint: (1 + Math.sqrt(5)) / 2,
    contractive: true,
  },
  {
    id: 'repel',
    label: '1,4x − 0,4 (div.)',
    expr: '1.4*x - 0.4',
    latex: 'x_{n+1} = 1{,}4\\,x_n - 0{,}4 \\;(|g\'|=1{,}4 > 1)',
    g: (x) => 1.4 * x - 0.4,
    dg: () => 1.4,
    defaultX0: 1.25,
    range: [0, 3.0],
    fixedPoint: 1,
    contractive: false,
  },
];

function fmtDE(v: number, d = 3): string {
  return v.toFixed(d).replace('.', ',');
}

function normalizeSeqN(raw: string): string {
  // Replace standalone variable n with x while keeping sin, ln, tan, asin, atan intact
  return raw.replace(/(?<![a-zA-Z])n(?![a-zA-Z])/g, 'x');
}

interface MaeLabViewProps {
  initialSubMode?: MaeSubMode;
}

export function MaeLabView({ initialSubMode }: MaeLabViewProps = {}) {
  const [subMode, setSubMode] = useState<MaeSubMode>(initialSubMode ?? 'seq');

  useEffect(() => {
    if (initialSubMode) setSubMode(initialSubMode);
  }, [initialSubMode]);

  // Sequence ε-N state (+ custom expression support)
  const [seqId, setSeqId] = useState<string | null>('rat');
  const [customSeqExpr, setCustomSeqExpr] = useState('(2*n+1)/(n+3)');
  const [seqEps, setSeqEps] = useState(0.2);

  // Continuity ε-δ state (+ custom expression support)
  const [contId, setContId] = useState<string | null>('x2');
  const [customContExpr, setCustomContExpr] = useState('x^2');
  const [customContX0, setCustomContX0] = useState(1);
  const [contEps, setContEps] = useState(0.4);
  const [contDelta, setContDelta] = useState(0.25);

  // Cobweb Banach state (+ custom expression support)
  const [cobId, setCobId] = useState<string | null>('cos');
  const [customCobExpr, setCustomCobExpr] = useState('cos(x)');
  const [cobX0, setCobX0] = useState(0.1);
  const [cobSteps, setCobSteps] = useState(8);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasTick, setCanvasTick] = useState(0);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCanvasTick((t) => t + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const seqPreset = useMemo<SeqPreset>(() => {
    if (seqId) {
      const hit = SEQ_PRESETS.find((p) => p.id === seqId);
      if (hit) return hit;
    }
    const parsed = parseExpression(normalizeSeqN(customSeqExpr));
    if (!parsed.ok) return SEQ_PRESETS[0];
    const compiled = compileExpr1D(parsed.ast);
    const vals: number[] = [];
    for (let n = 1; n <= 45; n++) {
      const y = compiled(n);
      if (Number.isFinite(y) && Math.abs(y) < 1e4) vals.push(y);
    }
    const yLo = vals.length ? Math.min(...vals) : -1;
    const yHi = vals.length ? Math.max(...vals) : 1;
    const pad = Math.max(0.4, (yHi - yLo) * 0.25);
    // Estimate convergence at large n (snap to clean integer/half if within 1e-3)
    const y2000 = compiled(2000);
    const y10000 = compiled(10000);
    const y10001 = compiled(10001);
    const converges =
      Number.isFinite(y2000) &&
      Number.isFinite(y10000) &&
      Number.isFinite(y10001) &&
      Math.abs(y10000 - y2000) < 0.01 &&
      Math.abs(y10001 - y10000) < 0.005;
    let estLim: number | null = null;
    if (converges) {
      const snappedInt = Math.round(y10000);
      estLim =
        Math.abs(y10000 - snappedInt) < 1e-3
          ? snappedInt
          : Number(y10000.toFixed(3));
    }
    const tex = astToLatex(parsed.ast).replace(/x/g, 'n');
    return {
      id: 'custom',
      label: customSeqExpr,
      expr: customSeqExpr,
      latex:
        estLim !== null
          ? `a_n = ${tex} \\to ${estLim.toString().replace('.', '{,}')}`
          : `a_n = ${tex}`,
      fn: compiled,
      limit: estLim,
      yRange: [yLo - pad, yHi + pad],
    };
  }, [seqId, customSeqExpr]);

  const contPreset = useMemo<ContPreset>(() => {
    if (contId) {
      const hit = CONT_PRESETS.find((p) => p.id === contId);
      if (hit) return hit;
    }
    const parsed = parseExpression(customContExpr);
    if (!parsed.ok) return CONT_PRESETS[0];
    const compiled = compileExpr1D(parsed.ast);
    const x0 = customContX0;
    const y0 = compiled(x0);
    const safeY0 = Number.isFinite(y0) ? y0 : 0;
    return {
      id: 'custom',
      label: customContExpr,
      expr: customContExpr,
      latex: `f(x) = ${astToLatex(parsed.ast)} \\text{ an } x_0 = ${fmtDE(x0, 2).replace(',', '{,}')}`,
      fn: compiled,
      x0,
      xRange: [x0 - 1.2, x0 + 1.2],
      yRange: [safeY0 - 1.5, safeY0 + 1.5],
      continuous: true,
      optimalDelta: (eps) => {
        const h = 1e-4;
        const slope = Math.abs((compiled(x0 + h) - compiled(x0 - h)) / (2 * h));
        if (!Number.isFinite(slope) || slope < 1e-4) return 0.5;
        return Math.max(0.04, Math.min(0.8, (eps / slope) * 0.75));
      },
    };
  }, [contId, customContExpr, customContX0]);

  const cobPreset = useMemo<CobwebPreset>(() => {
    if (cobId) {
      const hit = COBWEB_PRESETS.find((p) => p.id === cobId);
      if (hit) return hit;
    }
    const parsed = parseExpression(customCobExpr);
    if (!parsed.ok) return COBWEB_PRESETS[0];
    const compiled = compileExpr1D(parsed.ast);
    const dg = (x: number) => (compiled(x + 1e-4) - compiled(x - 1e-4)) / 2e-4;
    // Estimate range around cobX0 and orbit
    let lo = Math.min(0, cobX0 - 0.5);
    let hi = Math.max(2.2, cobX0 + 1.0);
    let cur = cobX0;
    for (let i = 0; i < 6; i++) {
      const nx = compiled(cur);
      if (!Number.isFinite(nx) || Math.abs(nx) > 15) break;
      lo = Math.min(lo, nx - 0.4);
      hi = Math.max(hi, nx + 0.4);
      cur = nx;
    }
    return {
      id: 'custom',
      label: customCobExpr,
      expr: customCobExpr,
      latex: `x_{n+1} = ${astToLatex(parsed.ast)}`,
      g: compiled,
      dg,
      defaultX0: cobX0,
      range: [lo, hi],
      fixedPoint: cur,
      contractive: Math.abs(dg(cur)) < 1,
    };
  }, [cobId, customCobExpr, cobX0]);

  const customParseError = useMemo(() => {
    if (subMode === 'seq' && !seqId) {
      const r = parseExpression(normalizeSeqN(customSeqExpr));
      return r.ok ? null : r.error;
    }
    if (subMode === 'cont' && !contId) {
      const r = parseExpression(customContExpr);
      return r.ok ? null : r.error;
    }
    if (subMode === 'cobweb' && !cobId) {
      const r = parseExpression(customCobExpr);
      return r.ok ? null : r.error;
    }
    return null;
  }, [subMode, seqId, customSeqExpr, contId, customContExpr, cobId, customCobExpr]);

  // Compute N(ε) for sequence
  const seqInfo = useMemo(() => {
    const maxN = 45;
    const pts: Array<{ n: number; y: number }> = [];
    for (let n = 1; n <= maxN; n++) pts.push({ n, y: seqPreset.fn(n) });

    if (seqPreset.limit === null) {
      return { pts, N: null as number | null, maxN };
    }
    const g = seqPreset.limit;
    // Find smallest N such that all n in [N..250] satisfy |a_n - g| < eps
    let foundN: number | null = null;
    for (let N = 1; N <= 250; N++) {
      let ok = true;
      for (let n = N; n <= 250; n++) {
        if (Math.abs(seqPreset.fn(n) - g) >= seqEps) {
          ok = false;
          break;
        }
      }
      if (ok) {
        foundN = N;
        break;
      }
    }
    return { pts, N: foundN, maxN };
  }, [seqPreset, seqEps]);

  // Check ε-δ condition numerically on (x0 - delta, x0 + delta)
  const contCheck = useMemo(() => {
    const y0 = contPreset.fn(contPreset.x0);
    let satisfied = true;
    const probes = 220;
    for (let i = 0; i <= probes; i++) {
      const x = contPreset.x0 - contDelta + (i / probes) * (2 * contDelta);
      if (Math.abs(x - contPreset.x0) < 1e-9) continue;
      const y = contPreset.fn(x);
      if (!Number.isFinite(y) || Math.abs(y - y0) >= contEps) {
        satisfied = false;
        break;
      }
    }
    // Special analytic check for sin(1/x) near 0
    if (contPreset.id === 'sin1x' && contEps <= 1) satisfied = false;
    return { y0, satisfied };
  }, [contPreset, contEps, contDelta]);

  // Compute Cobweb orbit
  const cobOrbit = useMemo(() => {
    const xs: number[] = [cobX0];
    let cur = cobX0;
    for (let i = 0; i < cobSteps; i++) {
      const next = cobPreset.g(cur);
      if (!Number.isFinite(next) || Math.abs(next) > 50) break;
      xs.push(next);
      cur = next;
    }
    const last = xs[xs.length - 1];
    const slope = Math.abs(cobPreset.dg(last));
    return { xs, last, slope };
  }, [cobPreset, cobX0, cobSteps]);

  // Render Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = 230;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    if (subMode === 'seq') {
      const [yMin, yMax] = seqPreset.yRange;
      const { toX, toY } = drawCompactAxes(ctx, w, h, 0, seqInfo.maxN + 1, yMin, yMax, {
        xLabel: 'n',
        yLabel: 'aₙ',
        xTicks: [1, 10, 20, 30, 40],
      });

      // ε-tube around limit g
      if (seqPreset.limit !== null) {
        const g = seqPreset.limit;
        const topY = toY(Math.min(yMax, g + seqEps));
        const botY = toY(Math.max(yMin, g - seqEps));
        ctx.fillStyle = 'rgba(13, 148, 136, 0.14)';
        ctx.fillRect(toX(0), topY, toX(seqInfo.maxN + 1) - toX(0), botY - topY);

        ctx.strokeStyle = 'rgba(13, 148, 136, 0.65)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(g));
        ctx.lineTo(toX(seqInfo.maxN + 1), toY(g));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Vertical N(ε) threshold line
      if (seqInfo.N !== null && seqInfo.N <= seqInfo.maxN) {
        const nx = toX(seqInfo.N);
        ctx.save();
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(nx, toY(yMax));
        ctx.lineTo(nx, toY(yMin));
        ctx.stroke();
        ctx.restore();
      }

      // Sequence points
      for (const pt of seqInfo.pts) {
        const inTube =
          seqPreset.limit !== null && Math.abs(pt.y - seqPreset.limit) < seqEps;
        const pastN = seqInfo.N !== null && pt.n >= seqInfo.N;
        const px = toX(pt.n);
        const py = toY(pt.y);
        ctx.fillStyle = pastN ? '#0D9488' : inTube ? '#4338CA' : '#E11D48';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      drawBadge(
        ctx,
        seqInfo.N !== null ? `N(ε) = ${seqInfo.N}` : 'Kein N(ε) — divergent!',
        w - 14,
        20,
        seqInfo.N !== null ? LAB_COLORS.secondary : LAB_COLORS.danger,
        'right'
      );
    } else if (subMode === 'cont') {
      const [xMin, xMax] = contPreset.xRange;
      const [yMin, yMax] = contPreset.yRange;
      const { toX, toY } = drawCompactAxes(ctx, w, h, xMin, xMax, yMin, yMax, {
        xLabel: 'x',
        yLabel: 'f(x)',
      });

      const y0 = contCheck.y0;
      // Horizontal ε-band
      const epsTop = toY(Math.min(yMax, y0 + contEps));
      const epsBot = toY(Math.max(yMin, y0 - contEps));
      ctx.fillStyle = 'rgba(13, 148, 136, 0.14)';
      ctx.fillRect(toX(xMin), epsTop, toX(xMax) - toX(xMin), epsBot - epsTop);

      // Vertical δ-strip
      const dLeft = toX(Math.max(xMin, contPreset.x0 - contDelta));
      const dRight = toX(Math.min(xMax, contPreset.x0 + contDelta));
      ctx.fillStyle = 'rgba(249, 115, 22, 0.13)';
      ctx.fillRect(dLeft, toY(yMax), dRight - dLeft, toY(yMin) - toY(yMax));

      // Intersection box outline
      ctx.strokeStyle = contCheck.satisfied ? '#0D9488' : '#E11D48';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 3]);
      ctx.strokeRect(dLeft, epsTop, dRight - dLeft, epsBot - epsTop);
      ctx.setLineDash([]);

      // Function curve (split by inside/outside δ-strip)
      const samples = 320;
      for (let i = 0; i < samples; i++) {
        const x1 = xMin + (i / samples) * (xMax - xMin);
        const x2 = xMin + ((i + 1) / samples) * (xMax - xMin);
        const y1 = contPreset.fn(x1);
        const y2 = contPreset.fn(x2);
        if (!Number.isFinite(y1) || !Number.isFinite(y2)) continue;
        if (Math.abs(y2 - y1) > 0.7 && contPreset.id === 'jump') continue;

        const inDelta = Math.abs((x1 + x2) * 0.5 - contPreset.x0) < contDelta;
        const inEps = Math.abs((y1 + y2) * 0.5 - y0) < contEps;
        ctx.strokeStyle = !inDelta ? '#4338CA' : inEps ? '#0D9488' : '#E11D48';
        ctx.lineWidth = inDelta ? 2.5 : 1.8;
        ctx.beginPath();
        ctx.moveTo(toX(x1), toY(y1));
        ctx.lineTo(toX(x2), toY(y2));
        ctx.stroke();
      }

      // Anchor (x0, f(x0))
      ctx.fillStyle = '#F97316';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(toX(contPreset.x0), toY(y0), 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      drawBadge(
        ctx,
        contCheck.satisfied
          ? '✓ Im ε-Band'
          : contPreset.continuous
          ? '✗ Ausbruch — δ kleiner!'
          : '✗ Unstetig — kein δ!',
        w - 14,
        20,
        contCheck.satisfied ? LAB_COLORS.secondary : LAB_COLORS.danger,
        'right'
      );
    } else {
      // Cobweb plot
      const [lo, hi] = cobPreset.range;
      const { toX, toY } = drawCompactAxes(ctx, w, h, lo, hi, lo, hi, {
        xLabel: 'xₙ',
        yLabel: 'xₙ₊₁',
      });

      // Diagonal y = x
      ctx.save();
      ctx.strokeStyle = '#94A3B8';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(toX(lo), toY(lo));
      ctx.lineTo(toX(hi), toY(hi));
      ctx.stroke();
      ctx.restore();

      // Curve y = g(x)
      ctx.strokeStyle = '#4338CA';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= 140; i++) {
        const x = lo + (i / 140) * (hi - lo);
        const y = cobPreset.g(x);
        if (!Number.isFinite(y) || y < lo - 1 || y > hi + 1) {
          started = false;
          continue;
        }
        if (!started) {
          ctx.moveTo(toX(x), toY(y));
          started = true;
        } else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      // Cobweb path
      if (cobOrbit.xs.length >= 2) {
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 1.9;
        ctx.beginPath();
        const x0 = cobOrbit.xs[0];
        ctx.moveTo(toX(x0), toY(lo));
        for (let i = 0; i < cobOrbit.xs.length - 1; i++) {
          const xc = cobOrbit.xs[i];
          const xn = cobOrbit.xs[i + 1];
          ctx.lineTo(toX(xc), toY(xn)); // vertical to g(x)
          ctx.lineTo(toX(xn), toY(xn)); // horizontal to y = x
        }
        ctx.stroke();

        // Highlight latest point
        const last = cobOrbit.last;
        ctx.fillStyle = '#0D9488';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(toX(last), toY(last), 4.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      drawBadge(
        ctx,
        `x_${cobOrbit.xs.length - 1} = ${fmtDE(cobOrbit.last, 3)}`,
        w - 14,
        20,
        cobPreset.contractive ? LAB_COLORS.secondary : LAB_COLORS.danger,
        'right'
      );
    }

    ctx.restore();
  }, [subMode, seqPreset, seqEps, seqInfo, contPreset, contEps, contDelta, contCheck, cobPreset, cobOrbit, canvasTick]);

  return (
    <div className="space-y-3 pb-28">
      <CapsuleBar
        layout="equal"
        options={[
          { id: 'seq', label: 'ε-N Folgen' },
          { id: 'cont', label: 'ε-δ Stetig' },
          { id: 'cobweb', label: 'Fixpunkt' },
        ]}
        value={subMode}
        onChange={(m) => setSubMode(m as MaeSubMode)}
      />

      {/* Presets per submode */}
      <CapsuleBar
        size="sm"
        options={
          subMode === 'seq'
            ? SEQ_PRESETS.map((p) => ({ id: p.id, label: p.label }))
            : subMode === 'cont'
            ? CONT_PRESETS.map((p) => ({ id: p.id, label: p.label }))
            : COBWEB_PRESETS.map((p) => ({ id: p.id, label: p.label }))
        }
        value={subMode === 'seq' ? seqId : subMode === 'cont' ? contId : cobId}
        onChange={(id) => {
          if (subMode === 'seq') {
            setSeqId(id);
            const hit = SEQ_PRESETS.find((p) => p.id === id);
            if (hit) setCustomSeqExpr(hit.expr);
          } else if (subMode === 'cont') {
            setContId(id);
            const hit = CONT_PRESETS.find((p) => p.id === id);
            if (hit) {
              setCustomContExpr(hit.expr);
              setCustomContX0(hit.x0);
            }
          } else {
            setCobId(id);
            const hit = COBWEB_PRESETS.find((p) => p.id === id);
            if (hit) {
              setCustomCobExpr(hit.expr);
              setCobX0(hit.defaultX0);
            }
          }
        }}
      />

      {/* Eigene Funktion / Folge eingeben */}
      <div className="ceramic-card px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <span className="font-mono-tech shrink-0 text-xs font-bold text-[#4338CA]">
            {subMode === 'seq' ? 'aₙ =' : subMode === 'cont' ? 'f(x) =' : 'g(x) ='}
          </span>
          <input
            type="text"
            value={
              subMode === 'seq'
                ? customSeqExpr
                : subMode === 'cont'
                ? customContExpr
                : customCobExpr
            }
            onChange={(e) => {
              const val = e.target.value;
              if (subMode === 'seq') {
                setSeqId(null);
                setCustomSeqExpr(val);
              } else if (subMode === 'cont') {
                setContId(null);
                setCustomContExpr(val);
              } else {
                setCobId(null);
                setCustomCobExpr(val);
              }
            }}
            placeholder={
              subMode === 'seq'
                ? 'z. B. (3*n+1)/(n+2)'
                : subMode === 'cont'
                ? 'z. B. x^3 - x'
                : 'z. B. x - (x^2-2)/(2*x)'
            }
            className="font-mono-tech min-w-0 flex-1 rounded-xl bg-[#F5F6F8] px-2.5 py-1.5 text-xs font-medium text-[#18191C] outline-none ring-1 ring-transparent focus:bg-white focus:ring-[#F97316]"
          />
          {subMode === 'cont' && !contId && (
            <label className="flex shrink-0 items-center gap-1 text-[11px] font-semibold text-slate-500">
              x₀
              <input
                type="number"
                step={0.5}
                value={customContX0}
                onChange={(e) => setCustomContX0(Number(e.target.value) || 0)}
                className="font-mono-tech w-14 rounded-lg bg-[#F5F6F8] px-1.5 py-1 text-center text-xs font-bold text-[#18191C] outline-none focus:ring-1 focus:ring-[#F97316]"
              />
            </label>
          )}
        </div>
        {customParseError && (
          <div className="mt-1.5 text-[11px] font-medium text-[#E11D48]">{customParseError}</div>
        )}
      </div>

      {/* Sticky Canvas & Formula Card */}
      <div className="ceramic-card sticky top-0 z-[5] space-y-2.5 p-3">
        <div className="relative">
          <canvas ref={canvasRef} className="h-[222px] w-full rounded-[14px] border border-slate-200/60 bg-white" />
          <button
            type="button"
            onClick={() => {
              if (subMode === 'seq') setSeqEps(0.2);
              else if (subMode === 'cont') {
                setContEps(0.4);
                setContDelta(0.25);
              } else {
                setCobX0(cobPreset.defaultX0);
                setCobSteps(8);
              }
            }}
            aria-label="Zurücksetzen"
            title="Zurücksetzen"
            className="absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-slate-600 shadow-sm ring-1 ring-slate-200/70 transition hover:bg-slate-100 active:scale-95"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="rounded-xl bg-[#F4F5F7] px-3 py-2">
          {subMode === 'seq' ? (
            <FitKaTeX latex={seqPreset.latex} />
          ) : subMode === 'cont' ? (
            <FitKaTeX latex={contPreset.latex} />
          ) : (
            <FitKaTeX latex={cobPreset.latex} />
          )}
        </div>
      </div>

      {/* Interactive Controls */}
      {subMode === 'seq' && (
        <div className="ceramic-card space-y-3 p-4 text-xs">
          <LabSlider
            label="Schlauch-Radius ε"
            valueLabel={`ε = ${fmtDE(seqEps, 2)}`}
            min={0.04}
            max={0.6}
            step={0.02}
            value={seqEps}
            onChange={setSeqEps}
            role="secondary"
          />
          <div className="rounded-xl bg-[#F5F6F8] px-3 py-2">
            <FitKaTeX
              latex={
                seqInfo.N !== null
                  ? `\\forall\\, n \\ge N(\\varepsilon) = ${seqInfo.N}:\\; |a_n - ${String(seqPreset.limit).replace('.', '{,}')}| < ${fmtDE(seqEps, 2).replace(',', '{,}')}`
                  : `\\text{Kein } N(\\varepsilon) \\text{ für } \\varepsilon = ${fmtDE(seqEps, 2).replace(',', '{,}')} \\implies \\text{divergent}`
              }
            />
          </div>
        </div>
      )}

      {subMode === 'cont' && (
        <div className="ceramic-card space-y-3 p-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <LabSlider
              label="Zielband ε"
              valueLabel={fmtDE(contEps, 2)}
              min={0.08}
              max={1.0}
              step={0.04}
              value={contEps}
              onChange={setContEps}
              role="secondary"
            />
            <LabSlider
              label="Eingang δ"
              valueLabel={fmtDE(contDelta, 2)}
              min={0.04}
              max={0.8}
              step={0.02}
              value={contDelta}
              onChange={setContDelta}
              role="accent"
            />
          </div>
          <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
            <span
              className={`font-semibold ${
                contCheck.satisfied ? 'text-[#0D9488]' : 'text-[#E11D48]'
              }`}
            >
              {contCheck.satisfied
                ? '✓ |f(x) − f(x₀)| < ε erfüllt'
                : contPreset.continuous
                ? '✗ Kurve verlässt das ε-Band'
                : '✗ Kein δ > 0 existiert (unstetig)'}
            </span>
            {contPreset.continuous && (
              <button
                type="button"
                onClick={() => {
                  const opt = contPreset.optimalDelta(contEps);
                  if (opt !== null) setContDelta(Number(Math.min(0.8, opt * 0.95).toFixed(2)));
                }}
                className="shrink-0 rounded-full bg-[#18191C] px-2.5 py-1 text-[10.5px] font-semibold text-white transition active:scale-95"
              >
                Passendes δ wählen
              </button>
            )}
          </div>
        </div>
      )}

      {subMode === 'cobweb' && (
        <div className="ceramic-card space-y-3 p-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <LabSlider
              label="Startwert x₀"
              valueLabel={fmtDE(cobX0, 2)}
              min={cobPreset.range[0] + 0.05}
              max={cobPreset.range[1] - 0.05}
              step={0.05}
              value={cobX0}
              onChange={setCobX0}
              role="accent"
            />
            <LabSlider
              label="Iterationen k"
              valueLabel={String(cobSteps)}
              min={1}
              max={14}
              step={1}
              value={cobSteps}
              onChange={setCobSteps}
              role="ink"
            />
          </div>
          <div className="flex items-center justify-between rounded-xl bg-[#F5F6F8] px-3 py-2 text-[11px]">
            <span className="font-medium text-slate-600">
              Banach-Kontraktion <span className="font-mono-tech">|g′(x)| = {fmtDE(cobOrbit.slope, 2)}</span>
            </span>
            <span
              className={`rounded-full px-2 py-0.5 font-bold ${
                cobOrbit.slope < 1
                  ? 'bg-teal-50 text-[#0D9488]'
                  : 'bg-rose-50 text-[#E11D48]'
              }`}
            >
              {cobOrbit.slope < 1 ? '< 1 ✓ konvergent' : '≥ 1 ✗ abstoßend'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
