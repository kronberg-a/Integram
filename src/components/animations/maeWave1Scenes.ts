import type { SceneDefinition } from './scenes';
import { PAL, drawArrow, drawBadge, drawCompactAxes } from './canvasHelpers';

export type MaeWave1SceneId =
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
  | 'mae-dirichlet-antideriv-c';

export const MAE_WAVE1_SCENES: Record<MaeWave1SceneId, SceneDefinition> = {
  // 1. Vollständige Induktion & Bernoulli (dynamische Nulllinie für x < −1!)
  'mae-induction-domino': {
    dragHint: 'Slider: n und x testen (bei x < −1 kippt Bernoulli!)',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 3);
      const x = values.x ?? 0.4;
      const lhs = Math.pow(1 + x, n);
      const rhs = 1 + n * x;
      const holds = lhs >= rhs - 1e-9;
      return {
        text: `(1+x)^${n} = ${lhs.toFixed(2)} ${holds ? '≥' : '<'} 1+${n}x = ${rhs.toFixed(2)}`,
        accent: holds ? 'teal' : 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 3);
      const x = values.x ?? 0.4;
      const lhs = Math.pow(1 + x, n);
      const rhs = 1 + n * x;
      const holds = lhs >= rhs - 1e-9;

      // Top strip: compact domino chain (top 54px)
      const count = 6;
      const startX = 24;
      const gap = (w - 48) / count;
      for (let i = 1; i <= count; i++) {
        const fallen = i <= n;
        const dx = startX + (i - 0.5) * gap;
        const dy = 34;
        ctx.save();
        ctx.translate(dx, dy);
        if (fallen) ctx.rotate(0.42);
        ctx.fillStyle = fallen ? (holds ? PAL.teal : PAL.rose) : '#e2e8f0';
        ctx.strokeStyle = fallen ? (holds ? PAL.teal : PAL.rose) : '#94a3b8';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(-7, -20, 14, 22, 3);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = PAL.muted;
        ctx.font = '600 9.5px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`n=${i}`, dx, 48);
      }

      // Bottom chart: dynamic yMin/yMax so negative bars NEVER clip or overlap labels!
      const topY = 64;
      const botY = h - 22;
      const plotH = Math.max(40, botY - topY);
      const yMax = Math.max(2.2, lhs, rhs) * 1.18;
      const yMin = Math.min(0, lhs, rhs) * 1.18;
      const span = Math.max(1, yMax - yMin);
      const toY = (v: number) => topY + ((yMax - v) / span) * plotH;
      const zeroY = toY(0);

      // Zero axis
      ctx.strokeStyle = PAL.axis;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(22, zeroY);
      ctx.lineTo(w - 22, zeroY);
      ctx.stroke();
      ctx.fillStyle = PAL.muted;
      ctx.font = '600 9px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('0', 10, zeroY + 3);

      const drawBar = (cx: number, val: number, color: string, label: string) => {
        const vy = toY(val);
        const top = Math.min(vy, zeroY);
        const barH = Math.max(3, Math.abs(zeroY - vy));
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(cx - 30, top, 60, barH, 6);
        ctx.fill();

        // Value badge safely placed above positive bar or inside/below negative bar
        const valText = val.toFixed(2).replace('.', ',');
        const badgeY = val >= 0 ? Math.max(topY + 8, top - 10) : Math.min(botY - 8, top + barH + 10);
        drawBadge(ctx, valText, cx, badgeY, color);

        // Fixed footer label at bottom
        ctx.fillStyle = PAL.ink;
        ctx.font = '700 10px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, cx, h - 6);
      };

      drawBar(w * 0.32, lhs, holds ? PAL.blue : PAL.rose, '(1+x)ⁿ');
      drawBar(w * 0.68, rhs, PAL.orange, '1 + n·x');

      // Status pill in top-right of bar area
      drawBadge(
        ctx,
        holds ? '≥ gilt ✓' : 'x < −1: kippt!',
        w - 14,
        topY + 8,
        holds ? PAL.teal : PAL.rose,
        'right'
      );
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 3);
      const x = (values.x ?? 0.4).toFixed(1).replace('.', '{,}');
      return `(1 + ${x})^{${n}} \\ge 1 + ${n}\\cdot(${x})`;
    },
  },

  // 2. Zahlenfolgen & ε-N-Konvergenz
  'mae-epsilon-n-sequence': {
    dragHint: 'Ziehe vertikal im Canvas oder Slider: ε verkleinern!',
    getStatusReadout: (values) => {
      const eps = values.eps ?? 0.35;
      const N = Math.floor(1 / eps) + 1;
      return {
        text: `ε = ${eps.toFixed(2)} → ab N = ${N} alle im Schlauch`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const eps = values.eps ?? 0.35;
      const limit = 2;
      const N = Math.floor(1 / eps) + 1;
      const maxN = 15;
      const { toX, toY, padL, pw, padT, ph } = drawCompactAxes(
        ctx,
        w,
        h,
        0,
        maxN + 0.8,
        1.3,
        3.15,
        {
          xLabel: 'n',
          yLabel: 'aₙ',
          xTicks: [3, 6, 9, 12, 15],
          yTicks: [1.5, 2, 2.5, 3],
        }
      );

      // ε-tube
      const yTop = toY(limit + eps);
      const yBot = toY(limit - eps);
      ctx.fillStyle = PAL.blueSoft;
      ctx.fillRect(padL, yTop, pw, yBot - yTop);
      ctx.strokeStyle = PAL.blue;
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, yTop);
      ctx.lineTo(padL + pw, yTop);
      ctx.moveTo(padL, yBot);
      ctx.lineTo(padL + pw, yBot);
      ctx.stroke();
      ctx.setLineDash([]);

      // Limit line a = 2
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(padL, toY(limit));
      ctx.lineTo(padL + pw, toY(limit));
      ctx.stroke();

      // Tube legend right-aligned
      drawBadge(ctx, `a = 2 ± ${eps.toFixed(2).replace('.', ',')}`, padL + pw - 4, yTop - 9, PAL.blue, 'right');

      // N(ε) vertical marker + offset pill (never on top of line!)
      if (N <= maxN) {
        const nx = toX(N);
        ctx.strokeStyle = PAL.orange;
        ctx.lineWidth = 1.6;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(nx, padT + 4);
        ctx.lineTo(nx, padT + ph - 2);
        ctx.stroke();
        ctx.setLineDash([]);
        const alignLeft = nx < padL + pw * 0.72;
        drawBadge(
          ctx,
          `N=${N}`,
          alignLeft ? nx + 5 : nx - 5,
          padT + 12,
          PAL.orange,
          alignLeft ? 'left' : 'right'
        );
      }

      // Points a_n = 2 + 1/n
      for (let n = 1; n <= maxN; n++) {
        const an = 2 + 1 / n;
        const inside = Math.abs(an - limit) < eps;
        ctx.beginPath();
        ctx.arc(toX(n), toY(an), inside ? 4 : 4.6, 0, Math.PI * 2);
        ctx.fillStyle = inside ? PAL.teal : PAL.rose;
        ctx.fill();
      }
    },
    onDrag: (_px, py, _dx, _dy, _w, h) => {
      const padT = 12;
      const padB = 22;
      const ph = Math.max(40, h - padT - padB);
      const yVal = 1.3 + ((padT + ph - py) / ph) * (3.15 - 1.3);
      const eps = Math.max(0.08, Math.min(0.6, Math.abs(yVal - 2)));
      return { updates: { eps: Number(eps.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const eps = values.eps ?? 0.35;
      const N = Math.floor(1 / eps) + 1;
      return `\\left|\\dfrac{2n+1}{n} - 2\\right| = \\dfrac{1}{n} < ${eps.toFixed(2)} \\iff n \\ge ${N}`;
    },
  },

  // 3. Häufungswerte & Bolzano-Weierstraß
  'mae-bolzano-bisection': {
    dragHint: 'Slider: Intervallhalbierung k erhöhen',
    getStatusReadout: (values) => {
      const k = Math.round(values.k ?? 2);
      const lo = 1 - 2 / Math.pow(2, k);
      return {
        text: `k = ${k}: [${lo.toFixed(2)}, 1,00] fängt Häufungswert +1`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const k = Math.round(values.k ?? 2);
      const maxN = 18;
      const { toX, toY, padL, pw } = drawCompactAxes(ctx, w, h, 0, maxN + 0.8, -1.25, 1.25, {
        xLabel: 'n',
        yLabel: 'aₙ',
        xTicks: [4, 8, 12, 16],
        yTicks: [-1, 0, 1],
      });

      const lo = 1 - 2 / Math.pow(2, k);
      const hi = 1.04;
      ctx.fillStyle = PAL.orangeSoft;
      ctx.fillRect(padL, toY(hi), pw, toY(lo) - toY(hi));
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 1.4;
      ctx.strokeRect(padL, toY(hi), pw, toY(lo) - toY(hi));

      ctx.strokeStyle = PAL.teal;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(padL, toY(1));
      ctx.lineTo(padL + pw, toY(1));
      ctx.stroke();
      ctx.strokeStyle = PAL.muted;
      ctx.beginPath();
      ctx.moveTo(padL, toY(-1));
      ctx.lineTo(padL + pw, toY(-1));
      ctx.stroke();
      ctx.setLineDash([]);

      drawBadge(ctx, `I_${k} → +1`, padL + pw - 4, toY(hi) + 10, PAL.orange, 'right');
      drawBadge(ctx, 'h₂ = −1', padL + pw - 4, toY(-1) - 10, PAL.muted, 'right');

      for (let n = 1; n <= maxN; n++) {
        const an = (n % 2 === 0 ? 1 : -1) * (n / (n + 1));
        const inSubseq = n % 2 === 0 && an >= lo;
        ctx.beginPath();
        ctx.arc(toX(n), toY(an), inSubseq ? 4.5 : 3.5, 0, Math.PI * 2);
        ctx.fillStyle = inSubseq ? PAL.orange : n % 2 === 0 ? PAL.blue : '#94a3b8';
        ctx.fill();
      }
    },
    getLiveFormula: (values) => {
      const k = Math.round(values.k ?? 2);
      return `a_n = (-1)^n\\dfrac{n}{n+1}, \\quad |I_{${k}}| = \\dfrac{2}{2^{${k}}} \\to 0`;
    },
  },

  // 4. Vollständigkeit von R & Intervallschachtelung für e
  'mae-interval-nesting-e': {
    dragHint: 'Slider: n erhöhen — Schachtelung [aₙ, bₙ] zangt e ein',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 4);
      const an = Math.pow(1 + 1 / n, n);
      const bn = Math.pow(1 + 1 / n, n + 1);
      return {
        text: `n=${n}: [${an.toFixed(2)}, ${bn.toFixed(2)}] · Δ=${(bn - an).toFixed(2)}`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 4);
      const { toX, toY, padL, padT, ph } = drawCompactAxes(ctx, w, h, 1.85, 4.15, 0, 1, {
        xLabel: 'Wert',
        xTicks: [2, 2.5, 3, 3.5, 4],
        padL: 38,
      });
      const eVal = Math.E;

      // Vertical e line
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 1.8;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toX(eVal), padT);
      ctx.lineTo(toX(eVal), padT + ph);
      ctx.stroke();
      ctx.setLineDash([]);
      drawBadge(ctx, 'e ≈ 2,718', toX(eVal) + 5, padT + 10, PAL.orange, 'left');

      const maxShow = Math.min(n, 8);
      for (let k = 1; k <= maxShow; k++) {
        const ak = Math.pow(1 + 1 / k, k);
        const bk = Math.pow(1 + 1 / k, k + 1);
        const y = toY(0.88 - (k - 1) * 0.105);
        const isCurrent = k === maxShow;
        ctx.strokeStyle = isCurrent ? PAL.teal : PAL.blue;
        ctx.lineWidth = isCurrent ? 3.8 : 2;
        ctx.beginPath();
        ctx.moveTo(toX(ak), y);
        ctx.lineTo(toX(bk), y);
        ctx.stroke();
        ctx.fillStyle = isCurrent ? PAL.teal : PAL.blue;
        ctx.beginPath();
        ctx.arc(toX(ak), y, 3, 0, Math.PI * 2);
        ctx.arc(toX(bk), y, 3, 0, Math.PI * 2);
        ctx.fill();

        // Left index label I_k
        ctx.fillStyle = isCurrent ? PAL.teal : PAL.muted;
        ctx.font = '700 9px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'right';
        ctx.fillText(`n=${k}`, padL - 5, y + 3);
      }
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 4);
      const an = Math.pow(1 + 1 / n, n).toFixed(3).replace('.', '{,}');
      const bn = Math.pow(1 + 1 / n, n + 1).toFixed(3).replace('.', '{,}');
      return `${an} = \\left(1+\\dfrac{1}{${n}}\\right)^{${n}} < e < \\left(1+\\dfrac{1}{${n}}\\right)^{${n + 1}} = ${bn}`;
    },
  },

  // 5. Cauchy & Banachscher Fixpunktsatz (Cobweb-Diagramm)
  'mae-banach-cobweb': {
    dragHint: 'Slider: Kontraktion q testen (q < 1 konvergiert, q ≥ 1 bricht aus!)',
    getStatusReadout: (values) => {
      const q = values.q ?? 0.6;
      return {
        text: q < 1 ? `q = ${q.toFixed(2)} < 1 → Fixpunkt x* = 1` : `q = ${q.toFixed(2)} ≥ 1 → Divergenz!`,
        accent: q < 1 ? 'teal' : 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const q = values.q ?? 0.6;
      const g = (x: number) => 1 - q * (x - 1);
      const { toX, toY } = drawCompactAxes(ctx, w, h, 0, 2.2, 0, 2.2, {
        xLabel: 'x',
        yLabel: 'y',
        xTicks: [0.5, 1, 1.5, 2],
        yTicks: [0.5, 1, 1.5, 2],
      });

      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(0));
      ctx.lineTo(toX(2.2), toY(2.2));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(g(0)));
      ctx.lineTo(toX(2.2), toY(g(2.2)));
      ctx.stroke();

      let x = 0.25;
      ctx.strokeStyle = q < 1 ? PAL.teal : PAL.rose;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(toX(x), toY(0));
      for (let i = 0; i < 8; i++) {
        const y = g(x);
        if (y < -0.2 || y > 2.4) break;
        ctx.lineTo(toX(x), toY(y));
        ctx.lineTo(toX(y), toY(y));
        x = y;
      }
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(toX(1), toY(1), 5, 0, Math.PI * 2);
      ctx.fillStyle = PAL.orange;
      ctx.fill();

      drawBadge(ctx, 'y = x', toX(1.85), toY(1.98), PAL.muted);
      drawBadge(ctx, 'g(x)', toX(0.35), toY(Math.min(2.05, g(0.35))) - 10, PAL.blue);
      drawBadge(ctx, 'x*', toX(1) + 14, toY(1) - 10, PAL.orange);
    },
    getLiveFormula: (values) => {
      const q = (values.q ?? 0.6).toFixed(2).replace('.', '{,}');
      return `|g(x) - g(y)| \\le ${q}\\,|x - y| \\implies x_{n+1} = g(x_n)`;
    },
  },

  // 6. Stetigkeit (ε-δ vs. Sprungstelle)
  'mae-epsilon-delta-continuity': {
    dragHint: 'Slider: ε verkleinern — passt das δ-Fenster noch?',
    getStatusReadout: (values) => {
      const eps = values.eps ?? 0.45;
      const jump = (values.jump ?? 0) > 0.5;
      const delta = eps / 2;
      return {
        text: jump
          ? `Sprung: Für ε = ${eps.toFixed(2)} existiert kein δ!`
          : `Stetig: ε = ${eps.toFixed(2)} → δ = ${delta.toFixed(2)}`,
        accent: jump ? 'rose' : 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const eps = values.eps ?? 0.45;
      const jump = (values.jump ?? 0) > 0.5;
      const { toX, toY, padL, pw, padT, ph } = drawCompactAxes(ctx, w, h, 0, 2.3, 0, 3.1, {
        xLabel: 'x',
        yLabel: 'f(x)',
        xTicks: [0.5, 1, 1.5, 2],
        yTicks: [1, 2, 3],
      });

      const y0 = 1.2;
      ctx.fillStyle = PAL.blueSoft;
      ctx.fillRect(padL, toY(y0 + eps), pw, toY(y0 - eps) - toY(y0 + eps));

      const delta = eps / 2;
      ctx.fillStyle = jump ? PAL.roseSoft : PAL.tealSoft;
      ctx.fillRect(toX(1 - delta), padT, toX(1 + delta) - toX(1 - delta), ph);

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.3;
      if (!jump) {
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const x = (i / 80) * 2.2;
          const y = 0.2 + x * x;
          if (i === 0) ctx.moveTo(toX(x), toY(y));
          else ctx.lineTo(toX(x), toY(y));
        }
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(0.8));
        ctx.lineTo(toX(1), toY(1.2));
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(toX(1), toY(2.2));
        ctx.lineTo(toX(2.2), toY(2.6));
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(toX(1), toY(2.2), 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = PAL.rose;
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.arc(toX(1), toY(y0), 4.5, 0, Math.PI * 2);
      ctx.fillStyle = PAL.orange;
      ctx.fill();

      drawBadge(ctx, 'ε-Band', padL + pw - 4, toY(y0 + eps) - 8, PAL.blue, 'right');
      drawBadge(ctx, jump ? 'δ scheitert!' : 'δ-Fenster', toX(1), padT + 12, jump ? PAL.rose : PAL.teal);
    },
    getLiveFormula: (values) => {
      const eps = (values.eps ?? 0.45).toFixed(2).replace('.', '{,}');
      return `|x - x_0| < \\delta \\implies |f(x) - f(x_0)| < ${eps}`;
    },
  },

  // 7. Nullstellensatz, Zwischenwert- & Extremwertsatz
  'mae-ivt-evt-compact': {
    dragHint: 'Slider: Intervallhalbierung k zur Nullstelle von x³ − x − 1',
    getStatusReadout: (values) => {
      const k = Math.round(values.k ?? 2);
      let a = 1;
      let b = 2;
      const f = (x: number) => x * x * x - x - 1;
      for (let i = 0; i < k; i++) {
        const m = (a + b) / 2;
        if (f(a) * f(m) <= 0) b = m;
        else a = m;
      }
      return {
        text: `k = ${k}: Nullstelle in [${a.toFixed(3)}, ${b.toFixed(3)}]`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const k = Math.round(values.k ?? 2);
      const f = (x: number) => x * x * x - x - 1;
      let a = 1;
      let b = 2;
      for (let i = 0; i < k; i++) {
        const m = (a + b) / 2;
        if (f(a) * f(m) <= 0) b = m;
        else a = m;
      }
      const { toX, toY, padT, ph } = drawCompactAxes(ctx, w, h, 0.75, 2.15, -1.5, 5.2, {
        xLabel: 'x',
        yLabel: 'f(x)',
        xTicks: [1, 1.5, 2],
        yTicks: [-1, 0, 2, 4],
      });

      ctx.fillStyle = PAL.tealSoft;
      ctx.fillRect(toX(a), padT, toX(b) - toX(a), ph);

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = 0.8 + (i / 80) * 1.3;
        const y = f(x);
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      ctx.fillStyle = PAL.rose;
      ctx.beginPath();
      ctx.arc(toX(a), toY(f(a)), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PAL.teal;
      ctx.beginPath();
      ctx.arc(toX(b), toY(f(b)), 4.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(ctx, `[a_${k}, b_${k}]`, toX((a + b) / 2), padT + 12, PAL.teal);
    },
    getLiveFormula: (values) => {
      const k = Math.round(values.k ?? 2);
      return `f(a_${k}) < 0 < f(b_${k}) \\implies \\exists\\, c \\in [a_${k}, b_${k}]:\\; f(c) = 0`;
    },
  },

  // 8. Vektorraum-Axiome & Unterraumkriterium (mit echten Pfeilspitzen!)
  'mae-subspace-check': {
    dragHint: 'Slider: Gerade vom Ursprung verschieben (b = 0 → Unterraum!)',
    getStatusReadout: (values) => {
      const b = values.b ?? 0;
      const isSub = Math.abs(b) < 0.05;
      return {
        text: isSub ? 'b = 0: 0 ∈ U & u+v ∈ U → Unterraum ✓' : `b = ${b.toFixed(1)} ≠ 0: u+v ∉ U → kein Unterraum!`,
        accent: isSub ? 'teal' : 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const b = values.b ?? 0;
      const isSub = Math.abs(b) < 0.05;
      const { toX, toY } = drawCompactAxes(ctx, w, h, -1.2, 3.6, -1.2, 3.8, {
        xLabel: 'x',
        yLabel: 'y',
        xTicks: [-1, 0, 1, 2, 3],
        yTicks: [-1, 0, 1, 2, 3],
      });

      ctx.strokeStyle = isSub ? PAL.teal : PAL.rose;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(toX(-1.2), toY(-0.6 + b));
      ctx.lineTo(toX(3.6), toY(1.8 + b));
      ctx.stroke();

      const ux = 1;
      const uy = 0.5 + b;
      const vx = 1.6;
      const vy = 0.8 + b;
      const sx = ux + vx;
      const sy = uy + vy;

      drawArrow(ctx, toX(0), toY(0), toX(ux), toY(uy), PAL.blue, 2.2);
      drawArrow(ctx, toX(0), toY(0), toX(vx), toY(vy), PAL.violet, 2.2);
      drawArrow(ctx, toX(0), toY(0), toX(sx), toY(sy), isSub ? PAL.teal : PAL.rose, 2.4);

      drawBadge(ctx, 'u', toX(ux) - 10, toY(uy) - 10, PAL.blue);
      drawBadge(ctx, 'v', toX(vx) + 12, toY(vy) + 12, PAL.violet);
      drawBadge(ctx, 'u+v', toX(sx), toY(Math.min(3.4, sy)) - 12, isSub ? PAL.teal : PAL.rose);
    },
    getLiveFormula: (values) => {
      const b = values.b ?? 0;
      return Math.abs(b) < 0.05
        ? `\\vec{0} \\in U \\;\\land\\; \\vec{u}+\\vec{v} \\in U \\implies U \\le \\mathbb{R}^2`
        : `\\vec{u}+\\vec{v} \\text{ hat Achsenabschnitt } 2\\cdot(${b.toFixed(1)}) \\neq ${b.toFixed(1)}`;
    },
  },

  // 9. Lineare Unabhängigkeit, Basis & Dimension (mit Pfeilspitzen!)
  'mae-basis-span-2d': {
    dragHint: 'Slider: Winkel von b₂ drehen — bei 0° kollabiert die Basis!',
    getStatusReadout: (values) => {
      const deg = Math.round(values.deg ?? 60);
      const dep = Math.abs(deg % 180) < 8 || Math.abs((deg % 180) - 180) < 8;
      return {
        text: dep ? `${deg}°: Linear abhängig (dim = 1!)` : `${deg}°: Linear unabhängig → Basis (dim = 2)`,
        accent: dep ? 'rose' : 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const deg = values.deg ?? 60;
      const rad = (deg * Math.PI) / 180;
      const dep = Math.abs(Math.sin(rad)) < 0.14;
      const { toX, toY } = drawCompactAxes(ctx, w, h, -2.2, 2.2, -1.8, 1.8, {
        xLabel: 'x',
        yLabel: 'y',
        xTicks: [-2, -1, 1, 2],
        yTicks: [-1, 1],
      });

      const b1 = { x: 1.3, y: 0 };
      const b2 = { x: 1.3 * Math.cos(rad), y: 1.3 * Math.sin(rad) };

      if (!dep) {
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.18)';
        ctx.lineWidth = 1;
        for (let k = -2; k <= 2; k++) {
          ctx.beginPath();
          ctx.moveTo(toX(-2 * b1.x + k * b2.x), toY(-2 * b1.y + k * b2.y));
          ctx.lineTo(toX(2 * b1.x + k * b2.x), toY(2 * b1.y + k * b2.y));
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(toX(k * b1.x - 2 * b2.x), toY(k * b1.y - 2 * b2.y));
          ctx.lineTo(toX(k * b1.x + 2 * b2.x), toY(k * b1.y + 2 * b2.y));
          ctx.stroke();
        }
      }

      drawArrow(ctx, toX(0), toY(0), toX(b1.x), toY(b1.y), PAL.blue, 2.6);
      drawArrow(ctx, toX(0), toY(0), toX(b2.x), toY(b2.y), dep ? PAL.rose : PAL.orange, 2.6);
      drawBadge(ctx, 'b₁', toX(b1.x) + 12, toY(b1.y) + 12, PAL.blue);
      drawBadge(ctx, 'b₂', toX(b2.x), toY(b2.y) - 13, dep ? PAL.rose : PAL.orange);
    },
    getLiveFormula: (values) => {
      const deg = Math.round(values.deg ?? 60);
      const dep = Math.abs(Math.sin((deg * Math.PI) / 180)) < 0.14;
      return dep
        ? `\\dim\\operatorname{span}(\\vec{b}_1, \\vec{b}_2) = 1 < 2`
        : `\\dim\\operatorname{span}(\\vec{b}_1, \\vec{b}_2) = 2 \\;\\text{(Basis)}`;
    },
  },

  // 10. Gauß-Verfahren & Lösungsraum-Struktur x_p + ker(A)
  'mae-gauss-solution-space': {
    dragHint: 'Slider: Rechte Seite b verschiebt den Lösungsraum parallel!',
    getStatusReadout: (values) => {
      const b = values.b ?? 1.5;
      return {
        text: `L = x_p + ker(A) · Verschiebung b = ${b.toFixed(1)}`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const b = values.b ?? 1.5;
      const { toX, toY } = drawCompactAxes(ctx, w, h, -1.8, 3.6, -1.8, 3.6, {
        xLabel: 'x₁',
        yLabel: 'x₂',
        xTicks: [-1, 0, 1, 2, 3],
        yTicks: [-1, 0, 1, 2, 3],
      });

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.1;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(toX(-1.8), toY(-0.9));
      ctx.lineTo(toX(3.6), toY(1.8));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(toX(-1.8), toY(-0.9 + b));
      ctx.lineTo(toX(3.6), toY(1.8 + b));
      ctx.stroke();

      drawArrow(ctx, toX(0), toY(0), toX(0), toY(b), PAL.teal, 2.4);
      drawBadge(ctx, 'x_p', toX(0) + 18, toY(b * 0.55), PAL.teal);
      drawBadge(ctx, 'ker(A)', toX(2.5), toY(1.25) + 14, PAL.blue);
      drawBadge(ctx, 'L(A,b)', toX(2.4), toY(Math.min(3.2, 1.2 + b)) - 13, PAL.orange);
    },
    getLiveFormula: (values) => {
      const b = (values.b ?? 1.5).toFixed(1).replace('.', '{,}');
      return `\\mathcal{L}(A,\\vec{b}) = \\begin{pmatrix}0\\\\${b}\\end{pmatrix} + \\operatorname{span}\\!\\begin{pmatrix}2\\\\1\\end{pmatrix}`;
    },
  },

  // 11. Ableitung der Umkehrfunktion (Spiegelung an y = x)
  'mae-inverse-tangent-mirror': {
    dragHint: 'Slider: x₀ bewegen — Tangentensteigungen sind Kehrwerte m und 1/m!',
    getStatusReadout: (values) => {
      const x0 = values.x0 ?? 1.2;
      const m = 2 * x0;
      return {
        text: `f'(${x0.toFixed(1)}) = ${m.toFixed(2)} ↔ (f⁻¹)' = ${(1 / m).toFixed(2)}`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const x0 = values.x0 ?? 1.2;
      const y0 = x0 * x0;
      const m = 2 * x0;
      const { toX, toY } = drawCompactAxes(ctx, w, h, 0, 3.1, 0, 3.1, {
        xLabel: 'x',
        yLabel: 'y',
        xTicks: [1, 2, 3],
        yTicks: [1, 2, 3],
      });

      ctx.strokeStyle = '#94a3b8';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(0));
      ctx.lineTo(toX(3.1), toY(3.1));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const x = (i / 60) * 1.75;
        if (i === 0) ctx.moveTo(toX(x), toY(x * x));
        else ctx.lineTo(toX(x), toY(x * x));
      }
      ctx.stroke();

      ctx.strokeStyle = PAL.teal;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const x = (i / 60) * 3.0;
        if (i === 0) ctx.moveTo(toX(x), toY(Math.sqrt(x)));
        else ctx.lineTo(toX(x), toY(Math.sqrt(x)));
      }
      ctx.stroke();

      const dx = 0.42;
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(toX(x0 - dx), toY(y0 - m * dx));
      ctx.lineTo(toX(x0 + dx), toY(y0 + m * dx));
      ctx.stroke();

      const dy = 0.6;
      ctx.strokeStyle = PAL.rose;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(toX(y0 - dy), toY(x0 - dy / m));
      ctx.lineTo(toX(y0 + dy), toY(x0 + dy / m));
      ctx.stroke();

      ctx.fillStyle = PAL.orange;
      ctx.beginPath();
      ctx.arc(toX(x0), toY(y0), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = PAL.rose;
      ctx.beginPath();
      ctx.arc(toX(y0), toY(x0), 4.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(ctx, 'f(x)=x²', toX(1.55), toY(2.8), PAL.blue);
      drawBadge(ctx, 'f⁻¹(x)=√x', toX(2.5), toY(1.25), PAL.teal);
    },
    onDrag: (px, _py, _dx, _dy, w) => {
      const padL = 32;
      const padR = 12;
      const pw = Math.max(40, w - padL - padR);
      const x0 = Math.max(0.4, Math.min(1.7, ((px - padL) / pw) * 3.1));
      return { updates: { x0: Number(x0.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const x0 = values.x0 ?? 1.2;
      const m = (2 * x0).toFixed(2).replace('.', '{,}');
      return `(f^{-1})'(y_0) = \\dfrac{1}{f'(x_0)} = \\dfrac{1}{${m}}`;
    },
  },

  // 12. Funktionsscharen & Ortskurve
  'mae-family-locus-curve': {
    dragHint: 'Slider: Parameter a bewegen — der Tiefpunkt wandert auf der Ortskurve!',
    getStatusReadout: (values) => {
      const a = values.a ?? 1.0;
      const ye = 2 * a - a * a;
      return {
        text: `a = ${a.toFixed(1)}: T(${a.toFixed(1)} | ${ye.toFixed(2)}) auf y = 2x − x²`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const a = values.a ?? 1.0;
      const { toX, toY } = drawCompactAxes(ctx, w, h, -1.2, 3.2, -2.2, 3.2, {
        xLabel: 'x',
        yLabel: 'y',
        xTicks: [-1, 0, 1, 2, 3],
        yTicks: [-2, 0, 2],
      });

      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -0.8 + (i / 80) * 3.8;
        const y = 2 * x - x * x;
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.3;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -1.1 + (i / 80) * 4.2;
        const y = x * x - 2 * a * x + 2 * a;
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      const ty = 2 * a - a * a;
      ctx.fillStyle = PAL.orange;
      ctx.beginPath();
      ctx.arc(toX(a), toY(ty), 5.5, 0, Math.PI * 2);
      ctx.fill();

      drawBadge(ctx, 'Ortskurve', toX(2.4), toY(-1.2), PAL.orange);
      drawBadge(ctx, `T_a`, toX(a), toY(ty) - 14, PAL.orange);
    },
    getLiveFormula: (values) => {
      const a = (values.a ?? 1.0).toFixed(1).replace('.', '{,}');
      return `f_{${a}}(x) = x^2 - 2(${a})x + 2(${a}), \\quad \\text{Ortskurve: } y = 2x - x^2`;
    },
  },

  // 13. Riemann-Strenge, Dirichlet & +C-Satz auf R \ {0}
  'mae-dirichlet-antideriv-c': {
    dragHint: 'Slider: C₁ (links) & C₂ (rechts) getrennt verschieben — F′ bleibt 1/x!',
    getStatusReadout: (values) => {
      const c1 = values.c1 ?? 0;
      const c2 = values.c2 ?? 1.2;
      const same = Math.abs(c1 - c2) < 0.05;
      return {
        text: same ? `C₁ = C₂ = ${c1.toFixed(1)}` : `C₁=${c1.toFixed(1)} ≠ C₂=${c2.toFixed(1)}: F'(x)=1/x bleibt!`,
        accent: same ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const c1 = values.c1 ?? 0;
      const c2 = values.c2 ?? 1.2;
      const { toX, toY } = drawCompactAxes(ctx, w, h, -3.1, 3.1, -2.4, 3.1, {
        xLabel: 'x',
        yLabel: 'F(x)',
        xTicks: [-2, -1, 1, 2],
        yTicks: [-2, 0, 2],
      });

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const x = -3.0 + (i / 50) * 2.85;
        const y = Math.log(Math.abs(x)) + c1;
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const x = 0.15 + (i / 50) * 2.85;
        const y = Math.log(x) + c2;
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();

      drawBadge(ctx, `C₁=${c1.toFixed(1).replace('.', ',')}`, toX(-2.1), toY(Math.min(2.6, Math.max(-1.8, Math.log(2.1) + c1))) - 12, PAL.blue);
      drawBadge(ctx, `C₂=${c2.toFixed(1).replace('.', ',')}`, toX(2.1), toY(Math.min(2.6, Math.max(-1.8, Math.log(2.1) + c2))) - 12, PAL.orange);
    },
    getLiveFormula: (values) => {
      const c1 = (values.c1 ?? 0).toFixed(1).replace('.', '{,}');
      const c2 = (values.c2 ?? 1.2).toFixed(1).replace('.', '{,}');
      return `F(x) = \\begin{cases} \\ln|x| + (${c1}), & x < 0 \\\\ \\ln|x| + (${c2}), & x > 0 \\end{cases}`;
    },
  },
};
