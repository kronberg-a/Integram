import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { drawBadge, drawCompactAxes } from '@/components/animations/canvasHelpers';
import { FitKaTeX } from '@/components/math/FitKaTeX';
import { CapsuleBar } from '@/components/ui/CapsuleBar';
import { LAB_COLORS } from './labTheme';
import { LabSlider } from './LabSlider';
import { LabTogglePill } from './LabTogglePill';
import { LabAccordionCard } from './LabAccordionCard';

type DistMode = 'binomial' | 'normal' | 'poisson';
type TestSide = 'left' | 'two' | 'right';

function binomPmf(n: number, p: number, k: number): number {
  if (k < 0 || k > n) return 0;
  if (p <= 0) return k === 0 ? 1 : 0;
  if (p >= 1) return k === n ? 1 : 0;
  let logC = 0;
  for (let i = 1; i <= k; i++) {
    logC += Math.log(n - k + i) - Math.log(i);
  }
  return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

function poissonPmf(lambda: number, k: number): number {
  if (k < 0 || lambda <= 0) return 0;
  let logFact = 0;
  for (let i = 2; i <= k; i++) logFact += Math.log(i);
  return Math.exp(-lambda + k * Math.log(lambda) - logFact);
}

function normalPdf(x: number, mu: number, sigma: number): number {
  if (sigma <= 0) return 0;
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

// Abramowitz & Stegun 7.1.26 erf approximation (max error < 1.5e-7)
function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

function normalCdf(x: number, mu: number, sigma: number): number {
  if (sigma <= 0) return x < mu ? 0 : 1;
  return 0.5 * (1 + erfApprox((x - mu) / (sigma * Math.SQRT2)));
}

function fmtPct(v: number, digits = 2): string {
  return `${(v * 100).toFixed(digits).replace('.', ',')}%`;
}

function fmtNum(v: number, digits = 2): string {
  return v.toFixed(digits).replace('.', ',');
}

export function StochastikLabView() {
  const [distMode, setDistMode] = useState<DistMode>('binomial');

  // Binomial state
  const [n, setN] = useState(30);
  const [p, setP] = useState(0.5);
  const [a, setA] = useState(11);
  const [b, setB] = useState(19);
  const [showNormal, setShowNormal] = useState(true);
  const [testSide, setTestSide] = useState<TestSide>('right');
  const [alpha, setAlpha] = useState<0.05 | 0.01>(0.05);
  const [showBeta, setShowBeta] = useState(true);
  const [p1, setP1] = useState(0.7);

  // Normal state
  const [normMu, setNormMu] = useState(0);
  const [normSigma, setNormSigma] = useState(1);
  const [normA, setNormA] = useState(-1);
  const [normB, setNormB] = useState(1);

  // Poisson state
  const [lambda, setLambda] = useState(6);
  const [poisA, setPoisA] = useState(4);
  const [poisB, setPoisB] = useState(8);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasTick, setCanvasTick] = useState(0);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setCanvasTick((t) => t + 1));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const safeA = Math.max(0, Math.min(n, a));
  const safeB = Math.max(safeA, Math.min(n, b));

  // ── Binomial Statistics & Hypothesis Test (Left / Two / Right + Beta) ───
  const binomStats = useMemo(() => {
    const mu = n * p;
    const variance = n * p * (1 - p);
    const sigma = Math.sqrt(variance);
    let rangeProb = 0;
    const pmfs: number[] = [];
    const pmfsH1: number[] = [];
    let maxP = 0;

    for (let k = 0; k <= n; k++) {
      const pk = binomPmf(n, p, k);
      const pk1 = binomPmf(n, p1, k);
      pmfs.push(pk);
      pmfsH1.push(pk1);
      if (pk > maxP) maxP = pk;
      if (showBeta && pk1 > maxP) maxP = pk1;
      if (k >= safeA && k <= safeB) rangeProb += pk;
    }

    // Critical region under H0
    let kLeft = -1;
    let kRight = n + 1;
    let alphaEff = 0;

    if (testSide === 'right') {
      let tail = 0;
      for (let k = n; k >= 0; k--) {
        if (tail + pmfs[k] <= alpha + 1e-12) {
          tail += pmfs[k];
          kRight = k;
        } else break;
      }
      alphaEff = tail;
    } else if (testSide === 'left') {
      let tail = 0;
      for (let k = 0; k <= n; k++) {
        if (tail + pmfs[k] <= alpha + 1e-12) {
          tail += pmfs[k];
          kLeft = k;
        } else break;
      }
      alphaEff = tail;
    } else {
      const half = alpha * 0.5;
      let tailL = 0;
      for (let k = 0; k <= n; k++) {
        if (tailL + pmfs[k] <= half + 1e-12) {
          tailL += pmfs[k];
          kLeft = k;
        } else break;
      }
      let tailR = 0;
      for (let k = n; k >= 0; k--) {
        if (tailR + pmfs[k] <= half + 1e-12) {
          tailR += pmfs[k];
          kRight = k;
        } else break;
      }
      alphaEff = tailL + tailR;
    }

    const isRejected = (k: number) => k <= kLeft || k >= kRight;

    // Type II error beta = P_{H1}(not rejected)
    let beta = 0;
    for (let k = 0; k <= n; k++) {
      if (!isRejected(k)) beta += pmfsH1[k];
    }

    // Continuity correction comparison
    const gaussRaw =
      sigma > 1e-6 ? Math.max(0, normalCdf(safeB, mu, sigma) - normalCdf(safeA, mu, sigma)) : 0;
    const gaussCorr =
      sigma > 1e-6
        ? Math.max(0, normalCdf(safeB + 0.5, mu, sigma) - normalCdf(safeA - 0.5, mu, sigma))
        : 0;

    const kiHalf = 1.96 * Math.sqrt((p * (1 - p)) / n);

    return {
      mu,
      variance,
      sigma,
      rangeProb,
      pmfs,
      pmfsH1,
      maxP,
      kLeft,
      kRight,
      alphaEff,
      beta,
      power: 1 - beta,
      gaussRaw,
      gaussCorr,
      kiHalf,
      isRejected,
    };
  }, [n, p, p1, safeA, safeB, alpha, testSide, showBeta]);

  // ── Normal Statistics ───────────────────────────────────────────────────
  const normStats = useMemo(() => {
    const lo = Math.min(normA, normB);
    const hi = Math.max(normA, normB);
    const prob = normalCdf(hi, normMu, normSigma) - normalCdf(lo, normMu, normSigma);
    const za = (lo - normMu) / normSigma;
    const zb = (hi - normMu) / normSigma;
    return { lo, hi, prob, za, zb };
  }, [normMu, normSigma, normA, normB]);

  // ── Poisson Statistics ──────────────────────────────────────────────────
  const poisStats = useMemo(() => {
    const maxK = Math.max(20, Math.ceil(lambda + 4.2 * Math.sqrt(lambda)));
    const safeLo = Math.max(0, Math.min(maxK, poisA));
    const safeHi = Math.max(safeLo, Math.min(maxK, poisB));
    const pmfs: number[] = [];
    let maxP = 0;
    let rangeProb = 0;
    for (let k = 0; k <= maxK; k++) {
      const pk = poissonPmf(lambda, k);
      pmfs.push(pk);
      if (pk > maxP) maxP = pk;
      if (k >= safeLo && k <= safeHi) rangeProb += pk;
    }
    return { maxK, safeLo, safeHi, pmfs, maxP, rangeProb, sigma: Math.sqrt(lambda) };
  }, [lambda, poisA, poisB]);

  // ── Canvas Render ───────────────────────────────────────────────────────
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width));
    const h = 216;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.save();
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    if (distMode === 'binomial') {
      const mu1 = n * p1;
      const sig1 = Math.sqrt(n * p1 * (1 - p1));
      const minCenter = showBeta ? Math.min(binomStats.mu, mu1) : binomStats.mu;
      const maxCenter = showBeta ? Math.max(binomStats.mu, mu1) : binomStats.mu;
      const maxSig = showBeta ? Math.max(binomStats.sigma, sig1, 1.5) : Math.max(binomStats.sigma, 1.5);

      const xMin = Math.max(-0.5, Math.floor(minCenter - 3.3 * maxSig) - 0.5);
      const xMax = Math.min(n + 0.5, Math.ceil(maxCenter + 3.3 * maxSig) + 0.5);
      const yMax = Math.max(0.08, binomStats.maxP * 1.28);

      const tickStep = Math.max(1, Math.round((xMax - xMin) / 5));
      const xTicks: number[] = [];
      for (let t = Math.max(0, Math.ceil(xMin)); t <= Math.min(n, Math.floor(xMax)); t += tickStep) {
        xTicks.push(t);
      }

      const { toX, toY } = drawCompactAxes(ctx, w, h, xMin, xMax, 0, yMax, {
        xLabel: 'k',
        yLabel: 'P',
        xTicks,
      });

      const barW = Math.max(3, (toX(1) - toX(0)) * 0.78);
      const kStart = Math.max(0, Math.floor(xMin));
      const kEnd = Math.min(n, Math.ceil(xMax));

      // H0 bars (primary = Kobalt, interval = Smaragd, reject = Karmin)
      for (let k = kStart; k <= kEnd; k++) {
        const pk = binomStats.pmfs[k] ?? 0;
        const inRange = k >= safeA && k <= safeB;
        const isCrit = binomStats.isRejected(k);
        ctx.fillStyle = isCrit
          ? LAB_COLORS.dangerSoft
          : inRange
          ? LAB_COLORS.secondary
          : LAB_COLORS.primarySoft;
        ctx.strokeStyle = isCrit
          ? LAB_COLORS.danger
          : inRange
          ? LAB_COLORS.secondary
          : LAB_COLORS.primary;
        ctx.lineWidth = 1.1;
        const bx = toX(k) - barW / 2;
        const by = toY(pk);
        ctx.fillRect(bx, by, barW, toY(0) - by);
        ctx.strokeRect(bx, by, barW, toY(0) - by);
      }

      // H1 overlay & Beta shaded bars in Braun Tangerine (strict 4-color palette!)
      if (showBeta) {
        for (let k = kStart; k <= kEnd; k++) {
          const pk1 = binomStats.pmfsH1[k] ?? 0;
          if (pk1 < 1e-4) continue;
          const isBetaBar = !binomStats.isRejected(k);
          const bx = toX(k) - barW * 0.34;
          const by = toY(pk1);
          ctx.fillStyle = isBetaBar ? 'rgba(249, 115, 22, 0.34)' : 'rgba(249, 115, 22, 0.10)';
          ctx.strokeStyle = isBetaBar ? LAB_COLORS.accent : 'rgba(249, 115, 22, 0.45)';
          ctx.lineWidth = isBetaBar ? 1.2 : 0.8;
          ctx.fillRect(bx, by, barW * 0.68, toY(0) - by);
          ctx.strokeRect(bx, by, barW * 0.68, toY(0) - by);
        }
      }

      if (showNormal && binomStats.sigma > 0.5) {
        ctx.strokeStyle = LAB_COLORS.accent;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const x = xMin + (i / 90) * (xMax - xMin);
          const y = normalPdf(x, binomStats.mu, binomStats.sigma);
          if (i === 0) ctx.moveTo(toX(x), toY(y));
          else ctx.lineTo(toX(x), toY(y));
        }
        ctx.stroke();
      }

      drawBadge(
        ctx,
        `P(${safeA}≤X≤${safeB}) = ${fmtPct(binomStats.rangeProb, 1)}`,
        w - 14,
        20,
        LAB_COLORS.secondary,
        'right'
      );
    } else if (distMode === 'normal') {
      const xMin = normMu - 4 * normSigma;
      const xMax = normMu + 4 * normSigma;
      const peak = normalPdf(normMu, normMu, normSigma);
      const yMax = Math.max(0.1, peak * 1.25);

      const xTicks = [
        Number((normMu - 2 * normSigma).toFixed(1)),
        Number((normMu - normSigma).toFixed(1)),
        Number(normMu.toFixed(1)),
        Number((normMu + normSigma).toFixed(1)),
        Number((normMu + 2 * normSigma).toFixed(1)),
      ];

      const { toX, toY } = drawCompactAxes(ctx, w, h, xMin, xMax, 0, yMax, {
        xLabel: 'x',
        yLabel: 'φ',
        xTicks,
      });

      // Shaded area [lo, hi]
      const loClamp = Math.max(xMin, normStats.lo);
      const hiClamp = Math.min(xMax, normStats.hi);
      if (hiClamp > loClamp) {
        ctx.beginPath();
        ctx.moveTo(toX(loClamp), toY(0));
        for (let i = 0; i <= 80; i++) {
          const x = loClamp + (i / 80) * (hiClamp - loClamp);
          ctx.lineTo(toX(x), toY(normalPdf(x, normMu, normSigma)));
        }
        ctx.lineTo(toX(hiClamp), toY(0));
        ctx.closePath();
        ctx.fillStyle = 'rgba(13, 148, 136, 0.25)';
        ctx.fill();
      }

      // Bell curve
      ctx.strokeStyle = '#4338CA';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const x = xMin + (i / 120) * (xMax - xMin);
        const y = normalPdf(x, normMu, normSigma);
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      // Mean dashed line
      ctx.save();
      ctx.strokeStyle = 'rgba(249, 115, 22, 0.65)';
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(toX(normMu), toY(0));
      ctx.lineTo(toX(normMu), toY(peak));
      ctx.stroke();
      ctx.restore();

      drawBadge(
        ctx,
        `P = ${fmtPct(normStats.prob, 2)}`,
        w - 14,
        20,
        LAB_COLORS.secondary,
        'right'
      );
    } else {
      // Poisson histogram
      const xMin = -0.5;
      const xMax = poisStats.maxK + 0.5;
      const yMax = Math.max(0.08, poisStats.maxP * 1.28);
      const tickStep = Math.max(1, Math.round(poisStats.maxK / 5));
      const xTicks: number[] = [];
      for (let t = 0; t <= poisStats.maxK; t += tickStep) xTicks.push(t);

      const { toX, toY } = drawCompactAxes(ctx, w, h, xMin, xMax, 0, yMax, {
        xLabel: 'k',
        yLabel: 'P',
        xTicks,
      });

      const barW = Math.max(3, (toX(1) - toX(0)) * 0.78);
      for (let k = 0; k <= poisStats.maxK; k++) {
        const pk = poisStats.pmfs[k] ?? 0;
        const inRange = k >= poisStats.safeLo && k <= poisStats.safeHi;
        ctx.fillStyle = inRange ? LAB_COLORS.secondary : LAB_COLORS.primarySoft;
        ctx.strokeStyle = inRange ? LAB_COLORS.secondary : LAB_COLORS.primary;
        ctx.lineWidth = 1.1;
        const bx = toX(k) - barW / 2;
        const by = toY(pk);
        ctx.fillRect(bx, by, barW, toY(0) - by);
        ctx.strokeRect(bx, by, barW, toY(0) - by);
      }

      drawBadge(
        ctx,
        `P(${poisStats.safeLo}≤X≤${poisStats.safeHi}) = ${fmtPct(poisStats.rangeProb, 1)}`,
        w - 14,
        20,
        LAB_COLORS.secondary,
        'right'
      );
    }

    ctx.restore();
  }, [distMode, binomStats, n, p1, safeA, safeB, showNormal, showBeta, normMu, normSigma, normStats, poisStats, canvasTick]);

  const critRegionLabel =
    testSide === 'right'
      ? `k ≥ ${binomStats.kRight}`
      : testSide === 'left'
      ? binomStats.kLeft >= 0
        ? `k ≤ ${binomStats.kLeft}`
        : '∅'
      : `${binomStats.kLeft >= 0 ? `k ≤ ${binomStats.kLeft}` : '∅'} ∨ k ≥ ${binomStats.kRight}`;

  return (
    <div className="space-y-3 pb-28">
      {/* Verteilungs-Switch */}
      <CapsuleBar
        layout="equal"
        options={[
          { id: 'binomial', label: 'Binomial' },
          { id: 'normal', label: 'Normal' },
          { id: 'poisson', label: 'Poisson' },
        ]}
        value={distMode}
        onChange={(m) => setDistMode(m as DistMode)}
      />

      {/* Sticky Live Plot Card */}
      <div className="ceramic-card sticky top-0 z-[5] space-y-2.5 p-3">
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
          {distMode === 'binomial' ? (
            <>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                <span>
                  B({n}; {fmtNum(p, 2)}) · σ = {fmtNum(binomStats.sigma, 2)}{' '}
                  {binomStats.sigma > 3 ? '(Laplace ✓)' : ''}
                </span>
              </span>
              <LabTogglePill
                label="Gauß"
                active={showNormal}
                onClick={() => setShowNormal((v) => !v)}
                role="accent"
              />
            </>
          ) : distMode === 'normal' ? (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4338CA]" />
              <span>
                N(μ = {fmtNum(normMu, 1)}; σ = {fmtNum(normSigma, 1)})
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
              <span>
                Poi(λ = {fmtNum(lambda, 1)}) · σ = {fmtNum(poisStats.sigma, 2)}
              </span>
            </span>
          )}
        </div>

        <div className="relative">
          <canvas ref={canvasRef} className="h-[208px] w-full rounded-[14px] border border-slate-200/60 bg-white" />
          <button
            type="button"
            onClick={() => {
              if (distMode === 'binomial') {
                setN(30);
                setP(0.5);
                setA(11);
                setB(19);
                setP1(0.7);
              } else if (distMode === 'normal') {
                setNormMu(0);
                setNormSigma(1);
                setNormA(-1);
                setNormB(1);
              } else {
                setLambda(6);
                setPoisA(4);
                setPoisB(8);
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
          {distMode === 'binomial' ? (
            <FitKaTeX
              latex={`P(${safeA} \\le X \\le ${safeB}) = ${binomStats.rangeProb
                .toFixed(4)
                .replace('.', '{,}')}, \\quad \\mu = ${binomStats.mu
                .toFixed(1)
                .replace('.', '{,}')}, \\quad \\sigma = ${binomStats.sigma
                .toFixed(2)
                .replace('.', '{,}')}`}
            />
          ) : distMode === 'normal' ? (
            <FitKaTeX
              latex={`P(${fmtNum(normStats.lo, 2).replace(',', '{,}')} \\le X \\le ${fmtNum(
                normStats.hi,
                2
              ).replace(',', '{,}')}) = ${normStats.prob
                .toFixed(4)
                .replace('.', '{,}')} \\quad (z \\in [${fmtNum(normStats.za, 2).replace(
                ',',
                '{,}'
              )};\\,${fmtNum(normStats.zb, 2).replace(',', '{,}')}])`}
            />
          ) : (
            <FitKaTeX
              latex={`P(${poisStats.safeLo} \\le X \\le ${poisStats.safeHi}) = ${poisStats.rangeProb
                .toFixed(4)
                .replace('.', '{,}')}, \\quad \\mu = \\lambda = ${fmtNum(lambda, 1).replace(
                ',',
                '{,}'
              )}`}
            />
          )}
        </div>

        {/* Stetigkeitskorrektur-Vergleich im Binomial-Modus */}
        {distMode === 'binomial' && showNormal && (
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10.5px]">
            <div className="rounded-xl bg-teal-50/70 px-2 py-1.5">
              <div className="font-semibold text-teal-700">Binomial exakt</div>
              <div className="font-mono-tech mt-0.5 text-xs font-bold text-[#18191C]">
                {fmtPct(binomStats.rangeProb, 2)}
              </div>
            </div>
            <div className="rounded-xl bg-slate-100/80 px-2 py-1.5">
              <div className="font-semibold text-slate-500">Gauß roh</div>
              <div className="font-mono-tech mt-0.5 text-xs font-bold text-[#18191C]">
                {fmtPct(binomStats.gaussRaw, 2)}
              </div>
            </div>
            <div className="rounded-xl bg-orange-50/80 px-2 py-1.5">
              <div className="font-semibold text-[#EA580C]">Gauß ±0,5</div>
              <div className="font-mono-tech mt-0.5 text-xs font-bold text-[#18191C]">
                {fmtPct(binomStats.gaussCorr, 2)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Controls per Distribution */}
      {distMode === 'binomial' && (
        <>
          <div className="ceramic-card space-y-3 p-4">
            <div className="grid grid-cols-2 gap-3">
              <LabSlider
                label="Stichprobe n"
                valueLabel={String(n)}
                min={5}
                max={100}
                step={1}
                value={n}
                onChange={(nextN) => {
                  setN(nextN);
                  setA(Math.max(0, Math.round(nextN * p - Math.sqrt(nextN * p * (1 - p)))));
                  setB(Math.min(nextN, Math.round(nextN * p + Math.sqrt(nextN * p * (1 - p)))));
                }}
              />
              <LabSlider
                label="H₀-Quote p₀"
                valueLabel={fmtNum(p, 2)}
                min={0.05}
                max={0.95}
                step={0.05}
                value={p}
                onChange={(nextP) => {
                  setP(nextP);
                  setA(Math.max(0, Math.round(n * nextP - Math.sqrt(n * nextP * (1 - nextP)))));
                  setB(Math.min(n, Math.round(n * nextP + Math.sqrt(n * nextP * (1 - nextP)))));
                }}
                role="primary"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
              <LabSlider
                label="Untergrenze a"
                valueLabel={String(safeA)}
                min={0}
                max={n}
                step={1}
                value={safeA}
                onChange={setA}
                role="secondary"
              />
              <LabSlider
                label="Obergrenze b"
                valueLabel={String(safeB)}
                min={safeA}
                max={n}
                step={1}
                value={safeB}
                onChange={setB}
                role="secondary"
              />
            </div>
          </div>

          {/* Aufklappbarer Hypothesentest (Links / Beidseitig / Rechts) + Fehler 2. Art (Beta) */}
          <LabAccordionCard
            title="Hypothesentest & β-Fehler"
            badge={`α = ${alpha * 100}%`}
            defaultOpen
          >
            <div className="space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="grid flex-1 grid-cols-3 gap-0.5 rounded-full bg-[#E8EAEE] p-0.5 text-[10.5px] font-semibold">
                  {(
                    [
                      { id: 'left', label: 'Links' },
                      { id: 'two', label: 'Beidseitig' },
                      { id: 'right', label: 'Rechts' },
                    ] as const
                  ).map((side) => (
                    <button
                      key={side.id}
                      type="button"
                      onClick={() => setTestSide(side.id)}
                      className={`rounded-full py-1 transition ${
                        testSide === side.id
                          ? 'bg-white text-[#18191C] shadow-2xs'
                          : 'text-slate-500 hover:text-[#18191C]'
                      }`}
                    >
                      {side.label}
                    </button>
                  ))}
                </div>
                <div className="inline-flex rounded-full bg-[#E8EAEE] p-0.5 text-[10.5px] font-semibold">
                  {([0.05, 0.01] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setAlpha(lvl)}
                      className={`rounded-full px-2 py-1 ${
                        alpha === lvl ? 'bg-white text-[#18191C] shadow-2xs' : 'text-slate-500'
                      }`}
                    >
                      {lvl * 100}%
                    </button>
                  ))}
                </div>
              </div>

              {/* H1 / Beta Toggle & p1 Slider in Braun Tangerine */}
              <div className="space-y-2 rounded-xl bg-[#F5F6F8] p-2.5">
                <div className="flex items-center justify-between">
                  <LabTogglePill
                    label="H₁-Alternative (β)"
                    active={showBeta}
                    onClick={() => setShowBeta((v) => !v)}
                    role="accent"
                  />
                  {showBeta && (
                    <span className="font-mono-tech text-xs font-bold text-[#F97316]">
                      p₁ = {fmtNum(p1, 2)}
                    </span>
                  )}
                </div>
                {showBeta && (
                  <div className="braun-slider-wrap">
                    <div className="braun-slider-ticks" />
                    <input
                      type="range"
                      min={0.05}
                      max={0.95}
                      step={0.05}
                      value={p1}
                      onChange={(e) => setP1(Number(e.target.value))}
                      className="braun-slider w-full"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-xl bg-rose-50/70 p-2.5">
                  <div className="text-[10px] font-semibold tracking-wide text-[#E11D48]">
                    <span className="uppercase">Ablehnung</span> (α-Fehler)
                  </div>
                  <div className="mt-0.5 font-mono-tech text-sm font-bold text-[#18191C]">
                    {critRegionLabel}
                  </div>
                  <div className="text-[10.5px] text-slate-500">
                    α_eff = {fmtPct(binomStats.alphaEff, 2)}
                  </div>
                </div>
                {showBeta ? (
                  <div className="rounded-xl bg-orange-50/80 p-2.5">
                    <div className="text-[10px] font-semibold tracking-wide text-[#F97316]">
                      <span className="uppercase">Fehler 2. Art</span> (β)
                    </div>
                    <div className="mt-0.5 font-mono-tech text-sm font-bold text-[#18191C]">
                      {fmtPct(binomStats.beta, 1)}
                    </div>
                    <div className="text-[10.5px] text-slate-500">
                      Power 1−β = {fmtPct(binomStats.power, 1)}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl bg-teal-50/70 p-2.5">
                    <div className="text-[10px] font-semibold uppercase text-[#0D9488]">
                      95%-KI um p̂ = {fmtNum(p, 2)}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-sm font-bold text-[#18191C]">
                      ±{fmtPct(binomStats.kiHalf, 1)}
                    </div>
                    <div className="text-[10.5px] text-slate-500">
                      [{Math.max(0, (p - binomStats.kiHalf) * 100).toFixed(0)}%,{' '}
                      {Math.min(100, (p + binomStats.kiHalf) * 100).toFixed(0)}%]
                    </div>
                  </div>
                )}
              </div>
            </div>
          </LabAccordionCard>
        </>
      )}

      {distMode === 'normal' && (
        <div className="ceramic-card space-y-3 p-4">
          <div className="grid grid-cols-2 gap-3">
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-600">
                <span>Erwartungswert μ</span>
                <span className="font-mono-tech text-[#18191C]">{fmtNum(normMu, 1)}</span>
              </div>
              <input
                type="range"
                min={-5}
                max={5}
                step={0.5}
                value={normMu}
                onChange={(e) => {
                  const nextMu = Number(e.target.value);
                  const delta = nextMu - normMu;
                  setNormMu(nextMu);
                  setNormA((v) => Number((v + delta).toFixed(2)));
                  setNormB((v) => Number((v + delta).toFixed(2)));
                }}
                className="braun-slider w-full"
              />
            </label>
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-600">
                <span>Standardabw. σ</span>
                <span className="font-mono-tech text-[#18191C]">{fmtNum(normSigma, 1)}</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={3}
                step={0.1}
                value={normSigma}
                onChange={(e) => setNormSigma(Number(e.target.value))}
                className="braun-slider w-full"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-600">
                <span>Untergrenze a</span>
                <span className="font-mono-tech text-[#0D9488]">{fmtNum(normA, 2)}</span>
              </div>
              <input
                type="range"
                min={normMu - 4 * normSigma}
                max={normMu + 4 * normSigma}
                step={0.1}
                value={normA}
                onChange={(e) => setNormA(Number(e.target.value))}
                className="braun-slider w-full"
              />
            </label>
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-600">
                <span>Obergrenze b</span>
                <span className="font-mono-tech text-[#0D9488]">{fmtNum(normB, 2)}</span>
              </div>
              <input
                type="range"
                min={normMu - 4 * normSigma}
                max={normMu + 4 * normSigma}
                step={0.1}
                value={normB}
                onChange={(e) => setNormB(Number(e.target.value))}
                className="braun-slider w-full"
              />
            </label>
          </div>

          {/* 1-Tap Sigma-Regeln */}
          <div className="flex items-center justify-between gap-1.5 border-t border-slate-100 pt-2.5">
            <span className="text-[11px] font-semibold text-slate-500">Sigma-Regeln:</span>
            <div className="flex gap-1.5">
              {[1, 2, 3].map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setNormA(Number((normMu - k * normSigma).toFixed(2)));
                    setNormB(Number((normMu + k * normSigma).toFixed(2)));
                  }}
                  className="rounded-full bg-[#F5F6F8] px-2.5 py-1 text-[11px] font-semibold text-[#4338CA] transition hover:bg-indigo-50 active:scale-95"
                >
                  μ ± {k}σ
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {distMode === 'poisson' && (
        <div className="ceramic-card space-y-3 p-4">
          <label className="block space-y-1 text-xs">
            <div className="flex justify-between font-semibold text-slate-600">
              <span>Rate λ (Ereignisse / Intervall)</span>
              <span className="font-mono-tech text-[#18191C]">{fmtNum(lambda, 1)}</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={25}
              step={0.5}
              value={lambda}
              onChange={(e) => {
                const nextL = Number(e.target.value);
                setLambda(nextL);
                setPoisA(Math.max(0, Math.round(nextL - Math.sqrt(nextL))));
                setPoisB(Math.round(nextL + Math.sqrt(nextL)));
              }}
              className="braun-slider w-full"
            />
          </label>
          <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-600">
                <span>Untergrenze a</span>
                <span className="font-mono-tech text-[#0D9488]">{poisStats.safeLo}</span>
              </div>
              <input
                type="range"
                min={0}
                max={poisStats.maxK}
                step={1}
                value={poisStats.safeLo}
                onChange={(e) => setPoisA(Number(e.target.value))}
                className="braun-slider w-full"
              />
            </label>
            <label className="space-y-1 text-xs">
              <div className="flex justify-between font-semibold text-slate-600">
                <span>Obergrenze b</span>
                <span className="font-mono-tech text-[#0D9488]">{poisStats.safeHi}</span>
              </div>
              <input
                type="range"
                min={poisStats.safeLo}
                max={poisStats.maxK}
                step={1}
                value={poisStats.safeHi}
                onChange={(e) => setPoisB(Number(e.target.value))}
                className="braun-slider w-full"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
