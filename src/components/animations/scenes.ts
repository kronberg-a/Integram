import type { AnimationControl, AnimationSceneId } from '@/types/animation';
import { GEO_LINALG_SCENES } from './geoLinAlgScenes';
import { GEO_WAVE2_SCENES } from './geoWave2Scenes';
import { LA_WAVE2_SCENES } from './laWave2Scenes';
import { GEO_WAVE3_SCENES } from './geoWave3Scenes';
import { LA_WAVE3_SCENES } from './laWave3Scenes';
import { MAE_WAVE1_SCENES } from './maeWave1Scenes';
import { MAE_WAVE2_SCENES } from './maeWave2Scenes';
import { STOCHASTIK_SCENES } from './stochastikScenes';

export interface SceneRenderContext {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  values: Record<string, number>;
  params: Record<string, number | string | boolean>;
  highlight: string | null;
  time: number;
  snapped: boolean;
  pitch: number;
  activeHandle?: string | null;
}

export interface DragResult {
  updates: Record<string, number>;
  snapped?: boolean;
  pitchDelta?: number;
}

export interface StatusReadout {
  text: string;
  accent: 'neutral' | 'teal' | 'orange' | 'rose';
}

export interface SceneDefinition {
  dragHint: string;
  render: (ctx: SceneRenderContext) => void;
  getStatusReadout: (
    values: Record<string, number>,
    params: Record<string, number | string | boolean>,
    snapped: boolean
  ) => StatusReadout;
  pickHandle?: (
    px: number,
    py: number,
    w: number,
    h: number,
    values: Record<string, number>,
    controls: AnimationControl[]
  ) => string | null;
  onDrag?: (
    px: number,
    py: number,
    dx: number,
    dy: number,
    w: number,
    h: number,
    values: Record<string, number>,
    controls: AnimationControl[],
    activeHandle?: string | null
  ) => DragResult | null;
  getLiveFormula?: (
    values: Record<string, number>,
    params: Record<string, number | string | boolean>
  ) => string | null;
}

const C = {
  grid: '#eef0f4',
  axis: '#475569',
  ink: '#18191c',
  muted: '#475569',
  dimFill: 'rgba(148, 163, 184, 0.10)',
  dimStroke: '#cbd5e1',
  dimHatch: 'rgba(148, 163, 184, 0.22)',
  dimText: '#94a3b8',
  violet: '#4338ca',
  violetSoft: 'rgba(67, 56, 202, 0.12)',
  orange: '#f97316',
  orangeSoft: 'rgba(249, 115, 22, 0.18)',
  teal: '#0d9488',
  tealSoft: 'rgba(13, 148, 136, 0.22)',
  tealHatch: 'rgba(13, 148, 136, 0.34)',
  rose: '#e11d48',
  roseSoft: 'rgba(225, 29, 72, 0.22)',
  roseHatch: 'rgba(225, 29, 72, 0.34)',
  orangeHatch: 'rgba(249, 115, 22, 0.38)',
};

/**
 * Integral-Flächen-Standard: Füllt einen Pfad satt-transparent und legt eine
 * präzise 45°-Diagonalschraffur darüber, damit die berechnete Integralfläche sofort sichtbar ist.
 */
function fillAndHatchPath(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  buildPath: () => void,
  fillStyle: string,
  hatchColor: string,
  hatchStep = 9,
  reverseAngle = false
) {
  ctx.save();
  buildPath();
  ctx.fillStyle = fillStyle;
  ctx.fill();
  ctx.clip();

  ctx.strokeStyle = hatchColor;
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  const span = w + h;
  if (!reverseAngle) {
    for (let d = -h; d <= span; d += hatchStep) {
      ctx.moveTo(d, h);
      ctx.lineTo(d + h, 0);
    }
  } else {
    for (let d = -h; d <= span; d += hatchStep) {
      ctx.moveTo(d, 0);
      ctx.lineTo(d + h, h);
    }
  }
  ctx.stroke();
  ctx.restore();
}

/** Vertikale Integrationsgrenze (a oder b) mit klarem Label und optionalem Zieh-Griff */
function drawBoundaryStake(
  ctx: CanvasRenderingContext2D,
  xPx: number,
  y0Px: number,
  yTopPx: number,
  label: string,
  color: string,
  draggable = false
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = draggable ? 2.2 : 1.8;
  ctx.beginPath();
  ctx.moveTo(xPx, y0Px);
  ctx.lineTo(xPx, yTopPx);
  ctx.stroke();

  // Base marker on x-axis
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(xPx, y0Px, draggable ? 4.5 : 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Clean label pill below x-axis
  ctx.font = '700 10.5px "JetBrains Mono", monospace';
  const tw = ctx.measureText(label).width;
  const pw = tw + 10;
  const ph = 16;
  const ly = Math.min(y0Px + 14, ctx.canvas.height / (window.devicePixelRatio || 1) - 12);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.roundRect(xPx - pw / 2, ly - ph / 2, pw, ph, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, xPx, ly + 0.5);

  if (draggable) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(xPx, yTopPx, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.stroke();
  }
  ctx.restore();
}

/** Kompaktes Live-Flächenlabel direkt im Schwerpunkt der schraffierten Fläche */
function drawAreaBadge(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  text: string,
  accent: 'teal' | 'rose' | 'orange' = 'teal'
) {
  ctx.save();
  ctx.font = '700 11px "JetBrains Mono", monospace';
  const tw = ctx.measureText(text).width;
  const pw = tw + 14;
  const ph = 20;
  const strokeCol = accent === 'rose' ? C.rose : accent === 'orange' ? C.orange : C.teal;
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.strokeStyle = strokeCol;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.roundRect(cx - pw / 2, cy - ph / 2, pw, ph, 6);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = strokeCol;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, cx, cy + 0.5);
  ctx.restore();
}

interface PlotTransform {
  toX: (x: number) => number;
  toY: (y: number) => number;
  fromX: (px: number) => number;
  fromY: (py: number) => number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

function createPlot(
  w: number,
  h: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  aspectEqual = false
): PlotTransform {
  const padL = 36;
  const padR = 20;
  const padT = 18;
  const padB = 28;
  const innerW = Math.max(40, w - padL - padR);
  const innerH = Math.max(40, h - padT - padB);

  let axMin = xMin;
  let axMax = xMax;
  let ayMin = yMin;
  let ayMax = yMax;

  if (aspectEqual) {
    const xSpan = xMax - xMin;
    const ySpan = yMax - yMin;
    const scaleX = innerW / xSpan;
    const scaleY = innerH / ySpan;
    if (scaleX > scaleY) {
      const targetXSpan = innerW / scaleY;
      const cx = (xMin + xMax) / 2;
      axMin = cx - targetXSpan / 2;
      axMax = cx + targetXSpan / 2;
    } else {
      const targetYSpan = innerH / scaleX;
      const cy = (yMin + yMax) / 2;
      ayMin = cy - targetYSpan / 2;
      ayMax = cy + targetYSpan / 2;
    }
  }

  const toX = (x: number) => padL + ((x - axMin) / (axMax - axMin)) * innerW;
  const toY = (y: number) => padT + innerH - ((y - ayMin) / (ayMax - ayMin)) * innerH;
  const fromX = (px: number) => axMin + ((px - padL) / innerW) * (axMax - axMin);
  const fromY = (py: number) => ayMin + ((padT + innerH - py) / innerH) * (ayMax - ayMin);

  return { toX, toY, fromX, fromY, xMin: axMin, xMax: axMax, yMin: ayMin, yMax: ayMax };
}

function drawPrecisionAxes(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  plot: PlotTransform,
  opts?: {
    xLabel?: string;
    yLabel?: string;
    piTicks?: boolean;
    xStep?: number;
    yStep?: number;
  }
) {
  const { toX, toY, xMin, xMax, yMin, yMax } = plot;
  const xStep = opts?.piTicks ? Math.PI / 2 : (opts?.xStep ?? 1);
  const yStep = opts?.yStep ?? 1;

  // Clean subtle grid
  ctx.strokeStyle = C.grid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  const startX = Math.ceil(xMin / xStep) * xStep;
  for (let gx = startX; gx <= xMax + 1e-6; gx += xStep) {
    const px = toX(gx);
    ctx.moveTo(px, 8);
    ctx.lineTo(px, h - 8);
  }
  const startY = Math.ceil(yMin / yStep) * yStep;
  for (let gy = startY; gy <= yMax + 1e-6; gy += yStep) {
    const py = toY(gy);
    ctx.moveTo(8, py);
    ctx.lineTo(w - 8, py);
  }
  ctx.stroke();

  const xAxisY = Math.max(16, Math.min(h - 22, toY(0)));
  const yAxisX = Math.max(26, Math.min(w - 16, toX(0)));

  // Axes with crisp arrowheads
  ctx.strokeStyle = C.axis;
  ctx.fillStyle = C.axis;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(10, xAxisY);
  ctx.lineTo(w - 10, xAxisY);
  ctx.moveTo(yAxisX, h - 10);
  ctx.lineTo(yAxisX, 10);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w - 10, xAxisY);
  ctx.lineTo(w - 17, xAxisY - 4);
  ctx.lineTo(w - 17, xAxisY + 4);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(yAxisX, 10);
  ctx.lineTo(yAxisX - 4, 17);
  ctx.lineTo(yAxisX + 4, 17);
  ctx.closePath();
  ctx.fill();

  // Larger, high-contrast mobile-readable ticks (11.5px!)
  ctx.font = '600 11.5px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = C.muted;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';

  for (let gx = startX; gx <= xMax + 1e-6; gx += xStep) {
    if (Math.abs(gx) < 1e-4) continue;
    const px = toX(gx);
    if (px < 24 || px > w - 22) continue;
    ctx.beginPath();
    ctx.moveTo(px, xAxisY - 3.5);
    ctx.lineTo(px, xAxisY + 3.5);
    ctx.stroke();

    let lbl = Number.isInteger(gx) ? String(gx) : gx.toFixed(1);
    if (opts?.piTicks) {
      const k = Math.round(gx / (Math.PI / 2));
      if (k === -2) lbl = '-π';
      else if (k === -1) lbl = '-π/2';
      else if (k === 1) lbl = 'π/2';
      else if (k === 2) lbl = 'π';
      else if (k === -3) lbl = '-3π/2';
      else if (k === 3) lbl = '3π/2';
      else lbl = `${k}π/2`;
    }
    ctx.fillText(lbl, px, xAxisY + 6);
  }

  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  for (let gy = startY; gy <= yMax + 1e-6; gy += yStep) {
    if (Math.abs(gy) < 1e-4) continue;
    const py = toY(gy);
    if (py < 20 || py > h - 22) continue;
    ctx.beginPath();
    ctx.moveTo(yAxisX - 3.5, py);
    ctx.lineTo(yAxisX + 3.5, py);
    ctx.stroke();
    ctx.fillText(Number.isInteger(gy) ? String(gy) : gy.toFixed(1), yAxisX - 7, py);
  }

