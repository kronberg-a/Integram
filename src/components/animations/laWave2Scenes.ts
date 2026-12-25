import type { DragResult, SceneDefinition, SceneRenderContext } from './scenes';

const PAL = {
  grid: '#eef0f4',
  axis: '#64748b',
  ink: '#18191c',
  muted: '#64748b',
  dim: 'rgba(100, 116, 139, 0.28)',
  blue: '#2563eb',
  blueSoft: 'rgba(37, 99, 235, 0.18)',
  emerald: '#059669',
  emeraldSoft: 'rgba(5, 150, 105, 0.18)',
  orange: '#ea580c',
  orangeSoft: 'rgba(234, 88, 12, 0.18)',
  rose: '#e11d48',
  roseSoft: 'rgba(225, 29, 72, 0.20)',
  violet: '#4338ca',
  violetSoft: 'rgba(67, 56, 202, 0.16)',
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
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

export const LA_WAVE2_SCENES: Record<
  | 'la-cross-product-3d'
  | 'la-plane-distance'
  | 'la-matrix-compose'
  | 'la-inverse-kernel'
  | 'la-eigen-directions',
  SceneDefinition
> = {
  // =========================================================================
  // 1. KREUZPRODUKT IN 3D (la-cross-product-3d)
  // =========================================================================
  'la-cross-product-3d': {
    dragHint: 'Winkel θ zwischen a & b ziehen (Kreuzprodukt kippt bei θ < 0!)',
    render: ({ ctx, w, h, values, pitch }: SceneRenderContext) => {
      const cx = w * 0.5;
      const cy = h * 0.58;
      const scale = Math.min(w, h) * 0.24;
      const yaw = 0.55;
      const p = clamp(pitch ?? 0.52, 0.22, 1.05);

      const proj3 = (x: number, y: number, z: number) => {
        const xr = x * Math.cos(yaw) - y * Math.sin(yaw);
        const yr = x * Math.sin(yaw) + y * Math.cos(yaw);
        return {
          x: cx + xr * scale,
          y: cy + yr * Math.sin(p) * scale - z * Math.cos(p) * scale,
        };
      };

      // Subtle XY plane grid
      ctx.save();
      ctx.strokeStyle = PAL.grid;
      ctx.lineWidth = 1;
      for (let i = -2; i <= 2; i++) {
        const a1 = proj3(i, -2, 0);
        const a2 = proj3(i, 2, 0);
        ctx.beginPath();
        ctx.moveTo(a1.x, a1.y);
        ctx.lineTo(a2.x, a2.y);
        ctx.stroke();
        const b1 = proj3(-2, i, 0);
        const b2 = proj3(2, i, 0);
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y);
        ctx.lineTo(b2.x, b2.y);
        ctx.stroke();
      }
      ctx.restore();

      const O = proj3(0, 0, 0);
      const axX = proj3(2.1, 0, 0);
      const axY = proj3(0, 2.1, 0);
      const axZ = proj3(0, 0, 2.1);
      ctx.strokeStyle = PAL.dim;
      ctx.lineWidth = 1.2;
      for (const end of [axX, axY, axZ]) {
        ctx.beginPath();
        ctx.moveTo(O.x, O.y);
        ctx.lineTo(end.x, end.y);
        ctx.stroke();
      }
      ctx.fillStyle = PAL.muted;
      ctx.font = '600 10px "JetBrains Mono", monospace';
      ctx.fillText('x', axX.x + 4, axX.y);
      ctx.fillText('y', axY.x + 4, axY.y);
      ctx.fillText('z', axZ.x + 4, axZ.y);

      const theta = values.theta ?? 1.05;
      const aVec = { x: 1.5, y: 0, z: 0 };
      const bVec = { x: 1.4 * Math.cos(theta), y: 1.4 * Math.sin(theta), z: 0 };
      const cz = aVec.x * bVec.y - aVec.y * bVec.x;

      const A = proj3(aVec.x, aVec.y, 0);
      const B = proj3(bVec.x, bVec.y, 0);
      const SUM = proj3(aVec.x + bVec.x, aVec.y + bVec.y, 0);
      const CROSS = proj3(0, 0, cz * 0.72);

      // Parallelogram in XY plane
      ctx.beginPath();
      ctx.moveTo(O.x, O.y);
      ctx.lineTo(A.x, A.y);
      ctx.lineTo(SUM.x, SUM.y);
      ctx.lineTo(B.x, B.y);
      ctx.closePath();
      ctx.fillStyle = cz >= 0 ? PAL.emeraldSoft : PAL.roseSoft;
      ctx.fill();
      ctx.strokeStyle = cz >= 0 ? PAL.emerald : PAL.rose;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      drawArrow(ctx, O.x, O.y, A.x, A.y, PAL.blue, 2.6);
      drawArrow(ctx, O.x, O.y, B.x, B.y, PAL.emerald, 2.6);
      drawArrow(ctx, O.x, O.y, CROSS.x, CROSS.y, cz >= 0 ? PAL.orange : PAL.rose, 3.2);

      ctx.fillStyle = PAL.blue;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('a', A.x + 5, A.y + 4);
      ctx.fillStyle = PAL.emerald;
      ctx.fillText('b', B.x + 5, B.y + 4);
      ctx.fillStyle = cz >= 0 ? PAL.orange : PAL.rose;
      ctx.fillText('a×b', CROSS.x + 7, CROSS.y);
    },
    onDrag: (_px, _py, dx, dy, _w, _h, values): DragResult => {
      const cur = values.theta ?? 1.05;
      return {
        updates: { theta: Number(clamp(cur + dx * 0.015, -2.8, 2.8).toFixed(2)) },
        pitchDelta: dy * 0.005,
      };
    },
    getStatusReadout: (values) => {
      const th = values.theta ?? 1.05;
      const area = 1.5 * 1.4 * Math.sin(th);
      return {
        text: area >= 0
          ? `‖a×b‖ = ${area.toFixed(2)} (zeigt nach +z, Rechte-Hand-Regel)`
          : `Orientierung gekippt! (a×b)_z = ${area.toFixed(2)} (zeigt nach −z)`,
        accent: area >= 0 ? 'teal' : 'rose',
      };
    },
    getLiveFormula: (values) => {
      const th = values.theta ?? 1.05;
      const deg = Math.round((th * 180) / Math.PI);
      const val = (2.1 * Math.sin(th)).toFixed(2).replace('.', '{,}');
      return `(\\vec{a}\\times\\vec{b})_z = \\|\\vec{a}\\|\\|\\vec{b}\\|\\sin(${deg}^\\circ) = ${val}`;
    },
  },

  // =========================================================================
  // 2. EBENENABSTAND & HESSESCHE NORMALFORM (la-plane-distance)
  // =========================================================================
  'la-plane-distance': {
    dragHint: 'Punkt Q frei ziehen – Lotabstand d zur Ebene live messen',
    render: ({ ctx, w, h, values, activeHandle }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 7;
      const cx = w * 0.42;
      const cy = h * 0.66;
      drawAxes(ctx, w, h, cx, cy, scale);

      // Plane edge (2D cross-section): n = (0.6, 0.8) unit normal, passing through P = (0, 0.5)
      const nx = 0.6;
      const ny = 0.8;
      const px0 = 0;
      const py0 = 0.5;
      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

      // Plane line direction tangent = (-ny, nx) = (-0.8, 0.6)
      const L1 = toS(px0 - 4 * ny, py0 + 4 * nx);
      const L2 = toS(px0 + 4 * ny, py0 - 4 * nx);
      ctx.save();
      ctx.strokeStyle = PAL.emerald;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(L1.x, L1.y);
      ctx.lineTo(L2.x, L2.y);
      ctx.stroke();
      ctx.restore();

      const P = toS(px0, py0);
      const Ntip = toS(px0 + nx * 1.4, py0 + ny * 1.4);
      drawArrow(ctx, P.x, P.y, Ntip.x, Ntip.y, PAL.violet, 2.4);
      ctx.fillStyle = PAL.violet;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('n₀', Ntip.x + 6, Ntip.y - 4);

      const qx = values.qx ?? 2.0;
      const qy = values.qy ?? 2.2;
      const Q = toS(qx, qy);

      const dSigned = (qx - px0) * nx + (qy - py0) * ny;
      const F = toS(qx - dSigned * nx, qy - dSigned * ny);

      // Vector P -> Q
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = PAL.muted;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(P.x, P.y);
      ctx.lineTo(Q.x, Q.y);
      ctx.stroke();
      ctx.restore();

      // Perpendicular drop Q -> F
      const colD = dSigned >= 0 ? PAL.orange : PAL.rose;
      ctx.strokeStyle = colD;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(Q.x, Q.y);
      ctx.lineTo(F.x, F.y);
      ctx.stroke();

      ctx.fillStyle = colD;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(`d=${Math.abs(dSigned).toFixed(2)}`, (Q.x + F.x) / 2 + 8, (Q.y + F.y) / 2);

      // Point P on plane
      ctx.beginPath();
      ctx.arc(P.x, P.y, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = PAL.emerald;
      ctx.fill();
      ctx.fillText('P ∈ E', P.x - 36, P.y + 14);

      drawHandle(ctx, Q.x, Q.y, PAL.blue, 'Q', activeHandle === 'Q', 10, -10);
    },
    pickHandle: () => 'Q',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => {
      const scale = Math.min(w, h) / 7;
      const cx = w * 0.42;
      const cy = h * 0.66;
      return {
        updates: {
          qx: Number(clamp((px - cx) / scale, -2.5, 3.5).toFixed(2)),
          qy: Number(clamp((cy - py) / scale, -1.5, 3.5).toFixed(2)),
        },
      };
    },
    getStatusReadout: (values) => {
      const d = (values.qx ?? 2.0) * 0.6 + ((values.qy ?? 2.2) - 0.5) * 0.8;
      return {
        text: Math.abs(d) < 0.08
          ? 'Punkt Q liegt direkt IN der Ebene E (d = 0)!'
          : `Lotabstand d = |n₀·(Q−P)| = ${Math.abs(d).toFixed(2)}`,
        accent: Math.abs(d) < 0.08 ? 'teal' : 'orange',
      };
    },
    getLiveFormula: (values) => {
      const d = Math.abs((values.qx ?? 2.0) * 0.6 + ((values.qy ?? 2.2) - 0.5) * 0.8);
      return `d(Q, E) = \\dfrac{|\\vec{n}\\cdot(\\vec{q} - \\vec{p})|}{\\|\\vec{n}\\|} = ${d.toFixed(2).replace('.', '{,}')}`;
    },
  },

  // =========================================================================
  // 3. MATRIXMULTIPLIKATION ALS VERKETTUNG (la-matrix-compose)
  // =========================================================================
  'la-matrix-compose': {
    dragHint: 'Scherung k oder Drehwinkel θ verändern – vergleiche AB vs. BA!',
    render: ({ ctx, w, h, values }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 6.5;
      const cx = w * 0.5;
      const cy = h * 0.54;
      drawAxes(ctx, w, h, cx, cy, scale);

      const theta = values.theta ?? 1.57; // Rotation R
      const k = values.k ?? 1.0; // Shear S = [[1, k], [0, 1]]
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);

      // A = R(theta), B = S(k)
      // AB = R * S = [[cos, k*cos - sin], [sin, k*sin + cos]]
      // BA = S * R = [[cos + k*sin, -sin + k*cos], [sin, cos]]
      const drawQuad = (m11: number, m12: number, m21: number, m22: number, fill: string, stroke: string, lbl: string) => {
        const pt = (x: number, y: number) => ({
          x: cx + (m11 * x + m12 * y) * scale,
          y: cy - (m21 * x + m22 * y) * scale,
        });
        const p0 = pt(0, 0);
        const p1 = pt(1, 0);
        const p11 = pt(1, 1);
        const p2 = pt(0, 1);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineTo(p11.x, p11.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.fillStyle = stroke;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText(lbl, p11.x + 6, p11.y - 4);
      };

      // AB (first shear, then rotate) -> Blue
      drawQuad(cos, k * cos - sin, sin, k * sin + cos, PAL.blueSoft, PAL.blue, 'R·S');
      // BA (first rotate, then shear) -> Orange
      drawQuad(cos + k * sin, -sin + k * cos, sin, cos, PAL.orangeSoft, PAL.orange, 'S·R');
    },
    onDrag: (_px, _py, dx, dy, _w, _h, values): DragResult => ({
      updates: {
        k: Number(clamp((values.k ?? 1.0) + dx * 0.015, -2.0, 2.0).toFixed(2)),
        theta: Number(clamp((values.theta ?? 1.57) - dy * 0.015, 0, 3.14).toFixed(2)),
      },
    }),
    getStatusReadout: (values) => {
      const k = values.k ?? 1.0;
      const th = values.theta ?? 1.57;
      const comm = Math.abs(k) < 0.05 || Math.abs(Math.sin(th)) < 0.05;
      return {
        text: comm
          ? 'Trivialer Sonderfall: R·S = S·R'
          : 'Reihenfolge zählt! R·S (blau) ≠ S·R (orange)',
        accent: comm ? 'teal' : 'orange',
      };
    },
    getLiveFormula: (values) => {
      const k = (values.k ?? 1.0).toFixed(1).replace('.', '{,}');
      const deg = Math.round(((values.theta ?? 1.57) * 180) / Math.PI);
      return `R_{${deg}^\\circ}\\cdot S_{${k}} \\neq S_{${k}}\\cdot R_{${deg}^\\circ}`;
    },
  },

  // =========================================================================
  // 4. INVERSE MATRIX & KERN (la-inverse-kernel)
  // =========================================================================
  'la-inverse-kernel': {
    dragHint: 'Parameter b ziehen – bei b = 2 kollabiert det = 0 und ker(A) erscheint!',
    render: ({ ctx, w, h, values }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 7;
      const cx = w * 0.5;
      const cy = h * 0.54;
      drawAxes(ctx, w, h, cx, cy, scale);

      // Matrix A = [[2, b], [1, 1]] -> det(A) = 2 - b
      const a = 2;
      const c = 1;
      const b = values.b ?? 0.5;
      const d = 1;
      const det = a * d - b * c;
      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });

      const O = toS(0, 0);
      const V1 = toS(a, c);
      const V2 = toS(b, d);
      const SUM = toS(a + b, c + d);

      // Image parallelogram
      ctx.beginPath();
      ctx.moveTo(O.x, O.y);
      ctx.lineTo(V1.x, V1.y);
      ctx.lineTo(SUM.x, SUM.y);
      ctx.lineTo(V2.x, V2.y);
      ctx.closePath();
      ctx.fillStyle = Math.abs(det) < 0.1 ? PAL.roseSoft : PAL.blueSoft;
      ctx.fill();
      ctx.strokeStyle = Math.abs(det) < 0.1 ? PAL.rose : PAL.blue;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      drawArrow(ctx, O.x, O.y, V1.x, V1.y, PAL.blue, 2.6);
      drawArrow(ctx, O.x, O.y, V2.x, V2.y, PAL.emerald, 2.6);

      // If near singular (b ≈ 2): highlight 1D kernel line ker(A) = span{(1, -1)}
      if (Math.abs(det) < 0.15) {
        const K1 = toS(-2.5, 2.5);
        const K2 = toS(2.5, -2.5);
        ctx.save();
        ctx.strokeStyle = PAL.rose;
        ctx.lineWidth = 3;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(K1.x, K1.y);
        ctx.lineTo(K2.x, K2.y);
        ctx.stroke();
        ctx.fillStyle = PAL.rose;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('ker(A): A·x = 0', K2.x - 95, K2.y - 8);
        ctx.restore();
      }
    },
    onDrag: (px, _py, _dx, _dy, w, h): DragResult => {
      const scale = Math.min(w, h) / 7;
      const cx = w * 0.5;
      const raw = clamp((px - cx) / scale, -1.5, 3.0);
      const snapped = Math.abs(raw - 2) < 0.16;
      return { updates: { b: snapped ? 2.0 : Number(raw.toFixed(2)) }, snapped };
    },
    getStatusReadout: (values) => {
      const b = values.b ?? 0.5;
      const det = 2 - b;
      if (Math.abs(det) < 0.12) {
        return { text: 'det = 0! rg(A) = 1, dim ker(A) = 1 → keine Inverse!', accent: 'rose' };
      }
      return { text: `det(A) = ${det.toFixed(2)} ≠ 0 → A⁻¹ existiert (rg = 2, ker = {0})`, accent: 'teal' };
    },
    getLiveFormula: (values) => {
      const b = values.b ?? 0.5;
      const det = 2 - b;
      const fmt = (n: number) => n.toFixed(1).replace('.', '{,}');
      if (Math.abs(det) < 0.12) {
        return `\\det(A) = 0 \\implies \\operatorname{rg}(A) + \\dim\\ker(A) = 1 + 1 = 2`;
      }
      return `A^{-1} = \\dfrac{1}{${fmt(det)}}\\begin{pmatrix} 1 & -${fmt(b)} \\\\ -1 & 2 \\end{pmatrix}`;
    },
  },

  // =========================================================================
  // 5. EIGENWERTE & EIGENVEKTOREN (la-eigen-directions)
  // =========================================================================
  'la-eigen-directions': {
    dragHint: 'Testvektor v auf dem Kreis drehen – finde die Eigenrichtungen!',
    render: ({ ctx, w, h, values, activeHandle }: SceneRenderContext) => {
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.5;
      const cy = h * 0.52;
      drawAxes(ctx, w, h, cx, cy, scale);

      // Symmetric-ish matrix A = [[2, 1], [1, 2]] -> eigenvalues λ1 = 3 along (1,1), λ2 = 1 along (1,-1)
      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });
      const O = toS(0, 0);

      // Unit circle guide
      ctx.beginPath();
      ctx.arc(cx, cy, scale, 0, Math.PI * 2);
      ctx.strokeStyle = PAL.dim;
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Eigen-axes faint guidelines
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(5, 150, 105, 0.35)';
      ctx.lineWidth = 1.3;
      const e1a = toS(-3, -3);
      const e1b = toS(3, 3);
      ctx.beginPath();
      ctx.moveTo(e1a.x, e1a.y);
      ctx.lineTo(e1b.x, e1b.y);
      ctx.stroke();
      const e2a = toS(-3, 3);
      const e2b = toS(3, -3);
      ctx.beginPath();
      ctx.moveTo(e2a.x, e2a.y);
      ctx.lineTo(e2b.x, e2b.y);
      ctx.stroke();
      ctx.restore();

      const ang = values.ang ?? 0.35;
      const vx = Math.cos(ang);
      const vy = Math.sin(ang);
      const avx = 2 * vx + 1 * vy;
      const avy = 1 * vx + 2 * vy;

      // Cross product checks collinearity (v || Av)
      const cross = Math.abs(vx * avy - vy * avx);
      const isEigen = cross < 0.08;

      const V = toS(vx, vy);
      const AV = toS(avx, avy);

      drawArrow(ctx, O.x, O.y, AV.x, AV.y, isEigen ? PAL.emerald : PAL.orange, 2.8);
      drawArrow(ctx, O.x, O.y, V.x, V.y, isEigen ? PAL.emerald : PAL.blue, 2.6);

      ctx.fillStyle = isEigen ? PAL.emerald : PAL.orange;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(isEigen ? 'A·v = λ·v ✓' : 'A·v', AV.x + 8, AV.y - 6);

      drawHandle(ctx, V.x, V.y, isEigen ? PAL.emerald : PAL.blue, 'v', activeHandle === 'v', 10, 14);
    },
    pickHandle: () => 'v',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => {
      const cx = w * 0.5;
      const cy = h * 0.52;
      let ang = Math.atan2(cy - py, px - cx);
      // Snap gently to eigen-angles: pi/4, 3pi/4, -3pi/4, -pi/4
      const targets = [Math.PI / 4, (3 * Math.PI) / 4, -Math.PI / 4, (-3 * Math.PI) / 4];
      let snapped = false;
      for (const t of targets) {
        if (Math.abs(ang - t) < 0.12) {
          ang = t;
          snapped = true;
          break;
        }
      }
      return { updates: { ang: Number(ang.toFixed(2)) }, snapped };
    },
    getStatusReadout: (values) => {
      const ang = values.ang ?? 0.35;
      const vx = Math.cos(ang);
      const vy = Math.sin(ang);
      const avx = 2 * vx + vy;
      const avy = vx + 2 * vy;
      const cross = Math.abs(vx * avy - vy * avx);
      if (cross < 0.08) {
        const lambda = vx * avx + vy * avy;
        return { text: `Eigenrichtung getroffen! A·v = ${lambda.toFixed(1)}·v`, accent: 'teal' };
      }
      return { text: 'v wird noch verdreht – drehe auf 45° oder 135°!', accent: 'orange' };
    },
    getLiveFormula: (values) => {
      const ang = values.ang ?? 0.35;
      const vx = Math.cos(ang);
      const vy = Math.sin(ang);
      const avx = 2 * vx + vy;
      const avy = vx + 2 * vy;
      const cross = Math.abs(vx * avy - vy * avx);
      if (cross < 0.08) {
        const lam = (vx * avx + vy * avy).toFixed(1).replace('.', '{,}');
        return `A\\vec{v} = ${lam}\\cdot\\vec{v} \\quad (\\text{Eigenvektor!})`;
      }
      return `A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}, \\quad \\det(A - \\lambda I) = (2-\\lambda)^2 - 1 = 0`;
    },
  },
};
