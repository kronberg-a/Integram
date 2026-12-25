import type { DragResult, SceneDefinition, SceneRenderContext } from './scenes';

const PAL = {
  grid: '#eef0f4',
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
  amber: '#d97706',
  amberSoft: 'rgba(217, 119, 6, 0.20)',
};

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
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

function projectToLine(
  P: { x: number; y: number },
  A: { x: number; y: number },
  B: { x: number; y: number }
) {
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const l2 = dx * dx + dy * dy || 1;
  const t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / l2;
  return { x: A.x + t * dx, y: A.y + t * dy };
}

function intersectRays(
  p1: { x: number; y: number },
  ang1: number,
  p2: { x: number; y: number },
  ang2: number
) {
  const d1x = Math.cos(ang1);
  const d1y = Math.sin(ang1);
  const d2x = Math.cos(ang2);
  const d2y = Math.sin(ang2);
  const det = d1x * (-d2y) - d1y * (-d2x);
  if (Math.abs(det) < 1e-6) return { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const rx = p2.x - p1.x;
  const ry = p2.y - p1.y;
  const t = (rx * (-d2y) - ry * (-d2x)) / det;
  return { x: p1.x + t * d1x, y: p1.y + t * d1y };
}

function angleDiffCCW(a: number, b: number): number {
  let d = (b - a) % (Math.PI * 2);
  if (d < 0) d += Math.PI * 2;
  return d;
}

export const GEO_WAVE3_SCENES: Record<
  'geo-stewart-cevian' | 'geo-simson-line' | 'geo-pick-lattice' | 'geo-morley-trisectors',
  SceneDefinition
> = {
  // =========================================================================
  // 1. SATZ VON STEWART (geo-stewart-cevian)
  // =========================================================================
  'geo-stewart-cevian': {
    dragHint: 'Fußpunkt D auf der Grundseite BC ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const A = { x: w * 0.36, y: h * 0.16 };
      const B = { x: w * 0.12, y: h * 0.80 };
      const C = { x: w * 0.88, y: h * 0.80 };
      const t = clamp(values.t ?? 0.42, 0.12, 0.88);
      const D = { x: B.x + t * (C.x - B.x), y: B.y };

      // Stage highlights: left & right sub-triangles
      if (stage >= 0) {
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.lineTo(D.x, D.y);
        ctx.closePath();
        ctx.fillStyle = PAL.blueSoft;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(D.x, D.y);
        ctx.lineTo(C.x, C.y);
        ctx.closePath();
        ctx.fillStyle = PAL.emeraldSoft;
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.lineTo(C.x, C.y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
        ctx.fill();
      }

      // Sides c = AB (blue), b = AC (emerald), m = BD, n = DC
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = PAL.blue;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.stroke();

      ctx.strokeStyle = PAL.emerald;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(C.x, C.y);
      ctx.stroke();

      ctx.strokeStyle = PAL.ink;
      ctx.beginPath();
      ctx.moveTo(B.x, B.y);
      ctx.lineTo(C.x, C.y);
      ctx.stroke();

      // Cevian d = AD (orange)
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(D.x, D.y);
      ctx.stroke();

      // Angle arcs theta & 180-theta at D
      const angDA = Math.atan2(A.y - D.y, A.x - D.x);
      ctx.save();
      ctx.beginPath();
      ctx.arc(D.x, D.y, 20, angDA, 0);
      ctx.strokeStyle = PAL.emerald;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(D.x, D.y, 16, Math.PI, angDA);
      ctx.strokeStyle = PAL.blue;
      ctx.stroke();
      ctx.restore();

      // Labels
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = PAL.blue;
      ctx.fillText('c', (A.x + B.x) / 2 - 14, (A.y + B.y) / 2);
      ctx.fillStyle = PAL.emerald;
      ctx.fillText('b', (A.x + C.x) / 2 + 8, (A.y + C.y) / 2);
      ctx.fillStyle = PAL.orange;
      ctx.fillText('d', (A.x + D.x) / 2 + 6, (A.y + D.y) / 2);
      ctx.fillStyle = PAL.ink;
      ctx.fillText('m', (B.x + D.x) / 2 - 4, B.y + 16);
      ctx.fillText('n', (D.x + C.x) / 2 - 4, B.y + 16);
      ctx.fillText('A', A.x - 4, A.y - 8);
      ctx.fillText('B', B.x - 13, B.y + 4);
      ctx.fillText('C', C.x + 6, C.y + 4);

      drawHandle(ctx, D.x, D.y, PAL.orange, 'D', activeHandle === 'D', -4, 18);
    },
    pickHandle: () => 'D',
    onDrag: (px, _py, _dx, _dy, w): DragResult => {
      const bx = w * 0.12;
      const cx = w * 0.88;
      const raw = clamp((px - bx) / (cx - bx), 0.12, 0.88);
      const snapped = Math.abs(raw - 0.5) < 0.04;
      return { updates: { t: snapped ? 0.5 : Number(raw.toFixed(2)) }, snapped };
    },
    getStatusReadout: (values) => {
      const t = clamp(values.t ?? 0.42, 0.12, 0.88);
      return {
        text: Math.abs(t - 0.5) < 0.02
          ? 'Mitte m = n (Apollonios-Spezialfall!): b²+c² = 2d² + ½a²'
          : `m = ${(t * 10).toFixed(1)}, n = ${((1 - t) * 10).toFixed(1)} → b²m + c²n = a(d² + mn) ✓`,
        accent: 'teal',
      };
    },
    getLiveFormula: () => `b^2 m + c^2 n = a\\cdot(d^2 + m\\cdot n)`,
  },

  // =========================================================================
  // 2. SIMSON-GERADE (geo-simson-line)
  // =========================================================================
  'geo-simson-line': {
    dragHint: 'Punkt P entlang des Umkreises ziehen – X, Y, Z bleiben kollinear!',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const r = Math.min(w, h) * 0.36;
      const cx = w * 0.5;
      const cy = h * 0.52;
      const stage = Number(params.stage ?? -1);
      const offScale = Number(params.offCircleScale ?? 1);

      const pt = (ang: number, rad = r) => ({
        x: cx + rad * Math.cos(ang),
        y: cy - rad * Math.sin(ang),
      });
      const A = pt(1.95);
      const B = pt(3.65);
      const C = pt(5.85);
      const angP = values.angP ?? 0.72;
      const P = pt(angP, r * offScale);

      // Circumcircle
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Extended triangle sides (faint)
      const drawExt = (p1: { x: number; y: number }, p2: { x: number; y: number }) => {
        ctx.save();
        ctx.setLineDash([3, 3]);
        ctx.strokeStyle = PAL.dim;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p1.x - (p2.x - p1.x) * 0.45, p1.y - (p2.y - p1.y) * 0.45);
        ctx.lineTo(p2.x + (p2.x - p1.x) * 0.45, p2.y + (p2.y - p1.y) * 0.45);
        ctx.stroke();
        ctx.restore();
      };
      drawExt(A, B);
      drawExt(B, C);
      drawExt(C, A);

      // Triangle ABC
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.lineTo(C.x, C.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Foot points X on BC, Y on CA, Z on AB
      const X = projectToLine(P, B, C);
      const Y = projectToLine(P, C, A);
      const Z = projectToLine(P, A, B);

      // Proof stage overlays for Simson-Gerade
      if (stage === 0) {
        // Two Thales circles: diameter PC (PXCY, blue) and diameter PB (PXBZ, orange)
        const mPC = { x: (P.x + C.x) / 2, y: (P.y + C.y) / 2 };
        const rPC = Math.hypot(P.x - C.x, P.y - C.y) / 2;
        const mPB = { x: (P.x + B.x) / 2, y: (P.y + B.y) / 2 };
        const rPB = Math.hypot(P.x - B.x, P.y - B.y) / 2;

        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = PAL.blue;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(mPC.x, mPC.y, rPC, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = PAL.orange;
        ctx.beginPath();
        ctx.arc(mPB.x, mPB.y, rPB, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (stage === 1) {
        // Highlight cyclic quad ABPC + chords PB, PC
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.lineTo(C.x, C.y);
        ctx.lineTo(P.x, P.y);
        ctx.closePath();
        ctx.fillStyle = PAL.violetSoft;
        ctx.fill();
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(P.x, P.y);
        ctx.lineTo(B.x, B.y);
        ctx.moveTo(P.x, P.y);
        ctx.lineTo(C.x, C.y);
        ctx.stroke();
        ctx.restore();
      } else if (stage === 2) {
        // Highlight vertical-angle alignment around X
        ctx.save();
        ctx.beginPath();
        ctx.arc(X.x, X.y, 16, 0, Math.PI * 2);
        ctx.fillStyle = PAL.emeraldSoft;
        ctx.fill();
        ctx.strokeStyle = PAL.emerald;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.restore();
      }

      // Perpendiculars from P
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = PAL.blue;
      ctx.lineWidth = 1.4;
      for (const F of [X, Y, Z]) {
        ctx.beginPath();
        ctx.moveTo(P.x, P.y);
        ctx.lineTo(F.x, F.y);
        ctx.stroke();
      }
      ctx.restore();

      // Simson line (or bent triangle when off circle)
      const onCircle = Math.abs(offScale - 1) < 0.02;
      ctx.save();
      ctx.strokeStyle = onCircle ? PAL.emerald : PAL.rose;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(X.x, X.y);
      ctx.lineTo(Y.x, Y.y);
      ctx.lineTo(Z.x, Z.y);
      if (!onCircle) ctx.closePath();
      ctx.stroke();
      ctx.restore();

      for (const [F, lbl] of [[X, 'X'], [Y, 'Y'], [Z, 'Z']] as const) {
        ctx.beginPath();
        ctx.arc(F.x, F.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = onCircle ? PAL.emerald : PAL.rose;
        ctx.fill();
        ctx.fillStyle = PAL.ink;
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText(lbl, F.x + 6, F.y - 5);
      }

      ctx.fillStyle = PAL.ink;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('A', A.x - 4, A.y - 8);
      ctx.fillText('B', B.x - 14, B.y + 8);
      ctx.fillText('C', C.x + 7, C.y + 8);

      drawHandle(ctx, P.x, P.y, onCircle ? PAL.violet : PAL.rose, 'P', activeHandle === 'P', 10, -8);
    },
    pickHandle: () => 'P',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => {
      const cx = w * 0.5;
      const cy = h * 0.52;
      let ang = Math.atan2(cy - py, px - cx);
      if (ang < 0) ang += Math.PI * 2;
      return { updates: { angP: Number(ang.toFixed(2)) } };
    },
    getStatusReadout: (_values, params) => {
      const onCircle = Math.abs(Number(params.offCircleScale ?? 1) - 1) < 0.02;
      return {
        text: onCircle
          ? 'P ∈ Umkreis → Lotfußpunkte X, Y, Z liegen exakt auf einer Geraden!'
          : 'P außerhalb des Umkreises → X, Y, Z bilden ein Dreieck (Fläche > 0)!',
        accent: onCircle ? 'teal' : 'rose',
      };
    },
    getLiveFormula: (_values, params) => {
      const onCircle = Math.abs(Number(params.offCircleScale ?? 1) - 1) < 0.02;
      return onCircle
        ? `P \\in \\text{Umkreis} \\iff X, Y, Z \\text{ kollinear (Simson-Gerade)}`
        : `P \\notin \\text{Umkreis} \\implies A_{\\triangle XYZ} > 0`;
    },
  },

  // =========================================================================
  // 3. SATZ VON PICK (geo-pick-lattice)
  // =========================================================================
  'geo-pick-lattice': {
    dragHint: 'Obere Ecke P auf Gitterpunkte ziehen – I und B werden live gezählt!',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const cols = 7;
      const rows = 5;
      const padX = 28;
      const padY = 24;
      const step = Math.min((w - 2 * padX) / (cols - 1), (h - 2 * padY) / (rows - 1));
      const ox = (w - step * (cols - 1)) / 2;
      const oy = h - (h - step * (rows - 1)) / 2;
      const toS = (gx: number, gy: number) => ({ x: ox + gx * step, y: oy - gy * step });

      // Polygon vertices on integer lattice: (0,0), (5,0), (px, py), (1,3)
      const px = Math.round(clamp(values.px ?? 4, 2, 6));
      const py = Math.round(clamp(values.py ?? 4, 2, 4));
      const poly = [
        { x: 0, y: 0 },
        { x: 5, y: 0 },
        { x: px, y: py },
        { x: 1, y: 3 },
      ];

      // Draw polygon fill
      if (stage === 0) {
        // Split along diagonal (1,3) -> (5,0) into G1 (blue) and G2 (emerald)
        const s0 = toS(0, 0), s1 = toS(5, 0), s2 = toS(px, py), s3 = toS(1, 3);
        ctx.beginPath();
        ctx.moveTo(s0.x, s0.y);
        ctx.lineTo(s1.x, s1.y);
        ctx.lineTo(s3.x, s3.y);
        ctx.closePath();
        ctx.fillStyle = PAL.blueSoft;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(s2.x, s2.y);
        ctx.lineTo(s3.x, s3.y);
        ctx.closePath();
        ctx.fillStyle = PAL.emeraldSoft;
        ctx.fill();

        ctx.save();
        ctx.setLineDash([5, 3]);
        ctx.strokeStyle = PAL.orange;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(s1.x, s1.y);
        ctx.lineTo(s3.x, s3.y);
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.beginPath();
        poly.forEach((v, idx) => {
          const s = toS(v.x, v.y);
          if (idx === 0) ctx.moveTo(s.x, s.y);
          else ctx.lineTo(s.x, s.y);
        });
        ctx.closePath();
        ctx.fillStyle = PAL.emeraldSoft;
        ctx.fill();
      }
      ctx.beginPath();
      poly.forEach((v, idx) => {
        const s = toS(v.x, v.y);
        if (idx === 0) ctx.moveTo(s.x, s.y);
        else ctx.lineTo(s.x, s.y);
      });
      ctx.closePath();
      ctx.strokeStyle = PAL.emerald;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // Stage 1: highlight one elementary triangle (I=0, B=3, Area=1/2)
      if (stage === 1) {
        const e0 = toS(1, 1), e1 = toS(2, 1), e2 = toS(1, 2);
        ctx.beginPath();
        ctx.moveTo(e0.x, e0.y);
        ctx.lineTo(e1.x, e1.y);
        ctx.lineTo(e2.x, e2.y);
        ctx.closePath();
        ctx.fillStyle = PAL.violetSoft;
        ctx.fill();
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 2.2;
        ctx.stroke();
      } else if (stage === 2) {
        // Stage 2: triangulation fan from (1,1) to polygon vertices
        const hub = toS(1, 1);
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 1.3;
        for (const v of poly) {
          const s = toS(v.x, v.y);
          ctx.beginPath();
          ctx.moveTo(hub.x, hub.y);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Helper: point on segment / inside polygon
      const onSeg = (p: { x: number; y: number }, a: { x: number; y: number }, b: { x: number; y: number }) => {
        const cross = (b.x - a.x) * (p.y - a.y) - (b.y - a.y) * (p.x - a.x);
        if (cross !== 0) return false;
        return (
          p.x >= Math.min(a.x, b.x) &&
          p.x <= Math.max(a.x, b.x) &&
          p.y >= Math.min(a.y, b.y) &&
          p.y <= Math.max(a.y, b.y)
        );
      };
      const isBoundary = (x: number, y: number) =>
        poly.some((a, i) => onSeg({ x, y }, a, poly[(i + 1) % poly.length]));
      const isInside = (x: number, y: number) => {
        if (isBoundary(x, y)) return false;
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const xi = poly[i].x, yi = poly[i].y;
          const xj = poly[j].x, yj = poly[j].y;
          const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
          if (intersect) inside = !inside;
        }
        return inside;
      };

      // Draw all lattice dots
      for (let gx = 0; gx < cols; gx++) {
        for (let gy = 0; gy < rows; gy++) {
          const s = toS(gx, gy);
          const bnd = isBoundary(gx, gy);
          const ins = isInside(gx, gy);
          ctx.beginPath();
          ctx.arc(s.x, s.y, bnd || ins ? 5 : 2.5, 0, Math.PI * 2);
          ctx.fillStyle = bnd ? PAL.blue : ins ? PAL.emerald : '#cbd5e1';
          ctx.fill();
        }
      }

      const P = toS(px, py);
      drawHandle(ctx, P.x, P.y, PAL.orange, 'P', activeHandle === 'P', 10, -8);
    },
    pickHandle: () => 'P',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => {
      const cols = 7;
      const rows = 5;
      const padX = 28;
      const padY = 24;
      const step = Math.min((w - 2 * padX) / (cols - 1), (h - 2 * padY) / (rows - 1));
      const ox = (w - step * (cols - 1)) / 2;
      const oy = h - (h - step * (rows - 1)) / 2;
      const gx = Math.round(clamp((px - ox) / step, 2, 6));
      const gy = Math.round(clamp((oy - py) / step, 2, 4));
      return { updates: { px: gx, py: gy }, snapped: true };
    },
    getStatusReadout: (values) => {
      const px = Math.round(clamp(values.px ?? 4, 2, 6));
      const py = Math.round(clamp(values.py ?? 4, 2, 4));
      const poly = [{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: px, y: py }, { x: 1, y: 3 }];
      let area2 = 0;
      let B = 0;
      const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i];
        const b = poly[(i + 1) % poly.length];
        area2 += a.x * b.y - b.x * a.y;
        B += gcd(b.x - a.x, b.y - a.y);
      }
      const A = Math.abs(area2) / 2;
      const I = Math.round(A - B / 2 + 1);
      return { text: `Innen I = ${I}, Rand B = ${B} → Fläche A = ${A.toFixed(1)}`, accent: 'teal' };
    },
    getLiveFormula: (values) => {
      const px = Math.round(clamp(values.px ?? 4, 2, 6));
      const py = Math.round(clamp(values.py ?? 4, 2, 4));
      const poly = [{ x: 0, y: 0 }, { x: 5, y: 0 }, { x: px, y: py }, { x: 1, y: 3 }];
      let area2 = 0;
      let B = 0;
      const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));
      for (let i = 0; i < poly.length; i++) {
        const a = poly[i];
        const b = poly[(i + 1) % poly.length];
        area2 += a.x * b.y - b.x * a.y;
        B += gcd(b.x - a.x, b.y - a.y);
      }
      const A = Math.abs(area2) / 2;
      const I = Math.round(A - B / 2 + 1);
      return `A = I + \\dfrac{B}{2} - 1 = ${I} + \\dfrac{${B}}{2} - 1 = ${A.toFixed(1).replace('.', '{,}')}`;
    },
  },

  // =========================================================================
  // 4. SATZ VON MORLEY (geo-morley-trisectors)
  // =========================================================================
  'geo-morley-trisectors': {
    dragHint: 'Ecke A frei ziehen – das innere Morley-Dreieck bleibt immer gleichseitig!',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const B = { x: w * 0.14, y: h * 0.82 };
      const C = { x: w * 0.86, y: h * 0.80 };
      const A = {
        x: w * clamp(values.ax ?? 0.34, 0.16, 0.82),
        y: h * clamp(values.ay ?? 0.16, 0.12, 0.52),
      };

      // Angles in screen coords (Y down): A -> B, A -> C etc.
      const angAB = Math.atan2(B.y - A.y, B.x - A.x);
      const angAC = Math.atan2(C.y - A.y, C.x - A.x);
      const angBC = Math.atan2(C.y - B.y, C.x - B.x);
      const angBA = Math.atan2(A.y - B.y, A.x - B.x);
      const angCA = Math.atan2(A.y - C.y, A.x - C.x);
      const angCB = Math.atan2(B.y - C.y, B.x - C.x);

      // Compute interior CCW angles carefully (in screen coords B->A is CW from B->C)
      const alpha = Math.min(angleDiffCCW(angAC, angAB), angleDiffCCW(angAB, angAC));
      const beta = Math.min(angleDiffCCW(angBA, angBC), angleDiffCCW(angBC, angBA));
      const gamma = Math.min(angleDiffCCW(angCB, angCA), angleDiffCCW(angCA, angCB));

      const dirA1 = angleDiffCCW(angAC, angAB) < Math.PI ? angAC + alpha / 3 : angAC - alpha / 3;
      const dirA2 = angleDiffCCW(angAC, angAB) < Math.PI ? angAC + (2 * alpha) / 3 : angAC - (2 * alpha) / 3;

      const dirB1 = angleDiffCCW(angBA, angBC) < Math.PI ? angBA + beta / 3 : angBA - beta / 3;
      const dirB2 = angleDiffCCW(angBA, angBC) < Math.PI ? angBA + (2 * beta) / 3 : angBA - (2 * beta) / 3;

      const dirC1 = angleDiffCCW(angCB, angCA) < Math.PI ? angCB + gamma / 3 : angCB - gamma / 3;
      const dirC2 = angleDiffCCW(angCB, angCA) < Math.PI ? angCB + (2 * gamma) / 3 : angCB - (2 * gamma) / 3;

      // Adjacent trisector intersections P (near BC), Q (near CA), R (near AB)
      const P = intersectRays(B, dirB2, C, dirC1);
      const Q = intersectRays(C, dirC2, A, dirA1);
      const R = intersectRays(A, dirA2, B, dirB1);

      // Main triangle
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.lineTo(C.x, C.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
      ctx.fill();

      // Conway puzzle pieces overlays in proof stages 1 & 2
      if (stage >= 1) {
        // 3 wing triangles attached to sides of PQR: AQR (blue), BRP (emerald), CPQ (orange)
        const wings = [
          { p1: A, p2: Q, p3: R, fill: PAL.blueSoft },
          { p1: B, p2: R, p3: P, fill: PAL.emeraldSoft },
          { p1: C, p2: P, p3: Q, fill: PAL.orangeSoft },
        ];
        for (const wTri of wings) {
          ctx.beginPath();
          ctx.moveTo(wTri.p1.x, wTri.p1.y);
          ctx.lineTo(wTri.p2.x, wTri.p2.y);
          ctx.lineTo(wTri.p3.x, wTri.p3.y);
          ctx.closePath();
          ctx.fillStyle = wTri.fill;
          ctx.fill();
        }
      }
      if (stage >= 2) {
        // 3 corner triangles completing △ABC: ARB, BPC, CQA
        const corners = [
          { p1: A, p2: R, p3: B, fill: PAL.violetSoft },
          { p1: B, p2: P, p3: C, fill: PAL.roseSoft },
          { p1: C, p2: Q, p3: A, fill: PAL.violetSoft },
        ];
        for (const cTri of corners) {
          ctx.beginPath();
          ctx.moveTo(cTri.p1.x, cTri.p1.y);
          ctx.lineTo(cTri.p2.x, cTri.p2.y);
          ctx.lineTo(cTri.p3.x, cTri.p3.y);
          ctx.closePath();
          ctx.fillStyle = cTri.fill;
          ctx.fill();
        }
      }

      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.lineTo(C.x, C.y);
      ctx.closePath();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Stage 0: Highlight trisected angle arcs at A, B, C
      if (stage === 0) {
        ctx.save();
        ctx.lineWidth = 2;
        ctx.strokeStyle = PAL.blue;
        ctx.beginPath();
        ctx.arc(A.x, A.y, 24, Math.min(angAC, angAB), Math.max(angAC, angAB));
        ctx.stroke();
        ctx.strokeStyle = PAL.emerald;
        ctx.beginPath();
        ctx.arc(B.x, B.y, 24, Math.min(angBA, angBC), Math.max(angBA, angBC));
        ctx.stroke();
        ctx.strokeStyle = PAL.orange;
        ctx.beginPath();
        ctx.arc(C.x, C.y, 24, Math.min(angCB, angCA), Math.max(angCB, angCA));
        ctx.stroke();
        ctx.restore();
      }

      // Draw 6 trisector segments
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 1.3;
      const rays = [
        [A, Q, PAL.blue],
        [A, R, PAL.blue],
        [B, R, PAL.emerald],
        [B, P, PAL.emerald],
        [C, P, PAL.orange],
        [C, Q, PAL.orange],
      ] as const;
      for (const [s, e, col] of rays) {
        ctx.strokeStyle = col;
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(e.x, e.y);
        ctx.stroke();
      }
      ctx.restore();

      // Golden equilateral Morley triangle PQR
      ctx.beginPath();
      ctx.moveTo(P.x, P.y);
      ctx.lineTo(Q.x, Q.y);
      ctx.lineTo(R.x, R.y);
      ctx.closePath();
      ctx.fillStyle = PAL.amberSoft;
      ctx.fill();
      ctx.strokeStyle = PAL.amber;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      for (const pt of [P, Q, R]) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = PAL.amber;
        ctx.fill();
      }

      ctx.fillStyle = PAL.ink;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('B', B.x - 13, B.y + 4);
      ctx.fillText('C', C.x + 6, C.y + 4);
      drawHandle(ctx, A.x, A.y, PAL.violet, 'A', activeHandle === 'A', 9, -9);
    },
    pickHandle: () => 'A',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => ({
      updates: {
        ax: Number(clamp(px / w, 0.16, 0.82).toFixed(2)),
        ay: Number(clamp(py / h, 0.12, 0.52).toFixed(2)),
      },
    }),
    getStatusReadout: () => ({
      text: 'Morley-Dreieck △PQR ist IMMER perfekt gleichseitig (60° · 60° · 60°)!',
      accent: 'orange',
    }),
    getLiveFormula: () => `\\overline{PQ} = \\overline{QR} = \\overline{RP} = 8 R\\sin\\!\\dfrac{\\alpha}{3}\\sin\\!\\dfrac{\\beta}{3}\\sin\\!\\dfrac{\\gamma}{3}`,
  },
};
