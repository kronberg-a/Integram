import type { SceneDefinition } from './scenes';
import { PAL, drawBadge, drawCompactAxes } from './canvasHelpers';

function birthdayProb(n: number): number {
  let noMatch = 1;
  for (let i = 0; i < n; i++) {
    noMatch *= (365 - i) / 365;
  }
  return 1 - noMatch;
}

function binomPmf(n: number, p: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let logC = 0;
  for (let i = 1; i <= k; i++) {
    logC += Math.log(n - k + i) - Math.log(i);
  }
  return Math.exp(logC + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

function normalPdf(x: number, mu: number, sigma: number): number {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

export type StochastikSceneId =
  | 'st-birthday-paradox'
  | 'st-bayes-area'
  | 'st-chebyshev-bound'
  | 'st-binomial-hist'
  | 'st-normal-ksigma'
  | 'st-lln-convergence'
  | 'st-hypothesis-errors'
  | 'st-confidence-interval';

export const STOCHASTIK_SCENES: Record<StochastikSceneId, SceneDefinition> = {
  // 1. Geburtstagsparadoxon
  'st-birthday-paradox': {
    dragHint: 'Slider: Gruppengröße n — ab n = 23 über 50% Trefferchance!',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 23);
      const p = birthdayProb(n) * 100;
      return {
        text: `n = ${n} Personen: P = ${p.toFixed(1)}%`,
        accent: p >= 50 ? 'orange' : 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 23);
      const { toX, toY, padL, pw } = drawCompactAxes(ctx, w, h, 0, 55, 0, 1.05, {
        xLabel: 'n',
        yLabel: 'P',
        xTicks: [10, 23, 35, 50],
        yTicks: [0.5, 1],
        formatY: (v) => `${Math.round(v * 100)}%`,
      });

      ctx.strokeStyle = PAL.orange;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(padL, toY(0.5));
      ctx.lineTo(padL + pw, toY(0.5));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 1; i <= 55; i++) {
        const px = toX(i);
        const py = toY(birthdayProb(i));
        if (i === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const p = birthdayProb(n);
      ctx.fillStyle = p >= 0.5 ? PAL.orange : PAL.teal;
      ctx.beginPath();
      ctx.arc(toX(n), toY(p), 5.5, 0, Math.PI * 2);
      ctx.fill();

      const rightSide = n < 36;
      drawBadge(
        ctx,
        `n=${n}: ${(p * 100).toFixed(0)}%`,
        toX(n) + (rightSide ? 8 : -8),
        toY(p) + (p > 0.85 ? 14 : -10),
        p >= 0.5 ? PAL.orange : PAL.teal,
        rightSide ? 'left' : 'right'
      );
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 23);
      const p = (birthdayProb(n) * 100).toFixed(1).replace('.', '{,}');
      return `P(A_{${n}}) = 1 - \\prod_{k=0}^{${n - 1}}\\dfrac{365-k}{365} \\approx ${p}\\%`;
    },
  },

  // 2. Satz von Bayes: Einheitsquadrat mit klaren K / ¬K & Test+/− Beschriftungen
  'st-bayes-area': {
    dragHint: 'Slider: Prävalenz P(K) ändern — wie viele Positive sind wirklich krank?',
    getStatusReadout: (values) => {
      const prev = values.prev ?? 0.05;
      const post = (prev * 0.95) / (prev * 0.95 + (1 - prev) * 0.05);
      return {
        text: `P(K)=${(prev * 100).toFixed(0)}% → P(K|+)=${(post * 100).toFixed(1)}%`,
        accent: post < 0.5 ? 'rose' : 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const prev = values.prev ?? 0.05;
      const sens = 0.95;
      const fp = 0.05;

      const x0 = 44;
      const y0 = 24;
      const boxW = w - 60;
      const boxH = h - 54;
      const splitW = Math.max(30, prev * boxW);
      const rightW = boxW - splitW;

      // Left column: Krank (K)
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(x0, y0, splitW, boxH);
      const tpH = sens * boxH;
      ctx.fillStyle = PAL.teal;
      ctx.fillRect(x0, y0, splitW, tpH);

      // Right column: Gesund (¬K)
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(x0 + splitW, y0, rightW, boxH);
      const fpH = Math.max(10, fp * boxH);
      ctx.fillStyle = PAL.rose;
      ctx.fillRect(x0 + splitW, y0, rightW, fpH);

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(x0, y0, boxW, boxH);
      ctx.beginPath();
      ctx.moveTo(x0 + splitW, y0);
      ctx.lineTo(x0 + splitW, y0 + boxH);
      ctx.stroke();

      // Column headers K and ¬K
      ctx.font = '700 10px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = PAL.teal;
      ctx.fillText(`K (${(prev * 100).toFixed(0)}%)`, x0 + splitW / 2, y0 - 7);
      ctx.fillStyle = PAL.muted;
      ctx.fillText(`¬K (${((1 - prev) * 100).toFixed(0)}%)`, x0 + splitW + rightW / 2, y0 - 7);

      // Left row markers Test+ / Test−
      ctx.textAlign = 'right';
      ctx.fillStyle = PAL.teal;
      ctx.fillText('Test +', x0 - 5, y0 + 14);
      ctx.fillStyle = PAL.muted;
      ctx.fillText('Test −', x0 - 5, y0 + boxH - 6);

      // Legend at bottom
      ctx.textAlign = 'left';
      ctx.fillStyle = PAL.teal;
      ctx.fillText('■ Echt +', x0, h - 10);
      ctx.fillStyle = PAL.rose;
      ctx.fillText('■ Falsch +', x0 + 78, h - 10);
      ctx.fillStyle = PAL.muted;
      ctx.fillText('■ Negativ', x0 + 168, h - 10);
    },
    getLiveFormula: (values) => {
      const prev = values.prev ?? 0.05;
      const post = (prev * 0.95) / (prev * 0.95 + (1 - prev) * 0.05);
      return `P(K \\mid +) = \\dfrac{P(+\\mid K)\\,P(K)}{P(+)} \\approx ${(post * 100).toFixed(1).replace('.', '{,}')}\\%`;
    },
  },

  // 3. Ungleichung von Tschebyschew vs. Normalverteilung
  'st-chebyshev-bound': {
    dragHint: 'Slider: Faktor k ändern — Tschebyschew (1/k²) gilt für JEDE Verteilung!',
    getStatusReadout: (values) => {
      const k = values.k ?? 2.0;
      const cheb = Math.min(1, 1 / (k * k));
      return {
        text: `k = ${k.toFixed(1)}σ → Ausreißer ≤ ${(cheb * 100).toFixed(1)}%`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const k = values.k ?? 2.0;
      const { toX, toY } = drawCompactAxes(ctx, w, h, -3.8, 3.8, 0, 0.46, {
        xLabel: 'σ',
        yLabel: 'f(z)',
        xTicks: [-3, -2, -1, 0, 1, 2, 3],
      });

      const shadeTail = (a: number, b: number) => {
        ctx.fillStyle = PAL.roseSoft;
        ctx.beginPath();
        ctx.moveTo(toX(a), toY(0));
        for (let i = 0; i <= 30; i++) {
          const x = a + ((b - a) * i) / 30;
          ctx.lineTo(toX(x), toY(normalPdf(x, 0, 1)));
        }
        ctx.lineTo(toX(b), toY(0));
        ctx.closePath();
        ctx.fill();
      };
      shadeTail(-3.8, -k);
      shadeTail(k, 3.8);

      ctx.fillStyle = PAL.tealSoft;
      ctx.beginPath();
      ctx.moveTo(toX(-k), toY(0));
      for (let i = 0; i <= 50; i++) {
        const x = -k + 2 * k * (i / 50);
        ctx.lineTo(toX(x), toY(normalPdf(x, 0, 1)));
      }
      ctx.lineTo(toX(k), toY(0));
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -3.8 + (i / 80) * 7.6;
        if (i === 0) ctx.moveTo(toX(x), toY(normalPdf(x, 0, 1)));
        else ctx.lineTo(toX(x), toY(normalPdf(x, 0, 1)));
      }
      ctx.stroke();

      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 1.7;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toX(-k), toY(0));
      ctx.lineTo(toX(-k), toY(0.43));
      ctx.moveTo(toX(k), toY(0));
      ctx.lineTo(toX(k), toY(0.43));
      ctx.stroke();
      ctx.setLineDash([]);

      drawBadge(ctx, `−${k.toFixed(1)}σ`, toX(-k), toY(0.41), PAL.orange);
      drawBadge(ctx, `+${k.toFixed(1)}σ`, toX(k), toY(0.41), PAL.orange);
      drawBadge(ctx, `≥ ${(100 - 100 / (k * k)).toFixed(0)}%`, toX(0), toY(0.18), PAL.teal);
    },
    getLiveFormula: (values) => {
      const k = (values.k ?? 2.0).toFixed(1).replace('.', '{,}');
      const bound = (100 / Math.pow(values.k ?? 2.0, 2)).toFixed(1).replace('.', '{,}');
      return `P(|X - \\mu| \\ge ${k}\\sigma) \\le \\dfrac{1}{(${k})^2} \\approx ${bound}\\%`;
    },
  },

  // 4. Binomialverteilung B(n, p)
  'st-binomial-hist': {
    dragHint: 'Slider: Kettenlänge n & Trefferquote p — μ = np, σ = √(np(1−p))!',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 16);
      const p = values.p ?? 0.5;
      const mu = n * p;
      const sig = Math.sqrt(n * p * (1 - p));
      return {
        text: `B(${n}; ${p.toFixed(2)}): μ = ${mu.toFixed(1)}, σ = ${sig.toFixed(2)}`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 16);
      const p = values.p ?? 0.5;
      const mu = n * p;
      const sig = Math.sqrt(n * p * (1 - p));
      const maxP = binomPmf(n, p, Math.round(mu)) * 1.28;
      const step = Math.max(2, Math.round(n / 4));
      const xTicks: number[] = [];
      for (let t = 0; t <= n; t += step) xTicks.push(t);

      const { toX, toY } = drawCompactAxes(ctx, w, h, -0.5, n + 0.5, 0, Math.max(0.16, maxP), {
        xLabel: 'k',
        yLabel: 'P',
        xTicks,
      });

      const barW = Math.max(4, (toX(1) - toX(0)) * 0.78);
      for (let k = 0; k <= n; k++) {
        const pk = binomPmf(n, p, k);
        const bx = toX(k) - barW / 2;
        const by = toY(pk);
        const bh = toY(0) - by;
        const inSigma = Math.abs(k - mu) <= sig;
        ctx.fillStyle = inSigma ? PAL.teal : PAL.blueSoft;
        ctx.strokeStyle = inSigma ? PAL.teal : PAL.blue;
        ctx.lineWidth = 1.1;
        ctx.fillRect(bx, by, barW, bh);
        ctx.strokeRect(bx, by, barW, bh);
      }

      drawBadge(ctx, `μ=${mu.toFixed(1).replace('.', ',')} (±σ grün)`, toX(mu), toY(maxP * 0.92), PAL.teal);
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 16);
      const p = (values.p ?? 0.5).toFixed(2).replace('.', '{,}');
      return `P(X=k) = \\binom{${n}}{k}\\,${p}^k\\,(1-${p})^{${n}-k}`;
    },
  },

  // 5. De Moivre–Laplace: Binomial vs. Gauß-Glocke
  'st-normal-ksigma': {
    dragHint: 'Slider: n erhöhen — ab σ > 3 passt die Gauß-Glocke perfekt!',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 30);
      const sig = Math.sqrt(n * 0.25);
      return {
        text: `n=${n}: σ=${sig.toFixed(2)} ${sig > 3 ? '> 3 (Laplace ✓)' : '≤ 3 (grob)'}`,
        accent: sig > 3 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 30);
      const p = 0.5;
      const mu = n * p;
      const sig = Math.sqrt(n * p * (1 - p));
      const xMin = Math.max(-0.5, mu - 3.4 * sig);
      const xMax = Math.min(n + 0.5, mu + 3.4 * sig);
      const yMax = normalPdf(mu, mu, sig) * 1.25;

      const { toX, toY } = drawCompactAxes(ctx, w, h, xMin, xMax, 0, yMax, {
        xLabel: 'k',
        yLabel: 'P',
        xTicks: [Math.round(mu - 2 * sig), Math.round(mu), Math.round(mu + 2 * sig)],
      });

      const kLo = Math.max(0, Math.floor(xMin));
      const kHi = Math.min(n, Math.ceil(xMax));
      const barW = Math.max(3, (toX(1) - toX(0)) * 0.85);
      for (let k = kLo; k <= kHi; k++) {
        const pk = binomPmf(n, p, k);
        ctx.fillStyle = PAL.blueSoft;
        ctx.strokeStyle = PAL.blue;
        ctx.lineWidth = 1;
        ctx.fillRect(toX(k) - barW / 2, toY(pk), barW, toY(0) - toY(pk));
        ctx.strokeRect(toX(k) - barW / 2, toY(pk), barW, toY(0) - toY(pk));
      }

      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = xMin + (i / 80) * (xMax - xMin);
        const y = normalPdf(x, mu, sig);
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      drawBadge(ctx, 'Gauß N(μ,σ²)', toX(mu + 1.9 * sig), toY(yMax * 0.82), PAL.orange);
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 30);
      const sig = Math.sqrt(n * 0.25).toFixed(2).replace('.', '{,}');
      return `B(${n};\\,0{,}5) \\approx \\mathcal{N}\\!\\left(${(n * 0.5).toFixed(0)};\\, (${sig})^2\\right)`;
    },
  },

  // 6. Gesetz der großen Zahlen: Relative Häufigkeit & 1/√n-Trichter
  'st-lln-convergence': {
    dragHint: 'Slider: Stichprobe n — der 1/√n-Trichter zieht hₙ auf p = 0,5!',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 40);
      const band = 1 / Math.sqrt(n);
      return {
        text: `n = ${n}: 2σ-Band = ±${band.toFixed(3)} um p = 0,5`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const maxN = Math.round(values.n ?? 40);
      const { toX, toY, padL, pw } = drawCompactAxes(ctx, w, h, 1, 100, 0.1, 0.9, {
        xLabel: 'n',
        yLabel: 'hₙ',
        xTicks: [20, 40, 60, 80, 100],
        yTicks: [0.25, 0.5, 0.75],
      });

      ctx.fillStyle = PAL.tealSoft;
      ctx.beginPath();
      for (let i = 1; i <= 100; i++) {
        const y = Math.min(0.9, 0.5 + 1 / Math.sqrt(i));
        if (i === 1) ctx.moveTo(toX(i), toY(y));
        else ctx.lineTo(toX(i), toY(y));
      }
      for (let i = 100; i >= 1; i--) {
        const y = Math.max(0.1, 0.5 - 1 / Math.sqrt(i));
        ctx.lineTo(toX(i), toY(y));
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = PAL.ink;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(padL, toY(0.5));
      ctx.lineTo(padL + pw, toY(0.5));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      let heads = 0;
      for (let i = 1; i <= maxN; i++) {
        const bit = Math.sin(i * 12.9898) * 43758.5453;
        const flip = bit - Math.floor(bit) < 0.5 ? 1 : 0;
        heads += flip;
        const hn = heads / i;
        if (i === 1) ctx.moveTo(toX(i), toY(hn));
        else ctx.lineTo(toX(i), toY(hn));
      }
      ctx.stroke();

      drawBadge(ctx, '±1/√n-Trichter', padL + pw - 6, toY(0.76), PAL.teal, 'right');
      drawBadge(ctx, 'p = 0,5', padL + pw - 6, toY(0.5) - 10, PAL.ink, 'right');
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 40);
      return `P\\!\\left(\\left|\\dfrac{X_{${n}}}{${n}} - p\\right| \\ge \\varepsilon\\right) \\le \\dfrac{p(1-p)}{${n}\\cdot\\varepsilon^2} \\to 0`;
    },
  },

  // 7. Hypothesentest: Fehler 1. Art (α) vs. Fehler 2. Art (β) — voll beschriftet!
  'st-hypothesis-errors': {
    dragHint: 'Ziehe horizontal im Canvas: Kritische Grenze c verschieben!',
    getStatusReadout: (values) => {
      const c = values.c ?? 1.65;
      return {
        text: `c = ${c.toFixed(2)}: Rot = α · Orange = β`,
        accent: 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const c = values.c ?? 1.65;
      const { toX, toY } = drawCompactAxes(ctx, w, h, -2.8, 5.6, 0, 0.48, {
        xLabel: 'x',
        yLabel: 'f',
        xTicks: [-2, 0, 2, 4],
      });

      // Alpha area (H0: mu=0, x >= c)
      ctx.fillStyle = PAL.roseSoft;
      ctx.beginPath();
      ctx.moveTo(toX(c), toY(0));
      for (let i = 0; i <= 40; i++) {
        const x = c + ((5.6 - c) * i) / 40;
        ctx.lineTo(toX(x), toY(normalPdf(x, 0, 1)));
      }
      ctx.lineTo(toX(5.6), toY(0));
      ctx.closePath();
      ctx.fill();

      // Beta area (H1: mu=2.6, x <= c)
      ctx.fillStyle = PAL.orangeSoft;
      ctx.beginPath();
      ctx.moveTo(toX(-2.8), toY(0));
      for (let i = 0; i <= 40; i++) {
        const x = -2.8 + ((c + 2.8) * i) / 40;
        ctx.lineTo(toX(x), toY(normalPdf(x, 2.6, 1)));
      }
      ctx.lineTo(toX(c), toY(0));
      ctx.closePath();
      ctx.fill();

      // H0 curve
      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -2.8 + (i / 80) * 8.4;
        if (i === 0) ctx.moveTo(toX(x), toY(normalPdf(x, 0, 1)));
        else ctx.lineTo(toX(x), toY(normalPdf(x, 0, 1)));
      }
      ctx.stroke();

      // H1 curve
      ctx.strokeStyle = PAL.teal;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -2.8 + (i / 80) * 8.4;
        if (i === 0) ctx.moveTo(toX(x), toY(normalPdf(x, 2.6, 1)));
        else ctx.lineTo(toX(x), toY(normalPdf(x, 2.6, 1)));
      }
      ctx.stroke();

      // Critical boundary c
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(toX(c), toY(0));
      ctx.lineTo(toX(c), toY(0.45));
      ctx.stroke();

      // Direct on-canvas labels: H0, H1, c, α, β!
      drawBadge(ctx, 'H₀', toX(0), toY(0.43), PAL.blue);
      drawBadge(ctx, 'H₁', toX(2.6), toY(0.43), PAL.teal);
      drawBadge(ctx, `c=${c.toFixed(1).replace('.', ',')}`, toX(c), toY(0.32), PAL.ink);
      drawBadge(ctx, 'β', toX(Math.max(-1.8, c - 0.65)), toY(0.08), PAL.orange);
      drawBadge(ctx, 'α', toX(Math.min(4.6, c + 0.55)), toY(0.08), PAL.rose);
    },
    onDrag: (px, _py, _dx, _dy, w) => {
      const padL = 32;
      const padR = 12;
      const pw = Math.max(40, w - padL - padR);
      const c = Math.max(-0.5, Math.min(3.5, -2.8 + ((px - padL) / pw) * 8.4));
      return { updates: { c: Number(c.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const c = (values.c ?? 1.65).toFixed(2).replace('.', '{,}');
      return `\\alpha = P_{H_0}(X \\ge ${c}), \\qquad \\beta = P_{H_1}(X < ${c})`;
    },
  },

  // 8. Konfidenzintervall & 1/√n-Gesetz (saubere Trennung von p und p̂!)
  'st-confidence-interval': {
    dragHint: 'Slider: Stichprobe n vervierfachen → halbe Intervallbreite!',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 100);
      const err = 1.96 * Math.sqrt((0.52 * 0.48) / n) * 100;
      return {
        text: `n = ${n} (95%-KI): 52% ± ${err.toFixed(1)}%`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 100);
      const pHat = 0.52;
      const err = 1.96 * Math.sqrt((pHat * (1 - pHat)) / n);
      const { toX, toY, padT, ph } = drawCompactAxes(ctx, w, h, 0.25, 0.8, 0, 1, {
        xLabel: 'p',
        xTicks: [0.3, 0.4, 0.5, 0.6, 0.7],
        formatX: (v) => `${Math.round(v * 100)}%`,
        padL: 20,
      });

      // True p reference 0.50 with top badge (never collides with p̂!)
      ctx.strokeStyle = '#94a3b8';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(toX(0.5), padT + 18);
      ctx.lineTo(toX(0.5), padT + ph);
      ctx.stroke();
      ctx.setLineDash([]);
      drawBadge(ctx, 'wahr: p = 50%', toX(0.5), padT + 10, PAL.muted);

      // Confidence interval bar with end caps
      const yMid = toY(0.46);
      const xLo = toX(Math.max(0.25, pHat - err));
      const xHi = toX(Math.min(0.8, pHat + err));
      ctx.strokeStyle = PAL.teal;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(xLo, yMid);
      ctx.lineTo(xHi, yMid);
      ctx.stroke();
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(xLo, yMid - 8);
      ctx.lineTo(xLo, yMid + 8);
      ctx.moveTo(xHi, yMid - 8);
      ctx.lineTo(xHi, yMid + 8);
      ctx.stroke();

      // Center pHat dot + non-overlapping badges
      ctx.fillStyle = PAL.orange;
      ctx.beginPath();
      ctx.arc(toX(pHat), yMid, 5.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(ctx, `p̂ = 52%`, toX(pHat) + 28, yMid - 18, PAL.orange);
      drawBadge(ctx, `±${(err * 100).toFixed(1).replace('.', ',')}% (n=${n})`, toX(pHat), yMid + 22, PAL.teal);
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 100);
      return `I_{95\\%} = \\hat{p} \\pm 1{,}96\\cdot\\sqrt{\\dfrac{\\hat{p}(1-\\hat{p})}{${n}}}`;
    },
  },
};
