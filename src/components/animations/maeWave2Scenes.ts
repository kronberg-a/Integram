import type { SceneDefinition } from './scenes';
import { PAL, drawArrow, drawBadge, drawCompactAxes } from './canvasHelpers';

export type MaeWave2SceneId =
  | 'mae-complex-multiply'
  | 'mae-moivre-roots'
  | 'c2-ln-integral-area'
  | 'c2-taylor-remainder'
  | 'la-affine-point-vector'
  | 'la-cauchy-schwarz-sphere'
  | 'la-rank-nullity-split'
  | 'la-markov-chain';

export const MAE_WAVE2_SCENES: Record<MaeWave2SceneId, SceneDefinition> = {
  // 1. Komplexe Multiplikation als Drehstreckung in der Gauß-Ebene
  'mae-complex-multiply': {
    dragHint: 'Ziehe direkt in der Gauß-Ebene für z₂ (Betrag & Winkel)!',
    getStatusReadout: (values) => {
      const r2 = values.r2 ?? 1.4;
      const phi2 = Math.round(values.phi2 ?? 50);
      return {
        text: `|z₁z₂| = ${(1.2 * r2).toFixed(2)}, arg = ${35 + phi2}°`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const r1 = 1.2;
      const phi1 = (35 * Math.PI) / 180;
      const r2 = values.r2 ?? 1.4;
      const phi2 = ((values.phi2 ?? 50) * Math.PI) / 180;
      const rP = r1 * r2;
      const phiP = phi1 + phi2;

      const { toX, toY } = drawCompactAxes(ctx, w, h, -3.0, 3.0, -2.0, 3.0, {
        xLabel: 'Re',
        yLabel: 'Im',
        xTicks: [-2, -1, 1, 2],
        yTicks: [-1, 1, 2],
      });

      // Unit circle reference
      ctx.strokeStyle = '#cbd5e1';
      ctx.setLineDash([3, 3]);
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(
        toX(0),
        toY(0),
        Math.abs(toX(1) - toX(0)),
        Math.abs(toY(1) - toY(0)),
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
      ctx.setLineDash([]);

      const drawZ = (r: number, phi: number, color: string, label: string) => {
        const x = r * Math.cos(phi);
        const y = r * Math.sin(phi);
        drawArrow(ctx, toX(0), toY(0), toX(x), toY(y), color, 2.3);
        drawBadge(
          ctx,
          label,
          toX(x) + (x >= 0 ? 14 : -14),
          toY(y) + (y >= 0 ? -10 : 10),
          color
        );
      };

      drawZ(r1, phi1, PAL.blue, 'z₁');
      drawZ(r2, phi2, PAL.teal, 'z₂');
      drawZ(rP, phiP, PAL.orange, 'z₁·z₂');
    },
    onDrag: (px, py, _dx, _dy, w, h) => {
      const padL = 32;
      const padR = 12;
      const padT = 12;
      const padB = 22;
      const pw = Math.max(40, w - padL - padR);
      const ph = Math.max(40, h - padT - padB);
      const x = -3.0 + ((px - padL) / pw) * 6.0;
      const y = -2.0 + ((padT + ph - py) / ph) * 5.0;
      const r2 = Math.max(0.5, Math.min(2.2, Math.hypot(x, y)));
      let deg = (Math.atan2(y, x) * 180) / Math.PI;
      if (deg < 0) deg = 0;
      if (deg > 180) deg = 180;
      return { updates: { r2: Number(r2.toFixed(1)), phi2: Math.round(deg) } };
    },
    getLiveFormula: (values) => {
      const r2 = (values.r2 ?? 1.4).toFixed(1).replace('.', '{,}');
      const phi2 = Math.round(values.phi2 ?? 50);
      return `z_1\\cdot z_2 = (1{,}2\\cdot ${r2})\\,e^{i(35^\\circ + ${phi2}^\\circ)}`;
    },
  },

  // 2. Satz von Moivre & n-te Einheitswurzeln
  'mae-moivre-roots': {
    dragHint: 'Slider: Wurzelgrad n ändern — reguläres n-Eck am Einheitskreis!',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 5);
      return {
        text: `z^${n} = 1: ${n} Wurzeln (Abstand ${(360 / n).toFixed(0)}°)`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 5);
      const cx = w * 0.5;
      const cy = h * 0.52;
      const R = Math.min(w * 0.36, h * 0.38);

      // Axes with Re / Im labels
      ctx.strokeStyle = PAL.axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - R - 26, cy);
      ctx.lineTo(cx + R + 28, cy);
      ctx.moveTo(cx, cy - R - 20);
      ctx.lineTo(cx, cy + R + 20);
      ctx.stroke();

      ctx.fillStyle = PAL.muted;
      ctx.font = '600 9.5px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.fillText('Re', cx + R + 16, cy - 5);
      ctx.fillText('Im', cx + 5, cy - R - 10);

      // Unit circle
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      // Regular n-gon
      ctx.fillStyle = PAL.orangeSoft;
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let k = 0; k < n; k++) {
        const ang = (2 * Math.PI * k) / n;
        const px = cx + R * Math.cos(ang);
        const py = cy - R * Math.sin(ang);
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      for (let k = 0; k < n; k++) {
        const ang = (2 * Math.PI * k) / n;
        const px = cx + R * Math.cos(ang);
        const py = cy - R * Math.sin(ang);
        ctx.strokeStyle = 'rgba(37, 99, 235, 0.3)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(px, py);
        ctx.stroke();
        ctx.fillStyle = k === 0 ? PAL.teal : PAL.blue;
        ctx.beginPath();
        ctx.arc(px, py, 4.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = PAL.ink;
        ctx.font = '700 10px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`ζ${k}`, cx + (R + 15) * Math.cos(ang), cy - (R + 15) * Math.sin(ang) + 3);
      }
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 5);
      return `\\zeta_k = \\cos\\!\\left(\\dfrac{2\\pi k}{${n}}\\right) + i\\sin\\!\\left(\\dfrac{2\\pi k}{${n}}\\right), \\quad k = 0,\\dots,${n - 1}`;
    },
  },

  // 3. HHG-Königsweg: ln(x) := ∫_1^x (1/t) dt & Funktionalgleichung
  'c2-ln-integral-area': {
    dragHint: 'Slider: a & b ändern — orange Fläche [a, ab] = ln(b)!',
    getStatusReadout: (values) => {
      const a = values.a ?? 1.8;
      const b = values.b ?? 2.0;
      return {
        text: `ln(${a.toFixed(1)})+ln(${b.toFixed(1)}) = ln(${(a * b).toFixed(2)})`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const a = values.a ?? 1.8;
      const b = values.b ?? 2.0;
      const ab = a * b;
      const xMax = Math.max(5.0, ab + 0.4);
      const { toX, toY } = drawCompactAxes(ctx, w, h, 0.4, xMax, 0, 1.35, {
        xLabel: 't',
        yLabel: '1/t',
        xTicks: [1, Number(a.toFixed(1)), Number(ab.toFixed(1))],
        yTicks: [0.5, 1],
      });

      const fillArea = (x1: number, x2: number, fill: string, stroke: string) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(toX(x1), toY(0));
        for (let i = 0; i <= 40; i++) {
          const t = x1 + ((x2 - x1) * i) / 40;
          ctx.lineTo(toX(t), toY(1 / t));
        }
        ctx.lineTo(toX(x2), toY(0));
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      };

      fillArea(1, a, PAL.tealSoft, PAL.teal);
      fillArea(a, ab, PAL.orangeSoft, PAL.orange);

      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const t = 0.72 + (i / 80) * (xMax - 0.72);
        const px = toX(t);
        const py = toY(1 / t);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      drawBadge(ctx, 'ln(a)', toX((1 + a) / 2), toY(0.28), PAL.teal);
      drawBadge(ctx, '= ln(b)!', toX((a + ab) / 2), toY(0.18), PAL.orange);
    },
    getLiveFormula: (values) => {
      const a = (values.a ?? 1.8).toFixed(1).replace('.', '{,}');
      const b = (values.b ?? 2.0).toFixed(1).replace('.', '{,}');
      return `\\int_1^{${a}} \\dfrac{dt}{t} + \\int_{${a}}^{${a}\\cdot ${b}} \\dfrac{dt}{t} = \\ln(${a}) + \\ln(${b})`;
    },
  },

  // 4. Taylor-Restglied (Lagrange) für sin(x)
  'c2-taylor-remainder': {
    dragHint: 'Slider: Grad N erhöhen — das Lagrange-Restglied schrumpft rasant!',
    getStatusReadout: (values) => {
      const n = Math.round(values.n ?? 3);
      let fact = 1;
      for (let i = 1; i <= n + 1; i++) fact *= i;
      const bound = Math.pow(2.0, n + 1) / fact;
      return {
        text: `N = ${n}: |R_${n}(2)| ≤ ${bound.toFixed(4)}`,
        accent: bound < 0.1 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.round(values.n ?? 3);
      const { toX, toY } = drawCompactAxes(ctx, w, h, -3.4, 3.4, -2.1, 2.1, {
        xLabel: 'x',
        yLabel: 'y',
        xTicks: [-3, -2, -1, 1, 2, 3],
        yTicks: [-1, 1],
      });

      const taylorSin = (x: number) => {
        let sum = 0;
        let term = x;
        for (let k = 0; 2 * k + 1 <= n; k++) {
          if (k > 0) term *= (-x * x) / (2 * k * (2 * k + 1));
          sum += term;
        }
        return sum;
      };

      ctx.fillStyle = PAL.orangeSoft;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -3.2 + (i / 80) * 6.4;
        const y = Math.max(-2.1, Math.min(2.1, Math.sin(x)));
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      for (let i = 80; i >= 0; i--) {
        const x = -3.2 + (i / 80) * 6.4;
        const y = Math.max(-2.1, Math.min(2.1, taylorSin(x)));
        ctx.lineTo(toX(x), toY(y));
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -3.2 + (i / 80) * 6.4;
        if (i === 0) ctx.moveTo(toX(x), toY(Math.sin(x)));
        else ctx.lineTo(toX(x), toY(Math.sin(x)));
      }
      ctx.stroke();

      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([5, 3]);
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = -3.2 + (i / 80) * 6.4;
        const y = Math.max(-2.1, Math.min(2.1, taylorSin(x)));
        if (i === 0) ctx.moveTo(toX(x), toY(y));
        else ctx.lineTo(toX(x), toY(y));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      drawBadge(ctx, 'sin(x)', toX(1.6), toY(1.45), PAL.blue);
      drawBadge(ctx, `T_${n}(x)`, toX(-2.1), toY(-1.55), PAL.orange);
    },
    getLiveFormula: (values) => {
      const n = Math.round(values.n ?? 3);
      return `|R_{${n}}(x)| = \\left|\\dfrac{f^{(${n + 1})}(\\xi)}{(${n + 1})!}\\,x^{${n + 1}}\\right| \\le \\dfrac{|x|^{${n + 1}}}{(${n + 1})!}`;
    },
  },

  // 5. Affiner Punktraum A^n vs. Verschiebungsraum V^n (mit Pfeilspitzen!)
  'la-affine-point-vector': {
    dragHint: 'Slider: Punkt P verschieben — Punkt + Vektor = Punkt!',
    getStatusReadout: (values) => {
      const px = values.px ?? 0.8;
      return {
        text: `P(${px.toFixed(1)}|0,6) + v = Q(${(px + 1.8).toFixed(1)}|1,8)`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const px = values.px ?? 0.8;
      const py = 0.6;
      const qx = px + 1.8;
      const qy = py + 1.2;
      const rx = qx + 0.7;
      const ry = qy - 0.9;

      const { toX, toY } = drawCompactAxes(ctx, w, h, -0.3, 4.4, -0.3, 2.5, {
        xLabel: 'x',
        yLabel: 'y',
        xTicks: [0, 1, 2, 3, 4],
        yTicks: [0, 1, 2],
      });

      drawArrow(ctx, toX(px), toY(py), toX(qx), toY(qy), PAL.blue, 2.4);
      drawArrow(ctx, toX(qx), toY(qy), toX(rx), toY(ry), PAL.teal, 2.4);
      drawArrow(ctx, toX(px), toY(py), toX(rx), toY(ry), PAL.orange, 2.2);

      const drawPt = (x: number, y: number, color: string, label: string, dy = -12) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(toX(x), toY(y), 4.6, 0, Math.PI * 2);
        ctx.fill();
        drawBadge(ctx, label, toX(x), toY(y) + dy, color);
      };

      drawPt(px, py, PAL.ink, 'P', 14);
      drawPt(qx, qy, PAL.blue, 'Q = P+v', -14);
      drawPt(rx, ry, PAL.orange, 'R', 14);
    },
    getLiveFormula: () => '\\overrightarrow{PQ} + \\overrightarrow{QR} = \\overrightarrow{PR} \\quad (\\text{Chasles-Relation})',
  },

  // 6. Cauchy-Schwarz-Ungleichung & Kugel-Tangentialebene (mit Pfeilspitzen & sauberem Abstand!)
  'la-cauchy-schwarz-sphere': {
    dragHint: 'Slider: Winkel θ drehen — Gleichheit nur bei Kollinearität!',
    getStatusReadout: (values) => {
      const deg = Math.round(values.deg ?? 45);
      const dot = Math.abs(3 * Math.cos((deg * Math.PI) / 180));
      const eq = Math.abs(dot - 3) < 0.05;
      return {
        text: `|⟨u,v⟩|=${dot.toFixed(2)} ${eq ? '=' : '<'} 3,00 (θ=${deg}°)`,
        accent: eq ? 'orange' : 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const deg = values.deg ?? 45;
      const rad = (deg * Math.PI) / 180;
      const cx = w * 0.31;
      const cy = h * 0.56;
      const scale = Math.min(w * 0.125, h * 0.24);

      // Sphere/Circle around origin with radius 1.4
      const R = 1.4;
      ctx.fillStyle = PAL.blueSoft;
      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R * scale, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Tangent line at v
      const vx = R * Math.cos(rad);
      const vy = R * Math.sin(rad);
      const tx = -Math.sin(rad) * 1.15;
      const ty = Math.cos(rad) * 1.15;
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx + (vx - tx) * scale, cy - (vy - ty) * scale);
      ctx.lineTo(cx + (vx + tx) * scale, cy - (vy + ty) * scale);
      ctx.stroke();

      // Angle arc θ
      if (deg > 6) {
        ctx.strokeStyle = PAL.muted;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(cx, cy, 20, 0, -rad, true);
        ctx.stroke();
      }

      // Vectors u and v with arrowheads
      drawArrow(ctx, cx, cy, cx + 1.85 * scale, cy, PAL.teal, 2.5);
      drawArrow(ctx, cx, cy, cx + vx * scale, cy - vy * scale, PAL.violet, 2.5);

      drawBadge(ctx, 'u', cx + 1.6 * scale, cy + 13, PAL.teal);
      drawBadge(ctx, 'v', cx + vx * scale * 0.62 - 10, cy - vy * scale * 0.62 - 10, PAL.violet);
      drawBadge(ctx, 'Tangente', cx + (vx + tx * 0.7) * scale, cy - (vy + ty * 0.7) * scale - 10, PAL.orange);

      // Right side: Spacious bar comparison (zero label crowding!)
      const dot = Math.abs(3 * Math.cos(rad));
      const baseY = h - 24;
      const maxH = h - 58;
      const bx1 = w * 0.68;
      const bx2 = w * 0.85;
      const bw = 26;

      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath();
      ctx.roundRect(bx1 - bw / 2, baseY - maxH, bw, maxH, 5);
      ctx.fill();
      drawBadge(ctx, '3,0', bx1, baseY - maxH - 10, PAL.muted);

      const barH2 = Math.max(4, (dot / 3) * maxH);
      ctx.fillStyle = PAL.teal;
      ctx.beginPath();
      ctx.roundRect(bx2 - bw / 2, baseY - barH2, bw, barH2, 5);
      ctx.fill();
      drawBadge(ctx, dot.toFixed(1).replace('.', ','), bx2, baseY - barH2 - 10, PAL.teal);

      ctx.fillStyle = PAL.ink;
      ctx.font = '700 9.5px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('‖u‖·‖v‖', bx1, h - 8);
      ctx.fillText('|⟨u,v⟩|', bx2, h - 8);
    },
    onDrag: (px, py, _dx, _dy, w, h) => {
      const cx = w * 0.31;
      const cy = h * 0.56;
      const ang = (Math.atan2(cy - py, px - cx) * 180) / Math.PI;
      const clamped = Math.max(0, Math.min(180, Math.round(ang)));
      return { updates: { deg: clamped } };
    },
    getLiveFormula: (values) => {
      const deg = Math.round(values.deg ?? 45);
      return `|\\langle \\vec{u},\\vec{v}\\rangle| = \\|\\vec{u}\\|\\|\\vec{v}\\|\\cdot|\\cos ${deg}^\\circ| \\le \\|\\vec{u}\\|\\|\\vec{v}\\|`;
    },
  },

  // 7. Dimensionssatz: dim V = dim ker(f) + dim im(f)
  'la-rank-nullity-split': {
    dragHint: 'Slider: Rang r ändern — was das Bild verliert, gewinnt der Kern!',
    getStatusReadout: (values) => {
      const r = Math.round(values.r ?? 2);
      return {
        text: `dim(ℝ³) = 3 = ker [${3 - r}] + im [${r}]`,
        accent: r === 3 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const r = Math.round(values.r ?? 2);
      const n = 3;
      const k = n - r;

      const barX = 24;
      const barW = w - 48;
      const barY = h * 0.36;
      const barH = 48;
      const kerW = (k / n) * barW;
      const imW = (r / n) * barW;

      if (k > 0) {
        ctx.fillStyle = PAL.roseSoft;
        ctx.strokeStyle = PAL.rose;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(barX, barY, kerW - 2, barH, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PAL.rose;
        ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`ker(f): ${k}D`, barX + kerW / 2, barY + 28);
      }

      if (r > 0) {
        ctx.fillStyle = PAL.tealSoft;
        ctx.strokeStyle = PAL.teal;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(barX + kerW + 2, barY, imW - 2, barH, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = PAL.teal;
        ctx.font = '700 12px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`im(f): ${r}D`, barX + kerW + imW / 2, barY + 28);
      }

      ctx.fillStyle = PAL.ink;
      ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`dim(V) = ${n} bleibt immer erhalten:`, barX, barY - 12);

      const desc =
        r === 3
          ? 'Bijektiv & invertierbar (ker = {0})'
          : r === 2
            ? '1D-Gerade → 0, Bild ist 2D-Ebene'
            : r === 1
              ? '2D-Ebene → 0, Bild ist 1D-Gerade'
              : 'Nullabbildung: Ganz ℝ³ → 0';
      ctx.fillStyle = PAL.muted;
      ctx.font = '600 10.5px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(desc, barX, barY + barH + 24);
    },
    getLiveFormula: (values) => {
      const r = Math.round(values.r ?? 2);
      return `\\dim(\\mathbb{R}^3) = 3 = \\underbrace{${3 - r}}_{\\dim\\ker f} + \\underbrace{${r}}_{\\operatorname{rg}(A_f)}`;
    },
  },

  // 8. Markov-Kette (mit echten Pfeilspitzen & Ziel-Badges!)
  'la-markov-chain': {
    dragHint: 'Slider: Zeitschritt k erhöhen — Konvergenz zum Fixvektor!',
    getStatusReadout: (values) => {
      const k = Math.round(values.k ?? 2);
      let pA = 1.0;
      let pB = 0.0;
      for (let i = 0; i < k; i++) {
        const nA = 0.8 * pA + 0.3 * pB;
        const nB = 0.2 * pA + 0.7 * pB;
        pA = nA;
        pB = nB;
      }
      return {
        text: `k=${k}: A ${(pA * 100).toFixed(0)}% · B ${(pB * 100).toFixed(0)}% (Ziel 60/40)`,
        accent: Math.abs(pA - 0.6) < 0.02 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const k = Math.round(values.k ?? 2);
      let pA = 1.0;
      let pB = 0.0;
      for (let i = 0; i < k; i++) {
        const nA = 0.8 * pA + 0.3 * pB;
        const nB = 0.2 * pA + 0.7 * pB;
        pA = nA;
        pB = nB;
      }

      const yNode = 36;
      const xA = w * 0.28;
      const xB = w * 0.72;

      drawArrow(ctx, xA + 22, yNode - 6, xB - 22, yNode - 6, PAL.blue, 1.8, 7);
      drawArrow(ctx, xB - 22, yNode + 6, xA + 22, yNode + 6, PAL.teal, 1.8, 7);

      ctx.fillStyle = PAL.muted;
      ctx.font = '700 9.5px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('0,2', (xA + xB) / 2, yNode - 11);
      ctx.fillText('0,3', (xA + xB) / 2, yNode + 19);

      const drawNode = (x: number, label: string, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, yNode, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 13px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x, yNode + 0.5);
        ctx.textBaseline = 'alphabetic';
      };
      drawNode(xA, 'A', PAL.blue);
      drawNode(xB, 'B', PAL.teal);

      const baseY = h - 22;
      const maxH = h - 96;
      const drawBar = (cx: number, val: number, target: number, color: string, label: string) => {
        const bh = Math.max(4, val * maxH);
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.roundRect(cx - 26, baseY - bh, 52, bh, 6);
        ctx.fill();

        const ty = baseY - target * maxH;
        ctx.strokeStyle = PAL.orange;
        ctx.setLineDash([4, 3]);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx - 34, ty);
        ctx.lineTo(cx + 34, ty);
        ctx.stroke();
        ctx.setLineDash([]);

        drawBadge(ctx, `${(val * 100).toFixed(0)}%`, cx, baseY - bh - 10, color);
        ctx.fillStyle = PAL.orange;
        ctx.font = '700 9px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`→${(target * 100).toFixed(0)}%`, cx + 36, ty + 3);

        ctx.fillStyle = PAL.ink;
        ctx.font = '700 10px ui-monospace, SFMono-Regular, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, cx, h - 6);
      };

      drawBar(xA, pA, 0.6, PAL.blue, 'P(A)');
      drawBar(xB, pB, 0.4, PAL.teal, 'P(B)');
    },
    getLiveFormula: (values) => {
      const k = Math.round(values.k ?? 2);
      return `\\vec{v}_{${k}} = A^{${k}}\\vec{v}_0 \\xrightarrow{k\\to\\infty} \\begin{pmatrix}0{,}6\\\\0{,}4\\end{pmatrix} = A\\vec{v}^*`;
    },
  },
};
