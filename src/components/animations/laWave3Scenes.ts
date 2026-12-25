import type { DragResult, SceneDefinition, SceneRenderContext } from './scenes';

const PAL = {
  grid: '#eef0f4',
  axis: '#64748b',
  ink: '#18191c',
  muted: '#64748b',
  dim: 'rgba(100, 116, 139, 0.28)',
  blue: '#2563eb',
  blueSoft: 'rgba(37, 99, 235, 0.16)',
  emerald: '#059669',
  emeraldSoft: 'rgba(5, 150, 105, 0.16)',
  orange: '#ea580c',
  orangeSoft: 'rgba(234, 88, 12, 0.16)',
  rose: '#e11d48',
  roseSoft: 'rgba(225, 29, 72, 0.18)',
  violet: '#4338ca',
  violetSoft: 'rgba(67, 56, 202, 0.16)',
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function drawAxes(ctx: CanvasRenderingContext2D, w: number, h: number, cx: number, cy: number, scale: number) {
  ctx.save();
  ctx.strokeStyle = PAL.grid;
  ctx.lineWidth = 1;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(cx + i * scale, 0);
    ctx.lineTo(cx + i * scale, h);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, cy - i * scale);
    ctx.lineTo(w, cy - i * scale);
    ctx.stroke();
  }
  ctx.strokeStyle = PAL.axis;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(0, cy);
  ctx.lineTo(w, cy);
  ctx.moveTo(cx, 0);
  ctx.lineTo(cx, h);
  ctx.stroke();
  ctx.restore();
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  lineWidth = 2.4
) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy);
  if (len < 1) return;
  const ux = dx / len;
  const uy = dy / len;
  const head = Math.min(10, len * 0.35);
  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2 - ux * head * 0.7, y2 - uy * head * 0.7);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - ux * head - uy * head * 0.45, y2 - uy * head + ux * head * 0.45);
  ctx.lineTo(x2 - ux * head + uy * head * 0.45, y2 - uy * head - ux * head * 0.45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHandle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  label: string,
  isActive: boolean,
  ox = 9,
  oy = -9
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, isActive ? 18 : 12, 0, Math.PI * 2);
  ctx.fillStyle = isActive ? `${color}30` : `${color}1a`;
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, y, isActive ? 7.5 : 6, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.stroke();
  if (label) {
    ctx.fillStyle = PAL.ink;
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillText(label, x + ox, y + oy);
  }
  ctx.restore();
}

export const LA_WAVE3_SCENES: Record<
  'la-gram-schmidt' | 'la-spectral-ellipse' | 'la-svd-steps' | 'la-cayley-hamilton',
  SceneDefinition