  // Crisp 13px Axis Labels
  ctx.font = 'italic 700 13px Inter, system-ui, sans-serif';
  ctx.fillStyle = C.ink;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'bottom';
  ctx.fillText(opts?.xLabel ?? 'x', w - 10, xAxisY - 7);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(opts?.yLabel ?? 'y', yAxisX + 8, 10);
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function factorial(k: number): number {
  let res = 1;
  for (let i = 2; i <= k; i++) res *= i;
  return res;
}

function taylorSin(x: number, degree: number): number {
  let sum = 0;
  for (let k = 0; 2 * k + 1 <= degree; k++) {
    const p = 2 * k + 1;
    sum += ((k % 2 === 0 ? 1 : -1) * Math.pow(x, p)) / factorial(p);
  }
  return sum;
}

export const SCENES: Record<AnimationSceneId, SceneDefinition> = {
  'car-speedometer': {
    dragHint: 'Auto ziehen',
    getStatusReadout: (values, params) => {
      const t = values.t ?? 2;
      const resolved = Boolean(params.resolved);
      return {
        text: `t = ${t.toFixed(2)}s  ·  s(t) = ${(t * t).toFixed(2)}m`,
        accent: resolved ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values, params }) => {
      const t = values.t ?? 2;
      const resolved = Boolean(params.resolved);
      const s = t * t;
      const v = 2 * t;

      const roadY = h * 0.78;
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(26, roadY);
      ctx.lineTo(w - 26, roadY);
      ctx.stroke();

      ctx.fillStyle = C.muted;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      for (let m = 0; m <= 9; m += 1) {
        const px = 30 + (m / 9) * (w - 60);
        const major = m % 2 === 0;
        ctx.beginPath();
        ctx.moveTo(px, roadY - (major ? 6 : 3));
        ctx.lineTo(px, roadY + (major ? 6 : 3));
        ctx.strokeStyle = major ? '#475569' : '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.stroke();
        if (major) ctx.fillText(`${m}m`, px, roadY + 20);
      }

      const carX = 30 + (Math.min(9, s) / 9) * (w - 60);
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.moveTo(30, roadY);
      ctx.lineTo(carX, roadY);
      ctx.stroke();

      // Car
      ctx.save();
      ctx.translate(carX, roadY - 16);
      ctx.fillStyle = C.violet;
      ctx.beginPath();
      ctx.roundRect(-24, -12, 48, 18, 7);
      ctx.fill();
      ctx.fillStyle = '#e0e7ff';
      ctx.beginPath();
      ctx.roundRect(-13, -20, 26, 12, 6);
      ctx.fill();
      ctx.fillStyle = C.ink;
      ctx.beginPath();
      ctx.arc(-13, 8, 5.5, 0, Math.PI * 2);
      ctx.arc(13, 8, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Large Braun Precision Speedometer
      const cx = w * 0.5;
      const cy = h * 0.42;
      const r = Math.min(w, h) * 0.3;

      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * 0.85, Math.PI * 2.15);
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.stroke();

      const frac = resolved ? Math.min(1, v / 6) : 0.48 + 0.1 * Math.sin(t * 4);
      const endAngle = Math.PI * 0.85 + frac * Math.PI * 1.3;
      ctx.beginPath();
      ctx.arc(cx, cy, r, Math.PI * 0.85, endAngle);
      ctx.strokeStyle = resolved ? C.teal : C.orange;
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(endAngle) * (r - 15), cy + Math.sin(endAngle) * (r - 15));
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = C.ink;
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = resolved ? C.teal : C.orange;
      ctx.font = '700 20px "JetBrains Mono", monospace';
      ctx.fillText(resolved ? `${v.toFixed(2)} m/s` : '? m/s', cx, cy + r * 0.58);
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 30) / Math.max(40, w - 60), 0, 1);
      const sTarget = frac * 9;
      const tVal = clamp(Math.sqrt(sTarget), ctrl.min, ctrl.max);
      const snapped = Math.abs(tVal - 2.0) < 0.08;
      return { updates: { [ctrl.id]: snapped ? 2.0 : Number(tVal.toFixed(2)) }, snapped };
    },
    getLiveFormula: (values, params) => {
      const t = values.t ?? 2;
      const resolved = Boolean(params.resolved);
      if (resolved) {
        return `v(${t.toFixed(2)}) = 2 \\cdot ${t.toFixed(2)} = ${(2 * t).toFixed(2)}\\,\\text{m/s}`;
      }
      return `s(${t.toFixed(2)}) = (${t.toFixed(2)})^2 = ${(t * t).toFixed(2)}\\,\\text{m}`;
    },
  },

  'secant-to-tangent': {
    dragHint: 'Punkt Q ziehen',
    getStatusReadout: (values, _params, snapped) => {
      const hVal = values.h ?? 1.0;
      const isTangent = Math.abs(hVal) <= 0.04 || snapped;
      const slope = isTangent ? 2.0 : ((1 + hVal) * (1 + hVal) - 1) / hVal;
      return {
        text: isTangent
          ? `Tangente · f'(1) = 2.00`
          : `h = ${hVal.toFixed(2)}  ·  m = ${slope.toFixed(2)}`,
        accent: isTangent ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values, highlight, snapped }) => {
      const x0 = 1.0;
      const hVal = values.h ?? 1.0;
      const plot = createPlot(w, h, -0.4, 2.9, -0.5, 6.2);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 1, yStep: 1 });
      const { toX, toY } = plot;

      // Crisp 3px Parabola
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = highlight === 'curve' ? 4.2 : 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(x * x);
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      const y0 = x0 * x0;
      const x1 = x0 + hVal;
      const y1 = x1 * x1;
      const isTangent = Math.abs(hVal) <= 0.04 || snapped;
      const slope = isTangent ? 2 * x0 : (y1 - y0) / hVal;

      // Dashed projection lines
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toX(x0), toY(0));
      ctx.lineTo(toX(x0), toY(y0));
      ctx.lineTo(toX(0), toY(y0));
      if (!isTangent) {
        ctx.moveTo(toX(x1), toY(0));
        ctx.lineTo(toX(x1), toY(y1));
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Slope triangle + right-angle square
      if (!isTangent) {
        ctx.fillStyle = C.tealSoft;
        ctx.beginPath();
        ctx.moveTo(toX(x0), toY(y0));
        ctx.lineTo(toX(x1), toY(y0));
        ctx.lineTo(toX(x1), toY(y1));
        ctx.closePath();
        ctx.fill();

        const sq = 9;
        const dirX = hVal > 0 ? -sq : sq;
        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(toX(x1) + dirX, toY(y0) - sq, sq, sq);

        ctx.strokeStyle = highlight === 'dx' ? C.violet : '#6366f1';
        ctx.lineWidth = highlight === 'dx' ? 4 : 2.5;
        ctx.beginPath();
        ctx.moveTo(toX(x0), toY(y0));
        ctx.lineTo(toX(x1), toY(y0));
        ctx.stroke();

        ctx.strokeStyle = highlight === 'dy' ? C.orange : '#fb923c';
        ctx.lineWidth = highlight === 'dy' ? 4 : 2.5;
        ctx.beginPath();
        ctx.moveTo(toX(x1), toY(y0));
        ctx.lineTo(toX(x1), toY(y1));
        ctx.stroke();
      }

      // Secant / Tangent line
      ctx.strokeStyle = isTangent ? C.teal : C.orange;
      ctx.lineWidth = highlight === 'slope' ? 4 : 2.8;
      ctx.beginPath();
      ctx.moveTo(toX(plot.xMin), toY(y0 + slope * (plot.xMin - x0)));
      ctx.lineTo(toX(plot.xMax), toY(y0 + slope * (plot.xMax - x0)));
      ctx.stroke();

      // Point P(1, 1)
      ctx.fillStyle = highlight === 'point' || isTangent ? C.teal : C.ink;
      ctx.beginPath();
      ctx.arc(toX(x0), toY(y0), isTangent ? 7.5 : 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Thumb-friendly Point Q
      if (!isTangent) {
        ctx.fillStyle = C.orangeSoft;
        ctx.beginPath();
        ctx.arc(toX(x1), toY(y1), 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = C.orange;
        ctx.beginPath();
        ctx.arc(toX(x1), toY(y1), 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -0.4, 2.9, -0.5, 6.2);
      const rawH = clamp(plot.fromX(px) - 1.0, ctrl.min, ctrl.max);
      const snapped = rawH <= 0.05;
      return {
        updates: { [ctrl.id]: snapped ? ctrl.min : Number(rawH.toFixed(2)) },
        snapped,
      };
    },
    getLiveFormula: (values) => {
      const hVal = values.h ?? 1.0;
      if (hVal <= 0.04) {
        return `\\lim_{h\\to 0} \\frac{(1+h)^2 - 1^2}{h} = 2{,}00`;
      }
      const dy = (1 + hVal) * (1 + hVal) - 1;
      return `\\frac{(1+${hVal.toFixed(2)})^2 - 1^2}{${hVal.toFixed(2)}} = \\frac{${dy.toFixed(2)}}{${hVal.toFixed(2)}} = ${(dy / hVal).toFixed(2)}`;
    },
  },

  'abs-value-corner': {
    dragHint: 'Horizontal ziehen',
    getStatusReadout: () => ({
      text: `Links: m = -1  ≠  Rechts: m = +1`,
      accent: 'rose',
    }),
    render: ({ ctx, w, h, values }) => {
      const hVal = values.h ?? 0.8;
      const plot = createPlot(w, h, -2.1, 2.1, -0.4, 2.1, true);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: '|x|', xStep: 1, yStep: 1 });
      const { toX, toY } = plot;

      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(toX(plot.xMin), toY(Math.abs(plot.xMin)));
      ctx.lineTo(toX(0), toY(0));
      ctx.lineTo(toX(plot.xMax), toY(Math.abs(plot.xMax)));
      ctx.stroke();

      ctx.strokeStyle = C.rose;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(toX(-hVal), toY(hVal));
      ctx.lineTo(toX(0), toY(0));
      ctx.stroke();

      ctx.strokeStyle = C.teal;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(0));
      ctx.lineTo(toX(hVal), toY(hVal));
      ctx.stroke();

      for (const [ptX, ptY, col] of [
        [-hVal, hVal, C.rose],
        [hVal, hVal, C.teal],
        [0, 0, C.ink],
      ] as const) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(toX(ptX), toY(ptY), 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -2.1, 2.1, -0.4, 2.1, true);
      const val = clamp(Math.abs(plot.fromX(px)), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(val.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const h = values.h ?? 0.8;
      return `\\frac{|-${h.toFixed(2)}|}{-${h.toFixed(2)}} = -1 \\;\\neq\\; +1 = \\frac{|+${h.toFixed(2)}|}{+${h.toFixed(2)}}`;
    },
  },

  'limit-epsilon-delta': {
    dragHint: 'Punkt x ziehen',
    getStatusReadout: (values, _params, snapped) => {
      const xVal = values.x ?? 0.6;
      const nearZero = Math.abs(xVal) <= 0.04 || snapped;
      const yMid = nearZero ? 1 : Math.sin(xVal) / xVal;
      return {
        text: nearZero
          ? `x → 0 · Grenzwert = 1.0000`
          : `x = ${xVal.toFixed(2)}  ·  sin(x)/x = ${yMid.toFixed(4)}`,
        accent: nearZero ? 'teal' : 'neutral',
      };
    },
    render: ({ ctx, w, h, values, highlight, snapped }) => {
      const xVal = values.x ?? 0.6;
      const plot = createPlot(w, h, -Math.PI, Math.PI, -0.25, 1.25);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x (rad)', yLabel: 'y', piTicks: true, yStep: 0.5 });
      const { toX, toY } = plot;

      ctx.fillStyle = highlight === 'squeeze' ? 'rgba(13, 148, 136, 0.22)' : 'rgba(13, 148, 136, 0.1)';
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 3) {
        if (px === 12) ctx.moveTo(px, toY(1));
        else ctx.lineTo(px, toY(1));
      }
      for (let px = w - 12; px >= 12; px -= 3) {
        const x = plot.fromX(px);
        ctx.lineTo(px, toY(Math.cos(x)));
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = C.teal;
      ctx.lineWidth = highlight === 'upper' ? 3.5 : 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(12, toY(1));
      ctx.lineTo(w - 12, toY(1));
      ctx.stroke();

      ctx.strokeStyle = C.orange;
      ctx.lineWidth = highlight === 'lower' ? 3.5 : 2.2;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(Math.cos(x));
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.strokeStyle = C.violet;
      ctx.lineWidth = highlight === 'middle' ? 4 : 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const y = Math.abs(x) < 1e-4 ? 1 : Math.sin(x) / x;
        const py = toY(y);
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Hollow discontinuity circle at (0, 1)
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(toX(0), toY(1), 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      const nearZero = Math.abs(xVal) <= 0.04 || snapped;
      const yMid = nearZero ? 1 : Math.sin(xVal) / xVal;
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.4)';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toX(xVal), toY(0));
      ctx.lineTo(toX(xVal), toY(1));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = nearZero ? C.tealSoft : C.orangeSoft;
      ctx.beginPath();
      ctx.arc(toX(xVal), toY(yMid), 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = nearZero ? C.teal : C.orange;
      ctx.beginPath();
      ctx.arc(toX(xVal), toY(yMid), 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -Math.PI, Math.PI, -0.25, 1.25);
      const rawX = clamp(plot.fromX(px), ctrl.min, ctrl.max);
      const snapped = Math.abs(rawX) <= 0.05;
      return {
        updates: { [ctrl.id]: snapped ? 0.01 : Number(rawX.toFixed(2)) },
        snapped,
      };
    },
    getLiveFormula: (values) => {
      const x = values.x ?? 0.6;
      if (Math.abs(x) <= 0.04) {
        return `\\cos(0) = 1 \\;\\le\\; \\lim_{x\\to 0}\\frac{\\sin x}{x} \\;\\le\\; 1`;
      }
      const c = Math.cos(x);
      const m = Math.sin(x) / x;
      return `${c.toFixed(4)} \\le \\frac{\\sin(${x.toFixed(2)})}{${x.toFixed(2)}} = ${m.toFixed(4)} \\le 1`;
    },
  },

  'riemann-sum': {
    dragHint: 'Ziehen für n',
    getStatusReadout: (values) => {
      const n = Math.max(2, Math.round(values.n ?? 6));
      const dx = 2 / n;
      let sum = 0;
      for (let i = 1; i <= n; i++) sum += Math.pow(i * dx, 2) * dx;
      const err = Math.abs(sum - 8 / 3);
      return {
        text: `n = ${n}  ·  Rₙ = ${sum.toFixed(3)}  ·  Δ = ${err.toFixed(3)}`,
        accent: n >= 36 ? 'teal' : 'neutral',
      };
    },
    render: ({ ctx, w, h, values, highlight }) => {
      const n = Math.max(2, Math.round(values.n ?? 6));
      const a = 0;
      const b = 2;
      const dx = (b - a) / n;
      const plot = createPlot(w, h, -0.3, 2.35, -0.45, 4.4);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'x²', xStep: 0.5, yStep: 1 });
      const { toX, toY } = plot;

      // 1. Exact hatched integral area under y = x² on [0, 2]
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(a), toY(0));
          for (let i = 0; i <= 50; i++) {
            const x = a + (i / 50) * (b - a);
            ctx.lineTo(toX(x), toY(x * x));
          }
          ctx.lineTo(toX(b), toY(0));
          ctx.closePath();
        },
        highlight === 'area' ? 'rgba(13, 148, 136, 0.30)' : C.tealSoft,
        C.tealHatch,
        8
      );

      // 2. Riemann rectangles overlaid cleanly so overhang is immediately clear
      for (let i = 1; i <= n; i++) {
        const xi = a + i * dx;
        const yi = xi * xi;
        ctx.fillStyle = highlight === 'dx' ? 'rgba(249, 115, 22, 0.20)' : 'rgba(249, 115, 22, 0.10)';
        ctx.strokeStyle = highlight === 'dx' ? C.orange : 'rgba(249, 115, 22, 0.72)';
        ctx.lineWidth = n > 24 ? 0.9 : 1.5;
        ctx.fillRect(toX(xi - dx), toY(yi), toX(xi) - toX(xi - dx), toY(0) - toY(yi));
        ctx.strokeRect(toX(xi - dx), toY(yi), toX(xi) - toX(xi - dx), toY(0) - toY(yi));
      }

      // 3. Curve y = x²
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = highlight === 'curve' ? 4 : 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(x * x);
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // 4. Vertical integration bounds a = 0 and b = 2 + Area badge
      drawBoundaryStake(ctx, toX(a), toY(0), toY(0), 'a=0', C.teal, false);
      drawBoundaryStake(ctx, toX(b), toY(0), toY(4), 'b=2', C.teal, false);
      drawAreaBadge(ctx, toX(1.42), toY(0.85), '∫ = 2,67', 'teal');
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 24) / Math.max(40, w - 48), 0, 1);
      const n = Math.round(ctrl.min + frac * (ctrl.max - ctrl.min));
      return { updates: { [ctrl.id]: n }, snapped: n === ctrl.max };
    },
    getLiveFormula: (values) => {
      const n = Math.max(2, Math.round(values.n ?? 6));
      const dx = 2 / n;
      let sum = 0;
      for (let i = 1; i <= n; i++) sum += Math.pow(i * dx, 2) * dx;
      return `R_{${n}} = ${sum.toFixed(4)} \\quad (\\text{Exakt: } \\tfrac{8}{3} \\approx 2{,}6667)`;
    },
  },

  'taylor-polynomial': {
    dragHint: 'Ziehen für Grad N',
    getStatusReadout: (values) => {
      const rawDeg = Math.round(values.degree ?? 3);
      const degree = rawDeg % 2 === 0 ? rawDeg + 1 : rawDeg;
      const err = Math.abs(taylorSin(0.5, degree) - Math.sin(0.5));
      return {
        text: `Grad N = ${degree}  ·  Fehler @ 0.5: ${err.toExponential(1)}`,
        accent: err < 1e-4 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values, highlight }) => {
      const rawDeg = Math.round(values.degree ?? 3);
      const degree = rawDeg % 2 === 0 ? rawDeg + 1 : rawDeg;
      const plot = createPlot(w, h, -Math.PI * 1.35, Math.PI * 1.35, -1.7, 1.7);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', piTicks: true, yStep: 1 });
      const { toX, toY } = plot;

      ctx.strokeStyle = C.violet;
      ctx.lineWidth = highlight === 'target' ? 4 : 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(Math.sin(x));
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.strokeStyle = C.orange;
      ctx.lineWidth = highlight === 'poly' ? 4 : 3;
      ctx.beginPath();
      let started = false;
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const y = taylorSin(x, degree);
        if (Math.abs(y) > 3.5) {
          started = false;
          continue;
        }
        const py = toY(y);
        if (!started) {
          ctx.moveTo(px, py);
          started = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      const approx = taylorSin(0.5, degree);
      ctx.fillStyle = C.teal;
      ctx.beginPath();
      ctx.arc(toX(0.5), toY(approx), 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 24) / Math.max(40, w - 48), 0, 1);
      const odds = [1, 3, 5, 7, 9];
      const deg = odds[Math.min(odds.length - 1, Math.floor(frac * odds.length))];
      return { updates: { [ctrl.id]: deg }, snapped: deg >= 5 };
    },
    getLiveFormula: (values) => {
      const rawDeg = Math.round(values.degree ?? 3);
      const d = rawDeg % 2 === 0 ? rawDeg + 1 : rawDeg;
      const val = taylorSin(0.5, d);
      return `T_{${d}}(0{,}5) = ${val.toFixed(6)} \\quad (\\sin 0{,}5 \\approx 0{,}479426)`;
    },
  },

  'partial-derivative-3d': {
    dragHint: '3D drehen',
    getStatusReadout: (values) => {
      const y0 = values.y0 ?? 0.6;
      return {
        text: `Schnitt y₀ = ${y0.toFixed(1)}  ·  ∂f/∂x(0.8) = 1.60`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values, highlight, pitch }) => {
      const y0 = values.y0 ?? 0.6;
      const yaw = values.angle ?? 0.65;
      const f = (x: number, y: number) => 0.36 * (x * x + y * y);

      const project = (x: number, y: number, z: number) => {
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const x1 = x * cosY - y * sinY;
        const y1 = x * sinY + y * cosY;
        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);
        const z2 = z * cosP - y1 * sinP;
        const depth = y1 * cosP + z * sinP;
        const scale = Math.min(w, h) * 0.27;
        return {
          px: w * 0.5 + x1 * scale,
          py: h * 0.68 - z2 * scale,
          depth,
        };
      };

      const o = project(0, 0, 0);
      for (const [ax, ay, az, lbl] of [
        [1.9, 0, 0, 'x'],
        [0, 1.9, 0, 'y'],
        [0, 0, 1.85, 'z'],
      ] as const) {
        const e = project(ax, ay, az);
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(o.px, o.py);
        ctx.lineTo(e.px, e.py);
        ctx.stroke();
        ctx.fillStyle = C.ink;
        ctx.font = 'italic 700 13px Inter, sans-serif';
        ctx.fillText(lbl, e.px + 5, e.py + 3);
      }

      const steps = 10;
      const minC = -1.4;
      const maxC = 1.4;
      const step = (maxC - minC) / steps;
      const quads: { pts: { px: number; py: number }[]; depth: number; zAvg: number }[] = [];

      for (let i = 0; i < steps; i++) {
        for (let j = 0; j < steps; j++) {
          const x = minC + i * step;
          const y = minC + j * step;
          const p1 = project(x, y, f(x, y));
          const p2 = project(x + step, y, f(x + step, y));
          const p3 = project(x + step, y + step, f(x + step, y + step));
          const p4 = project(x, y + step, f(x, y + step));
          const zAvg = (f(x, y) + f(x + step, y + step)) * 0.5;
          quads.push({
            pts: [p1, p2, p3, p4],
            depth: (p1.depth + p2.depth + p3.depth + p4.depth) * 0.25,
            zAvg,
          });
        }
      }
      quads.sort((a, b) => a.depth - b.depth);

      for (const q of quads) {
        const shade = Math.min(1, q.zAvg / 1.4);
        ctx.fillStyle = `rgba(67, 56, 202, ${(0.07 + shade * 0.14).toFixed(3)})`;
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(q.pts[0].px, q.pts[0].py);
        ctx.lineTo(q.pts[1].px, q.pts[1].py);
        ctx.lineTo(q.pts[2].px, q.pts[2].py);
        ctx.lineTo(q.pts[3].px, q.pts[3].py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      const pl1 = project(-1.45, y0, 0);
      const pl2 = project(1.45, y0, 0);
      const pl3 = project(1.45, y0, 1.55);
      const pl4 = project(-1.45, y0, 1.55);
      ctx.fillStyle = 'rgba(13, 148, 136, 0.11)';
      ctx.strokeStyle = 'rgba(13, 148, 136, 0.5)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(pl1.px, pl1.py);
      ctx.lineTo(pl2.px, pl2.py);
      ctx.lineTo(pl3.px, pl3.py);
      ctx.lineTo(pl4.px, pl4.py);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = highlight === 'slice' ? C.teal : C.violet;
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const gx = -1.4 + (i / 36) * 2.8;
        const p = project(gx, y0, f(gx, y0));
        if (i === 0) ctx.moveTo(p.px, p.py);
        else ctx.lineTo(p.px, p.py);
      }
      ctx.stroke();

      const x0 = 0.8;
      const z0 = f(x0, y0);
      const dfdx = 0.72 * x0;
      const pA = project(x0 - 0.75, y0, z0 - dfdx * 0.75);
      const pB = project(x0 + 0.75, y0, z0 + dfdx * 0.75);
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = highlight === 'tangent' ? 4.4 : 3.2;
      ctx.beginPath();
      ctx.moveTo(pA.px, pA.py);
      ctx.lineTo(pB.px, pB.py);
      ctx.stroke();

      const p0 = project(x0, y0, z0);
      ctx.fillStyle = C.orange;
      ctx.beginPath();
      ctx.arc(p0.px, p0.py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    },
    onDrag: (_px, _py, dx, dy, _w, _h, values, controls) => {
      const angleCtrl = controls.find((c) => c.id === 'angle');
      const curYaw = values.angle ?? 0.65;
      const nextYaw = curYaw + dx * 0.012;
      const updates: Record<string, number> = {};
      if (angleCtrl) {
        updates.angle = clamp(Number(nextYaw.toFixed(2)), angleCtrl.min, angleCtrl.max);
      } else {
        updates.angle = nextYaw;
      }
      return { updates, pitchDelta: dy * 0.008 };
    },
    getLiveFormula: (values) => {
      const y0 = values.y0 ?? 0.6;
      return `f(x, ${y0.toFixed(1)}) = x^2 + ${(y0 * y0).toFixed(2)} \\;\\Longrightarrow\\; \\frac{\\partial f}{\\partial x} = 2x`;
    },
  },

  'gradient-field-3d': {
    dragHint: 'Punkt (x, y) ziehen',
    getStatusReadout: (values) => {
      const x = values.x ?? 1.0;
      const y = values.y ?? 0.6;
      return {
        text: `∇f(${x.toFixed(1)}, ${y.toFixed(1)}) = (${(2 * x).toFixed(1)}, ${(2 * y).toFixed(1)})`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const pxVal = values.x ?? 1.0;
      const pyVal = values.y ?? 0.6;
      const plot = createPlot(w, h, -2.0, 2.0, -1.5, 1.5, true);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 1, yStep: 1 });
      const { toX, toY } = plot;

      for (const r of [0.5, 1.0, 1.5, 2.0]) {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i <= 72; i++) {
          const a = (i / 72) * Math.PI * 2;
          const sx = toX(Math.cos(a) * r);
          const sy = toY(Math.sin(a) * r);
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        ctx.stroke();
      }

      ctx.strokeStyle = 'rgba(67, 56, 202, 0.25)';
      ctx.lineWidth = 1.3;
      for (let gx = -1.6; gx <= 1.61; gx += 0.8) {
        for (let gy = -1.2; gy <= 1.21; gy += 0.6) {
          if (Math.hypot(gx, gy) < 0.2) continue;
          ctx.beginPath();
          ctx.moveTo(toX(gx), toY(gy));
          ctx.lineTo(toX(gx + gx * 0.2), toY(gy + gy * 0.2));
          ctx.stroke();
        }
      }

      const sx = toX(pxVal);
      const sy = toY(pyVal);
      const ex = toX(pxVal + pxVal * 0.35);
      const ey = toY(pyVal + pyVal * 0.35);
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      const ang = Math.atan2(ey - sy, ex - sx);
      ctx.fillStyle = C.orange;
      ctx.beginPath();
      ctx.moveTo(ex, ey);
      ctx.lineTo(ex - 10 * Math.cos(ang - 0.4), ey - 10 * Math.sin(ang - 0.4));
      ctx.lineTo(ex - 10 * Math.cos(ang + 0.4), ey - 10 * Math.sin(ang + 0.4));
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = C.tealSoft;
      ctx.beginPath();
      ctx.arc(sx, sy, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.teal;
      ctx.beginPath();
      ctx.arc(sx, sy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    },
    onDrag: (px, py, _dx, _dy, w, h, _values, controls) => {
      const plot = createPlot(w, h, -2.0, 2.0, -1.5, 1.5, true);
      const xCtrl = controls.find((c) => c.id === 'x');
      const yCtrl = controls.find((c) => c.id === 'y');
      const xVal = clamp(plot.fromX(px), xCtrl?.min ?? -1.5, xCtrl?.max ?? 1.5);
      const yVal = clamp(plot.fromY(py), yCtrl?.min ?? -1.2, yCtrl?.max ?? 1.2);
      return {
        updates: {
          x: Number(xVal.toFixed(1)),
          y: Number(yVal.toFixed(1)),
        },
      };
    },
    getLiveFormula: (values) => {
      const x = values.x ?? 1.0;
      const y = values.y ?? 0.6;
      return `\\nabla f(${x.toFixed(1)}, ${y.toFixed(1)}) = \\begin{pmatrix} ${(2 * x).toFixed(1)} \\\\ ${(2 * y).toFixed(1)} \\end{pmatrix}`;
    },
  },

  'euler-compound': {
    dragHint: 'Ziehen für Zinsperioden n',
    getStatusReadout: (values) => {
      const n = Math.max(1, Math.round(values.n ?? 4));
      const val = Math.pow(1 + 1 / n, n);
      return {
        text: `n = ${n}  ·  (1 + 1/n)ⁿ = ${val.toFixed(5)}`,
        accent: n >= 40 ? 'teal' : 'neutral',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.max(1, Math.round(values.n ?? 4));
      const plot = createPlot(w, h, 0, 52, 1.5, 3.0);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'n', yLabel: 'aₙ', xStep: 10, yStep: 0.5 });
      const { toX, toY } = plot;

      // Asymptote y = e
      ctx.strokeStyle = C.teal;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(Math.E));
      ctx.lineTo(w - 14, toY(Math.E));
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = C.teal;
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('e ≈ 2.71828', w - 16, toY(Math.E) - 8);

      // Sequence points up to n
      for (let k = 1; k <= Math.min(50, n); k++) {
        const yk = Math.pow(1 + 1 / k, k);
        ctx.fillStyle = k === n ? C.orange : C.violet;
        ctx.beginPath();
        ctx.arc(toX(k), toY(yk), k === n ? 6.5 : 3.2, 0, Math.PI * 2);
        ctx.fill();
        if (k === n) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 36) / Math.max(40, w - 56), 0, 1);
      const n = Math.round(ctrl.min + frac * (ctrl.max - ctrl.min));
      return { updates: { [ctrl.id]: n }, snapped: n === ctrl.max };
    },
    getLiveFormula: (values) => {
      const n = Math.max(1, Math.round(values.n ?? 4));
      const val = Math.pow(1 + 1 / n, n);
      return `\\left(1 + \\dfrac{1}{${n}}\\right)^{${n}} = ${val.toFixed(5)} \\;\\;\\left(e \\approx 2{,}71828\\right)`;
    },
  },

  'product-rule-area': {
    dragHint: 'Horizontal ziehen für h → 0',
    getStatusReadout: (values, _params, snapped) => {
      const h = values.h ?? 0.6;
      const isLim = h <= 0.04 || snapped;
      return {
        text: isLim
          ? `h → 0 · Ecke Δf·Δg verschwindet`
          : `h = ${h.toFixed(2)}  ·  Ecke Δf·Δg = ${(h * h * 0.6).toFixed(3)}`,
        accent: isLim ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values, params, highlight }) => {
      const hVal = values.h ?? 0.6;
      const stage = typeof params.stage === 'number' ? params.stage : -1;
      const pad = 34;
      const baseW = Math.min(w - pad * 2, 260) * 0.66;
      const baseH = Math.min(h - pad * 2, 200) * 0.64;
      const ox = (w - baseW * 1.35) * 0.5 + 8;
      const oy = h - pad;

      const df = baseW * 0.42 * hVal;
      const dg = baseH * 0.45 * hVal;

      // Spotlight-Aktivierung je nach Herleitungsschritt (stage >= 0)
      const inDeriv = stage >= 0;
      const baseActive = !inDeriv;
      const rightActive = !inDeriv || stage === 0 || stage === 1 || stage === 2 || stage === 3 || stage >= 4;
      const topActive = !inDeriv || stage === 0 || stage === 1 || stage === 2 || stage === 3 || stage >= 4;
      const cornerActive = !inDeriv || stage === 0 || stage === 3;

      // Base rectangle f(x) · g(x) — in Herleitung ruhig grau im Hintergrund
      ctx.fillStyle = baseActive ? 'rgba(67, 56, 202, 0.14)' : C.dimFill;
      ctx.strokeStyle = baseActive ? C.violet : C.dimStroke;
      ctx.lineWidth = baseActive ? 2.4 : 1.5;
      ctx.fillRect(ox, oy - baseH, baseW, baseH);
      ctx.strokeRect(ox, oy - baseH, baseW, baseH);

      // Right strip: g(x) · Δf
      ctx.fillStyle = !rightActive
        ? C.dimFill
        : highlight === 'df' || stage === 2 || stage >= 4
          ? 'rgba(249, 115, 22, 0.34)'
          : C.orangeSoft;
      ctx.strokeStyle = rightActive ? C.orange : C.dimStroke;
      ctx.lineWidth = rightActive ? 2.2 : 1.4;
      ctx.fillRect(ox + baseW, oy - baseH, df, baseH);
      ctx.strokeRect(ox + baseW, oy - baseH, df, baseH);

      // Top strip: f(x) · Δg
      ctx.fillStyle = !topActive
        ? C.dimFill
        : highlight === 'dg' || stage === 2 || stage >= 4
          ? 'rgba(13, 148, 136, 0.34)'
          : C.tealSoft;
      ctx.strokeStyle = topActive ? C.teal : C.dimStroke;
      ctx.lineWidth = topActive ? 2.2 : 1.4;
      ctx.fillRect(ox, oy - baseH - dg, baseW, dg);
      ctx.strokeRect(ox, oy - baseH - dg, baseW, dg);

      // Corner: Δf · Δg (leuchtet nur im Ansatz & beim Grenzwert h → 0, sonst grau!)
      ctx.fillStyle = !cornerActive
        ? C.dimFill
        : highlight === 'corner' || stage === 3
          ? 'rgba(225, 29, 72, 0.52)'
          : 'rgba(225, 29, 72, 0.28)';
      ctx.strokeStyle = cornerActive ? C.rose : C.dimStroke;
      ctx.lineWidth = cornerActive ? 2.2 : 1.3;
      ctx.fillRect(ox + baseW, oy - baseH - dg, df, dg);
      ctx.strokeRect(ox + baseW, oy - baseH - dg, df, dg);

      // Stage 1: Highlight the horizontal cut f(x+h)·g(x) (Produktive Null!)
      if (stage === 1) {
        ctx.save();
        ctx.strokeStyle = C.orange;
        ctx.lineWidth = 3.2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(ox - 8, oy - baseH);
        ctx.lineTo(ox + baseW + df + 10, oy - baseH);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = C.orange;
        ctx.font = '700 10.5px Inter, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('Schnitt: f(x+h)·g(x)', ox + 6, oy - baseH + 14);
      }

      // Clean labels (inaktive grau)
      ctx.fillStyle = baseActive ? C.ink : C.dimText;
      ctx.font = '600 13px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('f(x) · g(x)', ox + baseW / 2, oy - baseH / 2);

      ctx.font = '600 11.5px "JetBrains Mono", monospace';
      ctx.fillStyle = baseActive ? C.violet : C.dimText;
      ctx.fillText('f(x)', ox + baseW / 2, oy + 16);
      ctx.save();
      ctx.translate(ox - 16, oy - baseH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('g(x)', 0, 0);
      ctx.restore();

      if (df > 18) {
        ctx.fillStyle = rightActive ? C.orange : C.dimText;
        ctx.fillText('Δf', ox + baseW + df / 2, oy + 16);
      }
      if (dg > 16) {
        ctx.fillStyle = topActive ? C.teal : C.dimText;
        ctx.fillText('f·Δg', ox + baseW / 2, oy - baseH - dg / 2);
      }
      if (df > 20 && dg > 16) {
        ctx.fillStyle = cornerActive ? C.rose : C.dimText;
        ctx.fillText('ΔfΔg', ox + baseW + df / 2, oy - baseH - dg / 2);
      }
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 40) / Math.max(40, w - 80), 0, 1);
      const val = clamp(ctrl.min + frac * (ctrl.max - ctrl.min), ctrl.min, ctrl.max);
      const snapped = val <= 0.05;
      return { updates: { [ctrl.id]: snapped ? ctrl.min : Number(val.toFixed(2)) }, snapped };
    },
    getLiveFormula: (values) => {
      const h = values.h ?? 0.6;
      return `\\dfrac{\\Delta A}{h} = f \\cdot \\dfrac{\\Delta g}{h} + g \\cdot \\dfrac{\\Delta f}{h} + \\underbrace{\\dfrac{\\Delta f \\cdot \\Delta g}{h}}_{\\approx\\,${(h * 0.6).toFixed(2)} \\to 0}`;
    },
  },

  'mean-value-theorem': {
    dragHint: 'Punkt c zur parallelen Tangente ziehen',
    getStatusReadout: (values, _params, snapped) => {
      const c = values.c ?? 0.6;
      // f(x) = 0.5 x^3 - 0.5 x + 1 on [0, 2]: secant slope = (4 - 1)/2 = 1.5; f'(c) = 1.5 c^2 - 0.5 = 1.5 => c = sqrt(4/3) ≈ 1.155
      const slopeC = 1.5 * c * c - 0.5;
      const isParallel = Math.abs(slopeC - 1.5) <= 0.08 || snapped;
      return {
        text: isParallel
          ? `Parallel! c ≈ 1.15 · f'(c) = 1.50`
          : `c = ${c.toFixed(2)}  ·  f'(c) = ${slopeC.toFixed(2)} (Sekante: 1.50)`,
        accent: isParallel ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values, params, snapped }) => {
      const c = values.c ?? 0.6;
      const stage = typeof params.stage === 'number' ? params.stage : -1;
      const f = (x: number) => 0.5 * x * x * x - 0.5 * x + 1;
      const df = (x: number) => 1.5 * x * x - 0.5;
      const secantY = (x: number) => f(0) + 1.5 * x;
      const plot = createPlot(w, h, -0.3, 2.4, 0, 4.6);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'f(x)', xStep: 0.5, yStep: 1 });
      const { toX, toY } = plot;

      const secantFocus = stage === 0 || stage >= 3;
      const diffFocus = stage === 1 || stage === 2;
      const tangentFocus = stage < 0 || stage >= 3;

      // Curve (gedimmt grau, wenn Sekante/Abstand/Tangente im Fokus)
      ctx.strokeStyle = stage < 0 ? C.violet : C.dimStroke;
      ctx.lineWidth = stage < 0 ? 3 : 2.2;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(f(x));
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Secant through (0,1) and (2,4)
      ctx.strokeStyle = secantFocus ? C.violet : '#94a3b8';
      ctx.lineWidth = secantFocus ? 2.8 : 1.6;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(f(0)));
      ctx.lineTo(toX(2), toY(f(2)));
      ctx.stroke();
      ctx.setLineDash([]);

      // Endpoints A and B
      for (const ex of [0, 2]) {
        ctx.fillStyle = secantFocus || stage === 2 ? C.violet : C.dimStroke;
        ctx.beginPath();
        ctx.arc(toX(ex), toY(f(ex)), secantFocus || stage === 2 ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Stage 1–2: Vertical difference h(x) = f(x) - s(x) spotlight!
      if (diffFocus) {
        ctx.strokeStyle = C.orange;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(toX(c), toY(f(c)));
        ctx.lineTo(toX(c), toY(secantY(c)));
        ctx.stroke();
        ctx.fillStyle = C.orange;
        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillText('h(x)', toX(c) + 8, (toY(f(c)) + toY(secantY(c))) / 2);
      }

      // Movable tangent at c (grau in Schritt 1–3, farbig ab Schritt 4!)
      const slope = df(c);
      const isParallel = Math.abs(slope - 1.5) <= 0.08 || snapped;
      ctx.strokeStyle = tangentFocus ? (isParallel ? C.teal : C.orange) : C.dimStroke;
      ctx.lineWidth = tangentFocus ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(toX(c - 0.65), toY(f(c) - slope * 0.65));
      ctx.lineTo(toX(c + 0.65), toY(f(c) + slope * 0.65));
      ctx.stroke();

      if (tangentFocus) {
        ctx.fillStyle = isParallel ? C.tealSoft : C.orangeSoft;
        ctx.beginPath();
        ctx.arc(toX(c), toY(f(c)), 15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = tangentFocus ? (isParallel ? C.teal : C.orange) : C.dimStroke;
      ctx.beginPath();
      ctx.arc(toX(c), toY(f(c)), tangentFocus ? 7 : 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -0.3, 2.4, 0, 4.6);
      const rawC = clamp(plot.fromX(px), ctrl.min, ctrl.max);
      const cExact = Math.sqrt(4 / 3);
      const snapped = Math.abs(rawC - cExact) <= 0.08;
      return {
        updates: { [ctrl.id]: snapped ? Number(cExact.toFixed(2)) : Number(rawC.toFixed(2)) },
        snapped,
      };
    },
    getLiveFormula: (values) => {
      const c = values.c ?? 0.6;
      const slope = 1.5 * c * c - 0.5;
      return `f'(${c.toFixed(2)}) = ${slope.toFixed(2)} \\quad \\text{vs.} \\quad \\dfrac{f(2)-f(0)}{2-0} = 1{,}50`;
    },
  },

  'ftc-area-derivative': {
    dragHint: 'Grenze x ziehen',
    getStatusReadout: (values) => {
      const x = values.x ?? 1.4;
      const fx = 0.5 * x * x + 0.6;
      const area = (x * x * x) / 6 + 0.6 * x;
      return {
        text: `x = ${x.toFixed(2)}  ·  A(x) = ${area.toFixed(2)}  ·  A'(x) = f(x) = ${fx.toFixed(2)}`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values, params }) => {
      const x = values.x ?? 1.4;
      const hSlice = values.h ?? 0.22;
      const stage = typeof params.stage === 'number' ? params.stage : -1;
      const inDeriv = stage >= 0;
      const f = (t: number) => 0.5 * t * t + 0.6;
      const area = (x * x * x) / 6 + 0.6 * x;
      const plot = createPlot(w, h, -0.25, 2.6, -0.35, 3.6);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 't', yLabel: 'f(t)', xStep: 0.5, yStep: 1 });
      const { toX, toY } = plot;

      // Accumulated area A(x): in Herleitung ruhig grau, sodass NUR der Zuwachsstreifen leuchtet!
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(0), toY(0));
          for (let i = 0; i <= 48; i++) {
            const t = (i / 48) * x;
            ctx.lineTo(toX(t), toY(f(t)));
          }
          ctx.lineTo(toX(x), toY(0));
          ctx.closePath();
        },
        inDeriv ? C.dimFill : C.tealSoft,
        inDeriv ? C.dimHatch : C.tealHatch,
        8
      );

      // Incremental orange hatched strip ΔA from x to x + hSlice
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(x), toY(0));
          for (let i = 0; i <= 14; i++) {
            const t = x + (i / 14) * hSlice;
            ctx.lineTo(toX(t), toY(f(t)));
          }
          ctx.lineTo(toX(x + hSlice), toY(0));
          ctx.closePath();
        },
        C.orangeSoft,
        C.orangeHatch,
        6,
        true
      );
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(toX(x), toY(0));
      for (let i = 0; i <= 14; i++) {
        const t = x + (i / 14) * hSlice;
        ctx.lineTo(toX(t), toY(f(t)));
      }
      ctx.lineTo(toX(x + hSlice), toY(0));
      ctx.closePath();
      ctx.stroke();

      // Curve f(t)
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const t = plot.fromX(px);
        const py = toY(f(t));
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Vertical boundary stakes at a=0 and draggable x
      drawBoundaryStake(ctx, toX(0), toY(0), toY(f(0)), 'a=0', C.teal, false);
      drawBoundaryStake(ctx, toX(x), toY(0), toY(f(x)), `x=${x.toFixed(1)}`, C.orange, true);

      // Live area badge inside shaded region
      if (x >= 0.45) {
        drawAreaBadge(ctx, toX(x * 0.52), toY(f(x * 0.5) * 0.48), `A = ${area.toFixed(2).replace('.', ',')}`, 'teal');
      }
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -0.2, 2.6, 0, 3.6);
      const xVal = clamp(plot.fromX(px), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(xVal.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const x = values.x ?? 1.4;
      const fx = 0.5 * x * x + 0.6;
      return `\\dfrac{\\Delta A}{h} \\approx f(${x.toFixed(2)}) = ${fx.toFixed(2)}`;
    },
  },

  'geometric-series': {
    dragHint: 'Ziehen für Faktor q',
    getStatusReadout: (values) => {
      const q = values.q ?? 0.5;
      const conv = Math.abs(q) < 1;
      return {
        text: conv
          ? `q = ${q.toFixed(2)} · Konvergiert → ${(1 / (1 - q)).toFixed(2)}`
          : `q = ${q.toFixed(2)} · Divergiert (|q| ≥ 1)`,
        accent: conv ? 'teal' : 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const q = values.q ?? 0.5;
      const N = 10;
      const conv = Math.abs(q) < 1;
      const limit = conv ? 1 / (1 - q) : 4;
      const yMax = Math.max(2.6, Math.min(6, conv ? limit * 1.25 : 5));
      const plot = createPlot(w, h, -0.5, N + 0.5, -0.5, yMax);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'n', yLabel: 'Sₙ', xStep: 2, yStep: 1 });
      const { toX, toY } = plot;

      if (conv) {
        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 4]);
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(limit));
        ctx.lineTo(w - 14, toY(limit));
        ctx.stroke();
        ctx.setLineDash([]);
      }

      let s = 0;
      for (let k = 0; k <= N; k++) {
        s += Math.pow(q, k);
        const clampedS = clamp(s, -0.5, yMax);
        const px = toX(k);
        const py = toY(clampedS);
        ctx.fillStyle = conv ? C.violetSoft : 'rgba(225, 29, 72, 0.14)';
        ctx.fillRect(px - 6, py, 12, toY(0) - py);
        ctx.fillStyle = conv ? C.violet : C.rose;
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 36) / Math.max(40, w - 56), 0, 1);
      const q = clamp(ctrl.min + frac * (ctrl.max - ctrl.min), ctrl.min, ctrl.max);
      const snapped = Math.abs(q - 0.5) < 0.04;
      return { updates: { [ctrl.id]: snapped ? 0.5 : Number(q.toFixed(2)) }, snapped };
    },
    getLiveFormula: (values) => {
      const q = values.q ?? 0.5;
      if (Math.abs(q) >= 1) {
        return `|q| = ${Math.abs(q).toFixed(2)} \\ge 1 \\;\\Longrightarrow\\; \\text{Reihe divergiert}`;
      }
      return `\\sum_{k=0}^{\\infty} (${q.toFixed(2)})^k = \\dfrac{1}{1 - (${q.toFixed(2)})} = ${(1 / (1 - q)).toFixed(3)}`;
    },
  },

  'tangent-plane-3d': {
    dragHint: '3D-Tangentialebene drehen',
    getStatusReadout: (values) => {
      const x0 = values.x0 ?? 0.8;
      return {
        text: `Punkt (${x0.toFixed(1)}, 0.5)  ·  Tangentialebene E`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values, pitch }) => {
      const x0 = values.x0 ?? 0.8;
      const y0 = 0.5;
      const yaw = values.angle ?? 0.65;
      const f = (x: number, y: number) => 0.35 * (x * x + y * y);
      const z0 = f(x0, y0);
      const fx = 0.7 * x0;
      const fy = 0.7 * y0;

      const project = (x: number, y: number, z: number) => {
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const x1 = x * cosY - y * sinY;
        const y1 = x * sinY + y * cosY;
        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);
        const z2 = z * cosP - y1 * sinP;
        const depth = y1 * cosP + z * sinP;
        const scale = Math.min(w, h) * 0.27;
        return { px: w * 0.5 + x1 * scale, py: h * 0.68 - z2 * scale, depth };
      };

      // Surface mesh
      const steps = 9;
      const minC = -1.35;
      const maxC = 1.35;
      const step = (maxC - minC) / steps;
      const quads: { pts: { px: number; py: number }[]; depth: number; zAvg: number }[] = [];
      for (let i = 0; i < steps; i++) {
        for (let j = 0; j < steps; j++) {
          const x = minC + i * step;
          const y = minC + j * step;
          const p1 = project(x, y, f(x, y));
          const p2 = project(x + step, y, f(x + step, y));
          const p3 = project(x + step, y + step, f(x + step, y + step));
          const p4 = project(x, y + step, f(x, y + step));
          quads.push({
            pts: [p1, p2, p3, p4],
            depth: (p1.depth + p2.depth + p3.depth + p4.depth) * 0.25,
            zAvg: (f(x, y) + f(x + step, y + step)) * 0.5,
          });
        }
      }
      quads.sort((a, b) => a.depth - b.depth);
      for (const q of quads) {
        ctx.fillStyle = `rgba(67, 56, 202, ${(0.06 + Math.min(1, q.zAvg / 1.3) * 0.14).toFixed(3)})`;
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.26)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(q.pts[0].px, q.pts[0].py);
        ctx.lineTo(q.pts[1].px, q.pts[1].py);
        ctx.lineTo(q.pts[2].px, q.pts[2].py);
        ctx.lineTo(q.pts[3].px, q.pts[3].py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // Floating translucent Tangent Plane patch around (x0, y0)
      const r = 0.65;
      const planeCorners = [
        [x0 - r, y0 - r],
        [x0 + r, y0 - r],
        [x0 + r, y0 + r],
        [x0 - r, y0 + r],
      ].map(([cx, cy]) => project(cx, cy, z0 + fx * (cx - x0) + fy * (cy - y0)));

      ctx.fillStyle = 'rgba(249, 115, 22, 0.22)';
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(planeCorners[0].px, planeCorners[0].py);
      for (let i = 1; i < 4; i++) ctx.lineTo(planeCorners[i].px, planeCorners[i].py);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Contact point
      const p0 = project(x0, y0, z0);
      ctx.fillStyle = C.teal;
      ctx.beginPath();
      ctx.arc(p0.px, p0.py, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    },
    onDrag: (_px, _py, dx, dy, _w, _h, values, controls) => {
      const angleCtrl = controls.find((c) => c.id === 'angle');
      const nextYaw = (values.angle ?? 0.65) + dx * 0.012;
      const updates: Record<string, number> = {};
      if (angleCtrl) {
        updates.angle = clamp(Number(nextYaw.toFixed(2)), angleCtrl.min, angleCtrl.max);
      } else {
        updates.angle = nextYaw;
      }
      return { updates, pitchDelta: dy * 0.008 };
    },
    getLiveFormula: (values) => {
      const x0 = values.x0 ?? 0.8;
      return `z \\approx z_0 + ${(0.7 * x0).toFixed(2)}(x - ${x0.toFixed(1)}) + 0{,}35(y - 0{,}5)`;
    },
  },

  'visual-square-series': {
    dragHint: 'Ziehen für Tiefe n',
    getStatusReadout: (values) => {
      const n = Math.max(1, Math.round(values.n ?? 3));
      const sum = (1 - Math.pow(0.25, n)) / 3;
      return {
        text: `Tiefe n = ${n}  ·  ∑ 1/4ᵏ = ${sum.toFixed(5)} (Exakt: 1/3)`,
        accent: n >= 6 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const n = Math.max(1, Math.round(values.n ?? 3));
      const size = Math.min(w, h) - 36;
      const sx = (w - size) / 2;
      const sy = (h - size) / 2;

      // Outer unit square
      ctx.fillStyle = '#fafbfc';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.fillRect(sx, sy, size, size);
      ctx.strokeRect(sx, sy, size, size);

      // Iconic Proof Without Words: At each level k = 1..n, subdivide remaining top-right square into 4 quarters:
      // Bottom-left = Violet (our sum ∑ 1/4^k!), Top-left = Teal, Bottom-right = Orange, Top-right = next recursion!
      let rx = sx;
      let ry = sy;
      let rs = size;
      for (let k = 1; k <= n; k++) {
        const half = rs / 2;
        // 1. Our target quarter (bottom-left): Violet
        ctx.fillStyle = 'rgba(67, 56, 202, 0.78)';
        ctx.fillRect(rx, ry + half, half, half);
        // 2. Identical sibling quarter (top-left): Teal
        ctx.fillStyle = 'rgba(13, 148, 136, 0.25)';
        ctx.fillRect(rx, ry, half, half);
        // 3. Identical sibling quarter (bottom-right): Orange
        ctx.fillStyle = 'rgba(249, 115, 22, 0.25)';
        ctx.fillRect(rx + half, ry + half, half, half);

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = k <= 3 ? 1.8 : 0.9;
        ctx.strokeRect(rx, ry + half, half, half);
        ctx.strokeRect(rx, ry, half, half);
        ctx.strokeRect(rx + half, ry + half, half, half);

        if (k <= 2 && half > 36) {
          ctx.fillStyle = '#ffffff';
          ctx.font = '700 13px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`1/${Math.pow(4, k)}`, rx + half / 2, ry + half + half / 2);
        }

        // Recurse into top-right remaining square
        rx = rx + half;
        rs = half;
      }
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 36) / Math.max(40, w - 72), 0, 1);
      const n = Math.round(ctrl.min + frac * (ctrl.max - ctrl.min));
      return { updates: { [ctrl.id]: n }, snapped: n >= 6 };
    },
    getLiveFormula: (values) => {
      const n = Math.max(1, Math.round(values.n ?? 3));
      const sum = (1 - Math.pow(0.25, n)) / 3;
      return `\\sum_{k=1}^{${n}} \\dfrac{1}{4^k} = ${sum.toFixed(5)} \\;\\longrightarrow\\; \\dfrac{1}{3}`;
    },
  },

  'chain-rule-gears': {
    dragHint: 'x ziehen und Verkettung beobachten',
    getStatusReadout: (values) => {
      const x = values.x ?? 1.0;
      const u = x * x + 1;
      const dudx = 2 * x;
      const dydu = 2 * u;
      return {
        text: `x = ${x.toFixed(2)} · du/dx = ${dudx.toFixed(1)} · dy/dx = ${(dudx * dydu).toFixed(1)}`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const x = values.x ?? 1.0;
      const u = x * x + 1;
      const y = u * u;
      const dudx = 2 * x;
      const dydu = 2 * u;

      // Three coupled Braun instrument dials: x -> u = x^2 + 1 -> y = u^2
      const cy = h * 0.52;
      const xs = [w * 0.2, w * 0.5, w * 0.8];
      const radii = [Math.min(w * 0.12, 42), Math.min(w * 0.13, 46), Math.min(w * 0.14, 50)];
      const vals = [x, u, y];
      const labels = ['x', 'u = x²+1', 'y = u²'];
      const colors = [C.violet, C.teal, C.orange];

      // Connecting arrows with rate badges
      for (let i = 0; i < 2; i++) {
        const x1 = xs[i] + radii[i] + 6;
        const x2 = xs[i + 1] - radii[i + 1] - 6;
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, cy);
        ctx.lineTo(x2, cy);
        ctx.stroke();

        ctx.fillStyle = '#64748b';
        ctx.beginPath();
        ctx.moveTo(x2, cy);
        ctx.lineTo(x2 - 7, cy - 4);
        ctx.lineTo(x2 - 7, cy + 4);
        ctx.closePath();
        ctx.fill();

        ctx.font = '700 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = i === 0 ? C.teal : C.orange;
        ctx.textAlign = 'center';
        ctx.fillText(i === 0 ? `× ${dudx.toFixed(1)}` : `× ${dydu.toFixed(1)}`, (x1 + x2) / 2, cy - 12);
      }

      // Three dials
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = '#fafbfc';
        ctx.strokeStyle = colors[i];
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(xs[i], cy, radii[i], 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = C.ink;
        ctx.font = '700 14px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(vals[i].toFixed(2), xs[i], cy);

        ctx.fillStyle = colors[i];
        ctx.font = '600 11.5px Inter, sans-serif';
        ctx.fillText(labels[i], xs[i], cy + radii[i] + 18);
      }
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 24) / Math.max(40, w - 48), 0, 1);
      const val = clamp(ctrl.min + frac * (ctrl.max - ctrl.min), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(val.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const x = values.x ?? 1.0;
      const u = x * x + 1;
      return `\\dfrac{dy}{dx} = \\underbrace{2u}_{${(2 * u).toFixed(2)}} \\cdot \\underbrace{2x}_{${(2 * x).toFixed(2)}} = ${(4 * x * u).toFixed(2)}`;
    },
  },

  'antiderivative-family': {
    dragHint: 'Vertikal ziehen für Konstante C',
    getStatusReadout: (values) => {
      const c = values.c ?? 0.5;
      return {
        text: `F(x) = x² ${c >= 0 ? '+' : '-'} ${Math.abs(c).toFixed(1)}  ·  F'(1) = 2.00 (immer gleich!)`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const cVal = values.c ?? 0.5;
      const plot = createPlot(w, h, -2.2, 2.2, -2.2, 5.2);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'F(x)+C', xStep: 1, yStep: 1 });
      const { toX, toY } = plot;

      // Ghost family curves for C = -1.5, -0.5, 0.5, 1.5, 2.5
      for (const c of [-1.5, -0.5, 0.5, 1.5, 2.5]) {
        ctx.strokeStyle = 'rgba(67, 56, 202, 0.16)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let px = 12; px <= w - 12; px += 3) {
          const x = plot.fromX(px);
          const py = toY(x * x + c);
          if (px === 12) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Active curve F(x) = x^2 + cVal
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(x * x + cVal);
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Parallel tangent at x0 = 1 (always slope 2!)
      const x0 = 1.0;
      const y0 = x0 * x0 + cVal;
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(toX(x0 - 0.8), toY(y0 - 1.6));
      ctx.lineTo(toX(x0 + 0.8), toY(y0 + 1.6));
      ctx.stroke();

      ctx.fillStyle = C.orange;
      ctx.beginPath();
      ctx.arc(toX(x0), toY(y0), 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.stroke();
    },
    onDrag: (_px, py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -2.2, 2.2, -2.2, 5.2);
      const val = clamp(plot.fromY(py) - 1.0, ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(val.toFixed(1)) } };
    },
    getLiveFormula: (values) => {
      const c = values.c ?? 0.5;
      return `\\dfrac{d}{dx}\\left(x^2 ${c >= 0 ? '+' : '-'} ${Math.abs(c).toFixed(1)}\\right) = 2x + 0 = 2x`;
    },
  },

  'area-between-curves': {
    dragHint: 'Grenze b ziehen',
    getStatusReadout: (values) => {
      const b = values.b ?? 1.0;
      // f(x) = 2x - x^2, g(x) = x^2 => diff = 2x - 2x^2, integral from 0 to b = b^2 - (2/3) b^3
      const signed = b * b - (2 / 3) * b * b * b;
      return {
        text: `b = ${b.toFixed(2)}  ·  ∫(f−g)dx = ${signed.toFixed(3)}`,
        accent: b <= 1.05 ? 'teal' : 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const b = values.b ?? 1.0;
      const f = (x: number) => 2 * x - x * x;
      const g = (x: number) => x * x;
      const plot = createPlot(w, h, -0.2, 1.72, -0.35, 2.5);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 0.5, yStep: 0.5 });
      const { toX, toY } = plot;

      // Positive hatched lobe [0, min(b, 1)] in Teal
      const b1 = Math.min(b, 1.0);
      if (b1 > 0.01) {
        fillAndHatchPath(
          ctx,
          w,
          h,
          () => {
            ctx.beginPath();
            for (let i = 0; i <= 36; i++) {
              const x = (i / 36) * b1;
              const px = toX(x);
              const py = toY(f(x));
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            for (let i = 36; i >= 0; i--) {
              const x = (i / 36) * b1;
              ctx.lineTo(toX(x), toY(g(x)));
            }
            ctx.closePath();
          },
          C.tealSoft,
          C.tealHatch,
          8
        );
      }

      // Negative hatched lobe [1, b] in Rose if b > 1
      if (b > 1.0) {
        fillAndHatchPath(
          ctx,
          w,
          h,
          () => {
            ctx.beginPath();
            for (let i = 0; i <= 28; i++) {
              const x = 1 + (i / 28) * (b - 1);
              const px = toX(x);
              const py = toY(g(x));
              if (i === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            for (let i = 28; i >= 0; i--) {
              const x = 1 + (i / 28) * (b - 1);
              ctx.lineTo(toX(x), toY(f(x)));
            }
            ctx.closePath();
          },
          C.roseSoft,
          C.roseHatch,
          8,
          true
        );
      }

      // Curves f & g
      for (const [fn, col] of [
        [f, C.violet],
        [g, C.orange],
      ] as const) {
        ctx.strokeStyle = col;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let px = 12; px <= w - 12; px += 2) {
          const x = plot.fromX(px);
          const py = toY(fn(x));
          if (px === 12) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Vertical boundary stakes
      drawBoundaryStake(ctx, toX(0), toY(0), toY(0), 'a=0', C.teal, false);
      drawBoundaryStake(ctx, toX(b), toY(0), toY(Math.max(f(b), g(b))), `b=${b.toFixed(1)}`, b <= 1.02 ? C.teal : C.rose, true);

      // Area badges for + and - regions
      if (b1 >= 0.5) {
        const posArea = b1 * b1 - (2 / 3) * b1 * b1 * b1;
        drawAreaBadge(ctx, toX(b1 * 0.52), toY(0.54), `+${posArea.toFixed(2).replace('.', ',')}`, 'teal');
      }
      if (b > 1.18) {
        const negArea = (b * b - (2 / 3) * b * b * b) - 1 / 3;
        drawAreaBadge(ctx, toX((1 + b) * 0.5), toY(1.38), `${negArea.toFixed(2).replace('.', ',')}`, 'rose');
      }
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -0.2, 1.7, -0.3, 2.5);
      const bVal = clamp(plot.fromX(px), ctrl.min, ctrl.max);
      const snapped = Math.abs(bVal - 1.0) < 0.05;
      return { updates: { [ctrl.id]: snapped ? 1.0 : Number(bVal.toFixed(2)) }, snapped };
    },
    getLiveFormula: (values) => {
      const b = values.b ?? 1.0;
      const val = b * b - (2 / 3) * b * b * b;
      return `\\int_0^{${b.toFixed(2)}} (f(x) - g(x))\\,dx = ${val.toFixed(3)}`;
    },
  },

  'improper-integral-p': {
    dragHint: 'Ziehen für Exponent p',
    getStatusReadout: (values) => {
      const p = values.p ?? 2.0;
      const conv = p > 1.001;
      return {
        text: conv
          ? `p = ${p.toFixed(2)} > 1 · Konvergiert → ${(1 / (p - 1)).toFixed(2)}`
          : `p = ${p.toFixed(2)} ≤ 1 · Divergiert → ∞`,
        accent: conv ? 'teal' : 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const p = values.p ?? 2.0;
      const conv = p > 1.001;
      const plot = createPlot(w, h, 0, 8.5, -0.18, 1.35);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: '1/xᵖ', xStep: 2, yStep: 0.5 });
      const { toX, toY } = plot;

      // Shaded & hatched infinite tail from x = 1 to right edge
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(1), toY(0));
          for (let i = 0; i <= 64; i++) {
            const x = 1 + (i / 64) * 7.5;
            ctx.lineTo(toX(x), toY(Math.pow(x, -p)));
          }
          ctx.lineTo(toX(8.5), toY(0));
          ctx.closePath();
        },
        conv ? C.tealSoft : C.roseSoft,
        conv ? C.tealHatch : C.roseHatch,
        8,
        !conv
      );

      // Curve 1/x^p
      ctx.strokeStyle = conv ? C.violet : C.rose;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = 0.7 + (i / 80) * 7.8;
        const y = Math.min(1.5, Math.pow(x, -p));
        const px = toX(x);
        const py = toY(y);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Reference boundary 1/x dashed
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const x = 1 + (i / 60) * 7.5;
        const px = toX(x);
        const py = toY(1 / x);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Vertical bound stake at a = 1 + Live Area Badge
      drawBoundaryStake(ctx, toX(1), toY(0), toY(1), 'a=1', conv ? C.teal : C.rose, false);
      drawAreaBadge(
        ctx,
        toX(3.0),
        toY(0.24),
        conv ? `A = ${(1 / (p - 1)).toFixed(2).replace('.', ',')}` : 'A = ∞',
        conv ? 'teal' : 'rose'
      );
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 36) / Math.max(40, w - 56), 0, 1);
      const p = clamp(ctrl.min + frac * (ctrl.max - ctrl.min), ctrl.min, ctrl.max);
      const snapped = Math.abs(p - 2.0) < 0.08;
      return { updates: { [ctrl.id]: snapped ? 2.0 : Number(p.toFixed(2)) }, snapped };
    },
    getLiveFormula: (values) => {
      const p = values.p ?? 2.0;
      if (p <= 1.001) {
        return `\\int_1^{\\infty} \\dfrac{1}{x^{${p.toFixed(2)}}}\\,dx = \\infty \\;\\;(\\text{divergent})`;
      }
      return `\\int_1^{\\infty} \\dfrac{1}{x^{${p.toFixed(2)}}}\\,dx = \\dfrac{1}{${p.toFixed(2)} - 1} = ${(1 / (p - 1)).toFixed(3)}`;
    },
  },

  'solid-of-revolution': {
    dragHint: 'Scheibe x₀ ziehen',
    getStatusReadout: (values) => {
      const x0 = values.x0 ?? 2.0;
      const r = Math.sqrt(x0);
      return {
        text: `x₀ = ${x0.toFixed(1)} · Radius r = ${r.toFixed(2)} · Fläche πr² = ${(Math.PI * x0).toFixed(2)}`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const x0 = values.x0 ?? 2.0;
      const plot = createPlot(w, h, -0.2, 4.4, -2.4, 2.4, true);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 1, yStep: 1 });
      const { toX, toY } = plot;

      // Upper & lower profile y = ±sqrt(x)
      ctx.fillStyle = C.violetSoft;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const x = (i / 50) * 4;
        const px = toX(x);
        const py = toY(Math.sqrt(x));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = 50; i >= 0; i--) {
        const x = (i / 50) * 4;
        ctx.lineTo(toX(x), toY(-Math.sqrt(x)));
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 2.6;
      for (const sgn of [1, -1]) {
        ctx.beginPath();
        for (let i = 0; i <= 50; i++) {
          const x = (i / 50) * 4;
          const px = toX(x);
          const py = toY(sgn * Math.sqrt(x));
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }

      // Faint perspective ellipses along the horn
      for (const rx of [1, 2, 3, 4]) {
        const ry = Math.abs(toY(Math.sqrt(rx)) - toY(0));
        ctx.strokeStyle = 'rgba(67, 56, 202, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(toX(rx), toY(0), Math.max(5, ry * 0.28), ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Highlighted orange integration disk at x0
      const rDisk = Math.abs(toY(Math.sqrt(x0)) - toY(0));
      ctx.fillStyle = C.orangeSoft;
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.ellipse(toX(x0), toY(0), Math.max(6, rDisk * 0.3), rDisk, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Radius segment
      ctx.strokeStyle = C.teal;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(toX(x0), toY(0));
      ctx.lineTo(toX(x0), toY(Math.sqrt(x0)));
      ctx.stroke();
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -0.2, 4.4, -2.4, 2.4, true);
      const xVal = clamp(plot.fromX(px), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(xVal.toFixed(1)) } };
    },
    getLiveFormula: (values) => {
      const x0 = values.x0 ?? 2.0;
      return `A_{\\text{Scheibe}}(${x0.toFixed(1)}) = \\pi \\cdot (\\sqrt{${x0.toFixed(1)}})^2 = ${x0.toFixed(1)}\\pi`;
    },
  },

  'polar-jacobian-patch': {
    dragHint: 'Radius r nach außen ziehen',
    getStatusReadout: (values) => {
      const r = values.r ?? 1.2;
      return {
        text: `r = ${r.toFixed(2)}  ·  Bogenbreite = r·dθ  ·  dA = r·dr·dθ`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const r = values.r ?? 1.2;
      const dr = 0.35;
      const th0 = 0.55;
      const dth = 0.42;
      const plot = createPlot(w, h, -0.2, 2.6, -0.2, 2.4, true);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 1, yStep: 1 });
      const { toX, toY } = plot;
      const scale = Math.abs(toX(1) - toX(0));

      // Polar grid arcs
      for (const gr of [0.5, 1.0, 1.5, 2.0]) {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(toX(0), toY(0), gr * scale, -Math.PI / 2, 0);
        ctx.stroke();
      }

      // Rays at th0 and th0 + dth
      for (const a of [th0, th0 + dth]) {
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(toX(0), toY(0));
        ctx.lineTo(toX(Math.cos(a) * 2.3), toY(Math.sin(a) * 2.3));
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Curved polar area element dA = r · dr · dθ
      ctx.fillStyle = C.orangeSoft;
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.arc(toX(0), toY(0), (r + dr) * scale, -(th0 + dth), -th0);
      ctx.arc(toX(0), toY(0), r * scale, -th0, -(th0 + dth), true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Highlight arc length r·dθ in Teal
      ctx.strokeStyle = C.teal;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(toX(0), toY(0), r * scale, -(th0 + dth), -th0);
      ctx.stroke();
    },
    onDrag: (px, py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -0.2, 2.6, -0.2, 2.4, true);
      const rVal = clamp(Math.hypot(plot.fromX(px), plot.fromY(py)), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(rVal.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const r = values.r ?? 1.2;
      return `dA = \\underbrace{${r.toFixed(2)}\\,d\\theta}_{\\text{Bogen}} \\cdot dr = r\\,dr\\,d\\theta`;
    },
  },

  'mean-value-integral': {
    dragHint: 'Obergrenze b ziehen',
    getStatusReadout: (values) => {
      const b = values.b ?? 2.0;
      const area = (b * b * b) / 6 + 0.5 * b;
      const avg = area / b;
      return {
        text: `b = ${b.toFixed(2)}  ·  Fläche A = ${area.toFixed(2)}  ·  Mittelwert f̄ = ${avg.toFixed(2)}`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const b = values.b ?? 2.0;
      const f = (x: number) => 0.5 * x * x + 0.5;
      const area = (b * b * b) / 6 + 0.5 * b;
      const avg = area / b;
      const cVal = Math.sqrt(Math.max(0, 2 * (avg - 0.5)));

      const plot = createPlot(w, h, -0.25, 2.75, -0.4, 3.8);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'f(x)', xStep: 0.5, yStep: 1 });
      const { toX, toY } = plot;

      // 1. Hatched Teal integral area under f(x) from 0 to b
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(0), toY(0));
          for (let i = 0; i <= 50; i++) {
            const x = (i / 50) * b;
            ctx.lineTo(toX(x), toY(f(x)));
          }
          ctx.lineTo(toX(b), toY(0));
          ctx.closePath();
        },
        C.tealSoft,
        C.tealHatch,
        8
      );

      // 2. Exact equal-area Orange rectangle of height avg = f̄
      ctx.fillStyle = 'rgba(249, 115, 22, 0.14)';
      ctx.fillRect(toX(0), toY(avg), toX(b) - toX(0), toY(0) - toY(avg));
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([6, 4]);
      ctx.strokeRect(toX(0), toY(avg), toX(b) - toX(0), toY(0) - toY(avg));
      ctx.setLineDash([]);

      // 3. Curve f(x)
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(f(x));
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // 4. Intersection point c where f(c) = f̄
      ctx.fillStyle = C.orange;
      ctx.beginPath();
      ctx.arc(toX(cVal), toY(avg), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // 5. Boundary stakes & equal-area badge
      drawBoundaryStake(ctx, toX(0), toY(0), toY(f(0)), 'a=0', C.teal, false);
      drawBoundaryStake(ctx, toX(b), toY(0), toY(f(b)), `b=${b.toFixed(1)}`, C.orange, true);
      drawAreaBadge(ctx, toX(b * 0.5), toY(avg * 0.48), `A = ${area.toFixed(2).replace('.', ',')}`, 'teal');
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -0.25, 2.75, -0.4, 3.8);
      const bVal = clamp(plot.fromX(px), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(bVal.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const b = values.b ?? 2.0;
      const area = (b * b * b) / 6 + 0.5 * b;
      const avg = area / b;
      return `\\bar{f} = \\dfrac{1}{${b.toFixed(2)}}\\int_0^{${b.toFixed(2)}} f(x)\\,dx = \\dfrac{${area.toFixed(2)}}{${b.toFixed(2)}} = ${avg.toFixed(2)}`;
    },
  },

  'substitution-area-match': {
    dragHint: 'Grenze b ziehen & beide Flächen vergleichen',
    getStatusReadout: (values) => {
      const b = values.b ?? 1.0;
      const area = Math.exp(b * b) - 1;
      return {
        text: `x ∈ [0, ${b.toFixed(2)}] ↔ u ∈ [0, ${(b * b).toFixed(2)}]  ·  Beide Flächen = ${area.toFixed(2)}`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const b = values.b ?? 1.0;
      const uMax = b * b;
      const area = Math.exp(uMax) - 1;
      const midX = w / 2;

      // Subtle center divider
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(midX, 14);
      ctx.lineTo(midX, h - 14);
      ctx.stroke();

      // LEFT PANEL: ∫_0^b 2x · e^(x²) dx
      const padL = 22;
      const plotL = {
        toX: (x: number) => padL + ((x + 0.1) / 1.55) * (midX - padL - 14),
        toY: (y: number) => h - 34 - (y / 7.5) * (h - 62),
      };
      // Axes L
      ctx.strokeStyle = C.axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL - 4, plotL.toY(0));
      ctx.lineTo(midX - 10, plotL.toY(0));
      ctx.moveTo(plotL.toX(0), h - 28);
      ctx.lineTo(plotL.toX(0), 22);
      ctx.stroke();

      // Hatched Teal area Left
      const fL = (x: number) => 2 * x * Math.exp(x * x);
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(plotL.toX(0), plotL.toY(0));
          for (let i = 0; i <= 40; i++) {
            const x = (i / 40) * b;
            ctx.lineTo(plotL.toX(x), plotL.toY(Math.min(7.5, fL(x))));
          }
          ctx.lineTo(plotL.toX(b), plotL.toY(0));
          ctx.closePath();
        },
        C.tealSoft,
        C.tealHatch,
        7
      );
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const x = (i / 50) * 1.22;
        const px = plotL.toX(x);
        const py = plotL.toY(Math.min(7.5, fL(x)));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      drawBoundaryStake(ctx, plotL.toX(b), plotL.toY(0), plotL.toY(Math.min(7.5, fL(b))), `b=${b.toFixed(1)}`, C.teal, true);

      // Panel title Left
      ctx.fillStyle = C.ink;
      ctx.font = '700 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('x-Welt: 2x·e^(x²)', midX * 0.5, 16);
      drawAreaBadge(ctx, midX * 0.52, h - 56, `A = ${area.toFixed(2).replace('.', ',')}`, 'teal');

      // RIGHT PANEL: ∫_0^(b²) e^u du
      const padR = midX + 20;
      const plotR = {
        toX: (u: number) => padR + ((u + 0.1) / 1.95) * (w - padR - 14),
        toY: (y: number) => h - 34 - (y / 7.5) * (h - 62),
      };
      ctx.strokeStyle = C.axis;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padR - 4, plotR.toY(0));
      ctx.lineTo(w - 10, plotR.toY(0));
      ctx.moveTo(plotR.toX(0), h - 28);
      ctx.lineTo(plotR.toX(0), 22);
      ctx.stroke();

      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(plotR.toX(0), plotR.toY(0));
          for (let i = 0; i <= 40; i++) {
            const u = (i / 40) * uMax;
            ctx.lineTo(plotR.toX(u), plotR.toY(Math.min(7.5, Math.exp(u))));
          }
          ctx.lineTo(plotR.toX(uMax), plotR.toY(0));
          ctx.closePath();
        },
        C.orangeSoft,
        C.orangeHatch,
        7,
        true
      );
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 50; i++) {
        const u = (i / 50) * 1.65;
        const px = plotR.toX(u);
        const py = plotR.toY(Math.min(7.5, Math.exp(u)));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      drawBoundaryStake(ctx, plotR.toX(uMax), plotR.toY(0), plotR.toY(Math.min(7.5, Math.exp(uMax))), `u=${uMax.toFixed(2)}`, C.orange, false);

      ctx.fillStyle = C.ink;
      ctx.font = '700 11px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('u-Welt: e^u (u = x²)', midX + midX * 0.5, 16);
      drawAreaBadge(ctx, midX + midX * 0.5, h - 56, `A = ${area.toFixed(2).replace('.', ',')}`, 'orange');
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 24) / Math.max(40, w - 48), 0, 1);
      const val = clamp(ctrl.min + frac * (ctrl.max - ctrl.min), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(val.toFixed(2)) } };
    },
    getLiveFormula: (values) => {
      const b = values.b ?? 1.0;
      const area = Math.exp(b * b) - 1;
      return `\\int_0^{${b.toFixed(2)}} 2x\\,e^{x^2}\\,dx = \\int_0^{${(b * b).toFixed(2)}} e^u\\,du = ${area.toFixed(3)}`;
    },
  },

  'trig-sub-semicircle': {
    dragHint: 'Grenze x = sin(θ) ziehen',
    getStatusReadout: (values) => {
      const x = clamp(values.x ?? 1.0, -1, 1);
      const theta = Math.asin(x);
      const area = 0.5 * (theta + x * Math.sqrt(Math.max(0, 1 - x * x))) + Math.PI / 4;
      return {
        text: `x = ${x.toFixed(2)}  ·  θ = ${(theta * 180 / Math.PI).toFixed(0)}°  ·  Fläche A = ${area.toFixed(3)}`,
        accent: x >= 0.98 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const x = clamp(values.x ?? 1.0, -0.99, 1.0);
      const theta = Math.asin(x);
      const area = 0.5 * (theta + x * Math.sqrt(Math.max(0, 1 - x * x))) + Math.PI / 4;
      const plot = createPlot(w, h, -1.35, 1.35, -0.28, 1.25, true);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: '√(1−x²)', xStep: 0.5, yStep: 0.5 });
      const { toX, toY } = plot;

      // Hatched Teal semicircle area from -1 to x
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(-1), toY(0));
          for (let i = 0; i <= 60; i++) {
            const t = -1 + (i / 60) * (x + 1);
            ctx.lineTo(toX(t), toY(Math.sqrt(Math.max(0, 1 - t * t))));
          }
          ctx.lineTo(toX(x), toY(0));
          ctx.closePath();
        },
        C.tealSoft,
        C.tealHatch,
        8
      );

      // Radius vector from origin to (x, sqrt(1-x^2)) showing angle θ
      const yTop = Math.sqrt(Math.max(0, 1 - x * x));
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(0));
      ctx.lineTo(toX(x), toY(yTop));
      ctx.stroke();
      ctx.setLineDash([]);

      // Full upper semicircle curve y = sqrt(1 - x^2)
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const t = -1 + (i / 100) * 2;
        const px = toX(t);
        const py = toY(Math.sqrt(Math.max(0, 1 - t * t)));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Boundary stakes at a=-1 and draggable b=x
      drawBoundaryStake(ctx, toX(-1), toY(0), toY(0), 'a=-1', C.teal, false);
      drawBoundaryStake(ctx, toX(x), toY(0), toY(yTop), `x=${x.toFixed(2)}`, C.orange, true);

      if (x > -0.6) {
        drawAreaBadge(ctx, toX((-1 + x) * 0.45), toY(0.42), `A = ${area.toFixed(2).replace('.', ',')}`, 'teal');
      }
    },
    onDrag: (px, _py, _dx, _dy, w, h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const plot = createPlot(w, h, -1.35, 1.35, -0.28, 1.25, true);
      const val = clamp(plot.fromX(px), ctrl.min, ctrl.max);
      const snapped = Math.abs(val - 1.0) < 0.06;
      return { updates: { [ctrl.id]: snapped ? 1.0 : Number(val.toFixed(2)) }, snapped };
    },
    getLiveFormula: (values) => {
      const x = clamp(values.x ?? 1.0, -1, 1);
      const theta = Math.asin(x);
      const area = 0.5 * (theta + x * Math.sqrt(Math.max(0, 1 - x * x))) + Math.PI / 4;
      return `\\int_{-1}^{${x.toFixed(2)}} \\sqrt{1 - x^2}\\,dx = ${area.toFixed(3)} \\quad \\left(\\tfrac{\\pi}{2} \\approx 1{,}571\\right)`;
    },
  },

  'gaussian-bell-integral': {
    dragHint: 'Ziehen um Integralbereich anzupassen',
    getStatusReadout: (values, params) => {
      const isTrap = params.mode === 'trapezoid';
      if (isTrap) {
        const n = Math.max(2, Math.round(values.n ?? 4));
        const hStep = 1 / n;
        let sum = 0.5 * (1 + Math.exp(-1));
        for (let i = 1; i < n; i++) sum += Math.exp(-Math.pow(i * hStep, 2));
        sum *= hStep;
        return {
          text: `n = ${n} Trapeze  ·  Tₙ = ${sum.toFixed(4)}  (Exakt: 0.7468)`,
          accent: n >= 8 ? 'teal' : 'orange',
        };
      }
      const r = values.r ?? 2.0;
      // High-precision numerical integral of e^(-x^2) on [-r, r]
      const steps = 80;
      const dx = (2 * r) / steps;
      let area = 0;
      for (let i = 0; i < steps; i++) {
        const xm = -r + (i + 0.5) * dx;
        area += Math.exp(-xm * xm) * dx;
      }
      return {
        text: `[-${r.toFixed(1)}, +${r.toFixed(1)}]  ·  Fläche = ${area.toFixed(4)}  (√π ≈ 1.7725)`,
        accent: r >= 2.3 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values, params }) => {
      const isTrap = params.mode === 'trapezoid';
      if (isTrap) {
        const n = Math.max(2, Math.round(values.n ?? 4));
        const plot = createPlot(w, h, -0.15, 1.2, -0.2, 1.2);
        drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'e⁻ˣ²', xStep: 0.25, yStep: 0.5 });
        const { toX, toY } = plot;

        // Hatched exact integral area on [0, 1]
        fillAndHatchPath(
          ctx,
          w,
          h,
          () => {
            ctx.beginPath();
            ctx.moveTo(toX(0), toY(0));
            for (let i = 0; i <= 50; i++) {
              const x = i / 50;
              ctx.lineTo(toX(x), toY(Math.exp(-x * x)));
            }
            ctx.lineTo(toX(1), toY(0));
            ctx.closePath();
          },
          C.tealSoft,
          C.tealHatch,
          8
        );

        // Orange trapezoids on [0, 1]
        const hStep = 1 / n;
        for (let i = 0; i < n; i++) {
          const x0 = i * hStep;
          const x1 = (i + 1) * hStep;
          ctx.fillStyle = 'rgba(249, 115, 22, 0.14)';
          ctx.strokeStyle = C.orange;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(toX(x0), toY(0));
          ctx.lineTo(toX(x0), toY(Math.exp(-x0 * x0)));
          ctx.lineTo(toX(x1), toY(Math.exp(-x1 * x1)));
          ctx.lineTo(toX(x1), toY(0));
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        // Exact curve
        ctx.strokeStyle = C.violet;
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let px = 12; px <= w - 12; px += 2) {
          const x = plot.fromX(px);
          const py = toY(Math.exp(-x * x));
          if (px === 12) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();

        drawBoundaryStake(ctx, toX(0), toY(0), toY(1), 'a=0', C.teal, false);
        drawBoundaryStake(ctx, toX(1), toY(0), toY(Math.exp(-1)), 'b=1', C.teal, false);
        drawAreaBadge(ctx, toX(0.46), toY(0.36), '∫ ≈ 0,747', 'teal');
        return;
      }

      // Gaussian Bell [-R, R] mode
      const r = values.r ?? 2.0;
      const plot = createPlot(w, h, -3.1, 3.1, -0.22, 1.22);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'e⁻ˣ²', xStep: 1, yStep: 0.5 });
      const { toX, toY } = plot;

      // Numerical area
      const steps = 80;
      const dx = (2 * r) / steps;
      let area = 0;
      for (let i = 0; i < steps; i++) {
        const xm = -r + (i + 0.5) * dx;
        area += Math.exp(-xm * xm) * dx;
      }

      // Hatched Teal area under Gaussian bell on [-r, r]
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(-r), toY(0));
          for (let i = 0; i <= 70; i++) {
            const x = -r + (i / 70) * (2 * r);
            ctx.lineTo(toX(x), toY(Math.exp(-x * x)));
          }
          ctx.lineTo(toX(r), toY(0));
          ctx.closePath();
        },
        C.tealSoft,
        C.tealHatch,
        8
      );

      // Bell curve
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let px = 12; px <= w - 12; px += 2) {
        const x = plot.fromX(px);
        const py = toY(Math.exp(-x * x));
        if (px === 12) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      drawBoundaryStake(ctx, toX(-r), toY(0), toY(Math.exp(-r * r)), `-${r.toFixed(1)}`, C.teal, false);
      drawBoundaryStake(ctx, toX(r), toY(0), toY(Math.exp(-r * r)), `+${r.toFixed(1)}`, C.orange, true);
      drawAreaBadge(ctx, toX(0), toY(0.42), `A = ${area.toFixed(3).replace('.', ',')}`, 'teal');
    },
    onDrag: (px, _py, _dx, _dy, w, _h, _values, controls) => {
      const ctrl = controls[0];
      if (!ctrl) return null;
      const frac = clamp((px - 28) / Math.max(40, w - 56), 0, 1);
      if (ctrl.id === 'n') {
        const n = Math.round(ctrl.min + frac * (ctrl.max - ctrl.min));
        return { updates: { [ctrl.id]: n } };
      }
      const val = clamp(ctrl.min + frac * (ctrl.max - ctrl.min), ctrl.min, ctrl.max);
      return { updates: { [ctrl.id]: Number(val.toFixed(2)) } };
    },
    getLiveFormula: (values, params) => {
      if (params.mode === 'trapezoid') {
        const n = Math.max(2, Math.round(values.n ?? 4));
        const hStep = 1 / n;
        let sum = 0.5 * (1 + Math.exp(-1));
        for (let i = 1; i < n; i++) sum += Math.exp(-Math.pow(i * hStep, 2));
        sum *= hStep;
        return `T_{${n}} = ${sum.toFixed(4)} \\;\\approx\\; \\int_0^1 e^{-x^2}\\,dx = 0{,}7468`;
      }
      const r = values.r ?? 2.0;
      const steps = 80;
      const dx = (2 * r) / steps;
      let area = 0;
      for (let i = 0; i < steps; i++) {
        const xm = -r + (i + 0.5) * dx;
        area += Math.exp(-xm * xm) * dx;
      }
      return `\\int_{-${r.toFixed(1)}}^{${r.toFixed(1)}} e^{-x^2}\\,dx = ${area.toFixed(4)} \\;\\longrightarrow\\; \\sqrt{\\pi} \\approx 1{,}7725`;
    },
  },

  'double-integral-volume': {
    dragHint: '3D-Volumen drehen · Schnitt y₀ verschieben',
    getStatusReadout: (values) => {
      const y0 = values.y0 ?? 0.3;
      // f(x,y) = 1.4 - 0.3*(x^2 + y^2) on [-1, 1] x [-1, 1]
      // Slice area A(y0) = ∫_{-1}^{1} (1.4 - 0.3 x^2 - 0.3 y0^2) dx = 2*(1.4 - 0.3 y0^2) - 0.2 = 2.6 - 0.6 y0^2
      const sliceArea = 2.6 - 0.6 * y0 * y0;
      return {
        text: `Schnitt y₀ = ${y0.toFixed(1)}  ·  Scheibenfläche A(y₀) = ${sliceArea.toFixed(2)}  ·  V = 4.80`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values, pitch }) => {
      const yaw = values.angle ?? 0.68;
      const y0 = values.y0 ?? 0.3;
      const f = (x: number, y: number) => 1.4 - 0.3 * (x * x + y * y);

      const project = (x: number, y: number, z: number) => {
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const x1 = x * cosY - y * sinY;
        const y1 = x * sinY + y * cosY;
        const cosP = Math.cos(pitch);
        const sinP = Math.sin(pitch);
        const z2 = z * cosP - y1 * sinP;
        const depth = y1 * cosP + z * sinP;
        const scale = Math.min(w, h) * 0.29;
        return { px: w * 0.5 + x1 * scale, py: h * 0.72 - z2 * scale, depth };
      };

      // 1. Base rectangle R = [-1, 1] x [-1, 1] in z = 0 plane
      const b1 = project(-1, -1, 0);
      const b2 = project(1, -1, 0);
      const b3 = project(1, 1, 0);
      const b4 = project(-1, 1, 0);
      ctx.fillStyle = 'rgba(13, 148, 136, 0.14)';
      ctx.strokeStyle = C.teal;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(b1.px, b1.py);
      ctx.lineTo(b2.px, b2.py);
      ctx.lineTo(b3.px, b3.py);
      ctx.lineTo(b4.px, b4.py);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // 2. Translucent Teal volume side curtains along all 4 edges of R
      const drawCurtain = (pts: [number, number][]) => {
        ctx.fillStyle = 'rgba(13, 148, 136, 0.14)';
        ctx.strokeStyle = 'rgba(13, 148, 136, 0.45)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        const startBase = project(pts[0][0], pts[0][1], 0);
        ctx.moveTo(startBase.px, startBase.py);
        for (const [x, y] of pts) {
          const pt = project(x, y, f(x, y));
          ctx.lineTo(pt.px, pt.py);
        }
        const endBase = project(pts[pts.length - 1][0], pts[pts.length - 1][1], 0);
        ctx.lineTo(endBase.px, endBase.py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      };
      const samples = 14;
      const edgeFront: [number, number][] = [];
      const edgeRight: [number, number][] = [];
      const edgeBack: [number, number][] = [];
      const edgeLeft: [number, number][] = [];
      for (let i = 0; i <= samples; i++) {
        const t = -1 + (2 * i) / samples;
        edgeFront.push([t, -1]);
        edgeRight.push([1, t]);
        edgeBack.push([t, 1]);
        edgeLeft.push([-1, t]);
      }
      drawCurtain(edgeBack);
      drawCurtain(edgeLeft);
      drawCurtain(edgeFront);
      drawCurtain(edgeRight);

      // 3. Top 3D surface roof z = f(x, y)
      const steps = 8;
      const step = 2 / steps;
      const quads: { pts: { px: number; py: number }[]; depth: number; zAvg: number }[] = [];
      for (let i = 0; i < steps; i++) {
        for (let j = 0; j < steps; j++) {
          const x = -1 + i * step;
          const y = -1 + j * step;
          const p1 = project(x, y, f(x, y));
          const p2 = project(x + step, y, f(x + step, y));
          const p3 = project(x + step, y + step, f(x + step, y + step));
          const p4 = project(x, y + step, f(x, y + step));
          quads.push({
            pts: [p1, p2, p3, p4],
            depth: (p1.depth + p2.depth + p3.depth + p4.depth) * 0.25,
            zAvg: (f(x, y) + f(x + step, y + step)) * 0.5,
          });
        }
      }
      quads.sort((a, b) => a.depth - b.depth);
      for (const q of quads) {
        ctx.fillStyle = `rgba(67, 56, 202, ${(0.08 + q.zAvg * 0.12).toFixed(3)})`;
        ctx.strokeStyle = 'rgba(67, 56, 202, 0.26)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(q.pts[0].px, q.pts[0].py);
        ctx.lineTo(q.pts[1].px, q.pts[1].py);
        ctx.lineTo(q.pts[2].px, q.pts[2].py);
        ctx.lineTo(q.pts[3].px, q.pts[3].py);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }

      // 4. Highlighted hatched Orange Fubini cross-section slice A(y0)
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          const pStart = project(-1, y0, 0);
          ctx.moveTo(pStart.px, pStart.py);
          for (let i = 0; i <= 24; i++) {
            const x = -1 + (2 * i) / 24;
            const pt = project(x, y0, f(x, y0));
            ctx.lineTo(pt.px, pt.py);
          }
          const pEnd = project(1, y0, 0);
          ctx.lineTo(pEnd.px, pEnd.py);
          ctx.closePath();
        },
        'rgba(249, 115, 22, 0.34)',
        C.orangeHatch,
        7,
        true
      );
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      const pS = project(-1, y0, 0);
      ctx.moveTo(pS.px, pS.py);
      for (let i = 0; i <= 24; i++) {
        const x = -1 + (2 * i) / 24;
        const pt = project(x, y0, f(x, y0));
        ctx.lineTo(pt.px, pt.py);
      }
      const pE = project(1, y0, 0);
      ctx.lineTo(pE.px, pE.py);
      ctx.closePath();
      ctx.stroke();
    },
    onDrag: (_px, _py, dx, dy, _w, _h, values, controls) => {
      const angleCtrl = controls.find((c) => c.id === 'angle');
      const nextYaw = (values.angle ?? 0.68) + dx * 0.012;
      const updates: Record<string, number> = {};
      if (angleCtrl) {
        updates.angle = clamp(Number(nextYaw.toFixed(2)), angleCtrl.min, angleCtrl.max);
      } else {
        updates.angle = nextYaw;
      }
      return { updates, pitchDelta: dy * 0.008 };
    },
    getLiveFormula: (values) => {
      const y0 = values.y0 ?? 0.3;
      const sliceArea = 2.6 - 0.6 * y0 * y0;
      return `A(${y0.toFixed(1)}) = \\int_{-1}^{1} f(x, ${y0.toFixed(1)})\\,dx = ${sliceArea.toFixed(2)} \\quad\\Longrightarrow\\quad V = \\int_{-1}^{1} A(y)\\,dy = 4{,}80`;
    },
  },

  'kings-symmetry': {
    dragHint: 'Exponent n oder Spiegelung prüfen',
    getStatusReadout: (values) => {
      const n = values.n ?? 2;
      return {
        text: `f(x) + f(π/2 − x) = 1 · Fläche I = π/4 (n = ${n.toFixed(1)})`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values, params, highlight }) => {
      const n = values.n ?? 2;
      const stage = typeof params.stage === 'number' ? params.stage : -1;
      const origActive = stage < 0 || stage === 0;
      const mirrorActive = stage < 0 || stage === 1;
      const sumActive = stage >= 2;
      const halfPi = Math.PI / 2;
      const plot = createPlot(w, h, -0.15, halfPi + 0.15, -0.15, 1.25);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 0.5, yStep: 0.5 });
      const { toX, toY } = plot;

      const f = (x: number) => {
        const s = Math.pow(Math.max(0, Math.sin(x)), n);
        const c = Math.pow(Math.max(0, Math.cos(x)), n);
        return s / (s + c);
      };
      const fMirror = (x: number) => f(halfPi - x);

      // Constant sum rectangle y = 1 (leuchtet in Schritt 3–4, sonst ruhig grau)
      ctx.fillStyle = sumActive ? 'rgba(13, 148, 136, 0.16)' : 'rgba(203, 213, 225, 0.14)';
      ctx.fillRect(toX(0), toY(1), toX(halfPi) - toX(0), toY(0) - toY(1));
      ctx.strokeStyle = sumActive ? C.teal : '#cbd5e1';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = sumActive ? 2.2 : 1.3;
      ctx.beginPath();
      ctx.moveTo(toX(0), toY(1));
      ctx.lineTo(toX(halfPi), toY(1));
      ctx.stroke();
      ctx.setLineDash([]);

      // Symmetry axis x = π/4
      ctx.strokeStyle = mirrorActive ? 'rgba(249, 115, 22, 0.55)' : '#cbd5e1';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(toX(halfPi / 2), toY(0));
      ctx.lineTo(toX(halfPi / 2), toY(1.12));
      ctx.stroke();
      ctx.setLineDash([]);

      // Shaded area under f(x)
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(0), toY(0));
          for (let i = 0; i <= 80; i++) {
            const x = (i / 80) * halfPi;
            ctx.lineTo(toX(x), toY(f(x)));
          }
          ctx.lineTo(toX(halfPi), toY(0));
          ctx.closePath();
        },
        !origActive
          ? C.dimFill
          : highlight === 'original'
            ? 'rgba(67, 56, 202, 0.30)'
            : 'rgba(67, 56, 202, 0.16)',
        origActive ? C.tealHatch : C.dimHatch,
        7,
        false
      );

      // Curve f(x)
      ctx.strokeStyle = origActive ? C.violet : C.dimStroke;
      ctx.lineWidth = origActive ? 2.8 : 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = (i / 80) * halfPi;
        const px = toX(x);
        const py = toY(f(x));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Mirrored curve f(π/2 - x)
      ctx.strokeStyle = mirrorActive ? C.orange : C.dimStroke;
      ctx.lineWidth = mirrorActive ? (highlight === 'mirror' ? 3.6 : 2.8) : 1.6;
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const x = (i / 80) * halfPi;
        const px = toX(x);
        const py = toY(fMirror(x));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Sample vertical pair at x0 = 0.45 showing f(x0) + f(π/2 - x0) = 1
      const x0 = 0.42;
      ctx.fillStyle = C.violet;
      ctx.beginPath();
      ctx.arc(toX(x0), toY(f(x0)), 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = C.orange;
      ctx.beginPath();
      ctx.arc(toX(x0), toY(fMirror(x0)), 4.5, 0, Math.PI * 2);
      ctx.fill();
    },
    getLiveFormula: (values) => {
      const n = values.n ?? 2;
      return `2I = \\int_0^{\\frac{\\pi}{2}} \\left(\\dfrac{\\sin^{${n.toFixed(0)}} x + \\cos^{${n.toFixed(0)}} x}{\\sin^{${n.toFixed(0)}} x + \\cos^{${n.toFixed(0)}} x}\\right) dx = \\dfrac{\\pi}{2} \\;\\Longrightarrow\\; I = \\dfrac{\\pi}{4}`;
    },
  },

  'nested-fubini-2d': {
    dragHint: 'Slider: Fubini-Richtung dx ↔ dy tauschen',
    getStatusReadout: (values) => {
      const mode = values.mode ?? 0;
      const b = values.b ?? 3;
      const val = Math.log((b + 1) / 2);
      return {
        text:
          mode < 0.5
            ? `Vertikale Streifen (dy zuerst) · I = ln((${b}+1)/2) ≈ ${val.toFixed(3)}`
            : `Fubini-Tausch (dx zuerst!) · I = ln((${b}+1)/2) ≈ ${val.toFixed(3)}`,
        accent: mode < 0.5 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const mode = values.mode ?? 0; // 0 = dy first (vertical), 1 = dx first (horizontal)
      const b = values.b ?? 3;
      const a = 1;
      const plot = createPlot(w, h, -0.2, 1.3, 0, Math.max(4.4, b + 0.6));
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 0.5, yStep: 1 });
      const { toX, toY } = plot;

      // Integration rectangle [0,1] x [a, b]
      const rx = toX(0);
      const ry = toY(b);
      const rw = toX(1) - toX(0);
      const rh = toY(a) - toY(b);

      ctx.fillStyle = mode < 0.5 ? 'rgba(67, 56, 202, 0.14)' : 'rgba(249, 115, 22, 0.16)';
      ctx.fillRect(rx, ry, rw, rh);
      ctx.strokeStyle = mode < 0.5 ? C.violet : C.orange;
      ctx.lineWidth = 2.2;
      ctx.strokeRect(rx, ry, rw, rh);

      // Draw slicing strips showing integration order
      const strips = 8;
      if (mode < 0.5) {
        // Vertical strips (integrate dy from a to b first)
        ctx.strokeStyle = 'rgba(67, 56, 202, 0.55)';
        ctx.lineWidth = 1.6;
        for (let i = 1; i < strips; i++) {
          const sx = rx + (rw * i) / strips;
          ctx.beginPath();
          ctx.moveTo(sx, ry + 3);
          ctx.lineTo(sx, ry + rh - 3);
          ctx.stroke();
        }
        // Highlighted single vertical strip
        const hx = rx + rw * 0.56;
        ctx.fillStyle = 'rgba(67, 56, 202, 0.35)';
        ctx.fillRect(hx, ry, rw / strips, rh);
      } else {
        // Horizontal strips (Fubini swap: integrate dx from 0 to 1 first!)
        ctx.strokeStyle = 'rgba(249, 115, 22, 0.65)';
        ctx.lineWidth = 1.6;
        for (let i = 1; i < strips; i++) {
          const sy = ry + (rh * i) / strips;
          ctx.beginPath();
          ctx.moveTo(rx + 3, sy);
          ctx.lineTo(rx + rw - 3, sy);
          ctx.stroke();
        }
        // Highlighted single horizontal strip
        const hy = ry + rh * 0.42;
        ctx.fillStyle = 'rgba(249, 115, 22, 0.38)';
        ctx.fillRect(rx, hy, rw, rh / strips);
      }

      // Label inside region
      ctx.fillStyle = '#18191C';
      ctx.font = '600 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText('R = [0,1] × [1,' + b.toFixed(0) + ']', rx + 8, ry - 8);
    },
    getLiveFormula: (values) => {
      const mode = values.mode ?? 0;
      const b = Math.round(values.b ?? 3);
      return mode < 0.5
        ? `\\int_0^1 \\!\\left(\\int_1^{${b}} x^y\\,dy\\right) dx = \\int_0^1 \\dfrac{x^{${b}} - x}{\\ln x}\\,dx`
        : `\\int_1^{${b}} \\!\\left(\\int_0^1 x^y\\,dx\\right) dy = \\int_1^{${b}} \\dfrac{1}{y+1}\\,dy = \\ln\\!\\left(\\dfrac{${b + 1}}{2}\\right)`;
    },
  },

  'series-integrand': {
    dragHint: 'Slider: Glieder N der Reihe erhöhen',
    getStatusReadout: (values) => {
      const N = Math.round(values.n ?? 4);
      let sum = 0;
      for (let k = 1; k <= N; k++) sum -= 1 / (k * k);
      return {
        text: `N = ${N} Terme · S_N = ${sum.toFixed(3)} → −π²/6 ≈ −1,645`,
        accent: 'teal',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const N = Math.round(values.n ?? 4);
      const plot = createPlot(w, h, -0.05, 1.08, -3.2, 0.35);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 0.25, yStep: 1 });
      const { toX, toY } = plot;

      const exact = (x: number) => (x <= 0.002 ? -3.1 : Math.max(-3.1, Math.log(x) / (1 - x)));
      const approx = (x: number) => {
        if (x <= 0.002) return -3.1;
        let s = 0;
        let p = 1;
        const lnx = Math.log(x);
        for (let k = 0; k < N; k++) {
          s += p * lnx;
          p *= x;
        }
        return Math.max(-3.1, s);
      };

      // Exact curve shaded lightly
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(0.01), toY(0));
          for (let i = 1; i <= 80; i++) {
            const x = 0.01 + (i / 80) * 0.98;
            ctx.lineTo(toX(x), toY(approx(x)));
          }
          ctx.lineTo(toX(0.99), toY(0));
          ctx.closePath();
        },
        'rgba(67, 56, 202, 0.18)',
        C.tealHatch,
        7,
        false
      );

      // Exact target curve f(x) = ln(x)/(1-x)
      ctx.strokeStyle = '#94a3b8';
      ctx.setLineDash([5, 4]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 1; i <= 80; i++) {
        const x = 0.01 + (i / 80) * 0.98;
        const px = toX(x);
        const py = toY(exact(x));
        if (i === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);

      // Partial sum curve
      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 1; i <= 80; i++) {
        const x = 0.01 + (i / 80) * 0.98;
        const px = toX(x);
        const py = toY(approx(x));
        if (i === 1) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    },
    getLiveFormula: (values) => {
      const N = Math.round(values.n ?? 4);
      let sum = 0;
      for (let k = 1; k <= N; k++) sum -= 1 / (k * k);
      return `\\sum_{n=0}^{${N - 1}} \\int_0^1 x^n \\ln x\\,dx = -\\sum_{k=1}^{${N}} \\dfrac{1}{k^2} \\approx ${sum.toFixed(3).replace('.', '{,}')}`;
    },
  },

  'laisant-inverse-area': {
    dragHint: 'Slider: Obergrenze a bewegen',
    getStatusReadout: (values) => {
      const a = values.a ?? 1.5;
      const b = a * a;
      const rect = a * b;
      const underF = (a * a * a) / 3;
      const invArea = rect - underF;
      return {
        text: `Rechteck ${rect.toFixed(2)} − ∫f = ${underF.toFixed(2)} = ∫f⁻¹ = ${invArea.toFixed(2)}`,
        accent: 'orange',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const a = values.a ?? 1.5;
      const b = a * a;
      const plot = createPlot(w, h, -0.2, 2.3, -0.25, 4.6);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'x', yLabel: 'y', xStep: 0.5, yStep: 1 });
      const { toX, toY } = plot;

      // Area under f(x) = x^2 (indigo/violet)
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(0), toY(0));
          for (let i = 0; i <= 60; i++) {
            const x = (i / 60) * a;
            ctx.lineTo(toX(x), toY(x * x));
          }
          ctx.lineTo(toX(a), toY(0));
          ctx.closePath();
        },
        'rgba(67, 56, 202, 0.20)',
        C.tealHatch,
        7,
        false
      );

      // Complementary area left of curve = integral of f^-1(y) dy (orange!)
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(0), toY(0));
          ctx.lineTo(toX(0), toY(b));
          ctx.lineTo(toX(a), toY(b));
          for (let i = 60; i >= 0; i--) {
            const x = (i / 60) * a;
            ctx.lineTo(toX(x), toY(x * x));
          }
          ctx.closePath();
        },
        'rgba(249, 115, 22, 0.22)',
        C.orangeHatch,
        7,
        true
      );

      // Outer rectangle border [0,a] x [0,b]
      ctx.strokeStyle = '#64748b';
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.5;
      ctx.strokeRect(toX(0), toY(b), toX(a) - toX(0), toY(0) - toY(b));
      ctx.setLineDash([]);

      // Curve y = x^2
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= 70; i++) {
        const x = (i / 70) * 2.1;
        const px = toX(x);
        const py = toY(x * x);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Corner point (a, f(a))
      ctx.fillStyle = C.orange;
      ctx.beginPath();
      ctx.arc(toX(a), toY(b), 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    },
    getLiveFormula: (values) => {
      const a = values.a ?? 1.5;
      const b = a * a;
      const invArea = (2 * a * a * a) / 3;
      return `\\int_0^{${b.toFixed(2).replace('.', '{,}')}} \\sqrt{y}\\,dy = ${a.toFixed(1).replace('.', '{,}')}\\cdot ${b.toFixed(2).replace('.', '{,}')} - \\int_0^{${a.toFixed(1).replace('.', '{,}')}} x^2\\,dx = ${invArea.toFixed(2).replace('.', '{,}')}`;
    },
  },

  'contour-semicircle': {
    dragHint: 'Slider: Kontur-Radius R vergrößern',
    getStatusReadout: (values) => {
      const R = values.r ?? 2.0;
      const inside = R > 1.05;
      return {
        text: inside
          ? `R = ${R.toFixed(1)} · Beide Pole z₁, z₂ liegen IM Halbkreis → 2πi·ΣRes = π/√2`
          : `R = ${R.toFixed(1)} · Radius zu klein (Pole noch außerhalb!)`,
        accent: inside ? 'orange' : 'rose',
      };
    },
    render: ({ ctx, w, h, values }) => {
      const R = values.r ?? 2.0;
      const plot = createPlot(w, h, -3.1, 3.1, -1.6, 3.1, true);
      drawPrecisionAxes(ctx, w, h, plot, { xLabel: 'Re(z)', yLabel: 'Im(z)', xStep: 1, yStep: 1 });
      const { toX, toY } = plot;

      // Upper semicircle interior fill
      fillAndHatchPath(
        ctx,
        w,
        h,
        () => {
          ctx.beginPath();
          ctx.moveTo(toX(-R), toY(0));
          for (let i = 0; i <= 72; i++) {
            const ang = Math.PI - (i / 72) * Math.PI;
            ctx.lineTo(toX(R * Math.cos(ang)), toY(R * Math.sin(ang)));
          }
          ctx.closePath();
        },
        'rgba(249, 115, 22, 0.14)',
        C.orangeHatch,
        8,
        true
      );

      // Contour path: real segment [-R, R] + upper arc
      ctx.strokeStyle = C.violet;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(toX(-R), toY(0));
      ctx.lineTo(toX(R), toY(0));
      ctx.stroke();

      ctx.strokeStyle = C.orange;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 72; i++) {
        const ang = (i / 72) * Math.PI;
        const px = toX(R * Math.cos(ang));
        const py = toY(R * Math.sin(ang));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // 4 poles of 1/(z^4 + 1): e^{i*pi/4}, e^{i*3pi/4}, e^{-i*pi/4}, e^{-i*3pi/4}
      const poles = [
        { ang: Math.PI / 4, upper: true, label: 'z₁' },
        { ang: (3 * Math.PI) / 4, upper: true, label: 'z₂' },
        { ang: -Math.PI / 4, upper: false, label: 'z₃' },
        { ang: -(3 * Math.PI) / 4, upper: false, label: 'z₄' },
      ];
      for (const p of poles) {
        const px = toX(Math.cos(p.ang));
        const py = toY(Math.sin(p.ang));
        const active = p.upper && R > 1.05;
        ctx.strokeStyle = active ? C.orange : '#94a3b8';
        ctx.lineWidth = active ? 2.8 : 2.0;
        const sz = active ? 5.5 : 4.5;
        ctx.beginPath();
        ctx.moveTo(px - sz, py - sz);
        ctx.lineTo(px + sz, py + sz);
        ctx.moveTo(px + sz, py - sz);
        ctx.lineTo(px - sz, py + sz);
        ctx.stroke();

        ctx.fillStyle = active ? '#18191C' : '#94a3b8';
        ctx.font = '600 11px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText(p.label, px + 8, py - 4);
      }
    },
    getLiveFormula: (values) => {
      const R = values.r ?? 2.0;
      return R > 1.05
        ? `\\oint_{\\gamma_{${R.toFixed(1).replace('.', '{,}')}}} \\dfrac{dz}{z^4 + 1} = 2\\pi i\\bigl(\\operatorname{Res}(z_1) + \\operatorname{Res}(z_2)\\bigr) = \\dfrac{\\pi}{\\sqrt{2}}`
        : `R = ${R.toFixed(1).replace('.', '{,}')} < 1 \\;\\Longrightarrow\\; \\text{Noch keine Pole im Inneren!}`;
    },
  },

  'unit-circle-squeeze': {
    dragHint: 'Winkel x am Einheitskreis ziehen',
    getStatusReadout: (values) => {
      const x = Math.max(0.08, Math.min(1.22, values.x ?? 0.65));
      const sinX = Math.sin(x);
      const tanX = Math.tan(x);
      return {
        text: `½sin x=${(0.5 * sinX).toFixed(2)} ≤ ½x=${(0.5 * x).toFixed(2)} ≤ ½tan x=${(0.5 * tanX).toFixed(2)}`,
        accent: x < 0.25 ? 'teal' : 'orange',
      };
    },
    render: ({ ctx, w, h, values, params }) => {
      const x = Math.max(0.08, Math.min(1.22, values.x ?? 0.65));
      const stage = typeof params.stage === 'number' ? params.stage : 0;
      const focusMeasures = stage === 1;
      const r = Math.min(w * 0.44, h * 0.66, 135);
      const cx = w * 0.26;
      const cy = h * 0.82;

      const px = cx + r * Math.cos(x);
      const py = cy - r * Math.sin(x);
      const tx = cx + r;
      const ty = cy - r * Math.tan(x);

      // Outer tangent triangle (1/2 tan x)
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tx, cy);
      ctx.lineTo(tx, Math.max(10, ty));
      ctx.closePath();
      ctx.fillStyle = focusMeasures ? C.dimFill : 'rgba(13, 148, 136, 0.14)';
      ctx.fill();
      ctx.strokeStyle = focusMeasures ? C.dimStroke : C.teal;
      ctx.lineWidth = focusMeasures ? 1.4 : 2;
      ctx.stroke();

      // Circular sector (1/2 x)
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, 0, -x, true);
      ctx.closePath();
      ctx.fillStyle = focusMeasures ? C.dimFill : 'rgba(67, 56, 202, 0.18)';
      ctx.fill();
      ctx.strokeStyle = focusMeasures ? C.dimStroke : C.violet;
      ctx.lineWidth = focusMeasures ? 1.5 : 2.4;
      ctx.stroke();

      // Inner triangle (1/2 sin x)
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(tx, cy);
      ctx.lineTo(px, py);
      ctx.closePath();
      ctx.fillStyle = focusMeasures ? C.dimFill : 'rgba(249, 115, 22, 0.26)';
      ctx.fill();
      ctx.strokeStyle = focusMeasures ? C.dimStroke : C.orange;
      ctx.lineWidth = focusMeasures ? 1.4 : 2;
      ctx.stroke();

      // In Schritt 2 (Flächenformeln): NUR die 3 Maßlinien (sin x, Bogen x, tan x) farbig!
      if (focusMeasures) {
        ctx.strokeStyle = C.violet;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, -x, true);
        ctx.stroke();

        ctx.strokeStyle = C.teal;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(tx, cy);
        ctx.lineTo(tx, Math.max(10, ty));
        ctx.stroke();
      }

      // Quarter circle guide
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, -Math.PI / 2, true);
      ctx.strokeStyle = 'rgba(100,116,139,0.35)';
      ctx.lineWidth = 1.3;
      ctx.stroke();

      // Radius & sin(x) vertical drop
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = C.orange;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px, cy);
      ctx.stroke();
      ctx.setLineDash([]);

      // Angle arc & label
      ctx.beginPath();
      ctx.arc(cx, cy, 26, 0, -x, true);
      ctx.strokeStyle = C.ink;
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.fillStyle = C.ink;
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('x', cx + 31 * Math.cos(x / 2), cy - 31 * Math.sin(x / 2) + 4);

      // Labels
      ctx.fillStyle = C.ink;
      ctx.fillText('r = 1', cx + r * 0.48, cy + 16);
      ctx.fillStyle = C.orange;
      ctx.fillText('sin x', px - 34, (py + cy) / 2);
      ctx.fillStyle = C.teal;
      ctx.fillText('tan x', tx + 8, Math.max(24, (ty + cy) / 2));

      // Draggable handle on unit circle
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fillStyle = C.violet;
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
    },
    onDrag: (px, py, _dx, _dy, w, h) => {
      const cx = w * 0.26;
      const cy = h * 0.82;
      const ang = Math.atan2(cy - py, px - cx);
      const clamped = Math.max(0.08, Math.min(1.22, ang));
      return { updates: { x: clamped } };
    },
    getLiveFormula: (values) => {
      const x = Math.max(0.08, Math.min(1.22, values.x ?? 0.65));
      return `\\tfrac{1}{2}\\sin(${x.toFixed(2)}) \\le \\tfrac{1}{2}(${x.toFixed(2)}) \\le \\tfrac{1}{2}\\tan(${x.toFixed(2)})`;
    },
  },
  ...GEO_LINALG_SCENES,
  ...GEO_WAVE2_SCENES,
  ...LA_WAVE2_SCENES,
  ...GEO_WAVE3_SCENES,
  ...LA_WAVE3_SCENES,
  ...MAE_WAVE1_SCENES,
  ...MAE_WAVE2_SCENES,
  ...STOCHASTIK_SCENES,
};
