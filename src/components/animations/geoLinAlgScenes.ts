import type { DragResult, SceneDefinition, SceneRenderContext } from './scenes';

const PAL = {
  grid: '#eef0f4',
  gridTransform: 'rgba(37, 99, 235, 0.16)',
  axis: '#64748b',
  ink: '#18191c',
  muted: '#64748b',
  dimLine: 'rgba(100, 116, 139, 0.28)',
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

const HIT_RADIUS = 28;

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function snapHalf(v: number, threshold = 0.14): { val: number; snapped: boolean } {
  const nearest = Math.round(v * 2) / 2;
  if (Math.abs(v - nearest) < threshold) return { val: nearest, snapped: true };
  return { val: Number(v.toFixed(2)), snapped: false };
}

function drawHandle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  color: string,
  label: string,
  isActive: boolean,
  labelOffsetX = 10,
  labelOffsetY = -10
) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, isActive ? 19 : 13, 0, Math.PI * 2);
  ctx.fillStyle = isActive ? `${color}30` : `${color}1a`;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(x, y, isActive ? 8 : 6.5, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2;
  ctx.stroke();

  if (label) {
    ctx.fillStyle = PAL.ink;
    ctx.font = '700 11px "JetBrains Mono", monospace';
    ctx.fillText(label, x + labelOffsetX, y + labelOffsetY);
  }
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

function drawRightAngleMark(
  ctx: CanvasRenderingContext2D,
  fx: number,
  fy: number,
  toPx: number,
  toPy: number,
  alongX: number,
  alongY: number,
  color: string,
  size = 7
) {
  const nLen = Math.hypot(toPx, toPy);
  const tLen = Math.hypot(alongX, alongY);
  if (nLen < 1 || tLen < 1) return;
  const nx = (toPx / nLen) * size;
  const ny = (toPy / nLen) * size;
  const tx = (alongX / tLen) * size;
  const ty = (alongY / tLen) * size;

  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(fx + tx, fy + ty);
  ctx.lineTo(fx + tx + nx, fy + ty + ny);
  ctx.lineTo(fx + nx, fy + ny);
  ctx.stroke();
  ctx.restore();
}

function projectPointOnSegmentLine(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): { fx: number; fy: number; signedDist: number } {
  const abx = bx - ax;
  const aby = by - ay;
  const abLen2 = abx * abx + aby * aby;
  const t = abLen2 > 1e-9 ? ((px - ax) * abx + (py - ay) * aby) / abLen2 : 0;
  const fx = ax + t * abx;
  const fy = ay + t * aby;
  // Signed distance (positive on left side of A -> B in screen coords where Y is down, adjusted per triangle)
  const cross = abx * (py - ay) - aby * (px - ax);
  const signedDist = cross / Math.sqrt(abLen2 || 1);
  return { fx, fy, signedDist };
}

function drawCoordAxes(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  cx: number,
  cy: number,
  scale: number
) {
  ctx.save();
  ctx.strokeStyle = PAL.grid;
  ctx.lineWidth = 1;
  const minX = Math.floor(-cx / scale) - 1;
  const maxX = Math.ceil((w - cx) / scale) + 1;
  const minY = Math.floor((cy - h) / scale) - 1;
  const maxY = Math.ceil(cy / scale) + 1;

  for (let i = minX; i <= maxX; i++) {
    const x = cx + i * scale;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let j = minY; j <= maxY; j++) {
    const y = cy - j * scale;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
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

// ---------------------------------------------------------------------------
// 1. SATZ VON VIVIANI (geo-viviani-triangle)
// ---------------------------------------------------------------------------
function vivianiLayout(w: number, h: number) {
  const triAreaW = w * 0.72;
  const side = Math.min(triAreaW * 0.78, h * 0.82);
  const triH = (Math.sqrt(3) / 2) * side;
  const cx = triAreaW * 0.52;
  const baseY = h * 0.5 + triH * 0.44;
  const A = { x: cx - side / 2, y: baseY };
  const B = { x: cx + side / 2, y: baseY };
  const C = { x: cx, y: baseY - triH };
  return { A, B, C, side, triH, barX: w * 0.80, barW: Math.min(34, w * 0.1), baseY };
}

function vivianiPointFromValues(
  values: Record<string, number>,
  layout: ReturnType<typeof vivianiLayout>
) {
  const ux = values.px ?? 0.08;
  const uy = values.py ?? 0.34;
  return {
    x: (layout.A.x + layout.B.x) / 2 + ux * layout.side,
    y: layout.baseY - uy * layout.triH,
  };
}

function computeVivianiDistances(
  P: { x: number; y: number },
  layout: ReturnType<typeof vivianiLayout>
) {
  // Screen coords: Y grows downward. For CCW triangle A(bottom-left) -> B(bottom-right) -> C(top),
  // interior is on the negative side of (bx-ax)*(py-ay) - (by-ay)*(px-ax), so negate signedDist.
  const f1 = projectPointOnSegmentLine(P.x, P.y, layout.A.x, layout.A.y, layout.B.x, layout.B.y);
  const f2 = projectPointOnSegmentLine(P.x, P.y, layout.B.x, layout.B.y, layout.C.x, layout.C.y);
  const f3 = projectPointOnSegmentLine(P.x, P.y, layout.C.x, layout.C.y, layout.A.x, layout.A.y);
  const d1 = -f1.signedDist / layout.triH;
  const d2 = -f2.signedDist / layout.triH;
  const d3 = -f3.signedDist / layout.triH;
  return { f1, f2, f3, d1, d2, d3 };
}

// ---------------------------------------------------------------------------
// 2. SATZ VON CEVA (geo-ceva-triangle)
// ---------------------------------------------------------------------------
function cevaLayout(w: number, h: number) {
  const A = { x: w * 0.44, y: h * 0.13 };
  const B = { x: w * 0.14, y: h * 0.85 };
  const C = { x: w * 0.86, y: h * 0.82 };
  return { A, B, C };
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

function cevaPointFromBary(
  values: Record<string, number>,
  layout: ReturnType<typeof cevaLayout>
) {
  const u = clamp(values.u ?? 0.34, 0.08, 0.78);
  const v = clamp(values.v ?? 0.32, 0.08, 0.88 - u);
  const wBary = Math.max(0.08, 1 - u - v);
  const s = u + v + wBary;
  const bu = u / s;
  const bv = v / s;
  const bw = wBary / s;
  return {
    x: bu * layout.A.x + bv * layout.B.x + bw * layout.C.x,
    y: bu * layout.A.y + bv * layout.B.y + bw * layout.C.y,
  };
}

// ---------------------------------------------------------------------------
// 3. SATZ VON PTOLEMÄUS (geo-ptolemy-cyclic)
// ---------------------------------------------------------------------------
function ptolemyLayout(w: number, h: number) {
  const r = Math.min(w * 0.36, h * 0.4);
  const cx = w * 0.42;
  const cy = h * 0.52;
  return { cx, cy, r };
}

function ptolemyVertices(
  values: Record<string, number>,
  params: Record<string, number | string | boolean>,
  layout: ReturnType<typeof ptolemyLayout>
) {
  // Angles in radians (math CCW converted to screen Y-down)
  const angA = 2.55;
  const angB = clamp(values.angB ?? 3.85, 2.9, 4.65);
  const angC = 5.45;
  const angD = clamp(values.angD ?? 0.92, 0.15, 2.05);
  const offScale = Number(params.offCircleScale ?? values.offScale ?? 1);

  const pt = (ang: number, rad = layout.r) => ({
    x: layout.cx + rad * Math.cos(ang),
    y: layout.cy - rad * Math.sin(ang),
  });
  return {
    A: pt(angA),
    B: pt(angB),
    C: pt(angC),
    D: pt(angD, layout.r * offScale),
    angA,
    angB,
    angC,
    angD,
    offScale,
  };
}

// ---------------------------------------------------------------------------
// EXPORTED SCENES REGISTRY
// ---------------------------------------------------------------------------
export const GEO_LINALG_SCENES: Record<
  | 'geo-viviani-triangle'
  | 'geo-ceva-triangle'
  | 'geo-ptolemy-cyclic'
  | 'la-dot-projection'
  | 'la-matrix-grid'
  | 'la-determinant-area',
  SceneDefinition
> = {
  // =========================================================================
  // 1. VIVIANI
  // =========================================================================
  'geo-viviani-triangle': {
    dragHint: 'Punkt P im Dreieck ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const layout = vivianiLayout(w, h);
      const P = vivianiPointFromValues(values, layout);
      const { f1, f2, f3, d1, d2, d3 } = computeVivianiDistances(P, layout);

      // Fill 3 sub-triangles in proof stages 0..2
      if (stage >= 0 && stage <= 2) {
        const subTris = [
          { p1: layout.A, p2: layout.B, fill: PAL.blueSoft },
          { p1: layout.B, p2: layout.C, fill: PAL.emeraldSoft },
          { p1: layout.C, p2: layout.A, fill: PAL.orangeSoft },
        ];
        for (const t of subTris) {
          ctx.beginPath();
          ctx.moveTo(P.x, P.y);
          ctx.lineTo(t.p1.x, t.p1.y);
          ctx.lineTo(t.p2.x, t.p2.y);
          ctx.closePath();
          ctx.fillStyle = t.fill;
          ctx.fill();
        }
      } else {
        ctx.beginPath();
        ctx.moveTo(layout.A.x, layout.A.y);
        ctx.lineTo(layout.B.x, layout.B.y);
        ctx.lineTo(layout.C.x, layout.C.y);
        ctx.closePath();
        ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
        ctx.fill();
      }

      // Main triangle outline
      ctx.beginPath();
      ctx.moveTo(layout.A.x, layout.A.y);
      ctx.lineTo(layout.B.x, layout.B.y);
      ctx.lineTo(layout.C.x, layout.C.y);
      ctx.closePath();
      ctx.strokeStyle = stage === 2 ? PAL.violet : PAL.ink;
      ctx.lineWidth = stage === 2 ? 2.8 : 2;
      ctx.stroke();

      // Side length labels "a" in stages 1..2
      if (stage === 1 || stage === 2) {
        ctx.fillStyle = PAL.violet;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('a', (layout.A.x + layout.B.x) / 2 - 3, layout.baseY + 15);
        ctx.fillText('a', (layout.B.x + layout.C.x) / 2 + 8, (layout.B.y + layout.C.y) / 2);
        ctx.fillText('a', (layout.A.x + layout.C.x) / 2 - 15, (layout.A.y + layout.C.y) / 2);
      }

      // Stage >= 0: dashed lines P -> A, B, C
      if (stage >= 0) {
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = stage === 0 ? PAL.ink : PAL.dimLine;
        ctx.lineWidth = stage === 0 ? 1.6 : 1.1;
        for (const V of [layout.A, layout.B, layout.C]) {
          ctx.beginPath();
          ctx.moveTo(P.x, P.y);
          ctx.lineTo(V.x, V.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Reference height H in stage 3
      if (stage === 3) {
        ctx.save();
        ctx.setLineDash([5, 4]);
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(layout.C.x, layout.C.y);
        ctx.lineTo(layout.C.x, layout.baseY);
        ctx.stroke();
        ctx.fillStyle = PAL.violet;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('H', layout.C.x + 5, layout.C.y + layout.triH * 0.42);
        ctx.restore();
      }

      // Draw 3 perpendiculars d1, d2, d3
      const perps = [
        { f: f1, d: d1, col: PAL.blue, label: 'd₁', ax: layout.B.x - layout.A.x, ay: layout.B.y - layout.A.y },
        { f: f2, d: d2, col: PAL.emerald, label: 'd₂', ax: layout.C.x - layout.B.x, ay: layout.C.y - layout.B.y },
        { f: f3, d: d3, col: PAL.orange, label: 'd₃', ax: layout.A.x - layout.C.x, ay: layout.A.y - layout.C.y },
      ];
      for (const item of perps) {
        ctx.save();
        const isNeg = item.d < 0;
        ctx.strokeStyle = isNeg ? PAL.rose : item.col;
        ctx.lineWidth = 2.4;
        if (isNeg) ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(P.x, P.y);
        ctx.lineTo(item.f.fx, item.f.fy);
        ctx.stroke();
        ctx.restore();

        drawRightAngleMark(
          ctx,
          item.f.fx,
          item.f.fy,
          P.x - item.f.fx,
          P.y - item.f.fy,
          item.ax,
          item.ay,
          isNeg ? PAL.rose : item.col,
          6
        );

        const mx = (P.x + item.f.fx) / 2;
        const my = (P.y + item.f.fy) / 2;
        ctx.fillStyle = isNeg ? PAL.rose : item.col;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText(item.label, mx + 5, my - 3);
      }

      // Vertex labels
      ctx.fillStyle = PAL.muted;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('A', layout.A.x - 13, layout.A.y + 4);
      ctx.fillText('B', layout.B.x + 6, layout.B.y + 4);
      ctx.fillText('C', layout.C.x - 4, layout.C.y - 8);

      // Live stacked bar on the right comparing d1 + d2 + d3 with H
      const bx = layout.barX;
      const bw = layout.barW;
      const topY = layout.baseY - layout.triH;

      // Dashed H reference line
      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = PAL.violet;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(bx - 10, topY);
      ctx.lineTo(bx + bw + 10, topY);
      ctx.stroke();
      ctx.fillStyle = PAL.violet;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('H = 1', bx - 2, topY - 6);
      ctx.restore();

      // Bar background track
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(bx, topY, bw, layout.triH);

      // Stacked segments (clamp positive visual segments)
      let cursorY = layout.baseY;
      const segs = [
        { val: d1, col: PAL.blue },
        { val: d2, col: PAL.emerald },
        { val: d3, col: PAL.orange },
      ];
      for (const s of segs) {
        const segH = Math.max(0, s.val) * layout.triH;
        ctx.fillStyle = s.col;
        ctx.fillRect(bx + 2, cursorY - segH, bw - 4, segH);
        cursorY -= segH;
      }

      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(bx, topY, bw, layout.triH);

      ctx.fillStyle = PAL.ink;
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillText('Σdᵢ', bx + 4, layout.baseY + 13);

      // Draggable point P
      drawHandle(ctx, P.x, P.y, PAL.ink, 'P', activeHandle === 'P', 10, -10);
    },
    pickHandle: (px, py, w, h, values) => {
      const layout = vivianiLayout(w, h);
      const P = vivianiPointFromValues(values, layout);
      return Math.hypot(px - P.x, py - P.y) <= HIT_RADIUS * 1.4 ? 'P' : 'P';
    },
    onDrag: (px, py, _dx, _dy, w, h, _values, controls) => {
      const layout = vivianiLayout(w, h);
      const allowOut = controls.some((c) => c.id === 'py' && c.min < 0);
      let uy = (layout.baseY - py) / layout.triH;
      let ux = (px - (layout.A.x + layout.B.x) / 2) / layout.side;
      if (!allowOut) {
        uy = clamp(uy, 0.03, 0.94);
        const maxHalfX = Math.max(0.02, 0.5 * (1 - uy) - 0.02);
        ux = clamp(ux, -maxHalfX, maxHalfX);
      } else {
        uy = clamp(uy, -0.25, 1.05);
        ux = clamp(ux, -0.58, 0.58);
      }
      return { updates: { px: Number(ux.toFixed(2)), py: Number(uy.toFixed(2)) } };
    },
    getStatusReadout: (values) => {
      const layout = vivianiLayout(320, 220);
      const P = vivianiPointFromValues(values, layout);
      const { d1, d2, d3 } = computeVivianiDistances(P, layout);
      const sum = d1 + d2 + d3;
      const outside = d1 < 0 || d2 < 0 || d3 < 0;
      return {
        text: outside
          ? `P außen (mit Vorzeichen): Σdᵢ = ${sum.toFixed(2)}·H`
          : `d₁+d₂+d₃ = ${d1.toFixed(2)}+${d2.toFixed(2)}+${d3.toFixed(2)} = ${sum.toFixed(2)}·H`,
        accent: outside ? 'orange' : 'teal',
      };
    },
    getLiveFormula: (values) => {
      const layout = vivianiLayout(320, 220);
      const P = vivianiPointFromValues(values, layout);
      const { d1, d2, d3 } = computeVivianiDistances(P, layout);
      const fmt = (n: number) => n.toFixed(2).replace('.', '{,}');
      return `d_1 + d_2 + d_3 = (${fmt(d1)}) + (${fmt(d2)}) + (${fmt(d3)}) = 1{,}00\\,H`;
    },
  },

  // =========================================================================
  // 2. CEVA
  // =========================================================================
  'geo-ceva-triangle': {
    dragHint: 'Schnittpunkt P im Dreieck ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const layout = cevaLayout(w, h);
      const { A, B, C } = layout;
      const P = cevaPointFromBary(values, layout);

      const D = intersectLines(A, P, B, C);
      const E = intersectLines(B, P, C, A);
      const F = intersectLines(C, P, A, B);

      // Proof stage area highlights
      if (stage === 0) {
        // Triangles ABD and ACD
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
      } else if (stage === 1) {
        // Subtract PBD and PCD -> highlight ABP and ACP
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.lineTo(P.x, P.y);
        ctx.closePath();
        ctx.fillStyle = PAL.blueSoft;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(P.x, P.y);
        ctx.lineTo(C.x, C.y);
        ctx.closePath();
        ctx.fillStyle = PAL.emeraldSoft;
        ctx.fill();
      } else if (stage === 2) {
        // All 3 sub-triangles ABP, BCP, CAP
        const tris = [
          { p1: A, p2: B, fill: PAL.blueSoft },
          { p1: B, p2: C, fill: PAL.emeraldSoft },
          { p1: C, p2: A, fill: PAL.orangeSoft },
        ];
        for (const t of tris) {
          ctx.beginPath();
          ctx.moveTo(P.x, P.y);
          ctx.lineTo(t.p1.x, t.p1.y);
          ctx.lineTo(t.p2.x, t.p2.y);
          ctx.closePath();
          ctx.fillStyle = t.fill;
          ctx.fill();
        }
      }

      // Main triangle sides (alternating colored segments)
      const segs = [
        { p1: A, p2: F, col: PAL.blue },
        { p1: F, p2: B, col: PAL.orange },
        { p1: B, p2: D, col: PAL.blue },
        { p1: D, p2: C, col: PAL.orange },
        { p1: C, p2: E, col: PAL.blue },
        { p1: E, p2: A, col: PAL.orange },
      ];
      for (const s of segs) {
        ctx.beginPath();
        ctx.moveTo(s.p1.x, s.p1.y);
        ctx.lineTo(s.p2.x, s.p2.y);
        ctx.strokeStyle = s.col;
        ctx.lineWidth = 2.6;
        ctx.stroke();
      }

      // Cevian lines AD, BE, CF
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = stage === 0 || stage === 1 ? PAL.dimLine : PAL.ink;
      ctx.lineWidth = 1.4;
      for (const pair of [
        [A, D],
        [B, E],
        [C, F],
      ]) {
        ctx.beginPath();
        ctx.moveTo(pair[0].x, pair[0].y);
        ctx.lineTo(pair[1].x, pair[1].y);
        ctx.stroke();
      }
      if (stage === 0 || stage === 1) {
        ctx.setLineDash([]);
        ctx.strokeStyle = PAL.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(D.x, D.y);
        ctx.stroke();
      }
      ctx.restore();

      // Foot points D, E, F
      for (const [pt, lbl, ox, oy] of [
        [D, 'D', -4, 15],
        [E, 'E', 7, -4],
        [F, 'F', -15, -4],
      ] as const) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = PAL.ink;
        ctx.fill();
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText(lbl, pt.x + ox, pt.y + oy);
      }

      // Vertex labels
      ctx.fillStyle = PAL.ink;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText('A', A.x - 4, A.y - 8);
      ctx.fillText('B', B.x - 14, B.y + 4);
      ctx.fillText('C', C.x + 7, C.y + 4);

      drawHandle(ctx, P.x, P.y, PAL.violet, 'P', activeHandle === 'P', 10, -10);
    },
    pickHandle: () => 'P',
    onDrag: (px, py, _dx, _dy, w, h) => {
      const { A, B, C } = cevaLayout(w, h);
      const detT = (B.y - C.y) * (A.x - C.x) + (C.x - B.x) * (A.y - C.y);
      let u = ((B.y - C.y) * (px - C.x) + (C.x - B.x) * (py - C.y)) / detT;
      let v = ((C.y - A.y) * (px - C.x) + (A.x - C.x) * (py - C.y)) / detT;
      u = clamp(u, 0.08, 0.80);
      v = clamp(v, 0.08, Math.max(0.09, 0.90 - u));
      return { updates: { u: Number(u.toFixed(2)), v: Number(v.toFixed(2)) } };
    },
    getStatusReadout: (values) => {
      const layout = cevaLayout(320, 220);
      const P = cevaPointFromBary(values, layout);
      const D = intersectLines(layout.A, P, layout.B, layout.C);
      const E = intersectLines(layout.B, P, layout.C, layout.A);
      const F = intersectLines(layout.C, P, layout.A, layout.B);
      const r1 = Math.hypot(F.x - layout.A.x, F.y - layout.A.y) / Math.hypot(layout.B.x - F.x, layout.B.y - F.y);
      const r2 = Math.hypot(D.x - layout.B.x, D.y - layout.B.y) / Math.hypot(layout.C.x - D.x, layout.C.y - D.y);
      const r3 = Math.hypot(E.x - layout.C.x, E.y - layout.C.y) / Math.hypot(layout.A.x - E.x, layout.A.y - E.y);
      return {
        text: `Produkt = ${r1.toFixed(2)} · ${r2.toFixed(2)} · ${r3.toFixed(2)} = ${(r1 * r2 * r3).toFixed(2)}`,
        accent: 'teal',
      };
    },
    getLiveFormula: (values) => {
      const layout = cevaLayout(320, 220);
      const P = cevaPointFromBary(values, layout);
      const D = intersectLines(layout.A, P, layout.B, layout.C);
      const E = intersectLines(layout.B, P, layout.C, layout.A);
      const F = intersectLines(layout.C, P, layout.A, layout.B);
      const r1 = Math.hypot(F.x - layout.A.x, F.y - layout.A.y) / Math.hypot(layout.B.x - F.x, layout.B.y - F.y);
      const r2 = Math.hypot(D.x - layout.B.x, D.y - layout.B.y) / Math.hypot(layout.C.x - D.x, layout.C.y - D.y);
      const r3 = Math.hypot(E.x - layout.C.x, E.y - layout.C.y) / Math.hypot(layout.A.x - E.x, layout.A.y - E.y);
      const fmt = (n: number) => n.toFixed(2).replace('.', '{,}');
      return `${fmt(r1)} \\cdot ${fmt(r2)} \\cdot ${fmt(r3)} = 1{,}00`;
    },
  },

  // =========================================================================
  // 3. PTOLEMÄUS
  // =========================================================================
  'geo-ptolemy-cyclic': {
    dragHint: 'Ecken B oder D auf dem Kreis ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const layout = ptolemyLayout(w, h);
      const { A, B, C, D, offScale } = ptolemyVertices(values, params, layout);

      // Circumcircle
      ctx.save();
      ctx.beginPath();
      ctx.arc(layout.cx, layout.cy, layout.r, 0, Math.PI * 2);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      // Compute auxiliary point K on diagonal AC such that angle ABK = angle DBC
      // Using similarity ABK ~ DBC => AK / AC = (AB * CD) / (AC * BD)
      const ab = Math.hypot(B.x - A.x, B.y - A.y);
      const bc = Math.hypot(C.x - B.x, C.y - B.y);
      const cd = Math.hypot(D.x - C.x, D.y - C.y);
      const da = Math.hypot(A.x - D.x, A.y - D.y);
      const ac = Math.hypot(C.x - A.x, C.y - A.y);
      const bd = Math.hypot(D.x - B.x, D.y - B.y);
      const tK = clamp((ab * cd) / Math.max(1e-6, ac * bd), 0.15, 0.85);
      const K = { x: A.x + tK * (C.x - A.x), y: A.y + tK * (C.y - A.y) };

      // Stage highlights
      if (stage === 1) {
        // Similar pair 1: ABK & DBC
        for (const [p1, p2, p3, fill] of [
          [A, B, K, PAL.blueSoft],
          [D, B, C, PAL.emeraldSoft],
        ] as const) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fillStyle = fill;
          ctx.fill();
        }
      } else if (stage === 2) {
        // Similar pair 2: ABD & KBC
        for (const [p1, p2, p3, fill] of [
          [A, B, D, PAL.orangeSoft],
          [K, B, C, PAL.violetSoft],
        ] as const) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.lineTo(p3.x, p3.y);
          ctx.closePath();
          ctx.fillStyle = fill;
          ctx.fill();
        }
      }

      // Opposite side pairs: (a, c) blue, (b, d) emerald
      const drawEdge = (p1: { x: number; y: number }, p2: { x: number; y: number }, col: string, lbl: string) => {
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = col;
        ctx.lineWidth = 2.4;
        ctx.stroke();
        ctx.fillStyle = col;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText(lbl, (p1.x + p2.x) / 2 + 4, (p1.y + p2.y) / 2 - 4);
      };

      drawEdge(A, B, PAL.blue, 'a');
      drawEdge(C, D, PAL.blue, 'c');
      drawEdge(B, C, PAL.emerald, 'b');
      drawEdge(D, A, PAL.emerald, 'd');

      // Diagonals e = AC, f = BD
      ctx.save();
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(C.x, C.y);
      ctx.moveTo(B.x, B.y);
      ctx.lineTo(D.x, D.y);
      ctx.stroke();
      ctx.restore();

      // Auxiliary segment BK in stages 0..4
      if (stage >= 0) {
        ctx.save();
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(B.x, B.y);
        ctx.lineTo(K.x, K.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(K.x, K.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = PAL.violet;
        ctx.fill();
        ctx.fillStyle = PAL.violet;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('K', K.x + 6, K.y - 6);
        ctx.restore();
      }

      // Static vertices A, C
      for (const [pt, lbl, ox, oy] of [
        [A, 'A', -14, -6],
        [C, 'C', 8, 12],
      ] as const) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = PAL.ink;
        ctx.fill();
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText(lbl, pt.x + ox, pt.y + oy);
      }

      // Draggable vertices B, D
      drawHandle(ctx, B.x, B.y, PAL.blue, 'B', activeHandle === 'B', -16, 14);
      drawHandle(ctx, D.x, D.y, Math.abs(offScale - 1) > 0.02 ? PAL.rose : PAL.emerald, 'D', activeHandle === 'D', 10, -8);

      // Right-side live bar comparison: ac + bd vs ef
      const norm = layout.r * layout.r * 4;
      const lhs = (ab * cd + bc * da) / norm;
      const rhs = (ac * bd) / norm;
      const barBaseY = h * 0.84;
      const maxBarH = h * 0.56;
      const bx1 = w * 0.81;
      const bx2 = w * 0.89;
      const bw = Math.min(18, w * 0.06);

      ctx.fillStyle = PAL.blue;
      ctx.fillRect(bx1, barBaseY - lhs * maxBarH, bw, lhs * maxBarH);
      ctx.fillStyle = PAL.orange;
      ctx.fillRect(bx2, barBaseY - rhs * maxBarH, bw, rhs * maxBarH);

      ctx.fillStyle = PAL.ink;
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillText('ac+bd', bx1 - 6, barBaseY + 13);
      ctx.fillText('e·f', bx2 + 1, barBaseY + 13);
    },
    pickHandle: (px, py, w, h, values) => {
      const layout = ptolemyLayout(w, h);
      const { B, D } = ptolemyVertices(values, {}, layout);
      const dB = Math.hypot(px - B.x, py - B.y);
      const dD = Math.hypot(px - D.x, py - D.y);
      return dB < dD ? 'B' : 'D';
    },
    onDrag: (px, py, _dx, _dy, w, h, _values, _controls, activeHandle): DragResult => {
      const layout = ptolemyLayout(w, h);
      let ang = Math.atan2(layout.cy - py, px - layout.cx);
      if (ang < 0) ang += Math.PI * 2;
      const updates: Record<string, number> =
        activeHandle === 'B'
          ? { angB: Number(clamp(ang, 2.9, 4.65).toFixed(2)) }
          : { angD: Number(clamp(ang, 0.15, 2.05).toFixed(2)) };
      return { updates };
    },
    getStatusReadout: (values, params) => {
      const layout = ptolemyLayout(320, 220);
      const { A, B, C, D } = ptolemyVertices(values, params, layout);
      const s = layout.r;
      const acbd = (Math.hypot(B.x - A.x, B.y - A.y) * Math.hypot(D.x - C.x, D.y - C.y) +
        Math.hypot(C.x - B.x, C.y - B.y) * Math.hypot(A.x - D.x, A.y - D.y)) / (s * s);
      const ef = (Math.hypot(C.x - A.x, C.y - A.y) * Math.hypot(D.x - B.x, D.y - B.y)) / (s * s);
      const equal = Math.abs(acbd - ef) < 0.03;
      return {
        text: equal
          ? `ac + bd = ${acbd.toFixed(2)} = e·f (Sehnenviereck)`
          : `ac + bd = ${acbd.toFixed(2)} > ${ef.toFixed(2)} = e·f`,
        accent: equal ? 'teal' : 'rose',
      };
    },
    getLiveFormula: (values, params) => {
      const layout = ptolemyLayout(320, 220);
      const { A, B, C, D } = ptolemyVertices(values, params, layout);
      const s = layout.r;
      const acbd = (Math.hypot(B.x - A.x, B.y - A.y) * Math.hypot(D.x - C.x, D.y - C.y) +
        Math.hypot(C.x - B.x, C.y - B.y) * Math.hypot(A.x - D.x, A.y - D.y)) / (s * s);
      const ef = (Math.hypot(C.x - A.x, C.y - A.y) * Math.hypot(D.x - B.x, D.y - B.y)) / (s * s);
      const fmt = (n: number) => n.toFixed(2).replace('.', '{,}');
      const rel = Math.abs(acbd - ef) < 0.03 ? '=' : '>';
      return `a\\cdot c + b\\cdot d = ${fmt(acbd)} ${rel} ${fmt(ef)} = e\\cdot f`;
    },
  },

  // =========================================================================
  // 4. SKALARPRODUKT & PROJEKTION (la-dot-projection)
  // =========================================================================
  'la-dot-projection': {
    dragHint: 'Vektoren a oder b per Finger ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.45;
      const cy = h * 0.62;
      drawCoordAxes(ctx, w, h, cx, cy, scale);

      const ax = values.ax ?? 2.2;
      const ay = values.ay ?? 1.8;
      const bx = values.bx ?? 2.8;
      const by = values.by ?? 0.4;

      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });
      const O = toS(0, 0);
      const A = toS(ax, ay);
      const B = toS(bx, by);

      const dot = ax * bx + ay * by;
      const bLen2 = bx * bx + by * by;
      const tProj = bLen2 > 1e-6 ? dot / bLen2 : 0;
      const P = toS(tProj * bx, tProj * by);

      // Line through B
      if (bLen2 > 1e-4) {
        const bLen = Math.sqrt(bLen2);
        const ux = bx / bLen;
        const uy = by / bLen;
        ctx.save();
        ctx.setLineDash([3, 4]);
        ctx.strokeStyle = PAL.dimLine;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(cx - ux * 6 * scale, cy + uy * 6 * scale);
        ctx.lineTo(cx + ux * 6 * scale, cy - uy * 6 * scale);
        ctx.stroke();
        ctx.restore();
      }

      // Stage 0: Law of cosines triangle (difference vector a - b)
      if (stage === 0) {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(O.x, O.y);
        ctx.lineTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.closePath();
        ctx.fillStyle = PAL.violetSoft;
        ctx.fill();
        ctx.setLineDash([5, 3]);
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(B.x, B.y);
        ctx.lineTo(A.x, A.y);
        ctx.stroke();
        ctx.fillStyle = PAL.violet;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('a−b', (A.x + B.x) / 2 + 6, (A.y + B.y) / 2 - 4);
        ctx.restore();
      }

      // Projection shadow & perpendicular drop
      const projCol = dot >= 0 ? PAL.orange : PAL.rose;
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = projCol;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(A.x, A.y);
      ctx.lineTo(P.x, P.y);
      ctx.stroke();
      ctx.restore();

      drawArrow(ctx, O.x, O.y, P.x, P.y, projCol, 3.4);
      drawRightAngleMark(ctx, P.x, P.y, A.x - P.x, A.y - P.y, B.x - O.x, B.y - O.y, projCol, 6);

      // Angle arc theta
      const angA = Math.atan2(-ay, ax);
      const angB = Math.atan2(-by, bx);
      ctx.save();
      ctx.beginPath();
      ctx.arc(O.x, O.y, 22, Math.min(angA, angB), Math.max(angA, angB));
      ctx.strokeStyle = PAL.violet;
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();

      // Vectors a & b
      drawArrow(ctx, O.x, O.y, B.x, B.y, PAL.emerald, 2.5);
      drawArrow(ctx, O.x, O.y, A.x, A.y, PAL.blue, 2.5);

      drawHandle(ctx, A.x, A.y, PAL.blue, 'a', activeHandle === 'a', 10, -10);
      drawHandle(ctx, B.x, B.y, PAL.emerald, 'b', activeHandle === 'b', 10, 14);
    },
    pickHandle: (px, py, w, h, values) => {
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.45;
      const cy = h * 0.62;
      const Ax = cx + (values.ax ?? 2.2) * scale;
      const Ay = cy - (values.ay ?? 1.8) * scale;
      const Bx = cx + (values.bx ?? 2.8) * scale;
      const By = cy - (values.by ?? 0.4) * scale;
      return Math.hypot(px - Ax, py - Ay) <= Math.hypot(px - Bx, py - By) ? 'a' : 'b';
    },
    onDrag: (px, py, _dx, _dy, w, h, _values, _controls, activeHandle): DragResult => {
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.45;
      const cy = h * 0.62;
      const rx = snapHalf(clamp((px - cx) / scale, -3.2, 3.5));
      const ry = snapHalf(clamp((cy - py) / scale, -2.0, 3.2));
      const updates: Record<string, number> =
        activeHandle === 'b' ? { bx: rx.val, by: ry.val } : { ax: rx.val, ay: ry.val };
      return { updates, snapped: rx.snapped && ry.snapped };
    },
    getStatusReadout: (values) => {
      const ax = values.ax ?? 2.2;
      const ay = values.ay ?? 1.8;
      const bx = values.bx ?? 2.8;
      const by = values.by ?? 0.4;
      const dot = ax * bx + ay * by;
      const cosT = clamp(dot / (Math.hypot(ax, ay) * Math.hypot(bx, by) || 1), -1, 1);
      const deg = Math.round((Math.acos(cosT) * 180) / Math.PI);
      return {
        text: Math.abs(dot) < 0.08
          ? `Orthogonal! a·b = 0 (θ = 90°)`
          : `a·b = ${dot.toFixed(2)}  |  θ = ${deg}°`,
        accent: Math.abs(dot) < 0.08 ? 'teal' : dot > 0 ? 'neutral' : 'rose',
      };
    },
    getLiveFormula: (values) => {
      const ax = values.ax ?? 2.2;
      const ay = values.ay ?? 1.8;
      const bx = values.bx ?? 2.8;
      const by = values.by ?? 0.4;
      const dot = ax * bx + ay * by;
      const fmt = (n: number) => n.toFixed(1).replace('.', '{,}');
      return `\\vec{a}\\cdot\\vec{b} = (${fmt(ax)})(${fmt(bx)}) + (${fmt(ay)})(${fmt(by)}) = ${fmt(dot)}`;
    },
  },

  // =========================================================================
  // 5. MATRIX ALS LINEARE ABBILDUNG (la-matrix-grid)
  // =========================================================================
  'la-matrix-grid': {
    dragHint: 'Basisvektoren e₁′ (blau) oder e₂′ (grün) ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.5;
      const cy = h * 0.54;
      drawCoordAxes(ctx, w, h, cx, cy, scale);

      const a = values.a ?? 1.5;
      const c = values.c ?? 0.5;
      const b = values.b ?? -0.5;
      const d = values.d ?? 1.5;

      const mapPt = (x: number, y: number) => ({
        x: cx + (a * x + b * y) * scale,
        y: cy - (c * x + d * y) * scale,
      });

      // Transformed grid lines
      ctx.save();
      ctx.strokeStyle = PAL.gridTransform;
      ctx.lineWidth = 1.2;
      for (let i = -4; i <= 4; i++) {
        const p1 = mapPt(i, -4);
        const p2 = mapPt(i, 4);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        const q1 = mapPt(-4, i);
        const q2 = mapPt(4, i);
        ctx.beginPath();
        ctx.moveTo(q1.x, q1.y);
        ctx.lineTo(q2.x, q2.y);
        ctx.stroke();
      }
      ctx.restore();

      const O = { x: cx, y: cy };
      const E1 = mapPt(1, 0);
      const E2 = mapPt(0, 1);
      const Ximg = mapPt(1, 1);

      // Transformed unit square
      ctx.beginPath();
      ctx.moveTo(O.x, O.y);
      ctx.lineTo(E1.x, E1.y);
      ctx.lineTo(Ximg.x, Ximg.y);
      ctx.lineTo(E2.x, E2.y);
      ctx.closePath();
      ctx.fillStyle = PAL.blueSoft;
      ctx.fill();

      // Stage 0: show original unit vector x = (1, 1) faintly
      if (stage === 0 || stage === 1) {
        const origX = { x: cx + scale, y: cy - scale };
        ctx.save();
        ctx.setLineDash([4, 3]);
        drawArrow(ctx, O.x, O.y, origX.x, origX.y, PAL.muted, 1.8);
        ctx.fillStyle = PAL.muted;
        ctx.font = '600 10px "JetBrains Mono", monospace';
        ctx.fillText('x=(1,1)', origX.x + 6, origX.y - 4);
        ctx.restore();
      }

      // Parallelogram addition for Ax = 1*e1' + 1*e2'
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = PAL.orange;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(E1.x, E1.y);
      ctx.lineTo(Ximg.x, Ximg.y);
      ctx.moveTo(E2.x, E2.y);
      ctx.lineTo(Ximg.x, Ximg.y);
      ctx.stroke();
      ctx.restore();

      drawArrow(ctx, O.x, O.y, Ximg.x, Ximg.y, PAL.orange, 2.2);
      ctx.fillStyle = PAL.orange;
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText('Ax', Ximg.x + 6, Ximg.y - 6);

      // Basis vectors e1' and e2'
      drawArrow(ctx, O.x, O.y, E1.x, E1.y, PAL.blue, 2.8);
      drawArrow(ctx, O.x, O.y, E2.x, E2.y, PAL.emerald, 2.8);

      drawHandle(ctx, E1.x, E1.y, PAL.blue, 'e₁′', activeHandle === 'e1', 10, -8);
      drawHandle(ctx, E2.x, E2.y, PAL.emerald, 'e₂′', activeHandle === 'e2', 10, -8);
    },
    pickHandle: (px, py, w, h, values) => {
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.5;
      const cy = h * 0.54;
      const e1x = cx + (values.a ?? 1.5) * scale;
      const e1y = cy - (values.c ?? 0.5) * scale;
      const e2x = cx + (values.b ?? -0.5) * scale;
      const e2y = cy - (values.d ?? 1.5) * scale;
      return Math.hypot(px - e1x, py - e1y) <= Math.hypot(px - e2x, py - e2y) ? 'e1' : 'e2';
    },
    onDrag: (px, py, _dx, _dy, w, h, _values, _controls, activeHandle): DragResult => {
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.5;
      const cy = h * 0.54;
      const rx = snapHalf(clamp((px - cx) / scale, -2.5, 2.5));
      const ry = snapHalf(clamp((cy - py) / scale, -2.5, 2.5));
      const updates: Record<string, number> =
        activeHandle === 'e2' ? { b: rx.val, d: ry.val } : { a: rx.val, c: ry.val };
      return { updates, snapped: rx.snapped && ry.snapped };
    },
    getStatusReadout: (values) => {
      const a = values.a ?? 1.5;
      const c = values.c ?? 0.5;
      const b = values.b ?? -0.5;
      const d = values.d ?? 1.5;
      const det = a * d - b * c;
      if (Math.abs(det) < 0.08) {
        return { text: 'Kollaps! Spalten linear abhängig (det ≈ 0)', accent: 'rose' };
      }
      return {
        text: `e₁′=(${a.toFixed(1)}, ${c.toFixed(1)})  |  e₂′=(${b.toFixed(1)}, ${d.toFixed(1)})`,
        accent: 'teal',
      };
    },
    getLiveFormula: (values) => {
      const a = (values.a ?? 1.5).toFixed(1).replace('.', '{,}');
      const b = (values.b ?? -0.5).toFixed(1).replace('.', '{,}');
      const c = (values.c ?? 0.5).toFixed(1).replace('.', '{,}');
      const d = (values.d ?? 1.5).toFixed(1).replace('.', '{,}');
      return `A = \\begin{pmatrix} ${a} & ${b} \\\\ ${c} & ${d} \\end{pmatrix}`;
    },
  },

  // =========================================================================
  // 6. DETERMINANTE ALS ORIENTIERTER FLÄCHENFAKTOR (la-determinant-area)
  // =========================================================================
  'la-determinant-area': {
    dragHint: 'Spaltenvektoren v₁ oder v₂ ziehen',
    render: ({ ctx, w, h, values, params, activeHandle }: SceneRenderContext) => {
      const stage = Number(params.stage ?? -1);
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.24;
      const cy = h * 0.78;
      drawCoordAxes(ctx, w, h, cx, cy, scale);

      const a = values.a ?? 2.5;
      const c = values.c ?? 0.5;
      const b = values.b ?? 1.0;
      const d = values.d ?? 2.0;
      const det = a * d - b * c;

      const toS = (x: number, y: number) => ({ x: cx + x * scale, y: cy - y * scale });
      const O = toS(0, 0);
      const V1 = toS(a, c);
      const V2 = toS(b, d);
      const SUM = toS(a + b, c + d);

      // Proof stages 0..1: bounding box (a+b) x (c+d)
      if ((stage === 0 || stage === 1) && a >= 0 && b >= 0 && c >= 0 && d >= 0) {
        const boxTopLeft = toS(0, c + d);
        ctx.save();
        ctx.setLineDash([5, 3]);
        ctx.strokeStyle = PAL.violet;
        ctx.lineWidth = 1.6;
        ctx.strokeRect(boxTopLeft.x, boxTopLeft.y, (a + b) * scale, (c + d) * scale);

        if (stage === 1) {
          // Corner rectangles of area b*c each
          ctx.fillStyle = PAL.orangeSoft;
          ctx.fillRect(toS(a, c).x, toS(a, c).y, b * scale, c * scale);
          ctx.fillRect(toS(0, c + d).x, toS(0, c + d).y, b * scale, c * scale);
        }
        ctx.restore();
      }

      // Parallelogram fill colored by orientation
      const isSingular = Math.abs(det) < 0.08;
      const isNeg = det < -0.08;
      ctx.beginPath();
      ctx.moveTo(O.x, O.y);
      ctx.lineTo(V1.x, V1.y);
      ctx.lineTo(SUM.x, SUM.y);
      ctx.lineTo(V2.x, V2.y);
      ctx.closePath();
      ctx.fillStyle = isSingular ? PAL.orangeSoft : isNeg ? PAL.roseSoft : PAL.emeraldSoft;
      ctx.fill();
      ctx.strokeStyle = isSingular ? PAL.orange : isNeg ? PAL.rose : PAL.emerald;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Center area label
      const midX = (O.x + SUM.x) / 2;
      const midY = (O.y + SUM.y) / 2;
      ctx.fillStyle = isNeg ? PAL.rose : PAL.ink;
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillText(`det = ${det.toFixed(1)}`, midX - 28, midY + 4);

      drawArrow(ctx, O.x, O.y, V1.x, V1.y, PAL.blue, 2.8);
      drawArrow(ctx, O.x, O.y, V2.x, V2.y, PAL.emerald, 2.8);

      drawHandle(ctx, V1.x, V1.y, PAL.blue, 'v₁', activeHandle === 'v1', 10, -8);
      drawHandle(ctx, V2.x, V2.y, PAL.emerald, 'v₂', activeHandle === 'v2', 10, -8);
    },
    pickHandle: (px, py, w, h, values) => {
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.24;
      const cy = h * 0.78;
      const v1x = cx + (values.a ?? 2.5) * scale;
      const v1y = cy - (values.c ?? 0.5) * scale;
      const v2x = cx + (values.b ?? 1.0) * scale;
      const v2y = cy - (values.d ?? 2.0) * scale;
      return Math.hypot(px - v1x, py - v1y) <= Math.hypot(px - v2x, py - v2y) ? 'v1' : 'v2';
    },
    onDrag: (px, py, _dx, _dy, w, h, _values, _controls, activeHandle): DragResult => {
      const scale = Math.min(w, h) / 7.5;
      const cx = w * 0.24;
      const cy = h * 0.78;
      const rx = snapHalf(clamp((px - cx) / scale, -1.0, 4.0));
      const ry = snapHalf(clamp((cy - py) / scale, -1.0, 3.5));
      const updates: Record<string, number> =
        activeHandle === 'v2' ? { b: rx.val, d: ry.val } : { a: rx.val, c: ry.val };
      return { updates, snapped: rx.snapped && ry.snapped };
    },
    getStatusReadout: (values) => {
      const a = values.a ?? 2.5;
      const c = values.c ?? 0.5;
      const b = values.b ?? 1.0;
      const d = values.d ?? 2.0;
      const det = a * d - b * c;
      if (Math.abs(det) < 0.08) {
        return { text: 'Singulär! Fläche = 0 (nicht invertierbar)', accent: 'orange' };
      }
      if (det < 0) {
        return { text: `Orientierung gekippt! det(A) = ${det.toFixed(2)}`, accent: 'rose' };
      }
      return { text: `Flächenfaktor det(A) = ${det.toFixed(2)} (positiv)`, accent: 'teal' };
    },
    getLiveFormula: (values) => {
      const a = values.a ?? 2.5;
      const c = values.c ?? 0.5;
      const b = values.b ?? 1.0;
      const d = values.d ?? 2.0;
      const det = a * d - b * c;
      const fmt = (n: number) => n.toFixed(1).replace('.', '{,}');
      return `\\det(A) = (${fmt(a)})(${fmt(d)}) - (${fmt(b)})(${fmt(c)}) = ${fmt(det)}`;
    },
  },
};