> = {
  // =========================================================================
  // 1. GRAM-SCHMIDT (la-gram-schmidt)
  // =========================================================================
  'la-gram-schmidt': {
    dragHint: 'Schiefen Vektor v₂ ziehen – u₂ und q₂ bleiben immer exakt senkrecht auf q₁!',
    render: ({ ctx, w, h, values, activeHandle }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 6.8;
      const cx = w * 0.42;
      const cy = h * 0.64;
      drawAxes(ctx, w, h, cx, cy, scale);
      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

      // v1 fixed along (2.4, 0.8), v2 draggable
      const v1x = 2.4;
      const v1y = 0.8;
      const v1Len = Math.hypot(v1x, v1y);
      const q1x = v1x / v1Len;
      const q1y = v1y / v1Len;

      const v2x = values.v2x ?? 1.4;
      const v2y = values.v2y ?? 2.2;
      const projCoeff = v2x * q1x + v2y * q1y;
      const px = projCoeff * q1x;
      const py = projCoeff * q1y;
      const u2x = v2x - px;
      const u2y = v2y - py;
      const u2Len = Math.hypot(u2x, u2y) || 1;
      const q2x = u2x / u2Len;
      const q2y = u2y / u2Len;

      const O = toS(0, 0);
      const V1 = toS(v1x, v1y);
      const V2 = toS(v2x, v2y);
      const PR = toS(px, py);
      const U2 = toS(u2x, u2y);
      const Q1 = toS(q1x, q1y);
      const Q2 = toS(q2x, q2y);

      // Dashed subtraction triangle: v2 = proj + u2
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(PR.x, PR.y);
      ctx.lineTo(V2.x, V2.y);
      ctx.stroke();
      ctx.restore();

      // Original vectors (muted)
      drawArrow(ctx, O.x, O.y, V1.x, V1.y, PAL.dim, 2);
      drawArrow(ctx, O.x, O.y, V2.x, V2.y, PAL.blue, 2.2);
      // Projection
      drawArrow(ctx, O.x, O.y, PR.x, PR.y, PAL.orange, 2.4);
      // Orthogonalized u2
      drawArrow(ctx, O.x, O.y, U2.x, U2.y, PAL.violet, 2.0);
      // Orthonormal basis q1, q2
      drawArrow(ctx, O.x, O.y, Q1.x, Q1.y, PAL.emerald, 3.2);
      drawArrow(ctx, O.x, O.y, Q2.x, Q2.y, PAL.emerald, 3.2);

      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillStyle = PAL.emerald;
      ctx.fillText('q₁', Q1.x + 5, Q1.y + 12);
      ctx.fillText('q₂', Q2.x - 16, Q2.y - 4);
      ctx.fillStyle = PAL.orange;
      ctx.fillText('proj', PR.x + 4, PR.y + 14);

      drawHandle(ctx, V2.x, V2.y, PAL.blue, 'v₂', activeHandle === 'v2', 10, -8);
    },
    pickHandle: () => 'v2',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => {
      const scale = Math.min(w, h) / 6.8;
      const cx = w * 0.42;
      const cy = h * 0.64;
      return {
        updates: {
          v2x: Number(clamp((px - cx) / scale, -2.2, 3.2).toFixed(2)),
          v2y: Number(clamp((cy - py) / scale, 0.3, 3.0).toFixed(2)),
        },
      };
    },
    getStatusReadout: () => ({
      text: 'q₁ ⊥ q₂ und ‖q₁‖ = ‖q₂‖ = 1 (Orthonormalbasis fertig!)',
      accent: 'teal',
    }),
    getLiveFormula: () => `\\vec{u}_2 = \\vec{v}_2 - (\\vec{v}_2\\cdot\\vec{q}_1)\\vec{q}_1, \\quad \\vec{q}_2 = \\dfrac{\\vec{u}_2}{\\|\\vec{u}_2\\|}`,
  },

  // =========================================================================
  // 2. SPEKTRALSATZ-ELLIPSE (la-spectral-ellipse)
  // =========================================================================
  'la-spectral-ellipse': {
    dragHint: 'Symmetrie-Eintrag b ziehen – die Eigenachsen bleiben IMMER 90° senkrecht!',
    render: ({ ctx, w, h, values }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 7.2;
      const cx = w * 0.5;
      const cy = h * 0.52;
      drawAxes(ctx, w, h, cx, cy, scale);
      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

      // Symmetric matrix A = [[2, b], [b, 1.5]]
      const a = 2.0;
      const d = 1.5;
      const b = clamp(values.b ?? 0.9, -1.4, 1.4);

      // Unit circle (faint)
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, Math.PI * 2);
      ctx.strokeStyle = PAL.dim;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Image ellipse A(S^1)
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const th = (i / 90) * Math.PI * 2;
        const x = Math.cos(th);
        const y = Math.sin(th);
        const p = toS(a * x + b * y, b * x + d * y);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.fillStyle = PAL.violetSoft;
      ctx.fill();
      ctx.strokeStyle = PAL.violet;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Eigenvalues & orthogonal eigenvectors of symmetric 2x2
      const tr = a + d;
      const det = a * d - b * b;
      const disc = Math.sqrt(Math.max(0, tr * tr - 4 * det));
      const l1 = (tr + disc) / 2;
      const l2 = (tr - disc) / 2;
      const ang1 = Math.abs(b) < 1e-4 ? 0 : Math.atan2(l1 - a, b);
      const ang2 = ang1 + Math.PI / 2;

      const O = toS(0, 0);
      const E1 = toS(l1 * Math.cos(ang1), l1 * Math.sin(ang1));
      const E2 = toS(l2 * Math.cos(ang2), l2 * Math.sin(ang2));
      drawArrow(ctx, O.x, O.y, E1.x, E1.y, PAL.emerald, 3);
      drawArrow(ctx, O.x, O.y, E2.x, E2.y, PAL.orange, 3);

      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = PAL.emerald;
      ctx.fillText(`λ₁=${l1.toFixed(1)}`, E1.x + 6, E1.y - 4);
      ctx.fillStyle = PAL.orange;
      ctx.fillText(`λ₂=${l2.toFixed(1)}`, E2.x + 6, E2.y + 10);
    },
    onDrag: (_px, _py, dx, _dy, _w, _h, values): DragResult => ({
      updates: { b: Number(clamp((values.b ?? 0.9) + dx * 0.012, -1.4, 1.4).toFixed(2)) },
    }),
    getStatusReadout: (values) => {
      const b = clamp(values.b ?? 0.9, -1.4, 1.4);
      return {
        text: `Symmetrisch (b = ${b.toFixed(1)}): Eigenvektoren stehen exakt im 90°-Winkel!`,
        accent: 'teal',
      };
    },
    getLiveFormula: (values) => {
      const b = clamp(values.b ?? 0.9, -1.4, 1.4).toFixed(1).replace('.', '{,}');
      return `A = A^T = \\begin{pmatrix} 2{,}0 & ${b} \\\\ ${b} & 1{,}5 \\end{pmatrix} = Q\\Lambda Q^T`;
    },
  },

  // =========================================================================
  // 3. SINGULÄRWERTZERLEGUNG SVD (la-svd-steps)
  // =========================================================================
  'la-svd-steps': {
    dragHint: 'SVD-Phase t ziehen (0→1: Vᵀ dreht | 1→2: Σ streckt | 2→3: U dreht)',
    render: ({ ctx, w, h, values }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 6.8;
      const cx = w * 0.5;
      const cy = h * 0.52;
      drawAxes(ctx, w, h, cx, cy, scale);
      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

      // Smoothly animate t in [0, 3]
      const t = clamp(values.t ?? 2.2, 0, 3);
      const t1 = clamp(t, 0, 1); // Rotate by phi1 = -0.6
      const t2 = clamp(t - 1, 0, 1); // Stretch sx: 1->2.3, sy: 1->0.75
      const t3 = clamp(t - 2, 0, 1); // Rotate by phi2 = +0.75

      const phi1 = -0.6 * t1;
      const sx = 1 + 1.3 * t2;
      const sy = 1 - 0.25 * t2;
      const phi2 = 0.75 * t3;

      const applySVD = (x: number, y: number) => {
        // Step 1: V^T rotation
        const x1 = x * Math.cos(phi1) - y * Math.sin(phi1);
        const y1 = x * Math.sin(phi1) + y * Math.cos(phi1);
        // Step 2: Sigma stretch
        const x2 = sx * x1;
        const y2 = sy * y1;
        // Step 3: U rotation
        return {
          x: x2 * Math.cos(phi2) - y2 * Math.sin(phi2),
          y: x2 * Math.sin(phi2) + y2 * Math.cos(phi2),
        };
      };

      // Transformed circle -> ellipse
      ctx.beginPath();
      for (let i = 0; i <= 90; i++) {
        const th = (i / 90) * Math.PI * 2;
        const p = applySVD(Math.cos(th), Math.sin(th));
        const s = toS(p.x, p.y);
        if (i === 0) ctx.moveTo(s.x, s.y);
        else ctx.lineTo(s.x, s.y);
      }
      ctx.closePath();
      ctx.fillStyle = PAL.blueSoft;
      ctx.fill();
      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Track right singular vectors v1, v2 through the 3 stages
      const O = toS(0, 0);
      const a1 = applySVD(Math.cos(0.6), Math.sin(0.6));
      const a2 = applySVD(-Math.sin(0.6), Math.cos(0.6));
      const P1 = toS(a1.x, a1.y);
      const P2 = toS(a2.x, a2.y);

      drawArrow(ctx, O.x, O.y, P1.x, P1.y, PAL.emerald, 3);
      drawArrow(ctx, O.x, O.y, P2.x, P2.y, PAL.orange, 3);

      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = PAL.emerald;
      ctx.fillText(t > 1.8 ? 'σ₁u₁' : 'v₁', P1.x + 6, P1.y - 4);
      ctx.fillStyle = PAL.orange;
      ctx.fillText(t > 1.8 ? 'σ₂u₂' : 'v₂', P2.x + 6, P2.y + 10);
    },
    onDrag: (_px, _py, dx, _dy, _w, _h, values): DragResult => ({
      updates: { t: Number(clamp((values.t ?? 2.2) + dx * 0.015, 0, 3).toFixed(2)) },
    }),
    getStatusReadout: (values) => {
      const t = clamp(values.t ?? 2.2, 0, 3);
      if (t < 1) return { text: 'Phase 1 (Vᵀ): Orthogonale Eingangs-Drehung', accent: 'neutral' };
      if (t < 2) return { text: 'Phase 2 (Σ): Reine Achsen-Streckung (σ₁ = 2,3; σ₂ = 0,75)', accent: 'orange' };
      return { text: 'Phase 3 (U): Finale Drehung → A = U·Σ·Vᵀ komplett!', accent: 'teal' };
    },
    getLiveFormula: () => `A = U\\cdot\\Sigma\\cdot V^T \\quad (\\text{Drehen} \\to \\text{Strecken} \\to \\text{Drehen})`,
  },

  // =========================================================================
  // 4. CAYLEY-HAMILTON (la-cayley-hamilton)
  // =========================================================================
  'la-cayley-hamilton': {
    dragHint: 'Testvektor x ziehen – das Vektordreieck schließt sich IMMER exakt bei 0!',
    render: ({ ctx, w, h, values, activeHandle }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 9;
      const cx = w * 0.45;
      const cy = h * 0.56;
      drawAxes(ctx, w, h, cx, cy, scale);
      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

      // Matrix A = [[1.5, 0.5], [-0.5, 1.0]] -> tr = 2.5, det = 1.75
      const a = 1.5, b = 0.5, c = -0.5, d = 1.0;
      const tr = a + d;

      const x1 = values.x1 ?? 1.4;
      const x2 = values.x2 ?? 0.8;
      // Ax
      const ax1 = a * x1 + b * x2;
      const ax2 = c * x1 + d * x2;
      // A^2 x
      const a2x1 = a * ax1 + b * ax2;
      const a2x2 = c * ax1 + d * ax2;

      // Head-to-tail closed triangle: 0 -> A^2 x -> A^2 x - tr*Ax -> 0 (via + det*x)
      const O = toS(0, 0);
      const P1 = toS(a2x1, a2x2);
      const P2 = toS(a2x1 - tr * ax1, a2x2 - tr * ax2);
      const Xpt = toS(x1, x2);

      // Filled closed Cayley-Hamilton triangle
      ctx.beginPath();
      ctx.moveTo(O.x, O.y);
      ctx.lineTo(P1.x, P1.y);
      ctx.lineTo(P2.x, P2.y);
      ctx.closePath();
      ctx.fillStyle = PAL.emeraldSoft;
      ctx.fill();

      drawArrow(ctx, O.x, O.y, P1.x, P1.y, PAL.blue, 2.6);
      drawArrow(ctx, P1.x, P1.y, P2.x, P2.y, PAL.orange, 2.6);
      drawArrow(ctx, P2.x, P2.y, O.x, O.y, PAL.emerald, 2.6);

      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillStyle = PAL.blue;
      ctx.fillText('A²x', (O.x + P1.x) / 2 + 5, (O.y + P1.y) / 2 - 4);
      ctx.fillStyle = PAL.orange;
      ctx.fillText('−tr(A)·Ax', (P1.x + P2.x) / 2 - 20, (P1.y + P2.y) / 2 - 8);
      ctx.fillStyle = PAL.emerald;
      ctx.fillText('+det(A)·x', (P2.x + O.x) / 2 - 22, (P2.y + O.y) / 2 + 14);

      drawHandle(ctx, Xpt.x, Xpt.y, PAL.violet, 'x', activeHandle === 'x', 9, -9);
    },
    pickHandle: () => 'x',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => {
      const scale = Math.min(w, h) / 9;
      const cx = w * 0.45;
      const cy = h * 0.56;
      return {
        updates: {
          x1: Number(clamp((px - cx) / scale, -2.5, 2.5).toFixed(2)),
          x2: Number(clamp((cy - py) / scale, -2.0, 2.2).toFixed(2)),
        },
      };
    },
    getStatusReadout: () => ({
      text: 'A²x − tr(A)·Ax + det(A)·x = 0 (geschlossenes Dreieck für JEDES x!)',
      accent: 'teal',
    }),
    getLiveFormula: () => `A^2 - \\operatorname{tr}(A)\\cdot A + \\det(A)\\cdot I = 0`,
  },
};
