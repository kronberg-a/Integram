import type { DragResult, SceneDefinition, SceneRenderContext } from './scenes';

const PAL = {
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
  amberSoft: 'rgba(217, 119, 6, 0.18)',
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

function intersectLines(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  p3: { x: number; y: number },
  p4: { x: number; y: number }
) {
  const den = (p1.x - p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x - p4.x);
  if (Math.abs(den) < 1e-6) return { x: (p3.x + p4.x) / 2, y: (p3.y + p4.y) / 2 };
  const numX =
    (p1.x * p2.y - p1.y * p2.x) * (p3.x - p4.x) - (p1.x - p2.x) * (p3.x * p4.y - p3.y * p4.x);
  const numY =
    (p1.x * p2.y - p1.y * p2.x) * (p3.y - p4.y) - (p1.y - p2.y) * (p3.x * p4.y - p3.y * p4.x);
  return { x: numX / den, y: numY / den };
}

function outerEquilateralCenter(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  ccwSign: number
) {
  const mx = (p1.x + p2.x) / 2;
  const my = (p1.y + p2.y) / 2;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  // Normal pointing outward
  const nx = dy * ccwSign;
  const ny = -dx * ccwSign;
  const apex = { x: mx + nx * (Math.sqrt(3) / 2), y: my + ny * (Math.sqrt(3) / 2) };
  const center = { x: mx + nx * (Math.sqrt(3) / 6), y: my + ny * (Math.sqrt(3) / 6) };
  return { apex, center };
}

function circumcenter(
  A: { x: number; y: number },
  B: { x: number; y: number },
  C: { x: number; y: number }
) {
  const d = 2 * (A.x * (B.y - C.y) + B.x * (C.y - A.y) + C.x * (A.y - B.y));
  if (Math.abs(d) < 1e-6) return { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
  const a2 = A.x * A.x + A.y * A.y;
  const b2 = B.x * B.x + B.y * B.y;
  const c2 = C.x * C.x + C.y * C.y;
  return {
    x: (a2 * (B.y - C.y) + b2 * (C.y - A.y) + c2 * (A.y - B.y)) / d,
    y: (a2 * (C.x - B.x) + b2 * (A.x - C.x) + c2 * (B.x - A.x)) / d,
  };
}

export const GEO_WAVE2_SCENES: Record<
  'geo-menelaus-line' | 'geo-napoleon-triangles' | 'geo-power-of-point' | 'geo-euler-line',
  SceneDefinition
> = {
  // =========================================================================
  // 1. SATZ VON MENELAOS (geo-menelaus-line)
  // =========================================================================
  'geo-menelaus-line': {
    dragHint: 'Schnittpunkte F (blau) oder E (grün) ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const A = { x: w * 0.34, y: h * 0.14 };
      const B = { x: w * 0.12, y: h * 0.80 };
      const C = { x: w * 0.62, y: h * 0.80 };

      const tF = clamp(values.tF ?? 0.38, 0.15, 0.72);
      const tE = clamp(values.tE ?? 0.64, 0.25, 0.85);
      const F = { x: A.x + tF * (B.x - A.x), y: A.y + tF * (B.y - A.y) };
      const E = { x: A.x + tE * (C.x - A.x), y: A.y + tE * (C.y - A.y) };
      const D = intersectLines(F, E, B, C);

      // Extended baseline BC -> D
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = PAL.muted;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(B.x, B.y);
      ctx.lineTo(Math.min(w - 10, Math.max(C.x + 25, D.x + 12)), B.y);
      ctx.stroke();
      ctx.restore();

      // Triangle ABC
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.lineTo(C.x, C.y);
      ctx.closePath();
      ctx.fillStyle = 'rgba(241, 245, 249, 0.6)';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Proof stage: auxiliary line through C parallel to AB intersecting line FE at K
      if (stage >= 0) {
        const C2 = { x: C.x + (B.x - A.x), y: C.y + (B.y - A.y) };
        const K = intersectLines(C, C2, F, E);
        ctx.save();
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 3]);
        ctx.beginPath();
        ctx.moveTo(C.x, C.y);
        ctx.lineTo(K.x, K.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(K.x, K.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = PAL.violet;
        ctx.fill();
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('K', K.x + 6, K.y - 5);
        ctx.restore();
      }

      // Transversal line through F, E, D
      ctx.save();
      ctx.strokeStyle = PAL.rose;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(F.x - (E.x - F.x) * 0.25, F.y - (E.y - F.y) * 0.25);
      ctx.lineTo(D.x + (D.x - E.x) * 0.15, D.y + (D.y - E.y) * 0.15);
      ctx.stroke();
      ctx.restore();

      // External point D
      ctx.beginPath();
      ctx.arc(D.x, D.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = PAL.rose;
      ctx.fill();
      ctx.fillStyle = PAL.rose;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('D (außen)', D.x - 18, D.y + 16);

      // Vertices
      ctx.fillStyle = PAL.ink;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('A', A.x - 4, A.y - 8);
      ctx.fillText('B', B.x - 13, B.y + 4);
      ctx.fillText('C', C.x - 4, C.y + 15);

      drawHandle(ctx, F.x, F.y, PAL.blue, 'F', activeHandle === 'F', -16, -6);
      drawHandle(ctx, E.x, E.y, PAL.emerald, 'E', activeHandle === 'E', 10, -8);
    },
    pickHandle: (px, py, w, h, values) => {
      const A = { x: w * 0.34, y: h * 0.14 };
      const B = { x: w * 0.12, y: h * 0.80 };
      const C = { x: w * 0.62, y: h * 0.80 };
      const F = { x: A.x + (values.tF ?? 0.38) * (B.x - A.x), y: A.y + (values.tF ?? 0.38) * (B.y - A.y) };
      const E = { x: A.x + (values.tE ?? 0.64) * (C.x - A.x), y: A.y + (values.tE ?? 0.64) * (C.y - A.y) };
      return Math.hypot(px - F.x, py - F.y) <= Math.hypot(px - E.x, py - E.y) ? 'F' : 'E';
    },
    onDrag: (_px, py, _dx, _dy, _w, h, _values, _controls, activeHandle): DragResult => {
      const yA = h * 0.14;
      const yBC = h * 0.80;
      const t = clamp((py - yA) / (yBC - yA), 0.16, 0.84);
      const updates: Record<string, number> =
        activeHandle === 'F' ? { tF: Number(clamp(t, 0.16, 0.68).toFixed(2)) } : { tE: Number(clamp(t, 0.32, 0.84).toFixed(2)) };
      return { updates };
    },
    getStatusReadout: () => ({
      text: 'Gerichtetes Produkt = −1,00 (1 äußerer Schnittpunkt D)',
      accent: 'rose',
    }),
    getLiveFormula: (values) => {
      const tF = clamp(values.tF ?? 0.38, 0.15, 0.72);
      const tE = clamp(values.tE ?? 0.64, 0.25, 0.85);
      const r1 = tF / (1 - tF);
      const r3 = (1 - tE) / tE;
      const r2 = -1 / (r1 * r3);
      const fmt = (n: number) => n.toFixed(2).replace('.', '{,}');
      return `(${fmt(r1)})\\cdot(${fmt(r2)})\\cdot(${fmt(r3)}) = -1{,}00`;
    },
  },

  // =========================================================================
  // 2. SATZ VON NAPOLEON (geo-napoleon-triangles)
  // =========================================================================
  'geo-napoleon-triangles': {
    dragHint: 'Ecke A beliebig ziehen – das goldene Dreieck bleibt gleichseitig!',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const B = { x: w * 0.33, y: h * 0.63 };
      const C = { x: w * 0.67, y: h * 0.60 };
      const A = {
        x: w * clamp(values.ax ?? 0.44, 0.24, 0.74),
        y: h * clamp(values.ay ?? 0.34, 0.18, 0.52),
      };

      // Determine orientation sign in screen coords
      const orient = (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x) > 0 ? 1 : -1;
      const eq1 = outerEquilateralCenter(A, B, orient);
      const eq2 = outerEquilateralCenter(B, C, orient);
      const eq3 = outerEquilateralCenter(C, A, orient);

      // Draw 3 outer equilateral triangles
      const outers = [
        { p1: A, p2: B, apex: eq1.apex, center: eq1.center, fill: PAL.blueSoft, stroke: PAL.blue },
        { p1: B, p2: C, apex: eq2.apex, center: eq2.center, fill: PAL.emeraldSoft, stroke: PAL.emerald },
        { p1: C, p2: A, apex: eq3.apex, center: eq3.center, fill: PAL.orangeSoft, stroke: PAL.orange },
      ];
      for (const o of outers) {
        ctx.beginPath();
        ctx.moveTo(o.p1.x, o.p1.y);
        ctx.lineTo(o.p2.x, o.p2.y);
        ctx.lineTo(o.apex.x, o.apex.y);
        ctx.closePath();
        ctx.fillStyle = o.fill;
        ctx.fill();
        ctx.strokeStyle = o.stroke;
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Stage 1: connect center to vertices (30 deg rays)
        if (stage >= 1) {
          ctx.save();
          ctx.setLineDash([3, 3]);
          ctx.strokeStyle = PAL.dim;
          ctx.beginPath();
          ctx.moveTo(o.center.x, o.center.y);
          ctx.lineTo(o.p1.x, o.p1.y);
          ctx.moveTo(o.center.x, o.center.y);
          ctx.lineTo(o.p2.x, o.p2.y);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Base triangle ABC
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(B.x, B.y);
      ctx.lineTo(C.x, C.y);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2;
      ctx.stroke();

      // Napoleon triangle O1 O2 O3
      ctx.beginPath();
      ctx.moveTo(eq1.center.x, eq1.center.y);
      ctx.lineTo(eq2.center.x, eq2.center.y);
      ctx.lineTo(eq3.center.x, eq3.center.y);
      ctx.closePath();
      ctx.fillStyle = PAL.amberSoft;
      ctx.fill();
      ctx.strokeStyle = PAL.amber;
      ctx.lineWidth = 2.6;
      ctx.stroke();

      // Center dots O1, O2, O3
      for (const [c, lbl, ox, oy] of [
        [eq1.center, 'O₁', -18, -4],
        [eq2.center, 'O₂', -6, 15],
        [eq3.center, 'O₃', 8, -4],
      ] as const) {
        ctx.beginPath();
        ctx.arc(c.x, c.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = PAL.amber;
        ctx.fill();
        ctx.fillStyle = PAL.ink;
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText(lbl, c.x + ox, c.y + oy);
      }

      // Labels B, C and handle A
      ctx.fillStyle = PAL.ink;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('B', B.x - 12, B.y + 12);
      ctx.fillText('C', C.x + 6, C.y + 12);
      drawHandle(ctx, A.x, A.y, PAL.violet, 'A', activeHandle === 'A', 9, -9);
    },
    pickHandle: () => 'A',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => ({
      updates: {
        ax: Number(clamp(px / w, 0.24, 0.74).toFixed(2)),
        ay: Number(clamp(py / h, 0.18, 0.52).toFixed(2)),
      },
    }),
    getStatusReadout: () => ({
      text: 'Alle 3 Seiten von △O₁O₂O₃ sind exakt gleich lang (60°)!',
      accent: 'orange',
    }),
    getLiveFormula: () => `\\overline{O_1 O_2} = \\overline{O_2 O_3} = \\overline{O_3 O_1} \\quad (\\text{immer gleichseitig!})`,
  },

  // =========================================================================
  // 3. POTENZ EINES PUNKTES (geo-power-of-point)
  // =========================================================================
  'geo-power-of-point': {
    dragHint: 'Punkt P verschieben (innen oder außen!)',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const R = Math.min(w, h) * 0.34;
      const cx = w * 0.42;
      const cy = h * 0.52;
      const px = cx + clamp(values.px ?? 1.45, -1.65, 1.85) * R;
      const py = cy - clamp(values.py ?? 0.25, -1.0, 1.0) * R;
      const ang1 = values.ang ?? 0.35;
      const ang2 = ang1 - 0.62;

      // Circle
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
      ctx.fill();
      ctx.strokeStyle = PAL.ink;
      ctx.lineWidth = 2;
      ctx.stroke();

      const intersectRayCircle = (angle: number) => {
        const dx = Math.cos(angle);
        const dy = -Math.sin(angle);
        const fx = px - cx;
        const fy = py - cy;
        const b = 2 * (fx * dx + fy * dy);
        const c = fx * fx + fy * fy - R * R;
        const disc = b * b - 4 * c;
        if (disc < 0) return null;
        const sq = Math.sqrt(disc);
        const t1 = (-b - sq) / 2;
        const t2 = (-b + sq) / 2;
        return {
          A: { x: px + t1 * dx, y: py + t1 * dy },
          B: { x: px + t2 * dx, y: py + t2 * dy },
        };
      };

      const sec1 = intersectRayCircle(Math.atan2(cy - py, cx - px) + ang1 * 0.45);
      const sec2 = intersectRayCircle(Math.atan2(cy - py, cx - px) + ang2 * 0.45);

      // Similar triangles in proof stage
      if (stage >= 0 && sec1 && sec2) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sec1.A.x, sec1.A.y);
        ctx.lineTo(sec2.B.x, sec2.B.y);
        ctx.closePath();
        ctx.fillStyle = PAL.blueSoft;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sec2.A.x, sec2.A.y);
        ctx.lineTo(sec1.B.x, sec1.B.y);
        ctx.closePath();
        ctx.fillStyle = PAL.emeraldSoft;
        ctx.fill();
        ctx.restore();
      }

      if (sec1) {
        ctx.strokeStyle = PAL.blue;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sec1.B.x, sec1.B.y);
        ctx.moveTo(px, py);
        ctx.lineTo(sec1.A.x, sec1.A.y);
        ctx.stroke();
        for (const [pt, lbl] of [[sec1.A, 'A'], [sec1.B, 'B']] as const) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = PAL.blue;
          ctx.fill();
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillText(lbl, pt.x + 6, pt.y - 5);
        }
      }

      if (sec2) {
        ctx.strokeStyle = PAL.emerald;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sec2.B.x, sec2.B.y);
        ctx.moveTo(px, py);
        ctx.lineTo(sec2.A.x, sec2.A.y);
        ctx.stroke();
        for (const [pt, lbl] of [[sec2.A, 'C'], [sec2.B, 'D']] as const) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = PAL.emerald;
          ctx.fill();
          ctx.font = '700 10px "JetBrains Mono", monospace';
          ctx.fillText(lbl, pt.x + 6, pt.y + 12);
        }
      }

      // Center M
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = PAL.muted;
      ctx.fill();
      ctx.fillStyle = PAL.muted;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('M', cx - 12, cy + 4);

      drawHandle(ctx, px, py, PAL.orange, 'P', activeHandle === 'P', 10, -10);
    },
    pickHandle: () => 'P',
    onDrag: (px, py, _dx, _dy, w, h): DragResult => {
      const R = Math.min(w, h) * 0.34;
      const cx = w * 0.42;
      const cy = h * 0.52;
      return {
        updates: {
          px: Number(clamp((px - cx) / R, -1.65, 1.85).toFixed(2)),
          py: Number(clamp((cy - py) / R, -1.0, 1.0).toFixed(2)),
        },
      };
    },
    getStatusReadout: (values) => {
      const d2 = (values.px ?? 1.45) ** 2 + (values.py ?? 0.25) ** 2;
      const pow = d2 - 1;
      return {
        text: pow >= 0
          ? `P außen (Sekantensatz): PA·PB = d²−R² = ${pow.toFixed(2)}·R²`
          : `P innen (Sehnensatz): PA·PB = R²−d² = ${(-pow).toFixed(2)}·R²`,
        accent: pow >= 0 ? 'teal' : 'orange',
      };
    },
    getLiveFormula: (values) => {
      const d2 = (values.px ?? 1.45) ** 2 + (values.py ?? 0.25) ** 2;
      const absPow = Math.abs(d2 - 1).toFixed(2).replace('.', '{,}');
      return `PA\\cdot PB = PC\\cdot PD = |d^2 - R^2| = ${absPow}\\,R^2`;
    },
  },

  // =========================================================================
  // 4. EULER-GERADE & FEUERBACH-KREIS (geo-euler-line)
  // =========================================================================
  'geo-euler-line': {
    dragHint: 'Ecke A ziehen – U, S und H bleiben auf einer Geraden!',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const B = { x: w * 0.16, y: h * 0.82 };
      const C = { x: w * 0.84, y: h * 0.80 };
      const A = {
        x: w * clamp(values.ax ?? 0.34, 0.18, 0.80),
        y: h * clamp(values.ay ?? 0.18, 0.12, 0.54),
      };

      // Centroid S
      const S = { x: (A.x + B.x + C.x) / 3, y: (A.y + B.y + C.y) / 3 };
      // Circumcenter U
      const U = circumcenter(A, B, C);
      // Orthocenter H = A + B + C - 2U = 3S - 2U
      const H = { x: 3 * S.x - 2 * U.x, y: 3 * S.y - 2 * U.y };
      // Midpoints Ma, Mb, Mc
      const Ma = { x: (B.x + C.x) / 2, y: (B.y + C.y) / 2 };
      const Mb = { x: (C.x + A.x) / 2, y: (C.y + A.y) / 2 };
      const Mc = { x: (A.x + B.x) / 2, y: (A.y + B.y) / 2 };

      // Main triangle ABC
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

      // Proof stages: Medial triangle Ma Mb Mc
      if (stage >= 0) {
        ctx.beginPath();
        ctx.moveTo(Ma.x, Ma.y);
        ctx.lineTo(Mb.x, Mb.y);
        ctx.lineTo(Mc.x, Mc.y);
        ctx.closePath();
        ctx.fillStyle = PAL.emeraldSoft;
        ctx.fill();
        ctx.strokeStyle = PAL.emerald;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Nine-point circle (Feuerbach) in stage 3
      if (stage >= 3) {
        const N = { x: (U.x + H.x) / 2, y: (U.y + H.y) / 2 };
        const r9 = Math.hypot(Ma.x - N.x, Ma.y - N.y);
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(N.x, N.y, r9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Euler line through U, S, H
      ctx.save();
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(U.x - (H.x - U.x) * 0.25, U.y - (H.y - U.y) * 0.25);
      ctx.lineTo(H.x + (H.x - U.x) * 0.25, H.y + (H.y - U.y) * 0.25);
      ctx.stroke();
      ctx.restore();

      // Points U, S, H
      for (const [pt, col, lbl, ox, oy] of [
        [U, PAL.blue, 'U (Umkreis)', 8, 12],
        [S, PAL.emerald, 'S', 8, -6],
        [H, PAL.rose, 'H (Höhen)', 8, -6],
      ] as const) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = col;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText(lbl, pt.x + ox, pt.y + oy);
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
        ax: Number(clamp(px / w, 0.18, 0.80).toFixed(2)),
        ay: Number(clamp(py / h, 0.12, 0.54).toFixed(2)),
      },
    }),
    getStatusReadout: () => ({
      text: 'Euler-Gerade: U, S, H kollinear mit HS : SU = 2 : 1',
      accent: 'orange',
    }),
    getLiveFormula: () => `\\overrightarrow{SH} = -2\\cdot\\overrightarrow{SU} \\implies \\dfrac{\\overline{HS}}{\\overline{SU}} = 2{,}00`,
  },
};
